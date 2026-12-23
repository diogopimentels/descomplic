// Loja D1 (Cloudflare, plano grátis). Toda consulta de dado de compradora
// filtra por account_id no servidor: separação não depende da tela.
export class D1Store {
  constructor(db) {
    this.db = db;
  }

  account(row) {
    if (!row) return null;
    return {
      id: row.id,
      email: row.email,
      name: row.name,
      passwordHash: row.password_hash,
      accessStartsAt: row.access_starts_at,
      accessEndsAt: row.access_ends_at,
      status: row.status,
      createdAt: row.created_at,
    };
  }

  async getAccountByEmail(email) {
    return this.account(
      await this.db.prepare("SELECT * FROM accounts WHERE email = ?").bind(email).first(),
    );
  }
  async getAccountById(id) {
    return this.account(
      await this.db.prepare("SELECT * FROM accounts WHERE id = ?").bind(id).first(),
    );
  }
  async createAccount(a) {
    await this.db
      .prepare(
        "INSERT INTO accounts (id, email, name, password_hash, access_starts_at, access_ends_at, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      )
      .bind(a.id, a.email, a.name, a.passwordHash, a.accessStartsAt, a.accessEndsAt, a.status, a.createdAt)
      .run();
    return this.getAccountById(a.id);
  }
  async updateAccount(id, patch) {
    const current = await this.getAccountById(id);
    const next = { ...current, ...patch };
    await this.db
      .prepare(
        "UPDATE accounts SET name = ?, password_hash = ?, access_ends_at = ?, status = ? WHERE id = ?",
      )
      .bind(next.name, next.passwordHash, next.accessEndsAt, next.status, id)
      .run();
    return this.getAccountById(id);
  }
  async recordPurchase(p) {
    await this.db
      .prepare(
        "INSERT OR IGNORE INTO purchases (order_id, account_id, product_id, approved_at) VALUES (?, ?, ?, ?)",
      )
      .bind(p.orderId, p.accountId, p.productId, p.approvedAt)
      .run();
  }
  async getPurchase(orderId) {
    const row = await this.db
      .prepare("SELECT * FROM purchases WHERE order_id = ?")
      .bind(orderId)
      .first();
    return row ? { orderId: row.order_id, accountId: row.account_id } : null;
  }
  async getWebhookEvent(orderId, eventType) {
    return this.db
      .prepare("SELECT order_id FROM webhook_events WHERE order_id = ? AND event_type = ?")
      .bind(orderId, eventType)
      .first();
  }
  async recordWebhookEvent(orderId, eventType, at) {
    await this.db
      .prepare(
        "INSERT OR IGNORE INTO webhook_events (order_id, event_type, received_at) VALUES (?, ?, ?)",
      )
      .bind(orderId, eventType, at)
      .run();
  }
  async createAuthToken(t) {
    await this.db
      .prepare(
        "INSERT INTO auth_tokens (token_hash, account_id, purpose, expires_at, used_at, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      )
      .bind(t.tokenHash, t.accountId, t.purpose, t.expiresAt, t.usedAt, t.createdAt)
      .run();
  }
  async getAuthToken(tokenHash) {
    const row = await this.db
      .prepare("SELECT * FROM auth_tokens WHERE token_hash = ?")
      .bind(tokenHash)
      .first();
    return row
      ? {
          tokenHash: row.token_hash,
          accountId: row.account_id,
          purpose: row.purpose,
          expiresAt: row.expires_at,
          usedAt: row.used_at,
        }
      : null;
  }
  async markTokenUsed(tokenHash, usedAt) {
    await this.db
      .prepare("UPDATE auth_tokens SET used_at = ? WHERE token_hash = ?")
      .bind(usedAt, tokenHash)
      .run();
  }
  async invalidateTokensForAccount(accountId, at) {
    await this.db
      .prepare("UPDATE auth_tokens SET used_at = ? WHERE account_id = ? AND used_at IS NULL")
      .bind(at, accountId)
      .run();
  }
  async createSession(s) {
    await this.db
      .prepare(
        "INSERT INTO sessions (token_hash, account_id, expires_at, created_at) VALUES (?, ?, ?, ?)",
      )
      .bind(s.tokenHash, s.accountId, s.expiresAt, s.createdAt)
      .run();
  }
  async getSession(tokenHash) {
    const row = await this.db
      .prepare("SELECT * FROM sessions WHERE token_hash = ?")
      .bind(tokenHash)
      .first();
    return row
      ? { tokenHash: row.token_hash, accountId: row.account_id, expiresAt: row.expires_at }
      : null;
  }
  async deleteSession(tokenHash) {
    await this.db.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
  }
  async deleteSessionsForAccount(accountId) {
    await this.db.prepare("DELETE FROM sessions WHERE account_id = ?").bind(accountId).run();
  }
  async getUserData(accountId, key) {
    const row = await this.db
      .prepare("SELECT value FROM user_data WHERE account_id = ? AND key = ?")
      .bind(accountId, key)
      .first();
    return row ? row.value : null;
  }
  async setUserData(accountId, key, value, at) {
    await this.db
      .prepare(
        "INSERT INTO user_data (account_id, key, value, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(account_id, key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
      )
      .bind(accountId, key, value, at)
      .run();
  }
  // Ferramenta: toda consulta filtra por account_id da sessão.
  async getPesquisa(accountId) {
    const row = await this.db.prepare("SELECT respostas FROM pesquisa WHERE account_id = ?").bind(accountId).first();
    return row ? { respostas: JSON.parse(row.respostas) } : null;
  }
  async savePesquisa(accountId, respostas, at) {
    await this.db.prepare(
      "INSERT INTO pesquisa (account_id, respostas, updated_at) VALUES (?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET respostas = excluded.respostas, updated_at = excluded.updated_at",
    ).bind(accountId, JSON.stringify(respostas), at).run();
  }
  async getPlanejamento(accountId) {
    const row = await this.db.prepare("SELECT opcoes, dias, trocas FROM planejamento WHERE account_id = ?").bind(accountId).first();
    return row ? { opcoes: JSON.parse(row.opcoes), dias: JSON.parse(row.dias), trocas: JSON.parse(row.trocas || "{}") } : null;
  }
  async savePlanejamento(accountId, p, at) {
    await this.db.prepare(
      "INSERT INTO planejamento (account_id, opcoes, dias, trocas, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(account_id) DO UPDATE SET opcoes = excluded.opcoes, dias = excluded.dias, trocas = excluded.trocas, updated_at = excluded.updated_at",
    ).bind(accountId, JSON.stringify(p.opcoes), JSON.stringify(p.dias), JSON.stringify(p.trocas || {}), at).run();
  }
  bancoRow(row) {
    return { id: row.id, texto: row.texto, criadaEm: row.criada_em, usadaEm: row.usada_em };
  }
  async listBanco(accountId) {
    const { results } = await this.db.prepare(
      "SELECT id, texto, criada_em, usada_em FROM banco_historias WHERE account_id = ? ORDER BY criada_em DESC",
    ).bind(accountId).all();
    return results.map((r) => this.bancoRow(r));
  }
  async addBanco(item) {
    await this.db.prepare(
      "INSERT INTO banco_historias (id, account_id, texto, criada_em, usada_em) VALUES (?, ?, ?, ?, ?)",
    ).bind(item.id, item.accountId, item.texto, item.criadaEm, item.usadaEm).run();
  }
  async updateBanco(accountId, id, texto) {
    const r = await this.db.prepare(
      "UPDATE banco_historias SET texto = ? WHERE account_id = ? AND id = ?",
    ).bind(texto, accountId, id).run();
    return r.meta.changes > 0;
  }
  async deleteBanco(accountId, id) {
    const r = await this.db.prepare(
      "DELETE FROM banco_historias WHERE account_id = ? AND id = ?",
    ).bind(accountId, id).run();
    return r.meta.changes > 0;
  }
  async marcarBancoUsada(accountId, id, at) {
    await this.db.prepare(
      "UPDATE banco_historias SET usada_em = ? WHERE account_id = ? AND id = ? AND usada_em IS NULL",
    ).bind(at, accountId, id).run();
  }
  conjuntoRow(row) {
    return {
      id: row.id, dia: row.dia, tipo: row.tipo, dataAlvo: row.data_alvo,
      criadaEm: row.criada_em, telas: JSON.parse(row.telas), criacao: JSON.parse(row.criacao),
    };
  }
  async listConjuntos(accountId) {
    const { results } = await this.db.prepare(
      "SELECT id, dia, tipo, data_alvo, criada_em, telas, criacao FROM conjuntos WHERE account_id = ? ORDER BY criada_em DESC",
    ).bind(accountId).all();
    return results.map((r) => this.conjuntoRow(r));
  }
  async addConjunto(c) {
    await this.db.prepare(
      "INSERT INTO conjuntos (id, account_id, dia, tipo, data_alvo, criada_em, telas, criacao) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    ).bind(c.id, c.accountId, c.dia, c.tipo, c.dataAlvo, c.criadaEm, JSON.stringify(c.telas), JSON.stringify(c.criacao)).run();
  }
  async updateConjuntoTelas(accountId, id, telas) {
    const r = await this.db.prepare(
      "UPDATE conjuntos SET telas = ? WHERE account_id = ? AND id = ?",
    ).bind(JSON.stringify(telas), accountId, id).run();
    return r.meta.changes > 0;
  }
  async deleteConjunto(accountId, id) {
    const r = await this.db.prepare(
      "DELETE FROM conjuntos WHERE account_id = ? AND id = ?",
    ).bind(accountId, id).run();
    return r.meta.changes > 0;
  }
  async getCriacaoDia(accountId, data) {
    return this.db.prepare(
      "SELECT conjunto_id FROM criacoes_dia WHERE account_id = ? AND data = ?",
    ).bind(accountId, data).first();
  }
  async reservarCriacaoDia(accountId, data, conjuntoId) {
    const r = await this.db.prepare(
      "INSERT OR IGNORE INTO criacoes_dia (account_id, data, conjunto_id) VALUES (?, ?, ?)",
    ).bind(accountId, data, conjuntoId).run();
    return r.meta.changes > 0;
  }
  async liberarCriacaoDia(accountId, data) {
    await this.db.prepare(
      "DELETE FROM criacoes_dia WHERE account_id = ? AND data = ?",
    ).bind(accountId, data).run();
  }
  async logEvent(accountId, type, at) {
    await this.db
      .prepare("INSERT INTO access_events (account_id, type, created_at) VALUES (?, ?, ?)")
      .bind(accountId, type, at)
      .run();
  }
  async lastEventAt(accountId, type) {
    const row = await this.db
      .prepare(
        "SELECT created_at FROM access_events WHERE account_id = ? AND type = ? ORDER BY created_at DESC LIMIT 1",
      )
      .bind(accountId, type)
      .first();
    return row ? row.created_at : null;
  }
}
