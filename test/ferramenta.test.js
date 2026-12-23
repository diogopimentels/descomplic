import { test } from "node:test";
import assert from "node:assert/strict";
import { MemoryStore } from "../src/memory-store.js";
import {
  FerramentaService, gerarSequencia, montarSemana, ordenarBanco,
  dataDoDia, hojeSaoPaulo,
  PERGUNTAS_CRIACAO, TELAS_FIXAS,
} from "../src/ferramenta.js";
import { MODELOS } from "../src/modelos.js";
import { ESTRUTURAS_MODELO } from "../src/estruturas.js";

const RESPOSTAS = {
  posicionamento: {
    aconteceu: "Hoje eu refiz um trabalho inteiro porque não tinha ficado do meu jeito",
    opiniao: "Eu prefiro demorar um pouco mais do que entregar qualquer coisa. Bem feito leva o tempo que leva",
    entendam: "Que aqui eu não faço só pra terminar logo, eu faço pra ficar bom",
    conclusao: "Pressa nenhuma vale entregar algo que eu não assino embaixo",
    moral: "Quem quer bem feito precisa respeitar o tempo de fazer bem feito",
  },
  venda: {
    aconteceu: "Hoje eu tomei um cafezinho pensando em como tem gente boa travando pra vender o próprio trabalho",
    relacao: "Meu trabalho é ajudar prestadoras a transformar a rotina em stories que vendem, sem inventar assunto",
    sente: "Ela sente que ninguém enxerga o valor do que ela faz e some",
    ajuda: "Você conta o que aconteceu e sai com a sequência pronta pra copiar e colar",
    caminho: "clicar no link abaixo e garantir seu acesso ao Descomplic",
  },
  relacionamento: {
    conversa: "Enquanto eu tomo meu cafezinho, bora papear?",
    enquete: "Você acha sua rotina sem graça pra postar nos stories? Sim ou Posto tudo",
    mostrar: "Vou te mostrar que tudo que você faz é interessante, basta criar uma narrativa envolvente",
    caixinha: "Coloca aqui nessa caixinha o que você vende e algo da sua rotina que eu te digo o que eu postaria",
  },
  identificacao: {
    reclamam: "Eu sempre fico perdida e nunca sei o que postar nos stories, aí não posto nada",
    sente: "Bate aquela sensação de que todo mundo tem assunto, menos ela",
    pensa: "Ela começa a pensar que o problema é ela, que a vida dela não tem nada de interessante",
    perceba: "O problema nunca foi a rotina, foi não ter uma estrutura pra contar o que já acontece nela",
    ajuda: "Uma estrutura pra encaixar o assunto e deixar mais envolvente pra quem lê e assiste",
  },
};
function criacao(tipo) {
  return { respostas: { ...RESPOSTAS[tipo] } };
}
async function contaPronta(store, svc, id, email = `${id}@exemplo.com`, dias = ["seg", "qua", "sex"]) {
  await store.createAccount({
    id, email, name: id, passwordHash: "x",
    accessStartsAt: "2026-12-22T00:00:00Z", accessEndsAt: "2027-12-22T00:00:00Z",
    status: "active", createdAt: "2026-12-22T00:00:00Z",
  });
  const respostas = Object.fromEntries(
    ["profissao", "servicos", "relacao", "instagram", "transformacao", "duvidas", "resultados", "defende", "historia", "lembrada"]
      .map((k) => [k, k === "instagram" ? "@teste" : "resposta"]),
  );
  assert.equal((await svc.salvarPesquisa(id, respostas)).ok, true);
  assert.equal((await svc.salvarObjetivo(id, ["vender_especifico"], dias)).ok, true);
}

test("semana segue a distribuição aprovada e alterna entre semanas", () => {
  assert.deepEqual(
    montarSemana([], ["seg", "qua", "sex"], 0).map((s) => s.tipo),
    ["posicionamento", "venda", "identificacao"],
  );
  assert.deepEqual(
    montarSemana([], ["seg", "qua", "sex"], 1).map((s) => s.tipo),
    ["posicionamento", "venda", "relacionamento"],
  );
  assert.equal(montarSemana([], ["seg", "ter", "qua", "qui", "sex"], 0)
    .filter((s) => s.tipo === "venda").length, 2);
  assert.equal(montarSemana(["autoridade"], ["seg", "ter", "qua", "qui", "sex"], 0)
    .filter((s) => s.tipo === "venda").length, 1);
});

test("perguntas por estrutura: no máximo 5, com exemplo, sem palavra de marketing", () => {
  for (const tipo of Object.keys(PERGUNTAS_CRIACAO)) {
    assert.ok(PERGUNTAS_CRIACAO[tipo].length <= 5, tipo);
    for (const q of PERGUNTAS_CRIACAO[tipo]) {
      assert.ok(q.id === "conclusao" ? q.exemplo === "" : q.exemplo && q.exemplo.length > 10, `${tipo}: ${q.pergunta}`);
      assert.ok(q.apoio && /conversa informal|detalhe|frase curta|próximo passo|duas opções|concreto/i.test(q.apoio), `${tipo}: apoio ${q.pergunta}`);
      assert.ok(!/gancho|cliente específica|resultado comprovado/i.test(q.pergunta), q.pergunta);
    }
  }
});

