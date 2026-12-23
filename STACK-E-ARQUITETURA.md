# Descomplic: stack e arquitetura

Documento técnico, atualizado em 23/12/2026. Descreve como o projeto está
montado hoje. O contexto de negócio está em `CONTEXTO-DO-NEGOCIO.md`.

## Visão geral

O Descomplic é um aplicativo web pequeno, sem framework e sem etapa de
build. Um único Cloudflare Worker serve as telas, a API interna e o webhook
de compra. Os dados ficam num banco Cloudflare D1, que é SQLite gerenciado.
A venda acontece fora, na Kiwify, e o email de acesso sai pelo Resend.

```text
Compradora
  -> página de vendas (Cloudflare Pages, projeto separado deste repositório)
  -> checkout da Kiwify
  -> webhook da Kiwify avisa o Worker
  -> Worker cria a conta no D1 e pede o email de acesso ao Resend
  -> compradora cria a senha pelo link do email
  -> entra em app.nellypimentel.com.br e usa a ferramenta
```

A página de vendas não mora neste repositório. Ela é um projeto separado no
Cloudflare Pages, no endereço descomplic.nellypimentel.com.br. Este
repositório é só a ferramenta com login, em app.nellypimentel.com.br.

## Stack

- **Runtime**: Cloudflare Workers, plano grátis, com domínio próprio
  app.nellypimentel.com.br ligado ao Worker `descomplic-acesso`.
- **Linguagem**: JavaScript puro, módulos ES, sem TypeScript e sem
  dependências de produção. O `package.json` não tem biblioteca nenhuma,
  só scripts.
- **Frontend**: HTML, CSS e JavaScript gerados no servidor, dentro do
  próprio código. Não há React, não há bundler, não há build. A tela é
  pensada para celular primeiro.
- **Banco de dados**: Cloudflare D1, banco chamado `descomplic`, acessado
  pelo binding `DB` configurado no `wrangler.toml`. Migrações SQL versionadas
  na pasta `migrations/`.
- **Email transacional**: Resend, plano grátis, remetente
  acesso@descomplic.nellypimentel.com.br, com domínio autenticado por DNS na
  Cloudflare, DKIM e SPF verificados em 23/12/2026.
- **Pagamentos e venda**: Kiwify. Ela vende, aprova a compra e avisa o
  sistema por webhook. O acesso da compradora é individual e fora da Kiwify.
- **Testes**: test runner nativo do Node, `node --test`, na pasta `test/`.
  Em 23/12/2026 são 47 testes passando.
- **Deploy**: Wrangler, manual. Sem CI/CD, sem GitHub Actions e sem deploy
  automático a partir deste repositório. Salvar alteração aqui não muda
  produção. Publicar é rodar o deploy no Cloudflare, só com a aprovação da
  Nelly.

Não há IA externa na geração das sequências. A montagem é regra de negócio
em código, a partir das respostas da compradora e dos blocos obrigatórios de
cada estrutura. Isso mantém o custo de operação no plano grátis e o texto sem
cara de IA.

## Mapa dos arquivos

- `src/worker.js`: entrada do Worker. Rotas públicas de entrar, criar senha,
  esqueci a senha e sair, a rota de saúde, o webhook da Kiwify e a ligação
  com a área logada.
- `src/app.js`: a tela da compradora logada, gerada no servidor, na
  identidade visual do Descomplic.
- `src/core.js`: regra de acesso. Conta individual pelo email da compra,
  senha criada pela compradora, link de primeiro acesso de uso único valendo
  7 dias, redefinição de senha com link de 1 hora, prazo de 12 meses a partir
  da aprovação, segunda compra somando 12 meses ao que resta, e reembolso ou
  chargeback encerrando o acesso na hora, derrubando sessões e links.
- `src/ferramenta.js`: a ferramenta em si. Pesquisa de 10 perguntas, objetivo
  do mês, cronograma da semana, troca de estrutura do dia, perguntas de
  criação por estrutura, geração da sequência por blocos, Banco de histórias
  e o limite de 1 sequência por dia planejado, com a semana podendo ficar pronta numa sentada só.
- `src/estruturas.js`: as sequências modelo das 4 estruturas, ditadas pela
  Nelly, que servem de base para as perguntas e para a geração.
