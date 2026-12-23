// Descomplic: sistema de acesso individual.
// Cloudflare Workers + D1, plano grátis. Segredos só por variável de ambiente:
// KIWIFY_WEBHOOK_TOKEN, RESEND_API_KEY, WHATSAPP_URL (link do botão, sem número
// escrito em tela). Variáveis comuns: APP_URL, EMAIL_FROM, KIWIFY_PRODUCT_ID.

import { AccessService } from "./core.js";
import { D1Store } from "./d1-store.js";
import { ResendMailer } from "./mailer.js";
import { FerramentaService } from "./ferramenta.js";
import { appPage } from "./app.js";

function service(env) {
  return new AccessService(
    new D1Store(env.DB),
    new ResendMailer({
      apiKey: env.RESEND_API_KEY,
      from: env.EMAIL_FROM || "Descomplic <acesso@descomplic.nellypimentel.com.br>",
      supportUrl: env.WHATSAPP_URL || null,
    }),
    {
      kiwifyToken: env.KIWIFY_WEBHOOK_TOKEN,
      productId: env.KIWIFY_PRODUCT_ID || null,
      appUrl: env.APP_URL || "https://app.descomplic.nellypimentel.com.br",
    },
  );
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function page(env, title, body) {
  const whatsapp = env.WHATSAPP_URL
    ? `<p class="ajuda">Não consegue entrar? <a href="${esc(env.WHATSAPP_URL)}">Fala comigo no WhatsApp</a>.</p>`
    : "";
  return new Response(
    `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Descomplic</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Montserrat, system-ui, sans-serif; background: #f5dabf; color: #2b2b2b; }
  main { max-width: 420px; margin: 0 auto; padding: 48px 20px; }
  .marca { color: #6c151e; font-size: 34px; font-weight: 800; margin: 0 0 24px; }
  .cartao { background: #ffffff; border-radius: 18px; padding: 28px 24px; }
  h1 { font-size: 22px; margin: 0 0 10px; color: #6c151e; }
  p { line-height: 1.55; margin: 0 0 16px; }
  label { display: block; font-size: 14px; font-weight: 600; margin: 16px 0 6px; }
  input { width: 100%; padding: 13px 14px; border: 1px solid #d8c9b8; border-radius: 10px; font-size: 16px; }
  button { width: 100%; margin-top: 22px; padding: 15px; border: 0; border-radius: 10px;
           background: #6c151e; color: #ffffff; font-size: 16px; font-weight: 700; cursor: pointer; }
  .erro { background: #f5dabf; border-radius: 10px; padding: 12px 14px; }
  .link { display: inline-block; margin-top: 16px; color: #6c151e; font-weight: 600; }
  .ajuda { margin-top: 22px; font-size: 14px; }
  .ajuda a { color: #6c151e; font-weight: 700; }
</style>
</head>
<body>
<main>
  <p class="marca">Descomplic</p>
  <div class="cartao">${body}</div>
  ${whatsapp}
</main>
</body>
</html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}

function loginPage(env, error) {
  return page(env, "Entrar", `
    <h1>Entrar</h1>
    <p>Entra com o email que você usou na compra e a senha que você criou.</p>
    ${error ? `<p class="erro">${esc(error)}</p>` : ""}
    <form method="post" action="/entrar">
      <label for="email">Email</label>
      <input id="email" name="email" type="email" autocomplete="email" required>
      <label for="senha">Senha</label>
      <input id="senha" name="senha" type="password" autocomplete="current-password" required>
      <button type="submit">Entrar</button>
    </form>
    <a class="link" href="/esqueci-senha">Esqueci minha senha</a>`);
}

function periodEndedPage(env) {
  const button = env.WHATSAPP_URL
    ? `<form method="get" action="${esc(env.WHATSAPP_URL)}"><button type="submit">Falar no WhatsApp</button></form>`
    : "";
  return page(env, "Período terminado", `
    <h1>Seu período no Descomplic terminou</h1>
    <p>Os 12 meses do seu acesso acabaram. Se quiser continuar usando, me chama no WhatsApp que eu te explico como renovar.</p>
    ${button}`);
}

function createPasswordPage(env, token, error) {
  return page(env, "Cria sua senha", `
    <h1>Cria sua senha</h1>
    <p>Essa senha é a que você vai usar para entrar no Descomplic. Guarda num lugar seguro.</p>
    ${error ? `<p class="erro">${esc(error)}</p>` : ""}
    <form method="post" action="/criar-senha">
      <input type="hidden" name="token" value="${esc(token)}">
      <label for="senha">Nova senha</label>
      <input id="senha" name="senha" type="password" autocomplete="new-password" minlength="8" required>
      <label for="senha2">Repete a senha</label>
      <input id="senha2" name="senha2" type="password" autocomplete="new-password" minlength="8" required>
      <button type="submit">Salvar e entrar</button>
    </form>`);
}

function invalidLinkPage(env) {
  return page(env, "Link vencido", `
    <h1>Esse link não vale mais</h1>
    <p>Entra com seu email e a senha que você criou.</p>
    <form method="get" action="/entrar"><button type="submit">Entrar</button></form>
    <a class="link" href="/esqueci-senha">Esqueci minha senha</a>`);
}

function forgotPage(env, sent) {
  return page(env, "Esqueci minha senha", `
    <h1>Esqueci minha senha</h1>
    ${sent
      ? "<p>Pronto. Se esse email tiver acesso ao Descomplic, o link chega em alguns minutos. Confere também o spam e as promoções.</p>"
      : `<p>Coloca o email que você usou na compra que eu te mando um link para criar outra senha.</p>
    <form method="post" action="/esqueci-senha">
      <label for="email">Email</label>
      <input id="email" name="email" type="email" autocomplete="email" required>
      <button type="submit">Mandar o link</button>
    </form>`}`);
}

function sessionCookie(token) {
  return `sessao=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${30 * 24 * 3600}`;
}

function readSession(request) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)sessao=([^;]+)/);
  return match ? match[1] : null;
}

function redirect(location, headers = {}) {
  return new Response(null, { status: 303, headers: { Location: location, ...headers } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const svc = service(env);

    if (url.pathname === "/saude") {
      return Response.json({ ok: true });
    }

    if (url.pathname === "/webhooks/kiwify" && request.method === "POST") {
      const rawBody = await request.text();
      const result = await svc.handleKiwifyWebhook(rawBody, url.searchParams.get("signature"));
      return Response.json(result.body, { status: result.status });
    }

    if (url.pathname === "/" || url.pathname === "/entrar") {
      if (request.method === "GET") {
        const account = await svc.accountFromSession(readSession(request));
        if (account) return redirect("/app");
        return loginPage(env);
      }
      if (request.method === "POST") {
        const form = await request.formData();
        const result = await svc.login(form.get("email"), form.get("senha"));
        if (result.ok) {
          return redirect("/app", { "Set-Cookie": sessionCookie(result.session) });
        }
        if (result.error === "periodo_terminado") return periodEndedPage(env);
        return loginPage(env, "Email ou senha não conferem. Confere e tenta de novo.");
      }
    }

    if (url.pathname === "/criar-senha") {
      if (request.method === "GET") {
        const token = url.searchParams.get("token") || "";
        if (!token) return invalidLinkPage(env);
        // Link de acesso não é de uso único: senha já criada, entra direto.
        const result = await svc.loginWithAccessToken(token);
        if (result.ok) {
          return redirect("/app", { "Set-Cookie": sessionCookie(result.session) });
        }
        return result.error === "criar_senha"
          ? createPasswordPage(env, token)
          : invalidLinkPage(env);
      }
      if (request.method === "POST") {
        const form = await request.formData();
        const token = form.get("token");
        if (form.get("senha") !== form.get("senha2")) {
          return createPasswordPage(env, token, "As senhas não são iguais. Confere e tenta de novo.");
        }
        const result = await svc.setPasswordWithToken(token, form.get("senha"));
        if (!result.ok) return invalidLinkPage(env);
        return redirect("/app", { "Set-Cookie": sessionCookie(result.session) });
      }
    }

    if (url.pathname === "/esqueci-senha") {
      if (request.method === "GET") return forgotPage(env, false);
      if (request.method === "POST") {
        const form = await request.formData();
        await svc.requestPasswordReset(form.get("email"));
        return forgotPage(env, true);
      }
    }

    // Reenvio escondido do email de acesso, sem tela nova: o suporte dispara
    // com o email da compradora e a resposta é sempre a mesma, exista a conta
    // ou não, igual ao esqueci minha senha.
    if (url.pathname === "/reenviar-acesso" && request.method === "POST") {
      let email = null;
      const tipo = request.headers.get("Content-Type") || "";
      if (tipo.includes("application/json")) {
        const corpo = await request.json().catch(() => ({}));
        email = corpo.email;
      } else {
        const form = await request.formData().catch(() => null);
        email = form ? form.get("email") : null;
      }
      await svc.resendAccessEmail(email);
      return Response.json({
        ok: true,
        mensagem: "Se esse email tiver acesso ao Descomplic, o email de acesso chega em alguns minutos.",
      });
    }

    if (url.pathname === "/sair" && request.method === "POST") {
      await svc.logout(readSession(request));
      return redirect("/", { "Set-Cookie": "sessao=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0" });
    }

    // Área da compradora: a conta vem sempre da sessão, nunca do endereço.
    const account = await svc.accountFromSession(readSession(request));

    if (url.pathname === "/app") {
      if (!account) return redirect("/");
      return appPage(env, account);
    }

    if (url.pathname.startsWith("/api/ferramenta/")) {
      if (!account) return Response.json({ ok: false, error: "sem sessão" }, { status: 401 });
      const ferramenta = new FerramentaService(new D1Store(env.DB));
      const rota = url.pathname.slice("/api/ferramenta/".length);
      const corpo = async () => {
        const texto = await request.text();
        if (texto.length > 200000) throw new Error("grande demais");
        return texto ? JSON.parse(texto) : {};
      };
      try {
        if (rota === "estado" && request.method === "GET") {
          return Response.json(await ferramenta.estado(account.id));
        }
        if (rota === "pesquisa" && request.method === "POST") {
          const r = await ferramenta.salvarPesquisa(account.id, (await corpo()).respostas);
          return Response.json(r, { status: r.ok ? 200 : 400 });
        }
        if (rota === "objetivo" && request.method === "POST") {
          const b = await corpo();
          const r = await ferramenta.salvarObjetivo(account.id, b.opcoes, b.dias);
          return Response.json(r, { status: r.ok ? 200 : 400 });
        }
        if (rota === "trocar" && request.method === "POST") {
          const b = await corpo();
          const r = await ferramenta.trocarEstrutura(account.id, b.dia, b.tipo);
          return Response.json(r, { status: r.ok ? 200 : 400 });
        }
        if (rota === "criar" && request.method === "POST") {
          const b = await corpo();
          const r = await ferramenta.criar(account.id, b.dia, b.criacao, b.bancoId || null);
          return Response.json(r, { status: r.ok ? 200 : 400 });
        }
        if (rota === "banco" && request.method === "POST") {
          const r = await ferramenta.addBanco(account.id, (await corpo()).texto);
          return Response.json(r, { status: r.ok ? 200 : 400 });
        }
        const bancoMatch = rota.match(/^banco\/([0-9a-f-]{36})$/);
        if (bancoMatch && request.method === "PUT") {
          const r = await ferramenta.editBanco(account.id, bancoMatch[1], (await corpo()).texto);
          return Response.json(r, { status: r.ok ? 200 : 404 });
        }
        if (bancoMatch && request.method === "DELETE") {
          const r = await ferramenta.deleteBanco(account.id, bancoMatch[1]);
          return Response.json(r, { status: r.ok ? 200 : 404 });
        }
        const conjuntoMatch = rota.match(/^conjuntos\/([0-9a-f-]{36})$/);
        if (conjuntoMatch && request.method === "PUT") {
          const r = await ferramenta.salvarEdicao(account.id, conjuntoMatch[1], (await corpo()).telas);
          return Response.json(r, { status: r.ok ? 200 : 404 });
        }
        if (conjuntoMatch && request.method === "DELETE") {
          const r = await ferramenta.excluirConjunto(account.id, conjuntoMatch[1]);
          return Response.json(r, { status: r.ok ? 200 : 404 });
        }
      } catch (err) {
        return Response.json({ ok: false, error: "pedido inválido" }, { status: 400 });
      }
      return Response.json({ ok: false, error: "não encontrado" }, { status: 404 });
    }

    if (url.pathname.startsWith("/api/dados/")) {
      if (!account) return Response.json({ error: "sem sessão" }, { status: 401 });
      const key = decodeURIComponent(url.pathname.slice("/api/dados/".length));
      if (!key || key.length > 80) return Response.json({ error: "chave inválida" }, { status: 400 });
      if (request.method === "GET") {
        const value = await svc.getUserData(account.id, key);
        return Response.json({ value: value ? JSON.parse(value) : null });
      }
      if (request.method === "PUT") {
        const value = await request.text();
        if (value.length > 200000) return Response.json({ error: "grande demais" }, { status: 413 });
        JSON.parse(value);
        await svc.setUserData(account.id, key, value);
        return Response.json({ ok: true });
      }
    }

    return new Response("Não encontrado", { status: 404 });
  },
};