test("apoio da pergunta 1 de venda abre o assunto, texto ditado pela Nelly", () => {
  assert.equal(
    PERGUNTAS_CRIACAO.venda[0].apoio,
    "Pode ser algo da rotina, uma dúvida que você recebe, um desabafo, um feedback, um resultado, um bastidor do atendimento ou algo que você percebeu trabalhando. Conta o que aconteceu, do seu jeito. Conta com detalhes, como se estivesse falando com uma pessoa, numa conversa informal. Quanto mais detalhe você der, mais a sequência sai com o seu tempero.",
  );
  assert.ok(!/A cena ou o desabafo que você ouve sempre/.test(PERGUNTAS_CRIACAO.venda[0].apoio));
});

test("exemplos das perguntas são respostas base da Nelly, não telas", () => {
  assert.match(PERGUNTAS_CRIACAO.posicionamento[0].exemplo, /^Quero falar sobre a ferramenta/);
  assert.match(PERGUNTAS_CRIACAO.venda[4].exemplo, /link nos stories/);
  assert.match(PERGUNTAS_CRIACAO.relacionamento[3].exemplo, /^Nessa eu quero pedir/);
  assert.match(PERGUNTAS_CRIACAO.identificacao[0].exemplo, /^Por aqui é unânime/);
});

test("geração com telas fixas por estrutura, enquete, caixinha e CTA nas regras", () => {
  for (const tipo of Object.keys(TELAS_FIXAS)) {
    const telas = gerarSequencia(tipo, criacao(tipo));
    assert.equal(telas.length, TELAS_FIXAS[tipo], tipo);
    assert.ok(telas.every((t) => t.texto), tipo);
  }
  const pos = gerarSequencia("posicionamento", criacao("posicionamento"));
  assert.equal(pos.length, 6);
  assert.ok(!/não tinha ficado/.test(pos[0].texto), 'tela 1 segura o motivo');
  assert.match(pos[0].texto, /\[Foto ou print disso, se você tiver\]/);
  assert.ok(pos.at(-1).enquete);
  assert.deepEqual(pos.at(-1).enquete.opcoes, ["Concordo", "Penso diferente"]);
  assert.ok(pos.every((t) => !t.caixinha));
  assert.match(pos[4].texto, /^Quem quer bem feito/);
  assert.match(pos[5].texto, /Você concorda\?/);
  assert.ok(!/Guarda isso/.test(pos.map((t) => t.texto).join(" ")), "sem frase do modelo");

  const venda = gerarSequencia("venda", criacao("venda"));
  assert.equal(venda.length, 6);
  assert.ok(!/E a verdade não é bem essa|É exatamente aí que eu ajudo|Isso acontece com você|Se SIM/.test(
    venda.map((t) => t.texto).join(" ")), "venda sem frase do modelo");
  assert.equal(venda.at(-2).texto, "Você trava pra vender o próprio trabalho?");
  assert.deepEqual(venda.at(-2).enquete.opcoes, ["Travo", "Às vezes", "Comigo tá resolvido"]);
  assert.ok(venda.at(-2).enquete);
  assert.match(venda.at(-1).texto, /garante seu acesso ao Descomplic/);
  assert.ok(!/solução|comprar/i.test(venda.at(-1).texto));
  assert.ok(!venda.at(-1).enquete && !venda.at(-1).caixinha);
  assert.ok(venda.slice(0, -1).every((t) => !/garantir seu acesso/.test(t.texto)));

  const rel = gerarSequencia("relacionamento", criacao("relacionamento"));
  assert.equal(rel.length, 3);
  assert.ok(rel[0].enquete);
  assert.deepEqual(rel[0].enquete.opcoes, ["Sim", "Posto tudo"]);
  assert.ok(!/Responda com sinceridade|bora papear\? Responda/.test(rel[0].texto));
  assert.match(rel.at(-1).texto, /coloca as primeiras você mesma/);
  assert.ok(rel.at(-1).caixinha);
  assert.ok(rel.every((t) => !("instrucao" in t)));
  assert.ok(rel.slice(1).every((t) => !t.enquete));

  const ide = gerarSequencia("identificacao", criacao("identificacao"));
  assert.equal(ide.length, 6);
  assert.match(ide[0].texto, /fico perdida/);
  assert.ok(!/isso também acontece por aí/i.test(ide[0].texto));
  assert.match(ide[1].texto, /sensação de que todo mundo tem assunto/);
  assert.match(ide[0].texto, /fico perdida/);
  assert.ok(!/isso também acontece por aí/i.test(ide[0].texto));
  assert.ok(ide.every((t) => !t.caixinha));
});

test("assunto livre sem cliente e sem resultado gera sequência completa", () => {
  // Bastidor bobo do dia, sem cliente específica e sem resultado nenhum.
  for (const tipo of Object.keys(TELAS_FIXAS)) {
    const telas = gerarSequencia(tipo, criacao(tipo));
    assert.equal(telas.length, TELAS_FIXAS[tipo], tipo);
    assert.ok(!telas.some((t) => /vaga|projetos entregues/i.test(t.texto)), tipo);
  }
});