- `src/modelos.js`: os modelos da aba de prática, por área e estrutura.
  Modelo é para ver, sem botão de copiar.
- `src/d1-store.js`: acesso ao banco D1 em produção.
- `src/memory-store.js`: o mesmo acesso em memória, usado nos testes.
- `src/mailer.js`: envio dos emails de acesso e de redefinição pelo Resend.
- `migrations/0001_acesso.sql`: tabelas de contas, compras, eventos de
  webhook, tokens de acesso, sessões, dados da usuária e eventos de acesso.
- `migrations/0002_ferramenta.sql`: tabelas da Pesquisa, do planejamento, do
  Banco de histórias, dos conjuntos de sequências e das criações do dia.
- `test/`: testes de acesso, da tela e da ferramenta, incluindo separação de
  dados entre duas compradoras e o limite do dia.
- `wrangler.toml`: nome do Worker, domínio, binding do D1 e variáveis
  públicas. Nenhum segredo neste arquivo.

## Rotas principais

- `/entrar`, `/criar-senha`, `/esqueci-senha`, `/sair`: acesso da compradora.
- `/app`: área logada da ferramenta.
- `/saude`: conferência simples de que o Worker está respondendo.
- `/webhooks/kiwify`: recebe os avisos de compra aprovada, reembolso e
  chargeback da Kiwify.
- `/api/ferramenta/...`: chamadas internas da tela logada, estado, Pesquisa,
  objetivo, criação, troca de estrutura, Banco de histórias e conjuntos.

## Como o acesso funciona

1. A compradora paga na Kiwify.
2. A Kiwify chama `POST /webhooks/kiwify`. O Worker valida a assinatura
   HMAC-SHA1 com o token do webhook. Assinatura errada é recusada.
3. Só compra aprovada e paga cria acesso. O mesmo evento reenviado não cria
   conta duas vezes, a idempotência é por pedido e tipo de evento.
4. A conta nasce ligada ao email da compra, com 12 meses de acesso. O Worker
   pede ao Resend o email com o link de uso único para ela criar a senha.
5. Depois disso ela entra com email e senha. A sessão identifica a conta no
   servidor, e toda consulta ao banco filtra pelo `account_id` da sessão.
   A conta nunca vem do endereço, então uma compradora não enxerga dado da
   outra.
6. Reembolso e chargeback encerram o acesso na hora. Prazo vencido bloqueia
   a entrada e mostra a tela de período terminado.

## Segredos e variáveis

Segredo nenhum fica no código nem neste repositório. No Cloudflare, como
segredo do Worker, ficam:

- `KIWIFY_WEBHOOK_TOKEN`: token que valida o webhook da Kiwify.
- `RESEND_API_KEY`: chave de envio de email do Resend.
- `WHATSAPP_URL`: link do botão de WhatsApp de suporte e consultoria. O
  número nunca aparece escrito na tela.

Variáveis públicas no `wrangler.toml`: `APP_URL` e `EMAIL_FROM`. O arquivo
`.dev.vars.example` mostra os nomes para teste local, com valores vazios. O
arquivo `.dev.vars` de verdade é ignorado pelo Git, junto com `node_modules/`
e `.wrangler/`.

## Comandos do dia a dia

```text
npm test          roda os testes locais
npm run dev       sobe o Worker local com o Wrangler
npm run deploy    publica no Cloudflare, passo manual e com aprovação
```

Migração de banco em produção, quando houver migração nova:

```text
wrangler d1 migrations apply descomplic --remote
```

## Limites e decisões de custo

O projeto começou no plano grátis da Cloudflare por decisão da Nelly, para
validar antes de investir. Workers e D1 no plano grátis e Resend no plano
grátis seguram o começo. Se um dia o volume passar do plano grátis, subir de
plano é decisão dela na época, nada é automático.

Decisões que seguram essa arquitetura:

- Sem framework e sem build, para o projeto continuar simples de manter e
  rápido de publicar.
- Sem IA externa gerando texto, para não ter custo por criação e para a
  sequência não sair com cara de IA.
- Acesso individual fora da Kiwify, para cada compradora ter Pesquisa, Banco
  e sequências separados, sem depender da área de membros da plataforma de
  venda.
- Repositório é cópia e histórico do código, não é gatilho de publicação.
  Produção só muda com deploy manual aprovado.
