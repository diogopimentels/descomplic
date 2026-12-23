-- Ferramenta Descomplic dentro do login. Toda tabela nasce ligada à conta;
-- toda consulta filtra por account_id vindo da sessão.
CREATE TABLE pesquisa (
  account_id TEXT PRIMARY KEY REFERENCES accounts(id),
  respostas TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE planejamento (
  account_id TEXT PRIMARY KEY REFERENCES accounts(id),
  opcoes TEXT NOT NULL,
  dias TEXT NOT NULL,
  trocas TEXT NOT NULL DEFAULT '{}',
  updated_at TEXT NOT NULL
);

CREATE TABLE banco_historias (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id),
  texto TEXT NOT NULL,
  criada_em TEXT NOT NULL,
  usada_em TEXT
);
CREATE INDEX idx_banco_conta ON banco_historias(account_id, criada_em);

CREATE TABLE conjuntos (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id),
  dia TEXT NOT NULL,
  tipo TEXT NOT NULL,
  data_alvo TEXT NOT NULL,
  criada_em TEXT NOT NULL,
  telas TEXT NOT NULL,
  criacao TEXT NOT NULL
);
CREATE INDEX idx_conjuntos_conta ON conjuntos(account_id, criada_em);

-- Limite interno de 1 criação por dia, sem acumular. A chave primária
-- conta+data é a trava no banco, não só na tela.
CREATE TABLE criacoes_dia (
  account_id TEXT NOT NULL REFERENCES accounts(id),
  data TEXT NOT NULL,
  conjunto_id TEXT NOT NULL,
  PRIMARY KEY (account_id, data)
);