test("modelos: 28 sequências, 10 áreas, 3 em breve sem texto", () => {
  assert.equal(MODELOS.length, 10);
  const prontas = MODELOS.flatMap((a) => Object.values(a.estruturas)).filter((e) => e.telas.length);
  assert.equal(prontas.length, 28);
  for (const nome of ["Biomédica esteta", "Consultora de imagem", "Tatuadora"]) {
    const area = MODELOS.find((a) => a.nome === nome);
    assert.ok(Object.values(area.estruturas).every((e) => e.telas.length === 0));
  }
});

test("fluxo completo, uma sequência por dia planejado e separação entre duas compradoras", async () => {
  const store = new MemoryStore();
  const svc = new FerramentaService(store, { now: () => new Date("2026-12-22T15:00:00Z") });
  await contaPronta(store, svc, "ana");
  await contaPronta(store, svc, "bia");

  const banco = await svc.addBanco("ana", "História da Ana");
  assert.equal(banco.ok, true);
  assert.equal((await svc.estado("bia")).banco.length, 0);

  const estado = await svc.estado("ana");
  const slot = estado.objetivo.semana[0];
  const criada = await svc.criar("ana", slot.dia, criacao(slot.tipo), banco.item.id);
  assert.equal(criada.ok, true);
  assert.ok(criada.conjunto.telas.length >= 4);

  const segunda = await svc.criar("ana", slot.dia, criacao(slot.tipo));
  assert.equal(segunda.ok, false);

  // Bia não enxerga nem edita nem exclui o que é da Ana.
  assert.equal((await svc.estado("bia")).conjuntos.length, 0);
  assert.equal((await svc.salvarEdicao("bia", criada.conjunto.id, criada.conjunto.telas)).ok, false);
  assert.equal((await svc.excluirConjunto("bia", criada.conjunto.id)).ok, false);
  assert.equal((await svc.editBanco("bia", banco.item.id, "invadido")).ok, false);
  assert.equal((await svc.deleteBanco("bia", banco.item.id)).ok, false);

  // História usada desce para o fim e ganha o selo.
  await svc.addBanco("ana", "História nova da Ana");
  const lista = (await svc.estado("ana")).banco;
  assert.equal(lista[0].texto, "História nova da Ana");
  assert.ok(lista.at(-1).usadaEm);
});

test("só a conta produtora cria várias sequências no mesmo dia", async () => {
  const store = new MemoryStore();
  const svc = new FerramentaService(store, { now: () => new Date("2026-12-22T15:00:00Z") });
  await contaPronta(store, svc, "nelly", "nellypimentelsm@gmail.com");
  await contaPronta(store, svc, "compradora");

  const slotProdutora = (await svc.estado("nelly")).objetivo.semana[0];
  assert.equal((await svc.criar("nelly", slotProdutora.dia, criacao(slotProdutora.tipo))).ok, true);
  assert.equal((await svc.criar("nelly", slotProdutora.dia, criacao(slotProdutora.tipo))).ok, true);

  const slotCompradora = (await svc.estado("compradora")).objetivo.semana[0];
  assert.equal((await svc.criar("compradora", slotCompradora.dia, criacao(slotCompradora.tipo))).ok, true);
  assert.equal((await svc.criar("compradora", slotCompradora.dia, criacao(slotCompradora.tipo))).ok, false);
  const outroDia = (await svc.estado("compradora")).objetivo.semana
    .find((slot) => slot.data !== slotCompradora.data);
  assert.equal((await svc.criar("compradora", outroDia.dia, criacao(outroDia.tipo))).ok, true);
});


test("compradora deixa a semana pronta: hoje, amanhã e os 7 dias de uma vez", async () => {
  const store = new MemoryStore();
  // Quarta 23/12/2026 em São Paulo.
  const svc = new FerramentaService(store, { now: () => new Date("2026-12-23T15:00:00Z") });
  await contaPronta(store, svc, "semana-pronta", undefined,
    ["seg", "ter", "qua", "qui", "sex", "sab", "dom"]);

  const semana = (await svc.estado("semana-pronta")).objetivo.semana;
  assert.deepEqual(semana.map((slot) => slot.data), [
    "2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26",
    "2026-12-27", "2026-12-28", "2026-12-29",
  ]);

  // Hoje e amanhã criados no mesmo dia de calendário.
  const hoje = await svc.criar("semana-pronta", semana[0].dia, criacao(semana[0].tipo));
  const amanha = await svc.criar("semana-pronta", semana[1].dia, criacao(semana[1].tipo));
  assert.equal(hoje.ok, true);
  assert.equal(amanha.ok, true);
  assert.equal(hoje.conjunto.dataAlvo, "2026-12-23");
  assert.equal(amanha.conjunto.dataAlvo, "2026-12-24");

  // E o resto da semana, tudo de uma vez.
  for (const slot of semana.slice(2)) {
    assert.equal((await svc.criar("semana-pronta", slot.dia, criacao(slot.tipo))).ok, true, slot.dia);
  }
  const conjuntos = (await svc.estado("semana-pronta")).conjuntos;
  assert.equal(conjuntos.length, 7);
  assert.equal(new Set(conjuntos.map((c) => c.dataAlvo)).size, 7);

  // Dia que já tem sequência não duplica nem sobrescreve.
  const telasAntes = structuredClone(hoje.conjunto.telas);
  const duplicada = await svc.criar("semana-pronta", semana[0].dia, criacao(semana[0].tipo));
  assert.equal(duplicada.ok, false);
  const depois = (await svc.estado("semana-pronta")).conjuntos;
  assert.equal(depois.length, 7);
  assert.deepEqual(depois.find((c) => c.id === hoje.conjunto.id).telas, telasAntes);

  // Excluir libera recriar para o mesmo dia planejado.
  assert.equal((await svc.excluirConjunto("semana-pronta", hoje.conjunto.id)).ok, true);
  const recriada = await svc.criar("semana-pronta", semana[0].dia, criacao(semana[0].tipo));
  assert.equal(recriada.ok, true);
  assert.equal(recriada.conjunto.dataAlvo, "2026-12-23");

  // Dia fora do cronograma continua recusado.
  await contaPronta(store, svc, "tres-dias");
  const fora = await svc.criar("tres-dias", "ter", criacao("venda"));
  assert.equal(fora.ok, false);
  assert.equal((await svc.estado("tres-dias")).conjuntos.length, 0);
});

