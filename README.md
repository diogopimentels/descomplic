# Descomplic: sistema de acesso individual

Construído em 22/12/2026, decisão da Nelly: começar no plano grátis da Cloudflare.
Publicado em 22/12/2026 em app.nellypimentel.com.br, com a ferramenta dentro
do login: Pesquisa, objetivo e semana, criação por blocos, Banco de histórias,
modelos na prática e Minhas sequências, tudo separado por conta no D1.

## O que tem aqui

- `src/worker.js`: telas de entrada, criar senha, esqueci a senha, período
  terminado e a área da compradora, na identidade do Descomplic (bordô, creme,
  branco e grafite, sem verde). Textos do documento de 22/12/2026.
- `src/core.js`: regra do acesso. Conta individual pelo email da compra, login
  com senha criada pela compradora, link de primeiro acesso de uso único
  valendo 7 dias, esqueci a senha com link de 1 hora, prazo de 12 meses da
  aprovação, segunda compra soma 12 meses ao que resta, reembolso e chargeback
  encerram o acesso na hora derrubando sessões e links.
- Webhook da Kiwify em `POST /webhooks/kiwify`: valida a assinatura HMAC-SHA1
  com o token, só compra aprovada e paga cria acesso, e o mesmo evento
  reenviado não cria conta duas vezes (idempotência por order_id + tipo).
- Reenvio do email de acesso em `POST /reenviar-acesso`, publicado em
  23/12/2026 às 9h46, depois da verificação do domínio no Resend às 9h43, e
  disparado para Ana Paula e Smity Soares às 9h47 do mesmo dia, com evento
  `email_acesso_enviado` registrado no D1 para as duas: rota escondida,
  sem tela nova, o suporte dispara com o email da compradora e ela recebe um
  link de acesso novo, sem prazo e sem uso único, igual ao da compra. Conta
  sem acesso ativo não recebe nada, a resposta é sempre a mesma e, depois de
  um envio que deu certo, espera 10 minutos para reenviar de novo.
- `src/mailer.js`: email de acesso e de redefinição via Resend, plano grátis,
  remetente acesso@descomplic.nellypimentel.com.br. Sem menção à Kiwify e sem
  número de WhatsApp escrito. O botão de WhatsApp só aparece se a variável
  WHATSAPP_URL estiver configurada, e só como link. Em 23/12/2026 às 9h57,
  a pedido da Nelly depois de ler o email, foi publicado só este ajuste no
  email de acesso: saiu a frase mandando conferir spam e promoções e entrou
  "Se tiver alguma dúvida, me chama no WhatsApp", com link direto de suporte
  no próprio email quando WHATSAPP_URL está configurado e sem link quebrado
  quando não está. Email de redefinição e tela de esqueci a senha intactos,
  nenhum email disparado neste ajuste e tela de entrar conferida idêntica
  em produção.
- `src/d1-store.js` e `migrations/`: banco D1 no plano grátis. Todo dado da
  compradora nasce ligado à conta dela e toda consulta filtra por account_id
  no servidor. A conta vem sempre da sessão, nunca do endereço.
- `test/`: 9 testes locais, todos passando com `npm test`: compra aprovada
  cria conta e email, webhook duplicado não duplica, assinatura errada é
  recusada, compra não paga não cria acesso, reembolso e chargeback encerram,
  duas compradoras não enxergam dado uma da outra, prazo vencido bloqueia e
  esqueci a senha troca a senha.

Segredos só por variável de ambiente: KIWIFY_WEBHOOK_TOKEN, RESEND_API_KEY e
WHATSAPP_URL. Nenhum segredo está no código.

## Passo a passo para publicar, nas contas da Nelly

1. **Cloudflare que ela já tem** (a mesma da página de vendas), plano grátis:
   criar o banco D1 chamado `descomplic` e colar o database_id dele no
   `wrangler.toml`, onde está PREENCHER_DEPOIS_DE_CRIAR_O_D1.
2. Rodar a migração do banco e publicar o Worker:
   `wrangler d1 migrations apply descomplic --remote` e `wrangler deploy`.
3. **Endereço da ferramenta**: ligar o domínio
   app.nellypimentel.com.br a este Worker, na mesma conta
   Cloudflare. A página de vendas continua onde está.
4. **Conta Resend grátis** no nome dela: cadastrar o domínio
   descomplic.nellypimentel.com.br, colar na Cloudflare os registros de
   autenticação que o Resend mostrar, e gerar a chave de envio. Remetente:
   acesso@descomplic.nellypimentel.com.br.
