// Núcleo do acesso individual do Descomplic.
// Sem dependências: roda no Cloudflare Workers (plano grátis) e no Node para testes.
// Segredos vêm só de variáveis de ambiente, nunca do código.

const enc = new TextEncoder();

export function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function addMonths(date, months) {
  const d = new Date(date);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d;
}

function toHex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function fromHex(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
  return out;
}

export function randomToken(bytes = 32) {
  return toHex(crypto.getRandomValues(new Uint8Array(bytes)).buffer);
}

export async function sha256Hex(text) {
  return toHex(await crypto.subtle.digest("SHA-256", enc.encode(text)));
}

export function timingSafeEqual(a, b) {
  const x = enc.encode(String(a));
  const y = enc.encode(String(b));
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

// Assinatura do webhook da Kiwify: HMAC-SHA1 do corpo cru, token como chave.
export async function kiwifySignature(rawBody, token) {
  const key = await crypto.subtle.importKey(
    "raw", enc.encode(token), { name: "HMAC", hash: "SHA-1" }, false, ["sign"],
  );
  return toHex(await crypto.subtle.sign("HMAC", key, enc.encode(rawBody)));
}

// Senha guardada com PBKDF2-SHA256 e sal aleatório. Nunca em texto aberto.
export async function hashPassword(password, iterations = 100000) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256,
  );
  return `pbkdf2$${iterations}$${toHex(salt.buffer)}$${toHex(bits)}`;
}

export async function verifyPassword(password, stored) {
  if (!stored) return false;
  const [, iterStr, saltHex, hashHex] = stored.split("$");
  const iterations = parseInt(iterStr, 10);
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: fromHex(saltHex), iterations }, key, 256,
  );
  return timingSafeEqual(toHex(bits), hashHex);
}

// Extrai os campos do payload da Kiwify aceitando as variações de nome
// documentadas. Os nomes exatos se confirmam no Testar Webhook da conta dela.
export function parseKiwifyPayload(payload) {
  const customer = payload.Customer || payload.customer || {};
  const product = payload.Product || payload.product || {};
  return {
    orderId: payload.order_id || payload.orderId || null,
    eventType: payload.webhook_event_type || payload.event_type || null,
    orderStatus: payload.order_status || payload.orderStatus || null,
    email: normalizeEmail(customer.email || payload.email),
    name: customer.full_name || customer.name || payload.name || null,
    productId: product.product_id || product.id || payload.product_id || null,
    productName: product.product_name || product.name || null,
  };
}

export class AccessService {
  // store: interface de dados (D1 em produção, memória nos testes)
  // mailer: { sendAccessEmail({to, name, link}), sendResetEmail({to, name, link}) }
  // config: { kiwifyToken, productId, appUrl, now }
  constructor(store, mailer, config = {}) {
    this.store = store;
    this.mailer = mailer;
    this.config = config;
  }

  now() {
    return this.config.now ? this.config.now() : new Date();
  }

  async handleKiwifyWebhook(rawBody, signature) {
    const token = this.config.kiwifyToken;
    if (!token) return { status: 500, body: { error: "webhook não configurado" } };
    const expected = await kiwifySignature(rawBody, token);
    if (!signature || !timingSafeEqual(expected, String(signature).toLowerCase())) {
      return { status: 401, body: { error: "assinatura inválida" } };
    }

    let payload;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return { status: 400, body: { error: "corpo inválido" } };
    }
    const ev = parseKiwifyPayload(payload);
    if (!ev.orderId || !ev.eventType) {
      return { status: 400, body: { error: "evento sem order_id ou tipo" } };
    }
    if (this.config.productId && ev.productId && String(ev.productId) !== String(this.config.productId)) {
      return { status: 200, body: { ignored: "outro produto" } };
    }

    // Idempotência: order_id + tipo de evento só processa uma vez.
    const already = await this.store.getWebhookEvent(ev.orderId, ev.eventType);
    if (already) return { status: 200, body: { ok: true, duplicate: true } };
    await this.store.recordWebhookEvent(ev.orderId, ev.eventType, this.now().toISOString());

