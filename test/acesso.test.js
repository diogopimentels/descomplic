import { test } from "node:test";
import assert from "node:assert/strict";
import { AccessService, kiwifySignature } from "../src/core.js";
import { MemoryStore } from "../src/memory-store.js";
import { accessEmail } from "../src/mailer.js";

const TOKEN = "token-de-teste-longo-e-aleatorio";

function setup(start = new Date("2026-12-22T12:00:00Z")) {
  const store = new MemoryStore();
  const emails = [];
  const mailer = {
    async sendAccessEmail(msg) { emails.push({ tipo: "acesso", ...msg }); },
    async sendResetEmail(msg) { emails.push({ tipo: "redefinir", ...msg }); },
  };
  let clock = start;
  const svc = new AccessService(store, mailer, {
    kiwifyToken: TOKEN,
    appUrl: "https://app.descomplic.nellypimentel.com.br",
    pbkdf2Iterations: 1000,
    now: () => clock,
  });
  return { store, emails, svc, setClock: (d) => { clock = d; } };
}

async function webhook(svc, payload, { badSignature = false } = {}) {
  const raw = JSON.stringify(payload);
  const signature = badSignature ? "assinatura-errada" : await kiwifySignature(raw, TOKEN);
  return svc.handleKiwifyWebhook(raw, signature);
}

function approved(orderId, email, name = "Compradora Teste") {
  return {
    order_id: orderId,
    webhook_event_type: "order_approved",
    order_status: "paid",
    Customer: { email, full_name: name },
    Product: { product_name: "Descomplic seus stories" },
  };
}

function tokenFromLink(link) {
  return new URL(link).searchParams.get("token");
}

test("compra aprovada cria conta, manda email e link cria senha e entra", async () => {
  const { store, emails, svc } = setup();
  const res = await webhook(svc, approved("pedido-1", "Ana@Exemplo.com", "Ana Paula"));
  assert.equal(res.status, 200);
  assert.equal(store.accounts.size, 1);
  assert.equal(emails.length, 1);
  assert.equal(emails[0].to, "ana@exemplo.com");

  const created = await svc.setPasswordWithToken(tokenFromLink(emails[0].link), "senha-forte-123");
  assert.equal(created.ok, true);
  const account = await svc.accountFromSession(created.session);
  assert.equal(account.email, "ana@exemplo.com");

  const login = await svc.login("ana@exemplo.com", "senha-forte-123");
  assert.equal(login.ok, true);
  const wrong = await svc.login("ana@exemplo.com", "senha-errada");
  assert.equal(wrong.ok, false);

  // Link de acesso não é de uso único, decisão da Nelly em 22/12/2026:
  // depois da senha criada, o mesmo link entra direto.
  const back = await svc.loginWithAccessToken(tokenFromLink(emails[0].link));
  assert.equal(back.ok, true);
  assert.equal((await svc.accountFromSession(back.session)).email, "ana@exemplo.com");
});

test("webhook duplicado não cria conta duas vezes nem manda email de novo", async () => {
  const { store, emails, svc } = setup();
  await webhook(svc, approved("pedido-2", "bia@exemplo.com"));
  const dup = await webhook(svc, approved("pedido-2", "bia@exemplo.com"));
  assert.equal(dup.body.duplicate, true);
  assert.equal(store.accounts.size, 1);
  assert.equal(emails.length, 1);
});

test("assinatura errada é recusada e não cria nada", async () => {
  const { store, emails, svc } = setup();
  const res = await webhook(svc, approved("pedido-3", "ca@exemplo.com"), { badSignature: true });
  assert.equal(res.status, 401);
  assert.equal(store.accounts.size, 0);
  assert.equal(emails.length, 0);
});

test("compra não paga não cria acesso", async () => {
  const { store, svc } = setup();
  const payload = approved("pedido-4", "duda@exemplo.com");
  payload.order_status = "waiting_payment";
  const res = await webhook(svc, payload);
  assert.equal(res.status, 200);
  assert.equal(store.accounts.size, 0);
});