5. **Segredos no Worker**, um por vez, sem colar em chat nem em arquivo:
   `wrangler secret put KIWIFY_WEBHOOK_TOKEN`,
   `wrangler secret put RESEND_API_KEY`,
   `wrangler secret put WHATSAPP_URL`.
6. **Webhook na Kiwify**: em Apps, Webhooks, Criar Webhook, produto
   Descomplic seus stories, eventos de compra aprovada, compra reembolsada e
   chargeback, endereço https://app.nellypimentel.com.br/webhooks/kiwify
   e um token longo e aleatório, o mesmo do passo 5. Depois usar o
   **Testar Webhook** e conferir nos logs que o sistema respondeu 200. É esse
   teste que confirma os nomes exatos dos campos do payload na conta dela.
7. **Compra de teste real**, combinada antes: comprar com email de teste,
   conferir os emails que chegam e a ordem, criar a senha pelo link, entrar,
   sair e entrar de novo, testar o esqueci a senha, e pedir o reembolso para
   conferir o corte do acesso. Só depois liberar para compradoras de verdade.

## Limites do plano grátis, para ela saber

Workers Free aguenta 100 mil pedidos por dia e o Resend Free manda até 100
emails por dia. Para o começo sobra. Se um dia passar disso, o passo seguinte
é o Workers Paid de US$ 5/mês, decisão dela na época, nada automático.

## Ferramenta dentro do login (22/12/2026)

- `src/ferramenta.js`: Pesquisa de 10 perguntas, objetivo até 3 de 5, semana
  com a distribuição aprovada e alternância entre semanas, mudar sequência do
  dia, perguntas comuns mais complementares, geração por blocos obrigatórios,
  Banco livre com já usadas no fim. A regra de criação vigente está na
  seção "Semana pronta" abaixo.
- `src/modelos.js`: 28 sequências extraídas literalmente do documento de
  sequências modelo, 10 áreas, biomédica esteta, consultora de imagem e
  tatuadora em breve sem texto. Modelos são para ver, sem copiar.
- `src/app.js`: tela da compradora, mobile primeiro, paleta do Descomplic,
  sem verde, sem laranja, sem rodapé de protótipo.
- `migrations/0002_ferramenta.sql`: pesquisa, planejamento, banco_historias,
  conjuntos e criacoes_dia, tudo com account_id da sessão.
- Testes: 16 no total com `npm test`, acesso e ferramenta, incluindo
  separação entre duas compradoras e limite do dia.
- Conferido local de ponta a ponta em tela de celular com conta de teste:
  entrar, Pesquisa, objetivo, semana, Banco, criar, copiar, editar, modelos.
  No ar, a tela de entrar responde; o fluxo logado no domínio precisa da
  conferência final da Nelly ou da compra de teste, porque a rede desta
  máquina não alcança o domínio com sessão.

## Grade visual da semana (23/12/2026)

Publicada em 23/12/2026 às 11h54 BRT, versão
`a43a6a3e-20ae-4c34-ba1b-57d76e3d617c`, com aprovação da Nelly na imagem
de celular. Desenho aprovado: acima da lista de cartões, título
"Meu planejamento semanal" e grade compacta de 3 colunas para bater o
olho e ver a semana. Cada dia é um cartão baixo e cheio, cabeçalho
alternando bege e marsala claro com dia e data, estrutura grande e
inteira no centro, status HOJE, CRIADA ou CRIAR, hoje com borda
marsala mais grossa. O objetivo do mês fecha a grade como cartão
marsala, ocupando 2 casas com 7 dias e a fileira inteira com 5 ou 3
dias. Sem planejamento montado, a grade não aparece. Tocar no dia
desce até o cartão dele na lista, que continua intacta e é onde a
compradora cria, muda a sequência e vê as abas Modelo na prática e
Minha sequência pronta.

Variantes rejeitadas por ela e removidas do código antes de publicar:
tabela de 7 colunas com palavras picotadas, estrutura na vertical,
tabela rolando de lado e 4 dias em cima com 3 embaixo. Nenhuma chave
de variante ficou no código publicado, só a grade visual.

Testes depois da limpeza: 41 de 41. Produção conferida: raiz, entrar
e saúde respondendo 200, tela de entrar byte a byte igual à de antes
do deploy. Nenhum dado alterado e nenhum email disparado.

## Semana pronta (23/12/2026)