test("pesquisa exige as 10 respostas e objetivo no máximo 3", async () => {
  const store = new MemoryStore();
  const svc = new FerramentaService(store);
  assert.equal((await svc.salvarPesquisa("x", { profissao: "arquiteta" })).ok, false);
  assert.equal((await svc.salvarObjetivo("x",
    ["vender_especifico", "vender_varios", "autoridade", "conexao"], ["seg", "qua"])).ok, false);
});

test("ordenarBanco coloca já usadas no fim", () => {
  const lista = ordenarBanco([
    { texto: "usada", criadaEm: "2026-12-22", usadaEm: "2026-12-22" },
    { texto: "nova", criadaEm: "2026-12-21", usadaEm: null },
  ]);
  assert.equal(lista[0].texto, "nova");
});

test("criação monta a sequência, não cola as respostas nas telas", () => {
  const pesquisa = {
    profissao: "confeiteira", servicos: "bolos de festa sob encomenda",
    defende: "bolo pensado pra festa, não só pra foto",
    transformacao: "a cliente curte a festa sem se preocupar com o bolo",
  };
  for (const tipo of Object.keys(TELAS_FIXAS)) {
    const telas = gerarSequencia(tipo, criacao(tipo), pesquisa);
    const respostas = Object.values(RESPOSTAS[tipo]).map((r) => r.toLowerCase());
    for (const t of telas) {
      // Resposta de uma frase só pode virar a tela dela, frase completa.
      // O que não pode é a resposta longa inteira colada numa tela.
      const longas = respostas.filter((r) => r.split(/\s+/).length > 18);
      assert.ok(!longas.includes(t.texto.trim().replace(/\.$/, "").toLowerCase()),
        `${tipo}: tela igual à resposta longa: ${t.texto}`);
    }
    // Tela 1 não entrega a história inteira em posicionamento e venda.
    // Relacionamento abre com gancho e enquete e identificação abre com
    // o desabafo, pelas regras dela.
    if (tipo === "posicionamento") {
      assert.ok(!telas[0].texto.toLowerCase().includes(
        Object.values(RESPOSTAS[tipo])[0].toLowerCase()), `${tipo}: tela 1 contou tudo`);
    }
  }
  // Pesquisa entra na montagem e prova não é inventada sem ela contar.
  const venda = gerarSequencia("venda", { respostas: {
    ...RESPOSTAS.venda, ajuda: "Eu monto a sequência com ela. Não tenho feedback ainda",
  } }, pesquisa);
  assert.ok(!/feedback|resultado|print do/i.test(venda.map((t) => t.texto).join(" ")));
  const pos = gerarSequencia("posicionamento", { respostas: {
    ...RESPOSTAS.posicionamento, conclusao: "",
  } }, pesquisa);
  assert.match(pos.map((t) => t.texto).join(" "), /bolo pensado pra festa/);
});

test("semana nunca mostra dia passado: terça 22/12/2026, segunda cai em 28/12", async () => {
  // Fuso America/Sao_Paulo: 02:59Z ainda é 21/12 lá, 03:00Z já é 22/12.
  assert.equal(hojeSaoPaulo(new Date("2026-12-22T02:59:00Z")), "2026-12-21");
  assert.equal(hojeSaoPaulo(new Date("2026-12-22T03:00:00Z")), "2026-12-22");
  assert.equal(hojeSaoPaulo(new Date("2026-12-22T17:14:00Z")), "2026-12-22");

  // Hoje terça: segunda já passou, próxima segunda é 28/12. Hoje fica hoje.
  assert.equal(dataDoDia("2026-12-22", "seg"), "2026-12-28");
  assert.equal(dataDoDia("2026-12-22", "ter"), "2026-12-22");
  assert.equal(dataDoDia("2026-12-22", "qua"), "2026-12-23");
  assert.equal(dataDoDia("2026-12-22", "dom"), "2026-12-27");
  // Domingo: segunda é amanhã, domingo é hoje.
  assert.equal(dataDoDia("2026-12-27", "seg"), "2026-12-28");
  assert.equal(dataDoDia("2026-12-27", "dom"), "2026-12-27");

  const store = new MemoryStore();
  const svc = new FerramentaService(store, { now: () => new Date("2026-12-22T17:14:00Z") });
  await contaPronta(store, svc, "datas"); // dias seg, qua, sex
  const semana = (await svc.estado("datas")).objetivo.semana;
  assert.deepEqual(semana.map((s) => [s.dia, s.data]), [
    ["qua", "2026-12-23"],
    ["sex", "2026-12-25"],
    ["seg", "2026-12-28"],
  ]);
  assert.ok(semana.every((s) => s.data >= "2026-12-22"));

  // Trocar a estrutura da segunda vale para a segunda de 28/12.
  assert.equal((await svc.trocarEstrutura("datas", "seg", "venda")).ok, true);
  const depois = (await svc.estado("datas")).objetivo.semana;
  assert.equal(depois.find((s) => s.dia === "seg").tipo, "venda");
});