test("reembolso encerra acesso, derruba sessão e invalida link", async () => {
  const { emails, svc } = setup();
  await webhook(svc, approved("pedido-5", "eva@exemplo.com"));
  const created = await svc.setPasswordWithToken(tokenFromLink(emails[0].link), "senha-forte-123");
  assert.equal(created.ok, true);

  const res = await webhook(svc, {
    order_id: "pedido-5",
    webhook_event_type: "order_refunded",
    order_status: "refunded",
    Customer: { email: "eva@exemplo.com" },
  });
  assert.equal(res.status, 200);
  assert.equal(await svc.accountFromSession(created.session), null);
  const login = await svc.login("eva@exemplo.com", "senha-forte-123");
  assert.equal(login.ok, false);
});

test("chargeback também encerra o acesso", async () => {
  const { store, svc } = setup();
  await webhook(svc, approved("pedido-6", "fafa@exemplo.com"));
  await webhook(svc, {
    order_id: "pedido-6",
    webhook_event_type: "chargeback",
    order_status: "chargedback",
    Customer: { email: "fafa@exemplo.com" },
  });
  const account = await store.getAccountByEmail("fafa@exemplo.com");
  assert.equal(account.status, "revoked");
});

test("duas compradoras não enxergam dado uma da outra", async () => {
  const { emails, svc } = setup();
  await webhook(svc, approved("pedido-7", "gabi@exemplo.com"));
  await webhook(svc, approved("pedido-8", "helo@exemplo.com"));
  const a = await svc.setPasswordWithToken(tokenFromLink(emails[0].link), "senha-da-gabi-1");
  const b = await svc.setPasswordWithToken(tokenFromLink(emails[1].link), "senha-da-helo-1");
  const accountA = await svc.accountFromSession(a.session);
  const accountB = await svc.accountFromSession(b.session);

  await svc.setUserData(accountA.id, "pesquisa", JSON.stringify({ resposta: "da Gabi" }));
  assert.equal(await svc.getUserData(accountB.id, "pesquisa"), null);
  assert.match(await svc.getUserData(accountA.id, "pesquisa"), /da Gabi/);

  await svc.setUserData(accountB.id, "pesquisa", JSON.stringify({ resposta: "da Helo" }));
  assert.match(await svc.getUserData(accountA.id, "pesquisa"), /da Gabi/);
});

test("prazo de 12 meses vencido bloqueia a entrada", async () => {
  const { emails, svc, setClock } = setup();
  await webhook(svc, approved("pedido-9", "iris@exemplo.com"));
  const created = await svc.setPasswordWithToken(tokenFromLink(emails[0].link), "senha-forte-123");
  assert.equal(created.ok, true);

  setClock(new Date("2027-12-23T12:00:00Z"));
  const login = await svc.login("iris@exemplo.com", "senha-forte-123");
  assert.equal(login.ok, false);
  assert.equal(login.error, "periodo_terminado");
  assert.equal(await svc.accountFromSession(created.session), null);
});

test("esqueci a senha manda link novo e troca a senha", async () => {
  const { emails, svc } = setup();
  await webhook(svc, approved("pedido-10", "julia@exemplo.com"));
  await svc.setPasswordWithToken(tokenFromLink(emails[0].link), "senha-antiga-123");

  await svc.requestPasswordReset("julia@exemplo.com");
  assert.equal(emails.length, 2);
  assert.equal(emails[1].tipo, "redefinir");
  const reset = await svc.setPasswordWithToken(tokenFromLink(emails[1].link), "senha-nova-123");
  assert.equal(reset.ok, true);
  assert.equal((await svc.login("julia@exemplo.com", "senha-antiga-123")).ok, false);
  assert.equal((await svc.login("julia@exemplo.com", "senha-nova-123")).ok, true);

  // Email sem conta não recebe nada e a resposta é a mesma.
  await svc.requestPasswordReset("ninguem@exemplo.com");
  assert.equal(emails.length, 2);
});

test("link de primeiro acesso não vence e email não fala em prazo", async () => {
  const { emails, svc, setClock } = setup();
  await webhook(svc, approved("pedido-11", "lara@exemplo.com"));
  const email = accessEmail({ name: "Lara", link: emails[0].link });
  assert.doesNotMatch(email.text, /7 dias/);
  assert.doesNotMatch(email.html, /7 dias/);
  setClock(new Date("2027-06-22T12:00:00Z"));
  const created = await svc.setPasswordWithToken(tokenFromLink(emails[0].link), "senha-forte-123");
  assert.equal(created.ok, true);
});

