// Loja em memória com a mesma interface da loja D1. Usada nos testes locais.
export class MemoryStore {
  constructor() {
    this.accounts = new Map();
    this.purchases = new Map();
    this.webhookEvents = new Set();
    this.tokens = new Map();
    this.sessions = new Map();
    this.userData = new Map();
    this.events = [];
    this.pesquisa = new Map();
    this.planejamento = new Map();
    this.banco = new Map();
    this.conjuntos = new Map();
    this.criacoesDia = new Map();
  }

  async getAccountByEmail(email) {
    return [...this.accounts.values()].find((a) => a.email === email) || null;
  }
  async getAccountById(id) {
    return this.accounts.get(id) || null;
  }
  async createAccount(account) {
    this.accounts.set(account.id, { ...account });
    return this.accounts.get(account.id);
  }
  async updateAccount(id, patch) {
    const account = { ...this.accounts.get(id), ...patch };
    this.accounts.set(id, account);
    return account;
  }
  async recordPurchase(purchase) {
    this.purchases.set(purchase.orderId, { ...purchase });
  }
  async getPurchase(orderId) {
    return this.purchases.get(orderId) || null;
  }
  async getWebhookEvent(orderId, eventType) {
    return this.webhookEvents.has(`${orderId}|${eventType}`) ? { orderId, eventType } : null;
  }
  async recordWebhookEvent(orderId, eventType) {
    this.webhookEvents.add(`${orderId}|${eventType}`);
  }
  async createAuthToken(record) {
    this.tokens.set(record.tokenHash, { ...record });
  }
  async getAuthToken(tokenHash) {
    return this.tokens.get(tokenHash) || null;
  }
  async markTokenUsed(tokenHash, usedAt) {
    const t = this.tokens.get(tokenHash);
    if (t) t.usedAt = usedAt;
  }
  async invalidateTokensForAccount(accountId, at) {
    for (const t of this.tokens.values()) {
      if (t.accountId === accountId && !t.usedAt) t.usedAt = at;
    }
  }
  async createSession(session) {
    this.sessions.set(session.tokenHash, { ...session });
  }
  async getSession(tokenHash) {
    return this.sessions.get(tokenHash) || null;
  }
  async deleteSession(tokenHash) {
    this.sessions.delete(tokenHash);
  }
  async deleteSessionsForAccount(accountId) {
    for (const [hash, s] of this.sessions) {
      if (s.accountId === accountId) this.sessions.delete(hash);
    }
  }
  async getUserData(accountId, key) {
    return this.userData.get(`${accountId}|${key}`) ?? null;
  }
  async setUserData(accountId, key, value) {
    this.userData.set(`${accountId}|${key}`, value);
  }
  async getPesquisa(accountId) { return this.pesquisa.get(accountId) || null; }
  async savePesquisa(accountId, respostas) { this.pesquisa.set(accountId, { respostas }); }
  async getPlanejamento(accountId) { return this.planejamento.get(accountId) || null; }
  async savePlanejamento(accountId, p) { this.planejamento.set(accountId, { ...p }); }
  async listBanco(accountId) {
    return [...this.banco.values()].filter((b) => b.accountId === accountId)
      .map(({ accountId: _a, ...rest }) => rest);
  }
  async addBanco(item) { this.banco.set(item.id, { ...item }); }
  async updateBanco(accountId, id, texto) {
    const b = this.banco.get(id);
    if (!b || b.accountId !== accountId) return false;
    b.texto = texto; return true;
  }
  async deleteBanco(accountId, id) {
    const b = this.banco.get(id);
    if (!b || b.accountId !== accountId) return false;
    return this.banco.delete(id);
  }
  async marcarBancoUsada(accountId, id, at) {
    const b = this.banco.get(id);
    if (b && b.accountId === accountId && !b.usadaEm) b.usadaEm = at;
  }
  async listConjuntos(accountId) {
    return [...this.conjuntos.values()].filter((c) => c.accountId === accountId)
      .map(({ accountId: _a, ...rest }) => rest);
  }
  async addConjunto(c) { this.conjuntos.set(c.id, { ...c }); }
  async updateConjuntoTelas(accountId, id, telas) {
    const c = this.conjuntos.get(id);
    if (!c || c.accountId !== accountId) return false;
    c.telas = telas; return true;
  }
  async deleteConjunto(accountId, id) {
    const c = this.conjuntos.get(id);
    if (!c || c.accountId !== accountId) return false;
    return this.conjuntos.delete(id);
  }
  async getCriacaoDia(accountId, data) {
    return this.criacoesDia.get(`${accountId}|${data}`) || null;
  }
  async reservarCriacaoDia(accountId, data, conjuntoId) {
    const k = `${accountId}|${data}`;
    if (this.criacoesDia.has(k)) return false;
    this.criacoesDia.set(k, { conjunto_id: conjuntoId });
    return true;
  }
  async liberarCriacaoDia(accountId, data) {
    this.criacoesDia.delete(`${accountId}|${data}`);
  }
  async logEvent(accountId, type, at) {
    this.events.push({ accountId, type, at });
  }
  async lastEventAt(accountId, type) {
    const found = this.events.filter((e) => e.accountId === accountId && e.type === type);
    return found.length ? found[found.length - 1].at : null;
  }
}