test("bases da Nelly geram no padrão dela, com ortografia corrigida e sem colar", () => {
  const pesquisa = { servicos: "Descomplic", defende: "liberdade com estrutura, a história contada do jeito dela" };
  const pos = gerarSequencia("posicionamento", { respostas: {
    aconteceu: "Quero falar sobre a ferramenta de stories pra copiar e colar que eu criei e deixar claro que já comprei muitos minicursos e que todos eles tinham algo em comum tudo com cara de IA",
    opiniao: "Acho absurdo ficarem vendendo coisas que a IA cria de graça. Na verdade o que a prestadora de serviço precisa é só ter as ideias delas organizadas de uma forma atrativa sem aquela comunicação robotiza e fria.",
    entendam: "Que a ferramenta que eu criei, o Descomplic não inventa nada, ele organiza a estrutura de acordo com as respostas dela e entrega pronta.",
    conclusao: "",
    moral: "Quem tem repertório/história pra contar, não precisa inventar assunto com IA só precisa saber o que postar e por que",
  } }, pesquisa);
  assert.equal(pos.length, 6);
  assert.match(pos[0].texto, /minicursos/);
  assert.match(pos[1].texto, /robotizada/);
  assert.ok(pos[5].enquete);
  const venda = gerarSequencia("venda", { respostas: {
    aconteceu: "Eu sempre ouço o mesmo tipo de desabafo, prestadoras de serviços que não postam stories porque não sabem o que postar porque acham que não tem na interessante pra contar. Só que isso não é verdade e elas não percebem.",
    relacao: "O meu trabalho é justamente mostrar pra elas que elas não precisam inventar nada complicado, a rotina delas já tem conteúdo de sobra. E é aí que eu entro pra mostrar o jeito certo de transformar isso em stories.",
    sente: "Elas vivem se comparando com concorrentes, acham que não é pra ela, falam que vai postar, até começa, mas depois apaga e desiste porque acha que não é nada interessante. Só que se ela não postar as pessoas não vão lembrar dela na hora de contratar.",
    ajuda: "Eu criei o Descomplic, onde ela conta o que aconteceu, do jeito dela, em poucas perguntas, sem pensar muito e a ferramenta cria a sequência pra ela copiar e colar. Até o momento que respondo essas perguntas eu não tenho feedbacks porque será lançado nos próximos dias.",
    caminho: "Nessa sequência eu vou colocar o link nos stories mesmo.",
  } }, pesquisa);
  const vendaTexto = venda.map((t) => t.texto).join("\n");
  assert.match(vendaTexto, /interessante pra contar/);
  assert.match(vendaTexto, /rotina delas já tem conteúdo de sobra/);
  assert.match(vendaTexto, /não vão lembrar dela na hora de contratar/);
  assert.ok(!/É aí que meu trabalho entra|Prestadora boa sumida|seu próximo passo é/.test(vendaTexto));
  assert.ok(!/feedback|será lançado|solução|comprar/i.test(vendaTexto));
  assert.match(venda.at(-1).texto, /garante o Descomplic/);
  const rel = gerarSequencia("relacionamento", { respostas: {
    conversa: "Quero falar sobre rotina ser chata e sem graça pra postar nos stories e também quero mostrar pra elas que o meu café serve de gancho",
    enquete: "Se elas acham que a rotina delas é sem graça ou não",
    mostrar: "Quero mostrar que tudo depende de como você fala, que qualquer assunto pode virar uma narrativa envolvente e de forma indireta eu quero citar o Descomplic.",
    caixinha: "Nessa eu quero pedir pra colocar o que elas vendem e algo da rotina que eu falo como faria a sequência. Pra mostrar pra elas que pode ser simples mesmo sabe?",
  } }, pesquisa);
  assert.ok(rel[0].enquete && rel.at(-1).caixinha);
  assert.deepEqual(rel[0].enquete.opcoes, ["Acho", "Não acho"]);
  assert.match(rel[2].texto, /o que você vende/);
  const ide = gerarSequencia("identificacao", { respostas: {
    reclamam: "Por aqui é unânime: elas sempre ficam perdidas ou não sabem o que postar nos stories.",
    sente: "Ela acha que todo tem assunto e ela não. Que todo mundo sabe o que fazer, menos ela. E aí ela acaba desistindo de postar.",
    pensa: "Sempre pensa que o problema é com ela, que não tem de interessante pra contar, acha que já falou tudo que tinha pra falar.",
    perceba: "Eu quero que ela veja que o dia dia dela é uma fonte infinita de conteúdo, que ela só precisar saber como linkar a rotina com o que ela quer falar para os seguidores.",
    ajuda: "Elas só precisam de uma estrutura pra colocar suas ideias, já tá muito claro que ter acesso a muitas IAs não resolvem a raiz do problema porque elas se sentem inseguras, o mercado colocou muitas regras e tirou a liberdade de criação. O meu objetivo é mostrar justamente o contrário. Descomplicar mesmo a criação de stories.",
  } }, pesquisa);
  const ideTexto = ide.map((t) => t.texto).join("\n");
  assert.match(ide[0].texto, /fico perdida/);
  assert.match(ideTexto, /dia a dia/);
  assert.ok(!/dia dia|todo tem assunto/.test(ideTexto));
});