    if (ev.eventType === "order_approved" && ev.orderStatus === "paid") {
      return { status: 200, body: await this.grantAccess(ev) };
    }
    if (
      (ev.eventType === "order_refunded" && ev.orderStatus === "refunded") ||
      (ev.eventType === "chargeback" && ev.orderStatus === "chargedback")
    ) {
      return { status: 200, body: await this.revokeAccess(ev) };
    }
    return { status: 200, body: { ignored: ev.eventType } };
  }

  async grantAccess(ev) {
    if (!ev.email) return { ok: false, error: "compra sem email" };
    const now = this.now();
    let account = await this.store.getAccountByEmail(ev.email);
    if (!account) {
      account = await this.store.createAccount({
        id: crypto.randomUUID(),
        email: ev.email,
        name: ev.name,
        passwordHash: null,
        accessStartsAt: now.toISOString(),
        accessEndsAt: addMonths(now, 12).toISOString(),
        status: "active",
        createdAt: now.toISOString(),
      });
    } else {
      // Segunda compra soma 12 meses ao que resta (ou a partir de hoje, se já venceu).
      const base = new Date(account.accessEndsAt) > now ? new Date(account.accessEndsAt) : now;
      account = await this.store.updateAccount(account.id, {
        status: "active",
        accessEndsAt: addMonths(base, 12).toISOString(),
        name: account.name || ev.name,
      });
    }
    await this.store.recordPurchase({
      orderId: ev.orderId,
      accountId: account.id,
      productId: ev.productId,
      approvedAt: now.toISOString(),
    });
    await this.store.logEvent(account.id, "compra_aprovada", now.toISOString());

    // Link de acesso: sem prazo e sem uso único, decisão da Nelly em 22/12/2026.
    // Ele cria a senha na primeira vez e entra direto nas próximas. Só o hash fica guardado.
    const token = randomToken();
    await this.store.createAuthToken({
      tokenHash: await sha256Hex(token),
      accountId: account.id,
      purpose: "primeiro_acesso",
      expiresAt: "9999-12-31T23:59:59.999Z",
      usedAt: null,
      createdAt: now.toISOString(),
    });
    const link = `${this.config.appUrl}/criar-senha?token=${token}`;
    try {
      await this.mailer.sendAccessEmail({ to: account.email, name: account.name, link });
      await this.store.logEvent(account.id, "email_acesso_enviado", this.now().toISOString());
    } catch (err) {
      // Falha de email não apaga a conta: fica registrada para reenvio no suporte.
      await this.store.logEvent(account.id, "email_acesso_falhou", this.now().toISOString());
    }
    return { ok: true, accountId: account.id };
  }

  // Reenvio do email de acesso, para quando o primeiro disparo falhou ou a
  // compradora perdeu o email. Gera um link de acesso novo, sem prazo e sem
  // uso único, igual ao da compra, e manda para o email da conta. Conta que
  // não existe ou sem acesso ativo não recebe nada. Depois de um envio que
  // deu certo, espera 10 minutos para reenviar de novo, para não encher a
  // caixa da compradora nem gastar a cota do Resend com pedido repetido.
  // Se o envio falhar, não há espera: pode tentar de novo na hora.
  async resendAccessEmail(email) {
    const account = await this.store.getAccountByEmail(normalizeEmail(email));
    if (!account || this.accessState(account) !== "ativo") {
      return { ok: true, sent: false };
    }
    const now = this.now();
    const lastSent = await this.store.lastEventAt(account.id, "email_acesso_enviado");
    if (lastSent && now - new Date(lastSent) < 10 * 60 * 1000) {
      return { ok: true, sent: false, cooldown: true };
    }
    const token = randomToken();
    await this.store.createAuthToken({
      tokenHash: await sha256Hex(token),
      accountId: account.id,
      purpose: "primeiro_acesso",
      expiresAt: "9999-12-31T23:59:59.999Z",
      usedAt: null,
      createdAt: now.toISOString(),
    });
    const link = `${this.config.appUrl}/criar-senha?token=${token}`;
    try {
      await this.mailer.sendAccessEmail({ to: account.email, name: account.name, link });
      await this.store.logEvent(account.id, "email_acesso_enviado", this.now().toISOString());
      return { ok: true, sent: true };
    } catch (err) {
      await this.store.logEvent(account.id, "email_acesso_falhou", this.now().toISOString());
      return { ok: true, sent: false, failed: true };
    }
  }

  async revokeAccess(ev) {
    const purchase = await this.store.getPurchase(ev.orderId);
    const account = purchase
      ? await this.store.getAccountById(purchase.accountId)
      : ev.email
        ? await this.store.getAccountByEmail(ev.email)
        : null;
    if (!account) return { ok: true, ignored: "conta não encontrada" };
    await this.store.updateAccount(account.id, { status: "revoked" });
    await this.store.deleteSessionsForAccount(account.id);
    await this.store.invalidateTokensForAccount(account.id, this.now().toISOString());
    await this.store.logEvent(account.id, "acesso_encerrado", this.now().toISOString());
    return { ok: true, accountId: account.id };
  }

  accessState(account) {
    if (!account) return "sem_conta";
    if (account.status !== "active") return "encerrado";
    if (new Date(account.accessEndsAt) <= this.now()) return "periodo_terminado";
    return "ativo";
  }

  async setPasswordWithToken(token, password) {
    const record = await this.store.getAuthToken(await sha256Hex(String(token || "")));
    // Link de acesso não é de uso único. Só o de redefinir senha vence e usa uma vez.
    if (!record || (record.purpose !== "primeiro_acesso" && (record.usedAt || new Date(record.expiresAt) <= this.now()))) {
      return { ok: false, error: "link_invalido" };
    }
    const account = await this.store.getAccountById(record.accountId);
    if (this.accessState(account) !== "ativo") return { ok: false, error: "sem_acesso" };
    await this.store.updateAccount(account.id, {
      passwordHash: await hashPassword(password, this.config.pbkdf2Iterations),
    });
    await this.store.markTokenUsed(record.tokenHash, this.now().toISOString());
    await this.store.deleteSessionsForAccount(account.id);
    return { ok: true, account, session: await this.createSession(account.id) };
  }

  // Mesmo link de acesso, depois da senha criada: entra direto, sem pedir senha de novo.
  async loginWithAccessToken(token) {
    const record = await this.store.getAuthToken(await sha256Hex(String(token || "")));
    if (!record) return { ok: false, error: "link_invalido" };
    if (record.purpose !== "primeiro_acesso") {
      if (record.usedAt || new Date(record.expiresAt) <= this.now()) {
        return { ok: false, error: "link_invalido" };
      }
      return { ok: false, error: "criar_senha" };
    }
    const account = await this.store.getAccountById(record.accountId);
    if (this.accessState(account) !== "ativo") return { ok: false, error: "sem_acesso" };
    if (!account.passwordHash) return { ok: false, error: "criar_senha", account };
    return { ok: true, account, session: await this.createSession(account.id) };
  }

  async requestPasswordReset(email) {
    const account = await this.store.getAccountByEmail(normalizeEmail(email));
    // Resposta é sempre a mesma, exista a conta ou não.
    if (account && this.accessState(account) === "ativo") {
      const now = this.now();
      const token = randomToken();
      await this.store.createAuthToken({
        tokenHash: await sha256Hex(token),
        accountId: account.id,
        purpose: "redefinir_senha",
        expiresAt: new Date(now.getTime() + 3600 * 1000).toISOString(),
        usedAt: null,
        createdAt: now.toISOString(),
      });
      const link = `${this.config.appUrl}/criar-senha?token=${token}`;
      try {
        await this.mailer.sendResetEmail({ to: account.email, name: account.name, link });
      } catch {
        await this.store.logEvent(account.id, "email_redefinicao_falhou", now.toISOString());
      }
    }
    return { ok: true };
  }

  async login(email, password) {
    const account = await this.store.getAccountByEmail(normalizeEmail(email));
    const state = this.accessState(account);
    if (state === "periodo_terminado") return { ok: false, error: "periodo_terminado" };
    if (state !== "ativo" || !account.passwordHash) return { ok: false, error: "credenciais" };
    if (!(await verifyPassword(password, account.passwordHash))) {
      return { ok: false, error: "credenciais" };
    }
    return { ok: true, account, session: await this.createSession(account.id) };
  }

  async createSession(accountId) {
    const token = randomToken();
    const now = this.now();
    await this.store.createSession({
      tokenHash: await sha256Hex(token),
      accountId,
      expiresAt: new Date(now.getTime() + 30 * 24 * 3600 * 1000).toISOString(),
      createdAt: now.toISOString(),
    });
    return token;
  }

  async accountFromSession(token) {
    if (!token) return null;
    const session = await this.store.getSession(await sha256Hex(token));
    if (!session || new Date(session.expiresAt) <= this.now()) return null;
    const account = await this.store.getAccountById(session.accountId);
    if (this.accessState(account) !== "ativo") return null;
    return account;
  }

  async logout(token) {
    if (token) await this.store.deleteSession(await sha256Hex(token));
  }

  // Dados da compradora: toda leitura e escrita passa pela conta da sessão.
  // Não existe caminho para ler dado de outra conta, nem adivinhando endereço.
  async getUserData(accountId, key) {
    return this.store.getUserData(accountId, key);
  }

  async setUserData(accountId, key, value) {
    await this.store.setUserData(accountId, key, value, this.now().toISOString());
  }
}
