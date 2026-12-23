import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { appPage } from "../src/app.js";
import { ESTRUTURAS_MODELO } from "../src/estruturas.js";

test("sininho de notificação e botões de WhatsApp sem número na tela", async () => {
  const res = appPage({ WHATSAPP_URL: "https://example.com/whatsapp" }, { name: "Teste" });
  const html = await res.text();
  assert.match(html, /id="sininho"/);
  assert.match(html, /A sequência de hoje já está pronta/);
  assert.match(html, /Ela está salva aqui para você copiar quando for postar\./);
  assert.doesNotMatch(html, /Amanhã você cria a próxima/);
  assert.match(html, /c\.dataAlvo === S\.hoje/);
  assert.match(html, /Ver a sequência de hoje/);
  assert.match(html, /Toca num dia pra criar a sequência dele, hoje ou deixar a semana pronta\./);
  assert.doesNotMatch(html, /Toca no dia para criar, hoje ou antes\./);
  assert.match(html, /Falar no WhatsApp/);
  assert.match(html, /Quero saber sobre a consultoria/);
  assert.doesNotMatch(html, /wa\.me\/\d/);
});

test("principal com banners que abrem páginas separadas, orientações e modelos", async () => {
  const res = appPage({}, { name: "Nelly Pimentel" });
  const html = await res.text();
  assert.match(html, /"nome":"Nelly"/);
  assert.match(html, /vista = \{ nome: "site", aba: "comecar", passo: 0, respostas: \{\}, opcoes: \[\], dias: \[\] \};/);
  assert.doesNotMatch(html, /else if \(!S\.objetivo\) vista = \{ nome: "site", aba: "objetivo"/);
  assert.doesNotMatch(html, /data-aba="objetivo"/);
  assert.match(html, /const abaComecar = inicioHtml\(\) \+ pesquisaHtml\(\) \+ bannersHtml\(\) \+ extras;/);
  assert.match(html, /objetivo: abaObjetivo/);
  for (const pagina of ["objetivo", "pratica", "banco"]) {
    assert.ok(html.includes('"' + pagina + '",') || html.includes(pagina), pagina);
  }
  assert.match(html, /class="banner-pagina /);
  assert.match(html, /data-pagina=/);
  for (const aba of ["comecar", "minhas", "pratica", "banco"]) {
    assert.ok(html.includes('data-aba="' + aba + '"'), aba);
    assert.ok(html.includes("abrirAba('" + aba + "')"), aba);
  }
  // Banner original fica no header, fora do main que troca de aba
  assert.ok(html.indexOf('class="abertura"') < html.indexOf('<main id="main">'));
  // Página prática abre no topo próprio, sem repetir o hero da principal
  assert.match(html, /document\.body\.classList\.toggle\("pagina-pratica", vista\.nome === "site" && vista\.aba === "pratica"\);/);
  assert.match(html, /body\.pagina-pratica \.abertura \{ display:none; \}/);
  assert.match(html, /body\.inicio\.pagina-pratica main > section#pratica, body\.inicio\.pagina-pratica main > section#minhas \{ max-width:1032px; margin-top:46px; \}/);
  assert.match(html, /function abrirAba\(aba\)/);
  assert.match(html, /semana: "objetivo", pratica: "pratica", banco: "banco", minhas: "minhas"/);
  assert.match(html, /Descomplic · Passo a passo/);
  assert.match(html, /4 estruturas\. Stories infinitos\./);
  assert.match(html, /Porque sequência pronta qualquer IA te entrega\. Aqui você vai aprender a pegar qualquer assunto da rotina e transformar em gancho e narrativa para os stories\. Só 4 modelos de estruturas\. E conteúdo infinito\./);
  assert.match(html, /Que bom te ver aqui/);
  for (const texto of [
    "Antes de começar", "Sequências da semana", "Objetivo e semana", "Como funciona",
    "Você responde uma vez sobre o seu negócio e as suas clientes.",
    "Fica em destaque, à vista o mês inteiro.",
    "Em quais dias da semana você consegue postar.",
    "Cada dia ganha uma estrutura. Você pode trocar quando quiser.",
    "Você conta a história e sai com a sequência pronta pra copiar e colar.",
    "Começar a Pesquisa",
  ]) assert.ok(html.includes(texto), texto);
  assert.doesNotMatch(html, /Duas trilhas/);
  for (const texto of [
    "Descomplicando os stories na prática", "Veja o método sendo aplicado em diferentes áreas",
    "Aqui é pra você ir além", "Banco de histórias", "O seu bloco de notas",
    "Sequências prontas", "Minhas sequências", "Objetivo do mês", "A semana",
    "Assunto: cozinha integrada", "Em vez de postar só",
  ]) assert.ok(html.includes(texto), texto);
  const base = html.indexOf("function bannersHtml");
  assert.ok(base > html.indexOf("function inicioHtml"));
  assert.ok(html.indexOf("function pesquisaHtml") > base);
  assert.doesNotMatch(html, /class="instrucao"|Coloca a enquete direto no Instagram|Coloca a caixinha de perguntas direto no Instagram|orientação entre chaves|A instrução fica aqui embaixo/);
  assert.match(html, /Array\.isArray\(t\.enquete\)/);
  assert.match(html, /function voltarPesquisa\(\)/);
});

test("saudação sem nome quando a conta não tem nome", async () => {
  const html = await appPage({}, {}).text();
  assert.match(html, /"nome":""/);
  assert.match(html, /const nome = D\.nome \? ", " \+ esc\(D\.nome\) : ""/);
});

test("sem WHATSAPP_URL os botões ficam aguardando a variável", async () => {
  const res = appPage({}, { name: "Teste" });
  const html = await res.text();
  assert.match(html, /whatsapp":""/);
  assert.match(html, /id="sininho"/);
  // Emojis dos banners do protótipo original e consultoria visível na principal
  assert.match(html, /🎯 Objetivo do mês/);
  assert.match(html, /✨ Na prática/);
  assert.match(html, /📓 Banco de histórias/);
  assert.match(html, /Precisa de ajuda\?/);
  assert.match(html, /Falar no WhatsApp/);
  assert.match(html, /Quero saber sobre a consultoria/);
  assert.doesNotMatch(html, /wa\.me\/\d/);
  // Principal sem verde: suporte bordô, consultoria marsala/creme/bordô, hover idem
  assert.doesNotMatch(html, /#0f3d3a/i);
  assert.match(html, /\.suporte a \{[^}]*background:#6c151e; color:#ffffff;/);
  assert.match(html, /\.suporte a:hover[^}]*background:#2b2b2b; color:#ffffff;/);
  assert.match(html, /\.consultoria \{ background:#6c151e; color:#f5dabf;/);
  assert.match(html, /\.consultoria a \{[^}]*background:#f5dabf; color:#6c151e;/);
  assert.match(html, /\.consultoria a:hover[^}]*background:#ffffff; color:#6c151e;/);
  // Banner da prática em creme, sem branco chapado, texto bordô e grafite
  assert.match(html, /\.banner-pagina\.pratica \{ background:#f5dabf; border-color:#e4c39a; color:#2b2b2b; \}/);
  assert.match(html, /\.banner-pagina\.pratica \.selo, \.banner-pagina\.pratica h3,\s*\.banner-pagina\.pratica \.abrir \{ color:#6c151e; \}/);
  assert.match(html, /\.banner-pagina\.pratica p \{ color:#2b2b2b; \}/);
  assert.match(html, /\.banner-pagina\.objetivo \{ background:#6c151e;/);
  // Banner do Banco em marsala, texto creme e branco
  assert.match(html, /\.banner-pagina\.banco \{ background:#6c151e; border-color:#6c151e; color:#ffffff; \}/);
  assert.match(html, /\.banner-pagina\.banco \.selo \{ color:#f5dabf; \}/);
  assert.match(html, /\.banner-pagina\.banco p \{ color:#f7e8d8; \}/);
  assert.match(html, /\.banner-pagina\.banco \.abrir \{ color:#f5dabf; \}/);
});

test("4 sequências modelo das estruturas na aba Sequências prontas", async () => {
  assert.equal(ESTRUTURAS_MODELO.venda.telas.length, 6);
  assert.equal(ESTRUTURAS_MODELO.posicionamento.telas.length, 6);
  assert.equal(ESTRUTURAS_MODELO.relacionamento.telas.length, 3);
  assert.equal(ESTRUTURAS_MODELO.identificacao.telas.length, 7);
  assert.match(ESTRUTURAS_MODELO.identificacao.telas[3].texto, /^Não é\. O problema nunca foi a rotina/);
  assert.doesNotMatch(ESTRUTURAS_MODELO.identificacao.telas[3].texto, /Criaram tantas regras/);
  assert.match(ESTRUTURAS_MODELO.identificacao.telas[4].texto, /^Criaram tantas regras/);
  assert.equal(ESTRUTURAS_MODELO.venda.telas[4].texto,
    "Você também trava na hora de criar stories?");
  assert.deepEqual(ESTRUTURAS_MODELO.venda.telas[4].enquete, ["Travo", "Comigo tá resolvido"]);
  assert.deepEqual(ESTRUTURAS_MODELO.posicionamento.telas[5].enquete, ["Concordo", "Penso diferente"]);
  assert.deepEqual(ESTRUTURAS_MODELO.relacionamento.telas[0].enquete, ["Sim", "Posto tudo"]);
  assert.equal(ESTRUTURAS_MODELO.relacionamento.telas[2].caixinha, true);
  const html = await appPage({}, { name: "Nelly" }).text();
  for (const texto of [
    "As 4 estruturas", 'id="estruturas-corpo"', "function desenharEstruturas()",
    "garantir seu acesso ao Descomplic", "Eu jamais criaria uma ferramenta",
    "Enquanto eu tomo meu cafezinho bora papear?",
    "eu sempre fico perdida e nunca sei o que postar nos stories",
  ]) assert.ok(html.includes(texto), texto);
  // Caixinha igual ao print da Nelly: cartão branco, foto circular
  // sobrepondo o topo, título Consultoria gratuita e campo cinza.
  assert.match(html, /\.caixinha \{ position:relative; align-self:center; width:92%; background:#ffffff;[^}]*border-radius:18px;/);
  assert.match(html, /\.caixinha-foto \{ position:absolute; top:-24px; left:50%;[^}]*border-radius:50%;/);
  assert.match(html, /\.caixinha-campo \{ background:#e7e7e7; border-radius:12px;/);
  assert.ok(html.includes("Consultoria gratuita"));
  assert.ok(html.includes("Digite algo..."));
  assert.ok(!html.includes("Faça uma pergunta"));
  assert.ok(!html.includes("caixinha-enviar"));
  assert.doesNotMatch(html, />Caixinha de perguntas<small>/);
});

test("modelo não tem copiar, só a sequência criada da compradora", async () => {
  const html = await appPage({}, { name: "Nelly" }).text();
  const trecho = (inicio, fim) => html.slice(html.indexOf(inicio), html.indexOf(fim));
  const pratica = trecho("function desenharPratica()", "function desenharEstruturas()");
  const estruturas = trecho("function desenharEstruturas()", "function storyHtml");
  const criada = trecho("function acoesTelaCriada(", "async function copiarTela(");
  for (const modelo of [pratica, estruturas]) {
    // Todas as telas uma ao lado da outra, sem Anterior/Próxima e sem copiar
    assert.match(modelo, /telasLadoHtml\(seq\.telas,/);
    assert.doesNotMatch(modelo, /Anterior|Próxima/);
    assert.doesNotMatch(modelo, /copiarTela|Copiar o texto dessa tela/);
  }
  assert.match(criada, /telasLadoHtml\(c\.telas, c\.tipo, acoesTelaCriada\(c, true\)\)/);
  assert.doesNotMatch(criada, /Anterior|Próxima/);
  assert.match(criada, /onclick="copiarTela\(this\.dataset\.id,Number\(this\.dataset\.tela\)\)">Copiar o texto dessa tela/);
  assert.equal((html.match(/Copiar o texto dessa tela/g) || []).length, 1);
  // Padrão de todos os modelos: telas menores lado a lado rolando,
  // marsala e bege intercalados, texto no centro sem picotar.
  assert.match(html, /\.telas-lado \{ display:flex; gap:10px; overflow-x:auto;/);
  assert.match(html, /\.tela-item \{ flex:0 0 min\(39vw, 150px\); width:min\(39vw, 150px\); min-width:0;/);
  assert.match(html, /\.tela-item \.story \{ box-sizing:border-box; width:100%; height:min\(69\.5vw, 267px\); min-height:0; max-height:267px;/);
  assert.match(html, /\.telas-lado \.story-conteudo, \.telas-lado \.story \.texto \{ min-height:0; \}/);
  assert.match(html, /\.dia-card \.tela-item \{ flex-basis:min\(35vw, 132px\); width:min\(35vw, 132px\); \}/);
  assert.match(html, /\.dia-card \.story \{ height:min\(62\.5vw, 235px\); max-height:235px;/);
  assert.match(html, /indice % 2 === 1 \? " alt"/);
  assert.match(html, /\.story \{[^}]*background:#6c151e;/);
  assert.match(html, /\.story\.alt \{ background:#f5dabf; color:#6c151e; \}/);
  assert.doesNotMatch(html, /\.story[^}]*background:#2b2b2b/);
  assert.match(html, /\.story-conteudo \{ flex:1; min-height:0; display:flex; flex-direction:column; justify-content:center; \}/);
  // Jeito de editar dela: texto à esquerda, bloco principal maior em
  // negrito, blocos menores depois com respiro e frase de destaque na
  // paleta do Descomplic, sem laranja e sem verde.
  assert.match(html, /function blocosTexto\(texto\)/);
  assert.match(html, /function destacarBloco\(texto\)/);
  assert.match(html, /blocosTexto\(textoTela\)/);
  assert.match(html, /principal \? "principal" : "secundario"/);
  assert.match(html, /<span class="destaque">/);
  assert.match(html, /\.story \.texto \{[^}]*font-family:Classic, Inter,[^}]*align-items:flex-start; gap:9px; text-align:left;/);
  assert.match(html, /\.story \.texto \.bloco\.principal \{ font-size:1\.42em; font-weight:750;/);
  assert.match(html, /\.story \.texto \.bloco\.secundario \{ font-size:1em; font-weight:600;/);
  assert.match(html, /\.story \.texto \.destaque \{ color:#f5dabf; font-weight:800; background:none;/);
  assert.doesNotMatch(html, /\.story \.texto \.destaque \{[^}]*text-decoration:underline/);
  assert.doesNotMatch(html, /text-shadow:(?!none)/);
  assert.match(html, /\.story\.alt \.texto \.destaque \{ color:#6c151e; background:none;/);
  assert.match(html, /\.telas-lado \.story \.texto \{ font-size:7\.4px; line-height:1\.2; gap:7px;/);
  assert.match(html, /\.dia-card \.telas-lado \.story \.texto \{ font-size:7px; line-height:1\.2; gap:6px;/);
  assert.doesNotMatch(html, /\.story[^}]*#f97316|\.story[^}]*orange|\.story[^}]*#00a651/);
  // Sem aba nova: lado a lado fica na sequência do dia, no planejamento
  assert.ok(!html.includes('data-aba="minha-pratica"'));
  assert.ok(!html.includes("Minha sequência na prática"));
  assert.match(html, /Sequência do dia criada\./);
  const planejamento = trecho("function sequenciaDiaHtml(", "function abrirAbaDia(");
  // Aba Modelo na prática no planejamento: sem ações, sem copiar nada.
  assert.match(planejamento, /telasLadoHtml\(modelo\.telas, feita\.tipo\)/);
  assert.doesNotMatch(planejamento, /telasLadoHtml\(modelo\.telas,[^)]*acoesTelaCriada/);
  // Copiar e editar no planejamento só na Minha sequência pronta.
  assert.match(planejamento, /telasLadoHtml\(feita\.telas, feita\.tipo, acoesTelaCriada\(feita, true\)\)/);
  assert.match(html, />Modelo na prática<\/button>/);
  assert.match(html, />Minha sequência pronta<\/button>/);
  // Depois de gerar/abrir, a sequência do dia também tem as duas abas.
  const sequencia = trecho("function desenharSequencia()", "async function copiarTela(");
  assert.match(sequencia, />Modelo na prática<\/button>/);
  assert.match(sequencia, />Minha sequência pronta<\/button>/);
  assert.match(sequencia, /telasLadoHtml\(modelo\.telas, c\.tipo\)/);
  assert.doesNotMatch(sequencia, /telasLadoHtml\(modelo\.telas,[^)]*acoesTelaCriada/);
  assert.ok(!html.includes("Modelo da Nelly"));
  assert.match(html, /\.dia-aba \{[^}]*border-radius:10px;[^}]*white-space:nowrap;/);
  assert.match(html, /\.dia-card \.telas-lado \.story \.texto \{[^}]*text-wrap:pretty;[^}]*word-break:normal;/);
});

test("Pesquisa incompleta não trava abas nem banners e preserva rascunho", async () => {
  const html = await appPage({}, { name: "Nelly" }).text();
  const navOrdem = ["comecar", "minhas", "pratica", "banco"]
    .map((aba) => html.indexOf('data-aba="' + aba + '"'));
  assert.deepEqual(navOrdem, [...navOrdem].sort((a, b) => a - b));
  assert.match(html, /function guardarRascunhoPesquisa\(\)/);

  const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
  const main = { innerHTML: "" };
  const resp = { value: "" };
  const nav = ["comecar", "minhas", "pratica", "banco"]
    .map((aba) => ({ dataset: { aba }, classList: { toggle() {} } }));
  const context = {
    console, setTimeout, Date, JSON, Math, Array, Object, String, Number, Boolean, Promise, Error,
    window: { scrollTo() {} },
    document: {
      body: { classList: { toggle() {} } },
      querySelectorAll: () => nav,
      getElementById: (id) => id === "main" ? main : id === "resp" ? resp : null,
      createElement: () => ({}),
    },
    fetch: async () => ({
      ok: true,
      json: async () => ({ pesquisa: null, objetivo: null, banco: [], conjuntos: [] }),
    }),
    navigator: {}, confirm: () => true, prompt: () => null, alert: () => {},
  };
  context.globalThis = context;
  vm.createContext(context);
  const resultado = await vm.runInContext(script + `
    ;(async () => {
      abrirAba("pratica");
      await new Promise((r) => setTimeout(r, 0));
      const aposCarregar = vista.aba;
      abrirAba("comecar");
      const principal = main.innerHTML;
      const bannersDepoisPesquisa = principal.indexOf('id="pesquisa"') <
        principal.indexOf('class="banners"') &&
        principal.includes('data-pagina="objetivo"') &&
        principal.includes('data-pagina="pratica"') &&
        principal.includes('data-pagina="banco"') &&
        principal.includes("abrirAba('objetivo')") &&
        principal.includes("abrirAba('pratica')") &&
        principal.includes("abrirAba('banco')") &&
        !principal.includes('id="objetivo"') &&
        !principal.includes('id="semana"') &&
        !principal.includes('id="pratica"') &&
        !principal.includes('id="banco"');
      document.getElementById("resp").value = "rascunho da Nelly";
      const abertas = {};
      for (const aba of ["objetivo", "pratica", "banco", "minhas", "comecar"]) {
        abrirAba(aba);
        abertas[aba] = main.innerHTML;
      }
      return { aposCarregar, bannersDepoisPesquisa, abertas };
    })();
  `, context);
  assert.equal(resultado.aposCarregar, "pratica");
  assert.equal(resultado.bannersDepoisPesquisa, true);
  assert.match(resultado.abertas.objetivo, /id="objetivo"/);
  assert.match(resultado.abertas.objetivo, /Marca até 3/);
  assert.match(resultado.abertas.objetivo, /Dias de postar/);
  assert.match(resultado.abertas.objetivo, /id="semana"/);
  assert.doesNotMatch(resultado.abertas.objetivo, /id="pratica"/);
  assert.match(resultado.abertas.pratica, /Descomplicando os stories na prática/);
  assert.doesNotMatch(resultado.abertas.pratica, /id="banco"/);
  assert.match(resultado.abertas.banco, /Banco de histórias/);
  assert.match(resultado.abertas.minhas, /As 4 estruturas/);
  assert.match(resultado.abertas.comecar, /rascunho da Nelly/);
  assert.match(resultado.abertas.comecar, /data-pagina="objetivo"/);
  assert.match(resultado.abertas.comecar, /data-pagina="pratica"/);
  assert.match(resultado.abertas.comecar, /data-pagina="banco"/);
  assert.doesNotMatch(resultado.abertas.comecar, /id="objetivo"/);
  assert.doesNotMatch(resultado.abertas.comecar, /id="pratica"/);
  assert.doesNotMatch(resultado.abertas.comecar, /id="banco"/);
});

test("ao salvar a Pesquisa mostra Etapa 1 antes do Objetivo", async () => {
  const html = await appPage({}, { name: "Nelly" }).text();
  const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
  const main = { innerHTML: "" };
  const resp = { value: "resposta final" };
  const generico = () => ({
    classList: { toggle() {}, add() {}, remove() {}, contains: () => true },
    setAttribute() {}, scrollIntoView() {},
  });
  const nav = ["comecar", "minhas", "pratica", "banco"]
    .map((aba) => ({ dataset: { aba }, classList: { toggle() {} } }));
  let salvou = false;
  const context = {
    console, setTimeout, Date, JSON, Math, Array, Object, String, Number, Boolean, Promise, Error,
    window: { scrollTo() {} },
    document: {
      body: { classList: { toggle() {} } },
      querySelectorAll: () => nav,
      getElementById: (id) => id === "main" ? main : id === "resp" ? resp : generico(),
      createElement: () => ({}),
    },
    fetch: async (rota, opcoes = {}) => ({
      ok: true,
      json: async () => {
        if (rota === "/api/ferramenta/pesquisa" && opcoes.method === "POST") {
          salvou = true;
          return { ok: true };
        }
        return salvou
          ? { pesquisa: { profissao: "social media" }, objetivo: null, banco: [], conjuntos: [] }
          : { pesquisa: null, objetivo: null, banco: [], conjuntos: [] };
      },
    }),
    navigator: {}, confirm: () => true, prompt: () => null, alert: () => {},
  };
  context.globalThis = context;
  vm.createContext(context);
  const resultado = await vm.runInContext(script + `
    ;(async () => {
      await new Promise((r) => setTimeout(r, 0));
      vista = { nome: "site", aba: "comecar", passo: 9,
        respostas: Object.fromEntries(D.pesquisa.map((q) => [q.id, "resposta"])),
        opcoes: [], dias: [] };
      await avancarPesquisa();
      const etapa1 = main.innerHTML;
      const vistaEtapa1 = vista.nome;
      irObjetivoAposPesquisa();
      return { etapa1, vistaEtapa1, objetivo: main.innerHTML, aba: vista.aba };
    })();
  `, context);
  assert.equal(resultado.vistaEtapa1, "etapa1");
  assert.match(resultado.etapa1, /Etapa 1 concluída com sucesso!/);
  assert.match(resultado.etapa1, /Suas respostas ficarão guardadas na nossa base de dados, são elas que vão direcionar suas sequências\./);
  assert.match(resultado.etapa1, /Agora o próximo passo é definir seu objetivo do mês\./);
  assert.match(resultado.etapa1, /Definir seu objetivo do mês/);
  // Etapa 1 dentro da principal, sem substituir a página inteira
  assert.match(resultado.etapa1, /Que bom te ver aqui, Nelly!/);
  assert.match(resultado.etapa1, /Antes de começar/);
  assert.match(resultado.etapa1, /Como funciona/);
  assert.match(resultado.etapa1, /🎯 Objetivo do mês/);
  assert.match(resultado.etapa1, /✨ Na prática/);
  assert.match(resultado.etapa1, /📓 Banco de histórias/);
  assert.match(resultado.etapa1, /data-pagina="objetivo"/);
  assert.match(resultado.etapa1, /data-pagina="pratica"/);
  assert.match(resultado.etapa1, /data-pagina="banco"/);
  assert.match(resultado.etapa1, /Precisa de ajuda\?/);
  assert.match(resultado.etapa1, /Falar no WhatsApp/);
  assert.match(resultado.etapa1, /Quero saber sobre a consultoria/);
  assert.doesNotMatch(resultado.etapa1, /id="objetivo"/);
  assert.doesNotMatch(resultado.etapa1, /id="semana"/);
  assert.equal(resultado.aba, "objetivo");
  assert.match(resultado.objetivo, /Marca até 3/);
});

test("entrada sempre na principal, com Pesquisa salva ou incompleta", async () => {
  const html = await appPage({}, { name: "Nelly" }).text();
  const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
  const cenarios = [
    { nome: "incompleta", estado: { pesquisa: null, objetivo: null, banco: [], conjuntos: [] }, marcador: /Pergunta 1 de 10/ },
    { nome: "salva sem objetivo", estado: { pesquisa: { profissao: "social media" }, objetivo: null, banco: [], conjuntos: [] }, marcador: /Editar a Pesquisa/ },
    { nome: "salva com objetivo", estado: { pesquisa: { profissao: "social media" }, objetivo: { opcoes: ["vender_especifico"], dias: ["seg", "qua"], semana: [] }, banco: [], conjuntos: [] }, marcador: /Editar a Pesquisa/ },
  ];
  for (const cenario of cenarios) {
    const main = { innerHTML: "" };
    const nav = ["comecar", "minhas", "pratica", "banco"]
      .map((aba) => ({ dataset: { aba }, classList: { toggle() {} } }));
    const context = {
      console, setTimeout, Date, JSON, Math, Array, Object, String, Number, Boolean, Promise, Error,
      window: { scrollTo() {} },
      document: {
        body: { classList: { toggle() {} } },
        querySelectorAll: () => nav,
        getElementById: (id) => id === "main" ? main : null,
        createElement: () => ({}),
      },
      fetch: async () => ({ ok: true, json: async () => cenario.estado }),
      navigator: {}, confirm: () => true, prompt: () => null, alert: () => {},
    };
    context.globalThis = context;
    vm.createContext(context);
    const resultado = await vm.runInContext(script + `
      ;(async () => {
        await new Promise((r) => setTimeout(r, 0));
        return { aba: vista.aba, principal: main.innerHTML };
      })();
    `, context);
    assert.equal(resultado.aba, "comecar", cenario.nome);
    assert.match(resultado.principal, /Que bom te ver aqui, Nelly!/, cenario.nome);
    assert.match(resultado.principal, /Como funciona/, cenario.nome);
    assert.match(resultado.principal, cenario.marcador, cenario.nome);
    assert.match(resultado.principal, /🎯 Objetivo do mês/, cenario.nome);
    assert.match(resultado.principal, /✨ Na prática/, cenario.nome);
    assert.match(resultado.principal, /📓 Banco de histórias/, cenario.nome);
    assert.match(resultado.principal, /data-pagina="objetivo"/, cenario.nome);
    assert.match(resultado.principal, /data-pagina="pratica"/, cenario.nome);
    assert.match(resultado.principal, /data-pagina="banco"/, cenario.nome);
    assert.match(resultado.principal, /Precisa de ajuda\?/, cenario.nome);
    assert.match(resultado.principal, /Quero saber sobre a consultoria/, cenario.nome);
    assert.doesNotMatch(resultado.principal, /id="objetivo"/, cenario.nome);
    assert.doesNotMatch(resultado.principal, /id="semana"/, cenario.nome);
  }
});

test("grade visual da semana acima da lista, lista intacta", async () => {
  const html = await appPage({}, { name: "Teste" }).text();
  // Grade aprovada: título, cartão baixo com cabeçalho alternando
  // bege e marsala claro, estrutura grande e inteira no centro,
  // status pequeno e objetivo do mês como cartão na grade
  assert.match(html, /function tabelaSemanaHtml\(\)/);
  assert.match(html, /<h2 class="planejamento-titulo">Meu planejamento semanal<\/h2>/);
  assert.match(html, /\.tabela-semana \{ display:grid; grid-template-columns:repeat\(3,minmax\(0,1fr\)\); gap:7px;/);
  assert.match(html, /\(i % 2 \? "marsala" : "bege"\)/);
  assert.match(html, /\.tabela-dia\.bege \.cabecalho \{ background:#f5dabf; color:#6c151e; \}/);
  assert.match(html, /\.tabela-dia\.marsala \.cabecalho \{ background:#9c3d47; color:#f5dabf; \}/);
  assert.match(html, /\.tabela-dia \.estrutura \{ color:#6c151e; font-size:13\.5px; font-weight:800;/);
  assert.match(html, /class="celula"><span class="estrutura">/);
  assert.match(html, /const status = ehHoje \? "Hoje" : \(feita \? "✓ Criada" : "Criar"\);/);
  assert.match(html, /\.tabela-dia\.hoje \{ border:2px solid #6c151e; \}/);
  assert.match(html, /class="objetivo-cartao span-' \+ spanObjetivo \+ '"/);
  assert.match(html, /const spanObjetivo = S\.objetivo\.semana\.length === 7 \? 2 : 3;/);
  assert.match(html, /<span class="rotulo">Objetivo do mês<\/span>/);
  // Nenhuma palavra picotada e nenhuma variante rejeitada no código
  assert.doesNotMatch(html, /hyphens:auto/);
  assert.doesNotMatch(html, /\.tabela-dia \.estrutura \{[^}]*overflow-wrap/);
  assert.match(html, /\.tabela-dia \.estrutura \{[^}]*white-space:nowrap; \}/);
  assert.doesNotMatch(html, /varianteTabela|variante-vertical|variante-rolando|variante-quatro-tres|variante-visual/);
  assert.match(html, /function irParaDia\(data\)/);
  assert.match(html, /scrollIntoView\(\{ behavior: "smooth", block: "start" \}\)/);
  // Grade entra antes da lista e só com planejamento montado
  assert.match(html, /\(S\.objetivo \? tabelaSemanaHtml\(\) \+ '<div class="semana">' \+ semana \+ "<\/div>" \+/);
  assert.match(html, /: '<button class="acao" onclick="irPara\(\\'objetivo\\'\)">Montar minha semana<\/button>'\)/);
  // Lista de cartões continua com os mesmos textos e botões
  for (const texto of [
    'class="dia-card" id="dia-', "Criar a sequência", "Mudar sequência",
    "Sequência do dia criada.", "Modelo na prática", "Minha sequência pronta",
    "Editar o planejamento da semana",
  ]) assert.ok(html.includes(texto), texto);
  // Sem verde na grade nem no resto da tela
  assert.doesNotMatch(html, /#0f3d3a/i);
});

test("editar pela lista da semana salva no conjunto certo e modelo não edita", async () => {
  const html = await appPage({}, { name: "Nelly" }).text();
  const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
  const main = { innerHTML: "" };
  const edicao = { value: "" };
  const generico = () => ({
    innerHTML: "",
    classList: { toggle() {}, add() {}, remove() {}, contains: () => true },
    setAttribute() {}, scrollIntoView() {},
  });
  const nav = ["comecar", "minhas", "pratica", "banco"]
    .map((aba) => ({ dataset: { aba }, classList: { toggle() {} } }));
  const estado = {
    pesquisa: { profissao: "social media" },
    hoje: "2026-12-23",
    objetivo: {
      opcoes: ["vender_especifico"], dias: ["qua", "qui"],
      semana: [
        { dia: "qua", tipo: "venda", data: "2026-12-23" },
        { dia: "qui", tipo: "posicionamento", data: "2026-12-24" },
      ],
    },
    banco: [],
    conjuntos: [
      { id: "c-quarta", tipo: "venda", dataAlvo: "2026-12-23",
        telas: [{ texto: "Quarta tela um" }, { texto: "Quarta tela dois" }] },
      { id: "c-quinta", tipo: "posicionamento", dataAlvo: "2026-12-24",
        telas: [{ texto: "Quinta tela um" }, { texto: "Quinta tela dois" }] },
    ],
  };
  const puts = [];
  const context = {
    console, setTimeout, Date, JSON, Math, Array, Object, String, Number, Boolean, Promise, Error,
    window: { scrollTo() {} },
    document: {
      body: { classList: { toggle() {} } },
      querySelectorAll: () => nav,
      getElementById: (id) => id === "main" ? main : id === "edicao" ? edicao : generico(),
      createElement: () => ({}),
    },
    fetch: async (rota, opcoes = {}) => ({
      ok: true,
      json: async () => {
        if (opcoes.method === "PUT") {
          const corpo = JSON.parse(opcoes.body);
          puts.push({ rota, corpo });
          const alvo = estado.conjuntos.find((c) => rota.endsWith("/" + c.id));
          if (alvo) alvo.telas = corpo.telas;
          return { ok: true };
        }
        return JSON.parse(JSON.stringify(estado));
      },
    }),
    navigator: {}, confirm: () => true, prompt: () => null, alert: () => {},
  };
  context.globalThis = context;
  vm.createContext(context);
  const resultado = await vm.runInContext(script + `
    ;(async () => {
      await new Promise((r) => setTimeout(r, 0));
      vista = { nome: "site", aba: "objetivo", passo: 0, respostas: {}, opcoes: [], dias: [] };
      desenhar();
      const lista = main.innerHTML;
      // Modelo nos dois dias: sem copiar e sem editar
      abrirAbaDia("2026-12-23", "modelo");
      abrirAbaDia("2026-12-24", "modelo");
      const modelo = main.innerHTML;
      abrirAbaDia("2026-12-23", "minha");
      abrirAbaDia("2026-12-24", "minha");
      // Edita a tela 2 da quinta, com a quarta também criada na lista
      editarTela("c-quinta", 1);
      const editando = main.innerHTML;
      document.getElementById("edicao").value = "Quinta tela dois editada";
      await salvarEdicao();
      const depoisLista = main.innerHTML;
      const vistaLista = { nome: vista.nome, aba: vista.aba };
      // Edição em Sequências prontas continua funcionando
      abrirConjunto("c-quarta");
      const sequencia = main.innerHTML;
      editarTela("c-quarta", 0);
      document.getElementById("edicao").value = "Quarta tela um editada";
      await salvarEdicao();
      return { lista, modelo, editando, depoisLista, vistaLista,
        sequencia, depoisSequencia: main.innerHTML, nomeFinal: vista.nome };
    })();
  `, context);
  // Lista da semana: editar ao lado de copiar nas telas dela
  assert.match(resultado.lista, /Editar o texto/);
  assert.match(resultado.lista, /Copiar o texto dessa tela/);
  assert.match(resultado.lista, /editarTela\(this\.dataset\.id,Number\(this\.dataset\.tela\)\)/);
  // Modelo na prática: nem copiar, nem editar
  assert.doesNotMatch(resultado.modelo, /Editar o texto/);
  assert.doesNotMatch(resultado.modelo, /Copiar o texto dessa tela/);
  // Campo abre com o texto atual da tela clicada, um campo só
  assert.match(resultado.editando, /<textarea id="edicao">Quinta tela dois<\/textarea>/);
  assert.equal((resultado.editando.match(/id="edicao"/g) || []).length, 1);
  assert.match(resultado.editando, /Salvar a edição/);
  // Salvou no conjunto da quinta, sem tocar na quarta, e ficou na lista
  assert.equal(puts[0].rota, "/api/ferramenta/conjuntos/c-quinta");
  assert.equal(puts[0].corpo.telas[1].texto, "Quinta tela dois editada");
  assert.equal(puts[0].corpo.telas[0].texto, "Quinta tela um");
  assert.match(resultado.depoisLista, /Quinta tela dois editada/);
  assert.match(resultado.depoisLista, /Quarta tela um/);
  assert.equal(resultado.vistaLista.nome, "site");
  assert.equal(resultado.vistaLista.aba, "objetivo");
  // Sequências prontas: editar continua lá e salva no conjunto aberto
  assert.match(resultado.sequencia, /Editar o texto/);
  assert.equal(puts[1].rota, "/api/ferramenta/conjuntos/c-quarta");
  assert.equal(puts[1].corpo.telas[0].texto, "Quarta tela um editada");
  assert.match(resultado.depoisSequencia, /Quarta tela um editada/);
  assert.equal(resultado.nomeFinal, "sequencia");
});