test("email de acesso não manda conferir spam e traz suporte clicável", () => {
  const supportUrl = "https://example.com/suporte";
  const email = accessEmail({
    name: "Lara",
    link: "https://example.com/criar-senha",
    supportUrl,
  });
  assert.doesNotMatch(email.text, /spam|promoções|botão de WhatsApp dentro/);
  assert.doesNotMatch(email.html, /spam|promoções|botão de WhatsApp dentro/);
  assert.match(email.text, new RegExp(`Se tiver alguma dúvida, me chama no WhatsApp: ${supportUrl}`));
  assert.match(email.html, /Se tiver alguma dúvida, <a href="https:\/\/example\.com\/suporte">me chama no WhatsApp<\/a>\./);
});

test("email de acesso sem suporte configurado não quebra o link", () => {
  const email = accessEmail({
    name: "Lara",
    link: "https://example.com/criar-senha",
  });
  assert.match(email.text, /Se tiver alguma dúvida, me chama no WhatsApp\./);
  assert.match(email.html, /<p>Se tiver alguma dúvida, me chama no WhatsApp\.<\/p>/);
  assert.doesNotMatch(email.text, /undefined|null|spam|promoções/);
  assert.doesNotMatch(email.html, /undefined|null|spam|promoções/);
  assert.equal((email.html.match(/href=/g) || []).length, 1);
});

test("reenvio manda email de acesso novo com link que entra", async () => {
  const { emails, svc, setClock } = setup();
  await webhook(svc, approved("pedido-12", "maria@exemplo.com", "Maria Teste"));
  await svc.setPasswordWithToken(tokenFromLink(emails[0].link), "senha-forte-123");
  assert.equal(emails.length, 1);

  // Passados 10 minutos do primeiro envio, o reenvio sai.
  setClock(new Date("2026-12-22T12:11:00Z"));
  const res = await svc.resendAccessEmail("Maria@Exemplo.com");
  assert.equal(res.sent, true);
  assert.equal(emails.length, 2);
  assert.equal(emails[1].tipo, "acesso");
  assert.equal(emails[1].to, "maria@exemplo.com");
  assert.notEqual(emails[1].link, emails[0].link);

  // Senha já criada: o link reenviado entra direto, sem uso único.
  const back = await svc.loginWithAccessToken(tokenFromLink(emails[1].link));
  assert.equal(back.ok, true);

  // Reenvio repetido na hora não manda outro email.
  const again = await svc.resendAccessEmail("maria@exemplo.com");
  assert.equal(again.sent, false);
  assert.equal(again.cooldown, true);
  assert.equal(emails.length, 2);
});

test("reenvio para email sem conta ou sem acesso não manda nada", async () => {
  const { emails, svc, setClock } = setup();
  const semConta = await svc.resendAccessEmail("ninguem@exemplo.com");
  assert.equal(semConta.sent, false);
  assert.equal(emails.length, 0);

  await webhook(svc, approved("pedido-13", "nina@exemplo.com"));
  await webhook(svc, {
    order_id: "pedido-13",
    webhook_event_type: "order_refunded",
    order_status: "refunded",
    Customer: { email: "nina@exemplo.com" },
  });
  setClock(new Date("2026-12-22T13:00:00Z"));
  const encerrada = await svc.resendAccessEmail("nina@exemplo.com");
  assert.equal(encerrada.sent, false);
  assert.equal(emails.length, 1);
});

test("reenvio que falha no disparo pode tentar de novo na hora", async () => {
  const { emails, svc, setClock } = setup();
  await webhook(svc, approved("pedido-14", "olga@exemplo.com"));
  setClock(new Date("2026-12-22T12:11:00Z"));

  const original = svc.mailer.sendAccessEmail;
  svc.mailer.sendAccessEmail = async () => { throw new Error("Resend respondeu 403"); };
  const falhou = await svc.resendAccessEmail("olga@exemplo.com");
  assert.equal(falhou.sent, false);
  assert.equal(falhou.failed, true);
  assert.equal(emails.length, 1);

  svc.mailer.sendAccessEmail = original;
  const tentouDeNovo = await svc.resendAccessEmail("olga@exemplo.com");
  assert.equal(tentouDeNovo.sent, true);
  assert.equal(emails.length, 2);
});