Aprovado pela Nelly e publicado em 23/12/2026 às 11h59 BRT, versão
`1d0ea2b3-c8e9-4609-ab3c-0dee73c06a7a`. A compradora pode deixar a
semana pronta: criar no mesmo dia de calendário as sequências de todos
os dias planejados do cronograma atual. O limite é 1 sequência por dia
planejado, por data alvo. Dia que já tem sequência não cria outra por
cima; excluir libera recriar para o mesmo dia. Só cria nos dias do
cronograma atual, nada fora dele. A trava antiga de 1 criação por dia
de calendário saiu; a tabela `criacoes_dia` ficou no banco sem uso
novo e sem migração destrutiva. A conta de produtora continua sem
trava para testar. O sininho olha a sequência com data alvo de hoje.
Texto da seção da semana: "Toca num dia pra criar a sequência dele,
hoje ou deixar a semana pronta." Nenhum texto para a compradora fala
de limite ou trava.

Testes: 42 de 42, incluindo hoje e amanhã no mesmo dia, os 7 dias de
uma vez, não duplicar nem sobrescrever a mesma data alvo, excluir e
recriar, recusar dia fora do cronograma, produtora sem trava e texto
novo presente com o antigo ausente. Escopo desde o deploy das 11h54:
só `src/ferramenta.js`, `src/app.js` e os testes deles. Produção
conferida: raiz, entrar e saúde respondendo 200, tela de entrar byte
a byte igual à de antes do deploy. Nenhum dado alterado, nenhuma
sequência criada e nenhum email disparado.

## Editar na lista da semana (23/12/2026)

Aprovado pela Nelly e publicado em 23/12/2026 às 12h20 BRT, versão
`970a4309-bf52-4c6d-b44c-d66722dfb75d`. Na aba Minha sequência
pronta do cartão do dia, na lista da semana, cada tela ganhou Editar
o texto ao lado de Copiar o texto dessa tela, igual à tela da
sequência em Sequências prontas. Editar abre o campo com o texto
atual, Salvar a edição grava pela mesma rota PUT de conjuntos e ela
continua na lista, vendo o texto novo. O estado de edição guarda
conjunto e tela clicados (`vista.edicao`), sem reusar
`vista.editando`, que é da Pesquisa, então com vários dias criados
salva no conjunto certo do cartão clicado. A aba Modelo na prática
continua sem copiar e sem editar em nenhum lugar.

Testes: 43 de 43, incluindo editar pela lista com dois dias criados
salvando no conjunto certo sem tocar no outro, modelo sem copiar nem
editar, e edição em Sequências prontas continuando funcionando.
Escopo desde o deploy das 11h59: só `src/app.js` e
`test/app.test.js`. Produção conferida: raiz, entrar e saúde
respondendo 200, tela de entrar byte a byte igual à de antes do
deploy. Nenhum dado alterado, nenhuma sequência criada e nenhum
email disparado.

## Apoio da pergunta 1 de venda (23/12/2026)

A Nelly apontou que o apoio da pergunta 1 de venda, "O que aconteceu
na sua rotina que você quer contar?", fechava o assunto em desabafo.
Texto trocado pelo ditado por ela, palavra por palavra, com o ajuste
dela de acrescentar feedback na lista: "Pode ser algo da rotina, uma
dúvida que você recebe, um desabafo, um feedback, um resultado, um
bastidor do atendimento ou algo que você percebeu trabalhando. Conta
o que aconteceu, do seu jeito. Conta com detalhes, como se estivesse
falando com uma pessoa, numa conversa informal. Quanto mais detalhe
você der, mais a sequência sai com o seu tempero."

Publicado em dois deploys manuais seguidos em 23/12/2026: o primeiro
às 12h40 BRT, versão `3c982280-8e01-49ad-a54e-a752c5addafd`, ainda sem
a palavra feedback, e o segundo também às 12h40 BRT, versão
`b2fa5ad5-415a-4bc0-9ef7-1de489107866`, já com o texto final acima.
Pergunta, resposta base da Nelly e todas as outras perguntas e apoios
ficaram iguais.

Testes: 44 de 44, incluindo o apoio novo exato e o antigo ausente.
Escopo desde o deploy das 12h20: só `src/ferramenta.js` e
`test/ferramenta.test.js`. Produção conferida: raiz, entrar e saúde
respondendo 200, tela de entrar byte a byte igual à de antes dos
deploys. Nenhum dado alterado, nenhuma sequência criada e nenhum
email disparado.