test("compradora simulada detalhada com erros de ortografia gera limpo nas 4", () => {
  const pesquisa = { servicos: "alongamento em fibra", defende: "unha bonita sem machucar a unha natural" };
  const venda = gerarSequencia("venda", { respostas: {
    aconteceu: "Toda semana chega cliente aqui falando que tem vergonha de mostrar a mao nas fotos porque a unha quebra, descama e nunca cresce, e ela acha que a unha dela nao tem jeito",
    relacao: "Isso tem tudo a ver com meu trabalho porque eu trabalho justamente com alongamento que protege a unha natural enquanto ela cresce, sem deixar aquele aspecto artificial que todo mundo reconhece de longe",
    sente: "Ela se sente desleixada, esconde a mao na hora da foto, evita gesticular conversando e fica comparando a unha dela com a das amigas",
    ajuda: "Eu faço alongamento em fibra com preparacao cuidadosa e manutencao programada, e tenho feedback de cliente que voltou depois de 30 dias com a unha intacta falando que finalmente conseguiu deixar crescer",
    caminho: "Ela pode me chamar no WhatsApp pelo link da bio pra agendar uma avaliacao sem compromisso",
  } }, pesquisa);
  const texto = venda.map((t) => t.texto).join("\n");
  assert.match(texto, /mão/);
  assert.match(texto, /preparação cuidadosa e manutenção programada/);
  assert.match(texto, /\[Print do feedback/);
  assert.match(venda.at(-1).texto, /WhatsApp pra agendar uma avaliação/);
  assert.ok(!/\bnao\b|\bmao\b|preparacao|manutencao/.test(texto));
});

test("compradora simulada nova, confeiteira, gera narrativa curta sem colar resposta", () => {
  const pesquisa = { servicos: "bolo de festa sob encomenda", defende: "bolo pensado pra festa, não só pra foto" };
  const venda = gerarSequencia("venda", { respostas: {
    aconteceu: "Toda semana chega mae aqui falando que tem medo de encomendar bolo pra festa no parque porque ja viu bolo derretendo, escorrendo e estragando a foto dos parabens",
    relacao: "Isso tem a ver com meu trabalho porque eu monto bolo pensando no local, no calor e no tempo que ele vai ficar fora da geladeira, sem deixar ele sem graca",
    sente: "Ela fica ansiosa, imagina todo mundo olhando o bolo torto, tem vergonha de ter economizado e sente que estragou o aniversario do filho",
    ajuda: "Eu faco bolo de festa com cobertura estavel, recheio firme e orientacao de conservacao, tenho feedback de mae que fez festa no parque as tres da tarde e o bolo chegou inteiro nos parabens",
    caminho: "Ela pode me chamar no whatsapp pra pedir orcamento da data dela",
  } }, pesquisa);
  const texto = venda.map((t) => t.texto).join("\n");
  assert.match(venda[0].texto, /medo de encomendar bolo pra festa no parque/);
  assert.match(texto, /cobertura estável, recheio firme e orientação de conservação/);
  assert.match(texto, /às três da tarde/);
  assert.match(venda.at(-1).texto, /WhatsApp pra pedir orçamento da sua data/);
  assert.ok(!/\bmae\b|parabens|estavel|conservacao|orcamento|aniversario/.test(texto));
  // Nenhuma tela com mais de 3 blocos de texto, sem contar orientação.
  for (const t of venda) {
    assert.ok(t.texto.split("\n").filter((b) => !/^\[.*\]$/.test(b)).length <= 3, t.texto);
  }
});

test("texto longo filtra e encurta, sem picotar nem repetir tudo", () => {
  const telas = gerarSequencia("identificacao", { respostas: {
    reclamam: "elas falam que nao sabem o que postar",
    sente: "ela acha que todo mundo tem assunto e ela nao, que todo mundo sabe o que fazer menos ela, e acaba desistindo de postar toda semana",
    pensa: "ela pensa que o problema é ela, que nao tem nada interessante, que ja falou tudo, que ninguem quer ouvir",
    perceba: "quero que ela perceba que a rotina dela tem assunto todo dia, no atendimento, no cafe, no caminho, nas duvidas que ela ouve",
    ajuda: "o que ajuda é estrutura pra encaixar as ideias, sem regra demais, sem inventar personagem, falando do jeito que ela fala com a cliente, com liberdade pra contar qualquer assunto do dia e transformar em sequencia que prende quem assiste ate o fim",
  } });
  assert.ok(telas.length >= 6, "sequência completa");
  for (const t of telas) {
    const blocos = t.texto.split("\n").filter((b) => !/^\[.*\]$/.test(b));
    assert.ok(blocos.length <= 3, t.texto);
    assert.ok(blocos.join(" ").split(/\s+/).length <= 48, t.texto);
  }
  const total = telas.map((t) => t.texto).join(" ").split(/\s+/).length;
  assert.ok(total < 135, `filtrou, não repetiu tudo: ${total} palavras`);
});

test("caso da Nelly 23/12: abertura pronta entra, meta sai, sem frase de modelo", () => {
  const telas = gerarSequencia("venda", { respostas: {
    aconteceu: 'Recebi o primeiro feedback do Descomplic e ele nem foi lançado ainda. Quero usar pra lançar oficialmente e colocar o link de compra. Não quero usar o print no primeiro story, pensei em começar falando algo tipo: "2026 já acabou." Fale por você! Dia 23/12 e eu aqui lançando oficialmente o Descomplic. Lembram que eu falei que ia resolver o problema de vocês com os stories de uma vez por todas? 👀',
    relacao: "Essa ferramenta resolve um dos maiores problemas das prestadoras de serviços que usam o Instagram pra captar mais clientes: saber o que postar nos stories todos os dias usando recortes da rotina. E o melhor, sem ficar com cara de IA. Como se fosse eu fazendo pra elas.",
    sente: "Quando não sabem o que postar elas se sentem frustradas, se comparam com outras profissionais e com a rotina corrida atendendo clientes acabam por nem postar nada ou fica batendo ponto com frases genéricas de IA",
    ajuda: "O Descomplic nasceu justamente para resolver essa questão de não saber o que postar e mais que isso, é simples e prático de resolver porque são apenas 4 estruturas e stories infinitos. Cada sequência sai com o tempero de cada pessoa, não é copia e cola que serve pra todo mundo. É totalmente personlizado. Sim eu tenho feedback.",
    caminho: "Nessa sequência o link vai nos stories mesmo",
  } });
  assert.equal(telas.length, 6);
  assert.match(telas[0].texto, /2026 já acabou/);
  assert.match(telas[0].texto, /Fale por você!/);
  assert.match(telas[0].texto, /lançando oficialmente o Descomplic/);
  const texto = telas.map((t) => t.texto).join("\n");
  assert.ok(!/quero usar pra lançar|não quero usar o print|pensei em começar/i.test(texto), "meta fora");
  assert.ok(!/E a verdade não é bem essa|É exatamente aí que eu ajudo|Isso acontece com você|Se SIM/.test(texto),
    "sem frase do modelo");
  assert.ok(!/você se sente frustradas/.test(texto), "concordância certa");
  assert.match(texto, /elas se sentem frustradas/);
  assert.match(texto, /cópia e cola/);
  assert.match(texto, /personalizado/);
  assert.match(telas[3].texto, /\[Print do feedback/);
  assert.equal(telas[4].texto, "Você trava sem saber o que postar?");
  assert.ok(!/Você também trava na hora de criar stories/.test(telas[4].texto),
    "pergunta gerada não copia a pergunta do modelo");
  assert.deepEqual(telas[4].enquete.opcoes, ["Travo", "Às vezes", "Comigo tá resolvido"]);
  assert.match(telas[5].texto, /link aqui nos stories e garante o Descomplic/);
});

test("assuntos diferentes geram sem frase de modelo e sem fragmento solto", () => {
  const casos = [
    ["venda", {
      aconteceu: "Ontem uma cliente me mandou foto da unha depois de 25 dias e o alongamento estava intacto, ela disse que pela primeira vez conseguiu deixar a unha natural crescer sem quebrar no trabalho",
      relacao: "Meu trabalho é alongamento em fibra pensado pra rotina de quem usa muito as mãos, com manutenção programada pra unha natural crescer protegida",
      sente: "Quem tem unha fraca se sente desleixada, esconde a mão nas fotos e acha que alongamento é só pra quem não faz nada em casa",
      ajuda: "Eu faço alongamento em fibra com preparação cuidadosa e retorno marcado, e tenho feedback de cliente que voltou com a unha intacta depois de quase um mês",
      caminho: "Ela me chama no WhatsApp pra agendar a avaliação dela",
    }, { servicos: "alongamento em fibra" }],
    ["posicionamento", {
      aconteceu: "Hoje uma mentorada me mostrou uma promessa de faturamento que ela viu num anúncio e perguntou se ela também precisava prometer aquilo pra vender",
      opiniao: "Eu não vendo promessa de resultado que não depende só de mim. Vendo processo, clareza de oferta e constância, que é o que a cliente controla de verdade",
      entendam: "Quero que elas entendam que autoridade não nasce de número inflado, nasce de mostrar o raciocínio por trás de cada decisão do negócio",
      conclusao: "Quem promete o que não controla vende uma vez e perde a confiança na entrega",
      moral: "Prefiro vender menos prometendo o que eu entrego do que vender muito devendo o que eu não controlo",
    }, { defende: "vender sem promessa vazia" }],
    ["relacionamento", {
      conversa: "Hoje eu organizei a gaveta da cozinha em dez minutos e lembrei como casa organizada muda até o humor da manhã",
      enquete: "Se elas acham que organização é dom ou treino ou não",
      mostrar: "Quero mostrar que organização não é casa de revista, é cada coisa ter um lugar que faz sentido pra rotina de quem mora ali",
      caixinha: "Nessa eu quero pedir pra colocar qual cantinho da casa mais irrita elas no dia a dia",
    }, { servicos: "organização residencial" }],
    ["identificacao", {
      reclamam: "As mães sempre falam que o filho chora antes da prova de matemática e diz que nasceu ruim em número",
      sente: "Ela se sente culpada, acha que devia ter percebido antes e fica com medo do filho repetir de ano",
      pensa: "Ela pensa que o problema é o filho, que ele não presta atenção e que matemática não é pra ele",
      perceba: "Quero que ela perceba que quase sempre o buraco é de base, de uma matéria antiga que ficou pra trás e travou tudo que veio depois",
      ajuda: "O que ajuda é voltar no ponto exato onde ele travou e reconstruir dali, com aula particular no ritmo dele e exercício curto todo dia",
    }, { servicos: "aula particular de matemática" }],
  ];
  for (const [tipo, respostas, pesquisa] of casos) {
    const telas = gerarSequencia(tipo, { respostas }, pesquisa);
    const texto = telas.map((t) => t.texto).join("\n");
    assert.ok(telas.every((t) => t.texto.trim()), tipo);
    assert.ok(!/E a verdade não é bem essa|É exatamente aí que eu ajudo|Isso acontece com você|Se SIM|Guarda isso|Responda com sinceridade/.test(texto),
      `${tipo}: sem frase do modelo`);
    assert.ok(!/^(Sem|Como se)\b/m.test(texto), `${tipo}: sem fragmento solto`);
    assert.ok(!/você se sente \w+s\b/.test(texto), `${tipo}: concordância`);
    if (tipo === "venda") {
      assert.equal(telas.at(-2).texto, "Sua unha quebra antes de crescer?");
      assert.deepEqual(telas.at(-2).enquete.opcoes, ["Quebra sempre", "Às vezes", "Cresce bem"]);
    }
  }
});


test("enquete gerada de venda nasce do contexto, sem cópia entre áreas", () => {
  const casos = [
    [{
      aconteceu: "Hoje uma cliente me perguntou se vale a pena contratar arquiteta só pra trocar os móveis da sala",
      relacao: "Meu trabalho é desenhar o ambiente antes de ela gastar, pra ela não comprar sofá grande demais pra sala dela de novo",
      sente: "Quem compra móvel no impulso percebe que a sala ficou apertada e gasta duas vezes",
      ajuda: "Eu faço projeto de interiores com planta e lista de compras por prioridade",
      caminho: "Ela me chama no WhatsApp pra pedir orçamento",
    }, "Você já comprou sofá que não coube na sala?", ["Já", "Quase", "Nunca"]],
    [{
      aconteceu: "Hoje uma paciente chegou com medo de sair daqui com a cara de outra pessoa",
      relacao: "Meu trabalho é harmonização facial respeitando o formato que ela já tem",
      sente: "Ela tem medo ainda de ficar artificial e todo mundo perceber que mexeu",
      ajuda: "Eu faço harmonização facial com avaliação completa antes de qualquer aplicação",
      caminho: "Ela me chama no WhatsApp pra agendar a avaliação",
    }, "Você tem medo de ficar artificial?", ["Muito", "Um pouco", "Nenhum"]],
    [{
      aconteceu: "Semana passada uma cliente abriu o guarda-roupa lotado e usava sempre as mesmas três roupas",
      relacao: "Meu trabalho é montar os looks dela com o que ela já tem",
      sente: "Ela gasta dinheiro em roupa que não resolve a sensação de não ter nada pra usar",
      ajuda: "Eu faço consultoria de imagem com análise do guarda-roupa",
      caminho: "Ela me chama no direct pra garantir a consultoria",
    }, "Você sente que não tem nada pra vestir?", ["Sempre", "Às vezes", "Nunca"]],
    [{
      aconteceu: "Hoje eu vi uma aluna treinando sozinha seguindo vídeo aleatório",
      relacao: "Meu trabalho é montar o treino dela e corrigir a execução por vídeo",
      sente: "Quem treina sozinha trava na carga por medo de se machucar e desiste",
      ajuda: "Eu sou personal trainer online e monto treino individual",
      caminho: "Ela me chama no direct pra garantir a vaga",
    }, "Você trava na carga por medo de se machucar?", ["Travo", "Às vezes", "Comigo tá resolvido"]],
  ];
  const perguntas = new Set();
  for (const [respostas, pergunta, opcoes] of casos) {
    const telas = gerarSequencia("venda", { respostas });
    assert.equal(telas[4].texto, pergunta);
    assert.deepEqual(telas[4].enquete.opcoes, opcoes);
    assert.ok(telas[4].enquete.opcoes.length <= 4);
    perguntas.add(pergunta);
  }
  assert.equal(perguntas.size, casos.length, "nenhuma enquete copiada entre contextos");
  assert.ok(![...perguntas].some((q) => /trava com a unha fraca/.test(q)));

  // Modelo da Nelly intacto: a enquete gerada não mexe na sequência dela.
  const modeloVenda = ESTRUTURAS_MODELO.venda.telas[4];
  assert.equal(modeloVenda.texto, "Você também trava na hora de criar stories?");
  assert.deepEqual(modeloVenda.enquete, ["Travo", "Comigo tá resolvido"]);
});
