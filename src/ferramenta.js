// Ferramenta Descomplic: Pesquisa, planejamento, criação e Banco.
// Regras fechadas com a Nelly; geração determinística, sem ajuste com IA.

export const TIPOS = ["posicionamento", "venda", "relacionamento", "identificacao"];
export const TIPO_NOME = {
  posicionamento: "Posicionamento",
  venda: "Venda",
  relacionamento: "Relacionamento",
  identificacao: "Identificação",
};
export const DIAS = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"];
export const DIA_NOME = {
  seg: "Segunda", ter: "Terça", qua: "Quarta", qui: "Quinta",
  sex: "Sexta", sab: "Sábado", dom: "Domingo",
};
export const OBJETIVOS = [
  { id: "vender_especifico", texto: "Vender um serviço específico" },
  { id: "vender_varios", texto: "Vender vários serviços" },
  { id: "percepcao_valor", texto: "Aumentar a percepção de valor do meu trabalho" },
  { id: "autoridade", texto: "Ser vista como autoridade no que faço" },
  { id: "conexao", texto: "Criar conexão com quem me acompanha" },
];

export const PESQUISA = [
  { id: "profissao", pergunta: "Qual é a sua profissão?", apoio: "Do jeito que você se apresenta para as suas clientes." },
  { id: "servicos", pergunta: "Quais serviços você vende?", apoio: "Os que você quer que as pessoas conheçam e comprem." },
  { id: "relacao", pergunta: "Como é a sua relação com os stories hoje?", apoio: "Posta todo dia, posta quando lembra, trava na hora de postar? Conta do seu jeito." },
  { id: "instagram", pergunta: "Qual é o seu @ no Instagram?", apoio: "O perfil onde você posta os stories." },
  { id: "transformacao", pergunta: "Que transformação as suas clientes têm com o seu trabalho?", apoio: "O que muda na vida delas depois que passam por você." },
  { id: "duvidas", pergunta: "Quais dúvidas você mais recebe das suas clientes?", apoio: "As perguntas que chegam sempre, no direct ou pessoalmente." },
  { id: "resultados", pergunta: "Quais resultados você já entregou?", apoio: "Casos, números, tempo, mudança que você já viu acontecer." },
  { id: "defende", pergunta: "O que você defende no seu trabalho?", apoio: "Aquilo que você faz questão de fazer do seu jeito." },
  { id: "historia", pergunta: "Por que você escolheu essa profissão?", apoio: "A sua história, do seu jeito." },
  { id: "lembrada", pergunta: "Como você quer ser vista e lembrada pelas suas clientes?", apoio: "Quando alguém pensar no que você faz, o que você quer que venha na cabeça dela?" },
];

// Perguntas e estruturas fechadas com a Nelly em 22/12/2026. Exemplo
// embaixo de cada pergunta é a resposta base dela, não a tela da sequência. Ela conta a história respondendo e a ferramenta
// monta a sequência, conectando as ideias sem pulo, qualquer assunto mesmo.
export const TELAS_FIXAS = {
  posicionamento: 6,
  venda: 6,
  relacionamento: 3,
  identificacao: 6,
};

// Orientação dela, 22/12/2026: resposta longa, explicativa e rica em
// detalhes é o diferencial. A compradora conta como numa conversa
// informal com uma pessoa; a ferramenta gera a sequência a partir disso.
const DETALHE = "Conta com detalhes, como se estivesse falando com uma pessoa, numa conversa informal. Quanto mais detalhe você der, mais a sequência sai com o seu tempero.";

export const PERGUNTAS_CRIACAO = {
  posicionamento: [
    { id: "aconteceu", pergunta: "O que aconteceu na sua rotina que você quer contar?",
      apoio: `A cena que te fez pensar nisso: onde foi, quem estava, o que você viu ou ouviu. ${DETALHE}`,
      exemplo: "Quero falar sobre a ferramenta de stories pra copiar e colar que eu criei e deixar claro que já comprei muitos minicursos e que todos eles tinham algo em comum tudo com cara de IA" },
    { id: "opiniao", pergunta: "Qual é a sua opinião sobre isso?",
      apoio: `O que você pensa de verdade, do seu jeito, e por que você defende isso no seu trabalho. ${DETALHE}`,
      exemplo: "Acho absurdo ficarem vendendo coisas que a IA cria de graça. Na verdade o que a prestadora de serviço precisa é só ter as ideias delas organizadas de uma forma atrativa sem aquela comunicação robotiza e fria." },
    { id: "entendam", pergunta: "O que você quer que seus seguidores entendam sobre isso?",
      apoio: `O ponto principal, como se você estivesse explicando pra uma cliente no atendimento. ${DETALHE}`,
      exemplo: "Que a ferramenta que eu criei, o Descomplic não inventa nada, ele organiza a estrutura de acordo com as respostas dela e entrega pronta." },
    { id: "conclusao", pergunta: "E no fim, o que isso te mostrou?",
      apoio: `Sua conclusão e o que você defende, sem repetir a opinião. ${DETALHE}`,
      exemplo: "" },
    { id: "moral", pergunta: "Se você pudesse deixar uma frase pra quem tá assistindo, qual seria?",
      apoio: "Uma frase curta, pra guardar. A moral da história, nas suas palavras.",
      exemplo: "Quem tem repertório/história pra contar, não precisa inventar assunto com IA só precisa saber o que postar e por que" },
  ],
  venda: [
    { id: "aconteceu", pergunta: "O que aconteceu na sua rotina que você quer contar?",
      apoio: `Pode ser algo da rotina, uma dúvida que você recebe, um desabafo, um feedback, um resultado, um bastidor do atendimento ou algo que você percebeu trabalhando. Conta o que aconteceu, do seu jeito. ${DETALHE}`,
      exemplo: "Eu sempre ouço o mesmo tipo de desabafo, prestadoras de serviços que não postam stories porque não sabem o que postar porque acham que não tem na interessante pra contar. Só que isso não é verdade e elas não percebem." },
    { id: "relacao", pergunta: "O que isso tem a ver com o seu trabalho?",
      apoio: `Onde o seu trabalho entra nessa história e o que você faz de diferente. ${DETALHE}`,
      exemplo: "O meu trabalho é justamente mostrar pra elas que elas não precisam inventar nada complicado, a rotina delas já tem conteúdo de sobra. E é aí que eu entro pra mostrar o jeito certo de transformar isso em stories." },
    { id: "sente", pergunta: "Quem vive isso sente o quê?",
      apoio: `A sensação e o prejuízo de continuar assim, do jeito que ela te conta. ${DETALHE}`,
      exemplo: "Elas vivem se comparando com concorrentes, acham que não é pra ela, falam que vai postar, até começa, mas depois apaga e desiste porque acha que não é nada interessante. Só que se ela não postar as pessoas não vão lembrar dela na hora de contratar." },
    { id: "ajuda", pergunta: "Como você ajuda nisso? Tem como comprovar com feedbacks/resultados ou não?",
      apoio: `Como você ajuda, nomeando o que você vende. Se tiver feedback ou resultado, conta aqui. Se não tiver, fala que não tem, sem inventar. ${DETALHE}`,
      exemplo: "Eu criei o Descomplic, onde ela conta o que aconteceu, do jeito dela, em poucas perguntas, sem pensar muito e a ferramenta cria a sequência pra ela copiar e colar.\nAté o momento que respondo essas perguntas eu não tenho feedbacks porque será lançado nos próximos dias." },
    { id: "caminho", pergunta: "Se a pessoa quiser a sua solução, qual é o caminho pra falar com você?",
      apoio: "O próximo passo, direto: link nos stories, WhatsApp, direct. Nomeia o que ela garante.",
      exemplo: "Nessa sequência eu vou colocar o link nos stories mesmo." },
  ],
  relacionamento: [
    { id: "conversa", pergunta: "Sobre o que você quer conversar hoje?",
      apoio: `Assunto leve da sua rotina, cafezinho, bastidor, qualquer assunto mesmo. ${DETALHE}`,
      exemplo: "Quero falar sobre rotina ser chata e sem graça pra postar nos stories e também quero mostrar pra elas que o meu café serve de gancho" },
    { id: "enquete", pergunta: "Qual pergunta sincera você quer fazer na enquete?",
      apoio: "Pergunta simples, pra ela responder sem pensar muito. Se quiser, já fala as duas opções.",
      exemplo: "Se elas acham que a rotina delas é sem graça ou não" },
    { id: "mostrar", pergunta: "O que você quer mostrar pra quem assiste?",
      apoio: `Seu ponto sobre o assunto, conectando com o que você vende, sem vender direto. ${DETALHE}`,
      exemplo: "Quero mostrar que tudo depende de como você fala, que qualquer assunto pode virar uma narrativa envolvente e de forma indireta eu quero citar o Descomplic." },
    { id: "caixinha", pergunta: "O que você quer que coloquem na caixinha?",
      apoio: "Algo concreto pra você responder depois e puxar conversa.",
      exemplo: "Nessa eu quero pedir pra colocar o que elas vendem e algo da rotina que eu falo como faria a sequência. Pra mostrar pra elas que pode ser simples mesmo sabe?" },
  ],
  identificacao: [
    { id: "reclamam", pergunta: "O que seus clientes mais reclamam/desabafam antes de contratar seus serviços?",
      apoio: `O desabafo do jeito que ela fala, com as palavras dela. ${DETALHE}`,
      exemplo: "Por aqui é unânime: elas sempre ficam perdidas ou não sabem o que postar nos stories." },
    { id: "sente", pergunta: "Como a pessoa se sente quando isso acontece?",
      apoio: `A sensação dela nessa hora, sem explicar a causa ainda. ${DETALHE}`,
      exemplo: "Ela acha que todo tem assunto e ela não. Que todo mundo sabe o que fazer, menos ela. E aí ela acaba desistindo de postar." },
    { id: "pensa", pergunta: "O que ela costuma pensar de si mesma nisso?",
      apoio: `O pensamento que ela tem sobre ela, o que ela acha que é o problema. ${DETALHE}`,
      exemplo: "Sempre pensa que o problema é com ela, que não tem de interessante pra contar, acha que já falou tudo que tinha pra falar." },
    { id: "perceba", pergunta: "O que você quer que ela perceba sobre isso?",
      apoio: `A virada: o que ela precisa enxergar pra parar de se culpar. ${DETALHE}`,
      exemplo: "Eu quero que ela veja que o dia dia dela é uma fonte infinita de conteúdo, que ela só precisar saber como linkar a rotina com o que ela quer falar para os seguidores." },
    { id: "ajuda", pergunta: "O que ajuda de verdade nisso?",
      apoio: `O que resolve, simples e direto, do jeito que você explica pra ela. ${DETALHE}`,
      exemplo: "Elas só precisam de uma estrutura pra colocar suas ideias, já tá muito claro que ter acesso a muitas IAs não resolvem a raiz do problema porque elas se sentem inseguras, o mercado colocou muitas regras e tirou a liberdade de criação. O meu objetivo é mostrar justamente o contrário. Descomplicar mesmo a criação de stories." },
  ],
};

function limpo(s) { return String(s ?? "").trim(); }
function junta(...partes) { return partes.map(limpo).filter(Boolean).join("\n\n"); }
function tela(texto, extra = {}) {
  return {
    texto: limpo(texto),
    enquete: extra.enquete || null,
    caixinha: !!extra.caixinha,
  };
}
const FOTO = "[Foto ou print disso, se você tiver]";

function frase(s) {
  const t = limpo(s);
  return /[.!?…]["”]?$/.test(t) ? t : `${t}.`;
}
function maiuscula(s) { return limpo(s).replace(/^./, (c) => c.toUpperCase()); }
function minuscula(s) { return limpo(s).replace(/^./, (c) => c.toLowerCase()); }
function semPonto(s) { return limpo(s).replace(/[.!?…]+$/, ""); }

function nucleo(s) {
  return limpo(s).replace(/\s+/g, " ")
    .replace(/^(eu acho que|acho que|pra mim|para mim|na minha opinião)\s*,?\s*/i, "");
}
const ORTOGRAFIA = [
  [/\bnao\b/gi, "não"], [/\bvoce\b/gi, "você"], [/\bvoces\b/gi, "vocês"],
  [/\btambem\b/gi, "também"], [/\bja\b/gi, "já"], [/\bso\b/gi, "só"],
  [/\bate\b/gi, "até"], [/\bmae(s)?\b/gi, "mãe$1"], [/\bpai(s)?\b/gi, "pai$1"],
  [/\bparabens\b/gi, "parabéns"], [/\bsabado\b/gi, "sábado"],
  [/\bcabeca\b/gi, "cabeça"], [/\bcrianca(s)?\b/gi, "criança$1"],
  [/\baniversario\b/gi, "aniversário"], [/\bestavel\b/gi, "estável"],
  [/\bestaveis\b/gi, "estáveis"], [/\bconservacao\b/gi, "conservação"],
  [/\bfaco\b/gi, "faço"], [/\bgraca\b/gi, "graça"],
  [/\bas tres\b/gi, "às três"], [/\borcamento\b/gi, "orçamento"], [/\bninguem\b/gi, "ninguém"],
  [/\balguem\b/gi, "alguém"], [/\bfamilia\b/gi, "família"],
  [/\bsequencia(s)?\b/gi, "sequência$1"], [/\bhistoria(s)?\b/gi, "história$1"],
  [/\bopiniao\b/gi, "opinião"], [/\bconteudo\b/gi, "conteúdo"],
  [/\bpublico\b/gi, "público"], [/\bservico(s)?\b/gi, "serviço$1"],
  [/\bnegocio(s)?\b/gi, "negócio$1"], [/\bduvida(s)?\b/gi, "dúvida$1"],
  [/\bfacil\b/gi, "fácil"], [/\bdificil\b/gi, "difícil"],
  [/\bpossivel\b/gi, "possível"], [/\bproxim(o|a)\b/gi, "próxim$1"],
  [/\bultim(o|a)\b/gi, "últim$1"], [/\bunic(o|a)\b/gi, "únic$1"],
  [/\botim(o|a)\b/gi, "ótim$1"], [/\bpratic(o|a)\b/gi, "prátic$1"],
  [/\bbasic(o|a)\b/gi, "básic$1"], [/\btecnic(o|a)\b/gi, "técnic$1"],
  [/\bestetica\b/gi, "estética"], [/\bclinica\b/gi, "clínica"],
  [/\bhorario(s)?\b/gi, "horário$1"], [/\bcalendario\b/gi, "calendário"],
  [/\bexperiencia\b/gi, "experiência"], [/\bpaciencia\b/gi, "paciência"],
  [/\bimportancia\b/gi, "importância"], [/\bdiferenca\b/gi, "diferença"],
  [/\bpresenca\b/gi, "presença"], [/\bcomeco\b/gi, "começo"],
  [/\bpreco\b/gi, "preço"], [/\bexercicio(s)?\b/gi, "exercício$1"],
  [/\bmanutencao\b/gi, "manutenção"], [/\borientacao\b/gi, "orientação"],
  [/\bpreparacao\b/gi, "preparação"], [/\bavaliacao\b/gi, "avaliação"],
  [/\bprotecao\b/gi, "proteção"], [/\balimentacao\b/gi, "alimentação"],
  [/\borganizacao\b/gi, "organização"], [/\bcriacao\b/gi, "criação"],
  [/\batencao\b/gi, "atenção"], [/\binformacao\b/gi, "informação"],
  [/\bsolucao\b/gi, "solução"], [/\bprofissao\b/gi, "profissão"],
  [/\btransformacao\b/gi, "transformação"], [/\bpercepcao\b/gi, "percepção"],
  [/\bretencao\b/gi, "retenção"], [/\bharmonizacao\b/gi, "harmonização"],
  [/\baplicacao\b/gi, "aplicação"], [/\bindicacao\b/gi, "indicação"],
  [/\bdecoracao\b/gi, "decoração"], [/\biluminacao\b/gi, "iluminação"],
  [/\bmao(s)?\b/gi, "mão$1"], [/\bagua\b/gi, "água"],
  [/\btras\b/gi, "trás"], [/\bcafe\b/gi, "café"],
  [/\bdia dia\b/gi, "dia a dia"],
  [/\btodo tem\b/gi, "todo mundo tem"],
  [/\bsó precisar\b/gi, "só precisa"],
  [/\brobotiza\b/gi, "robotizada"],
  [/\bcopia\b/gi, "cópia"], [/\bpersonlizado\b/gi, "personalizado"],
  [/\b(todos eles|eles) tinha\b/gi, "$1 tinham"],
  [/\bstories tem\b/gi, "stories têm"],
];
function corrigir(s) {
  let t = String(s ?? "").replace(/\s+/g, " ").trim();
  for (const [re, troca] of ORTOGRAFIA) {
    t = t.replace(re, (m, ...g) => {
      const r = troca.replace(/\$(\d)/g, (_, n) => g[Number(n) - 1] || "");
      return /^[A-ZÀ-Ú]/.test(m) ? r.replace(/^./, (c) => c.toUpperCase()) : r;
    });
  }
  t = t.replace(/\s+([,.!?;:])/g, "$1").replace(/([,.!?;:])(?=[A-Za-zÀ-ú])/g, "$1 ");
  t = t.replace(/(^|\s)(\w+) \2(?=\s|$|[,.!?;:])/gi, "$1$2");
  return t;
}
function frasesDe(s) {
  return corrigir(s).split(/(?<=[.!?])\s+/).map((f) => f.trim()).filter(Boolean);
}
// Geração refeita em 23/12/2026, correção da Nelly: a estrutura se
// adapta ao assunto, não o assunto às palavras do modelo. Modelo e
// resposta base são referência para a compradora olhar e nunca fonte
// de frase para a geração. Cada caso gerado não vira remendo: a regra
// é geral, pela função de cada tela, e monta só com frases completas
// das respostas dela, mais orientação entre colchetes e enquete e CTA
// construídos a partir do assunto e do caminho que ela respondeu.
// Meta-linguagem sai, fala pronta que ela traz entra. Sem IA externa.

const PALAVRAS_VAZIAS = new Set(("a o e de do da dos das em no na nos nas um uma uns umas que pra para por pelo pela com sem se ela elas ele eles você vocês eu meu minha seu sua isso esse essa este esta já não só muito muita mais menos como quando onde porque mas aí então também foi foram ser são está estão tem têm ter vai vão").split(" "));
function conteudo(s) {
  return new Set(corrigir(s).toLowerCase().replace(/[^a-zà-ú0-9\s]/gi, " ")
    .split(/\s+/).filter((p) => p.length > 2 && !PALAVRAS_VAZIAS.has(p)));
}
function sobreposicao(a, b) {
  if (!a.size || !b.size) return 0;
  let iguais = 0;
  for (const p of a) if (b.has(p)) iguais++;
  return iguais / Math.min(a.size, b.size);
}

// Verbos comuns em terceira pessoa do plural e do singular, para
// adaptar a frase inteira quando a tela pede outra pessoa, sempre com
// a concordância certa. Fora desta lista, a frase fica como ela escreveu.
const VERBO_SINGULAR = {
  acham: "acha", sentem: "sente", pensam: "pensa", ficam: "fica",
  precisam: "precisa", querem: "quer", sabem: "sabe", fazem: "faz",
  postam: "posta", vendem: "vende", falam: "fala", vivem: "vive",
  desistem: "desiste", apagam: "apaga", começam: "começa", escondem: "esconde",
  escolhem: "escolhe", percebem: "percebe", conseguem: "consegue",
  comparam: "compara", travam: "trava", sofrem: "sofre", choram: "chora",
  reclamam: "reclama", pedem: "pede", chegam: "chega", voltam: "volta",
  olham: "olha", usam: "usa", compram: "compra", pagam: "paga",
  têm: "tem", são: "é", estão: "está", vão: "vai",
};
const VERBO_PRIMEIRA = {
  ficam: "fico", acham: "acho", sentem: "sinto", pensam: "penso",
  precisam: "preciso", querem: "quero", sabem: "sei", fazem: "faço",
  postam: "posto", vendem: "vendo", falam: "falo", vivem: "vivo",
  desistem: "desisto", apagam: "apago", começam: "começo", escondem: "escondo",
  escolhem: "escolho", percebem: "percebo", conseguem: "consigo",
  comparam: "comparo", travam: "travo", sofrem: "sofro", choram: "choro",
  reclamam: "reclamo", pedem: "peço", chegam: "chego", voltam: "volto",
  olham: "olho", usam: "uso", compram: "compro", pagam: "pago",
  têm: "tenho", são: "sou", estão: "estou", vão: "vou",
  fica: "fico", acha: "acho", sente: "sinto", pensa: "penso",
  precisa: "preciso", quer: "quero", sabe: "sei", faz: "faço",
  posta: "posto", vende: "vendo", fala: "falo", vive: "vivo",
  desiste: "desisto", apaga: "apago", começa: "começo", esconde: "escondo",
  escolhe: "escolho", percebe: "percebo", consegue: "consigo",
  compara: "comparo", trava: "travo", sofre: "sofro", chora: "choro",
  reclama: "reclamo", pede: "peço", chega: "chego", volta: "volto",
  olha: "olho", usa: "uso", compra: "compro", paga: "pago",
  tem: "tenho", é: "sou", está: "estou", vai: "vou",
};

// Instrução para a ferramenta não vai para a tela. O que ela quer que a
// seguidora entenda, veja ou perceba entra pelo conteúdo, sem o molde.
function limparFrase(bruta) {
  let t = corrigir(bruta).replace(/^["“]|["”]$/g, "").trim();
  if (!t) return "";
  // Fala pronta depois de dois pontos ou de aspas já foi separada antes.
  const metaPura = [
    /^(eu\s+)?(quero|vou|pretendo|pensei em|pensando em)\s+(usar|colocar|postar|começar|fazer isso|lançar)\b/i,
    /^não quero\s+(usar|colocar|postar|começar|mostrar)\b/i,
    /^(nessa|nesta)\s+sequência\s+eu\s+(vou|quero)\b/i,
    /^até o momento que respondo\b/i,
    /^(sim|não),?\s+(eu\s+)?(tenho|não tenho)\s+(feedback|resultado|print)/i,
    /^(eu\s+)?não tenho\s+(feedback|resultado|print)/i,
    /^sem\s+(feedback|resultado|print)\s+(ainda|por enquanto)?\.?$/i,
    /^(eu\s+)?quero\s+citar\b/i,
  ];
  if (metaPura.some((re) => re.test(t))) return "";
  const conteudos = [
    /^(?:eu\s+)?quero\s+mostrar\s+(?:pra|para)\s+(?:elas|ela|vocês|você|quem assiste)\s+que\s+/i,
    /^(?:eu\s+)?quero\s+mostrar\s+que\s+/i,
    /^vou\s+(?:te\s+)?mostrar\s+que\s+/i,
    /^que\s+(?=(?:aqui|eu|você|vocês|o|a|quem)\b)/i,
    /^(?:eu\s+)?quero\s+que\s+(?:ela|elas|você|vocês|seus seguidores|quem assiste)\s+(?:veja|vejam|perceba|percebam|entenda|entendam|saiba|saibam)\s+que\s+/i,
    /^o que eu quero que\s+(?:ela|elas|você|vocês|seus seguidores)\s+(?:entenda|entendam|perceba|percebam|veja|vejam)\s+é\s+que\s+/i,
    /^quero\s+deixar\s+claro\s+que\s+/i,
    /^isso tem (?:tudo )?a ver com (?:o )?meu trabalho,?\s+porque\s+(?=(?:eu|a|o|meu|minha)\b)/i,
    /^por aqui é (?:unânime|sempre a mesma coisa)\s*:\s*/i,
    /^(?:elas|ela|clientes|as clientes)\s+(?:sempre\s+)?(?:falam|dizem|reclamam)\s+que\s+/i,
    /^(?:olha|então|assim|basicamente)\s*,\s*/i,
  ];
  for (const re of conteudos) {
    if (re.test(t)) { t = t.replace(re, ""); break; }
  }
  // Assunto anunciado sem conteúdo depois não vira tela.
  if (/^(eu\s+)?quero\s+(falar|contar|conversar)\s+sobre\s+/i.test(t)) {
    const depois = t.split(/\bdeixar claro que\s+/i)[1];
    if (!depois) return "";
    t = depois;
  }
  // Cláusula de intenção no fim da frase sai, o conteúdo fica.
  t = t.replace(/\be que (todos|todas|ele|ela|eles|elas)\b/gi, "e $1");
  t = t.replace(/,?\s+e de forma indireta\s+(?:eu\s+)?quero\s+citar[^.]*$/i, "")
    .replace(/,?\s+sabe\?$/i, "")
    .replace(/\s+/g, " ").trim();
  if (!t) return "";
  return frase(maiuscula(t));
}

// Frase que continua a anterior, sem verbo próprio, cola nela com
// vírgula em vez de virar fragmento solto numa tela.
function ehContinuacao(t) {
  return /^(sem|como se|e o melhor|principalmente|inclusive|do jeito que|pra não|para não)\b/i.test(t)
    && !/[?]$/.test(t);
}
function frasesCompletas(texto) {
  const fora = [];
  for (const parte of String(texto ?? "").split(/\n+/)) {
    for (const bruta of frasesDe(parte)) {
      const f = limparFrase(bruta);
      if (!f) continue;
      if (fora.length && ehContinuacao(f)) {
        const anterior = fora[fora.length - 1].replace(/[.!?…]+$/, "");
        const continuacao = minuscula(f.replace(/^e o melhor,?\s*/i, "").replace(/[.!?…]+$/, ""));
        fora[fora.length - 1] = `${anterior}, ${continuacao}.`;
      } else {
        fora.push(f);
      }
    }
  }
  return fora;
}
// Fala pronta entre aspas é conteúdo e abre a sequência. O resto da
// resposta continua disponível para as telas seguintes.
function separarFalaPronta(texto) {
  const bruto = String(texto ?? "");
  const falas = [];
  let resto = bruto.replace(/"([^"]+)"|“([^”]+)”/g, (_, a, b) => {
    const fala = limparFrase(a || b);
    if (fala) falas.push(fala);
    return "\n";
  });
  if (falas.length) {
    // A instrução que anuncia a fala pronta, na mesma frase dela, sai
    // inteira. O que vem depois das aspas é fala e fica.
    resto = resto.split("\n").map((trecho) =>
      trecho.replace(/^[^.!?]*\b(?:pensei em|pensando em|começar falando|falar algo tipo|algo tipo)\b[^.!?]*$/i, "")
    ).join("\n");
  }
  return { falas, resto };
}
// Escolhe frases inteiras, na ordem dela, sem repetir ideia já usada.
function encurtarFraseLonga(f, limite = 48) {
  if (f.split(/\s+/).length <= limite) return f;
  const partes = f.split(/,\s+/);
  let acumulado = partes[0];
  for (const parte of partes.slice(1)) {
    const candidato = `${acumulado}, ${parte}`;
    if (candidato.split(/\s+/).length > limite) break;
    acumulado = candidato;
  }
  return acumulado.split(/\s+/).length >= 8 ? frase(acumulado) : f;
}
function selecionar(frases, { maxFrases = 2, maxPalavras = 38, vistos = [] } = {}) {
  frases = frases.map((f) => encurtarFraseLonga(f));
  const escolhidas = [];
  let palavras = 0;
  for (const f of frases) {
    if (escolhidas.length >= maxFrases) break;
    const n = f.split(/\s+/).length;
    if (escolhidas.length && palavras + n > maxPalavras) break;
    const c = conteudo(f);
    if ([...vistos, ...escolhidas.map(conteudo)].some((v) => sobreposicao(c, v) >= 0.8)) continue;
    escolhidas.push(f);
    palavras += n;
  }
  escolhidas.forEach((f) => vistos.push(conteudo(f)));
  return escolhidas;
}
function monta(...itens) {
  return itens.flatMap((i) => (Array.isArray(i) ? i : [i]))
    .map((l) => limpo(l)).filter(Boolean)
    .map((l) => /^\[.*\]$/.test(l) ? l : frase(maiuscula(l)))
    .join("\n");
}
// O que ela vende, nas palavras dela: nome próprio que ela cita,
// serviço da Pesquisa ou o que ela diz que faz e vende.
function nomeDoQueVende(ajuda, caminho, servicos) {
  const texto = corrigir(`${ajuda} ${caminho}`);
  const nome = texto.match(/(?:lançando(?: oficialmente)?|criei|criamos|desenvolvi|acesso ao|acesso à|garantir (?:seu |o )?acesso ao|conhecer o|conhecer a)\s+(?:o\s+|a\s+)?([A-ZÀ-Ú][\wÀ-ú]{2,})/)
    || corrigir(ajuda).match(/^O\s+([A-ZÀ-Ú][\wÀ-ú]{2,})\s+(?:nasceu|é|foi criado|foi criada)\b/);
  if (nome) return { nome: nome[1], proprio: true };
  const servico = semPonto(servicos || "");
  if (servico && servico.split(/\s+/).length <= 7 && !/[.!?]/.test(servico)) {
    return { nome: minuscula(servico), proprio: false };
  }
  const faz = corrigir(ajuda).match(/\beu\s+(?:faço|vendo|ofereço|trabalho com|monto|crio)\s+([^,.]+)/i);
  if (faz) {
    const nomeServico = semPonto(faz[1]).replace(/\s+(?:com|pra|para|sem)\s+.*$/i, "").trim();
    if (nomeServico && nomeServico.split(/\s+/).length <= 7) {
      return { nome: minuscula(nomeServico), proprio: false };
    }
  }
  return { nome: "", proprio: false };
}
function sentimentoDe(texto) {
  const m = corrigir(texto).toLowerCase().match(
    /\b(frustrada|perdida|ansiosa|insegura|sozinha|travada|desleixada|envergonhada|culpada|invisível|cansada|sobrecarregada)\b/);
  return m ? m[1] : "";
}
// Enquete gerada de venda, tela 5: pergunta e opções nascem do
// contexto da sequência dela, dor e assunto contados nas respostas.
// Nada de enquete copiada para todas as áreas: Travo só entra quando
// o assunto é travar de verdade. Sem contexto que sustente pergunta
// específica, cai numa pergunta simples e correta, nunca forçada.
// Isto é só a sequência gerada para a compradora; a sequência modelo
// da Nelly e as respostas base dela não mudam e não entram aqui.
function enqueteContextual(respostas, servicos) {
  const sente = corrigir(respostas.sente || "");
  const assunto = corrigir([
    respostas.aconteceu, respostas.relacao, respostas.sente, respostas.ajuda,
  ].filter(Boolean).join(". "));
  const limpar = (trecho, maxPalavras = 8) => semPonto(trecho || "")
    .split(/\s+(?:e acaba|e desiste|e todo mundo|e de|porque|pra ela|para ela|na frente da família)\b/i)[0]
    .split(",")[0]
    .trim()
    .split(/\s+/)
    .slice(0, maxPalavras)
    .join(" ")
    .replace(/\s+(?:de|do|da|dos|das|em|no|na|nos|nas|com|pra|para|e|o|a|os|as|um|uma)$/i, "")
    .trim();

  // Travar de verdade, nomeado por ela: não saber o que fazer ou
  // travar pra, na hora de, na carga. Só aqui entram as opções Travo.
  const opcoesTrava = ["Travo", "Às vezes", "Comigo tá resolvido"];
  const naoSabe = assunto.match(
    /\bnão sab(?:e|em)\s+((?:o que|como|onde|quando)\s+[a-zà-ú]+(?:ar|er|ir)\b(?:\s+(?!(?:ela|elas|você|vocês|se|e)\b)[a-zà-ú]+)?)/i);
  if (naoSabe) {
    return { pergunta: `Você trava sem saber ${limpar(naoSabe[1], 5)}?`, opcoes: opcoesTrava };
  }
  const trava = assunto.match(
    /\btrav(?:a|am|ando|ada|adas|ado|ados)?\s+((?:pra|para|na|no|nas|nos|em|quando|sem)\b[^,.]*)/i);
  if (trava) {
    const momento = limpar(trava[1], 9);
    if (momento.split(/\s+/).length >= 2) {
      return { pergunta: `Você trava ${momento}?`, opcoes: opcoesTrava };
    }
  }

  // Medo nomeado por ela vira a pergunta, com intensidade nas opções.
  const medo = (sente.match(/\bmedo(?: ainda)? de\s+((?:se\s+)?[a-zà-ú]+(?:ar|er|ir)\b[^,.]*)/i)
    || assunto.match(/\bmedo(?: ainda)? de\s+((?:se\s+)?[a-zà-ú]+(?:ar|er|ir)\b[^,.]*)/i));
  if (medo) {
    const receio = limpar(medo[1], 7);
    if (receio.split(/\s+/).length >= 2) {
      return {
        pergunta: `Você tem medo de ${receio}?`,
        opcoes: ["Muito", "Um pouco", "Nenhum"],
      };
    }
  }

  // Algo que quebra antes de crescer, nas palavras dela.
  const quebra = assunto.match(
    /\bdeixar\s+(a|o)\s+([a-zà-ú]+)(?:\s+[a-zà-ú]+)?\s+crescer\s+sem\s+(quebrar|partir|cair)\b/i);
  if (quebra) {
    const possessivo = quebra[1].toLowerCase() === "a" ? "Sua" : "Seu";
    const verbo = { quebrar: "quebra", partir: "parte", cair: "cai" }[quebra[3].toLowerCase()];
    return {
      pergunta: `${possessivo} ${quebra[2].toLowerCase()} ${verbo} antes de crescer?`,
      opcoes: [`${maiuscula(verbo)} sempre`, "Às vezes", "Cresce bem"],
    };
  }

  // Compra que não coube ou apertou o espaço, contada por ela.
  const compra = assunto.match(
    /\bcompr(?:ar|ou|a|ando)\s+(?:um\s+|uma\s+|o\s+|a\s+)?([a-zà-ú]+)\s+grande demais\s+(?:pra|para|na|no)\s+(?:a\s+|o\s+)?([a-zà-ú]+)/i);
  const apertou = /\bapertad[ao]\b/i.test(assunto)
    && assunto.match(/\bcompr(?:ar|ou|a|ando)\s+(?:um\s+|uma\s+|o\s+|a\s+)?([a-zà-ú]+)/i);
  if (compra || apertou) {
    const objeto = (compra || apertou)[1].toLowerCase();
    const lugar = compra ? compra[2].toLowerCase() : "";
    const onde = lugar ? ` na ${lugar}` : " em casa";
    return {
      pergunta: `Você já comprou ${objeto} que não coube${onde}?`,
      opcoes: ["Já", "Quase", "Nunca"],
    };
  }

  // Sensação de não ter o que usar, do jeito que ela contou.
  if (/não ter nada pra (?:usar|vestir)\b/i.test(assunto)) {
    const vestir = /\b(roupa|roupas|guarda-roupa|look|looks|vestir)\b/i.test(assunto);
    return {
      pergunta: `Você sente que não tem nada pra ${vestir ? "vestir" : "usar"}?`,
      opcoes: ["Sempre", "Às vezes", "Nunca"],
    };
  }

  // Sentimento nomeado, sem inventar contexto que ela não contou.
  const sentimento = sentimentoDe(sente);
  if (sentimento) {
    return {
      pergunta: `Você se sente ${sentimento} com isso?`,
      opcoes: ["Sempre", "Às vezes", "Nunca"],
    };
  }

  // Sem dor aproveitável nas respostas, pergunta simples pelo que ela
  // vende, com intensidade. Simples e correta, nunca forçada.
  const { nome, proprio } = nomeDoQueVende(respostas.ajuda, respostas.caminho, servicos);
  if (nome) {
    return {
      pergunta: `Ter ${proprio ? `o ${nome}` : nome} resolveria pra você?`,
      opcoes: ["Com certeza", "Acredito que sim", "Não resolve"],
    };
  }
  return {
    pergunta: "Isso já aconteceu com você?",
    opcoes: ["Já", "Quase", "Nunca"],
  };
}
const IMPERATIVO = {
  clicar: "Clica", garantir: "garante", chamar: "chama", agendar: "agenda",
  pedir: "pede", mandar: "manda", entrar: "entra", conhecer: "conhece",
  garantir_: "garante",
};
function ctaDe(caminho, ajuda, servicos) {
  const bruto = corrigir(caminho);
  const { nome, proprio } = nomeDoQueVende(ajuda, caminho, servicos);
  // Caminho que ela já escreveu como chamada entra como ela escreveu,
  // só com o verbo no imperativo quando ela escreveu no infinitivo.
  const chamada = frasesCompletas(bruto).find((f) =>
    /^(me chama|clica|garante|agenda|pede|manda|entra|chama)\b/i.test(f));
  if (chamada) {
    const orientacao = /whatsapp/i.test(chamada) ? "[link do meu WhatsApp]"
      : /link/i.test(chamada) ? "[link]" : "";
    return monta(chamada, orientacao);
  }
  const infinitivo = bruto.match(/^(clicar|garantir|chamar|agendar|pedir|mandar|entrar|conhecer)\b\s*(.*)$/i);
  if (infinitivo) {
    const resto = semPonto(infinitivo[2])
      .replace(/\be garantir\b/i, "e garante").replace(/\be clicar\b/i, "e clica");
    const texto = `${IMPERATIVO[infinitivo[1].toLowerCase()]} ${resto}`.trim();
    const orientacao = /whatsapp/i.test(texto) ? "[link do meu WhatsApp]"
      : /link/i.test(texto) ? "[link]" : "";
    return monta(texto, orientacao);
  }
  const finalidade = (bruto.match(/\b(?:pra|para)\s+([a-zà-ú]+(?:\s+[^,.]+)?)$/i) || [])[1];
  const possessivo = (texto) => texto
    .replace(/\b(do|da|de|o|a)\s+([a-zà-ú]+)\s+del[ae]\b/gi, (_, artigo, nome) => {
      const feminino = /(a|ão|dade|gem)$/i.test(nome);
      const base = artigo.toLowerCase() === "de" ? "da" : artigo.toLowerCase();
      return `${feminino ? base.replace(/o$/, "a") : base.replace(/a$/, "o")} ${feminino ? "sua" : "seu"} ${nome}`;
    })
    .replace(/\b([a-zà-ú]+)\s+del[ae]\b/gi, (_, nome) =>
      `${/(a|ão|dade|gem)$/i.test(nome) ? "sua" : "seu"} ${nome}`);
  const objetivo = finalidade ? possessivo(semPonto(finalidade)) : "";
  if (/whatsapp/i.test(bruto)) {
    return monta(
      `Me chama no WhatsApp${objetivo ? ` pra ${objetivo}` : nome && !proprio ? ` pra garantir ${nome}` : ""}.`,
      "[link do meu WhatsApp]");
  }
  if (/direct/i.test(bruto)) {
    return monta(`Me chama no direct${objetivo ? ` pra ${objetivo}` : nome ? ` e garante ${proprio ? `o ${nome}` : nome}` : ""}.`);
  }
  // Link nos stories ou na bio: chamada direta nomeando o que ela vende.
  const destino = /bio/i.test(bruto) ? "no link da bio" : "no link aqui nos stories";
  const acao = objetivo
    ? `Clica ${destino} pra ${objetivo}.`
    : nome
      ? `Clica ${destino} e garante ${proprio ? `o ${nome}` : nome}.`
      : `Clica ${destino}.`;
  return monta(acao, "[link]");
}
function temProva(ajuda) {
  return /\b(feedback|depoimento|print|resultado|avaliação positiva)\b/i.test(ajuda)
    && !/não tenho|sem feedback|sem resultado|ainda não/i.test(ajuda);
}
// Desabafo da cliente em primeira pessoa, adaptando a frase inteira.
// Verbo fora da lista mantém a frase como ela escreveu, sem aspas.
function desabafoEmPrimeiraPessoa(texto) {
  const frases = frasesCompletas(texto);
  if (!frases.length) return { texto: "", citado: false };
  let t = semPonto(frases[0]);
  if (/^(eu|fico|acho|sinto|penso|preciso|quero|sei|não sei|nunca|tenho|estou|sou)\b/i.test(t)) {
    return { texto: frase(maiuscula(t)), citado: true };
  }
  const sujeito = t.match(/^(elas|ela|clientes|as clientes)\s+(sempre\s+)?(\w+)\b/i);
  if (!sujeito || !VERBO_PRIMEIRA[sujeito[3].toLowerCase()]) {
    return { texto: frase(maiuscula(t)), citado: false };
  }
  t = t.replace(/^(elas|ela|clientes|as clientes)\s+(sempre\s+)?(\w+)\b/i,
    (_, _s, sempre, verbo) => `${sempre ? "Sempre " : ""}${VERBO_PRIMEIRA[verbo.toLowerCase()]}`);
  t = t.replace(/\b(não|nunca)\s+(\w+)\b/gi, (m, neg, verbo) =>
    VERBO_PRIMEIRA[verbo.toLowerCase()] ? `${neg} ${VERBO_PRIMEIRA[verbo.toLowerCase()]}` : m);
  t = t.replace(/\b(perdidas|frustradas|inseguras|ansiosas|sozinhas|travadas|desleixadas|culpadas|cansadas)\b/gi,
    (m) => m.slice(0, -1));
  t = t.replace(/\bminha unha dela\b/gi, "minha unha")
    .replace(/\ba unha dela\b/gi, "minha unha")
    .replace(/\brotina dela\b/gi, "minha rotina")
    .replace(/\bdela\b/gi, "minha").replace(/\bdelas\b/gi, "minha");
  return { texto: frase(maiuscula(t)), citado: true };
}

export function gerarSequencia(tipo, criacao, pesquisa = {}) {
  const r = {};
  for (const q of PERGUNTAS_CRIACAO[tipo] || []) {
    r[q.id] = limpo(criacao?.respostas?.[q.id] ?? criacao?.[q.id]);
  }
  const pq = pesquisa?.respostas || pesquisa || {};
  const servicos = semPonto(nucleo(pq.servicos || ""));
  const defende = semPonto(nucleo(pq.defende || ""));
  const vistos = [];
  let telas;

  if (tipo === "venda") {
    // Função das telas: abertura do assunto, ligação com o trabalho,
    // sentimento e prejuízo, como ajuda com prova se houver, enquete
    // sobre travar naquilo e CTA pelo caminho dela. Assunto livre.
    const { falas, resto } = separarFalaPronta(r.aconteceu);
    const doAssunto = frasesCompletas(resto);
    let abertura;
    let sobraDoAssunto = [];
    if (falas.length) {
      // Fala pronta abre, e a fala direta que vem depois dela continua
      // na abertura. O relato do que aconteceu entra na tela seguinte.
      const inicioDireto = doAssunto.findIndex((f) =>
        /^(fale|lembram|olha|você|vocês|gente|presta atenção)\b/i.test(f) || /[?!]$/.test(f));
      const diretas = inicioDireto >= 0 ? doAssunto.slice(inicioDireto) : [];
      abertura = selecionar([...falas, ...diretas], { maxFrases: 3, maxPalavras: 40, vistos });
      sobraDoAssunto = doAssunto.filter((f) => !diretas.includes(f));
    } else {
      abertura = selecionar(doAssunto, { maxFrases: 2, maxPalavras: 36, vistos });
      sobraDoAssunto = doAssunto.filter((f) => !abertura.includes(f));
    }
    const ligacao = selecionar(
      [...sobraDoAssunto.slice(0, 1), ...frasesCompletas(r.relacao)],
      { maxFrases: 2, maxPalavras: 58, vistos });
    const sente = selecionar(frasesCompletas(r.sente),
      { maxFrases: 2, maxPalavras: 58, vistos });
    const ajuda = selecionar(frasesCompletas(r.ajuda),
      { maxFrases: 3, maxPalavras: 58, vistos });
    const enquete = enqueteContextual(r, servicos);
    telas = [
      tela(junta(monta(abertura), FOTO)),
      tela(monta(ligacao)),
      tela(monta(sente)),
      tela(junta(monta(ajuda), temProva(r.ajuda) ? "[Print do feedback ou do resultado]" : "")),
      tela(enquete.pergunta, { enquete }),
      tela(ctaDe(r.caminho, r.ajuda, servicos)),
    ];
  } else if (tipo === "posicionamento") {
    // Opinião e o que ela defende. Abertura segura a explicação, a
    // frase que ela quer deixar fecha com enquete de concordância.
    const { falas, resto } = separarFalaPronta(r.aconteceu);
    const cena = falas.length ? falas : frasesCompletas(resto);
    let abertura = selecionar(cena, { maxFrases: 1, maxPalavras: 34, vistos });
    let motivo = [];
    if (abertura.length && /\s+porque\s+/i.test(abertura[0])
      && abertura[0].split(/\s+/).length > 12) {
      const [antes, depois] = abertura[0].split(/\s+porque\s+/i);
      abertura = [frase(antes)];
      motivo = [frase(maiuscula(`porque ${depois}`))];
    }
    const opiniao = selecionar([...motivo, ...frasesCompletas(r.opiniao)],
      { maxFrases: 2, maxPalavras: 42, vistos });
    const entendam = selecionar(frasesCompletas(r.entendam),
      { maxFrases: 2, maxPalavras: 40, vistos });
    const conclusao = selecionar(frasesCompletas(r.conclusao),
      { maxFrases: 2, maxPalavras: 40, vistos });
    const moral = selecionar(frasesCompletas(r.moral),
      { maxFrases: 2, maxPalavras: 36, vistos });
    const defesa = defende && !conclusao.length
      ? [frase(`Eu defendo ${minuscula(defende.replace(/^eu defendo\s+/i, ""))}`)]
      : [];
    // A frase final pode virar duas telas cortando numa vírgula ou num
    // contraste dela, nunca no meio de uma ideia.
    let moralPartes = moral;
    if (moral.length === 1) {
      const corte = moral[0].match(/^(.{20,}?)(?:,\s+|\s+)(?=(?:só precisa|não precisa|mas|porque)\b)(.+)$/i);
      if (corte && corte[2].split(/\s+/).length >= 4) {
        moralPartes = [frase(corte[1]), frase(maiuscula(corte[2]))];
      }
    }
    const fechamento = moralPartes.slice(-1);
    const grupos = [
      opiniao, entendam,
      conclusao.length ? conclusao : defesa,
      moralPartes.slice(0, -1),
    ];
    let fechamentoTela = fechamento;
    if (!grupos[3].length) {
      // Sem segunda parte da frase final, a frase final entra na tela
      // 5 e a enquete fecha sozinha, sem repetir texto nem tirar a
      // opinião do lugar dela.
      grupos[3] = fechamento;
      fechamentoTela = [];
    }
    const pergunta = "Você concorda?";
    telas = [
      tela(junta(monta(abertura), FOTO)),
      ...grupos.map((g) => tela(monta(g))),
      tela(monta(fechamentoTela, pergunta), {
        enquete: { pergunta, opcoes: ["Concordo", "Penso diferente"] },
      }),
    ];
  } else if (tipo === "relacionamento") {
    // Enquete primeiro, ponto dela no meio, caixinha por último com
    // orientação para semear as primeiras perguntas.
    const conversa = selecionar(frasesCompletas(r.conversa),
      { maxFrases: 1, maxPalavras: 30, vistos });
    const brutoEnquete = corrigir(r.enquete);
    let pergunta = "";
    let opcoes = null;
    const comOpcoes = brutoEnquete.match(/^(.*?\?)\s*(.+?)\s+ou\s+(.+?)\.?$/i);
    if (comOpcoes) {
      pergunta = comOpcoes[1].trim();
      opcoes = [semPonto(comOpcoes[2]), semPonto(comOpcoes[3])];
    } else if (/\?/.test(brutoEnquete)) {
      pergunta = brutoEnquete.split("?")[0].trim() + "?";
    } else {
      // "Se elas acham que a rotina delas é sem graça ou não" vira
      // pergunta direta para quem assiste, frase inteira adaptada.
      let t = semPonto(brutoEnquete).replace(/\s+ou não$/i, "");
      t = t.replace(/^se\s+(elas|ela)\s+(\w+)\s+que\s+/i, (_, _s, verbo) =>
        VERBO_SINGULAR[verbo.toLowerCase()] ? `Você ${VERBO_SINGULAR[verbo.toLowerCase()]} que ` : "Você ");
      t = t.replace(/\b(\w+)\s+delas\b/gi, "sua $1").replace(/\b(\w+)\s+dela\b/gi, "sua $1");
      pergunta = `${maiuscula(t)}?`;
    }
    if (!opcoes) {
      const verbo = (pergunta.match(/^Você\s+(\w+)\b/i) || [])[1]?.toLowerCase();
      const primeira = { acha: "Acho", sente: "Sinto", pensa: "Penso", fica: "Fico",
        quer: "Quero", sabe: "Sei", faz: "Faço", posta: "Posto", usa: "Uso" }[verbo];
      opcoes = primeira ? [primeira, `Não ${minuscula(primeira)}`] : ["Sim", "Não"];
    }
    const mostrar = selecionar(frasesCompletas(r.mostrar),
      { maxFrases: 2, maxPalavras: 40, vistos });
    let caixinhaTexto = corrigir(r.caixinha);
    const pedido = caixinhaTexto.match(
      /(?:quero pedir pra|quero que|pede pra|pedir pra)\s+(?:colocarem|coloquem|colocar|coloca)\s+(.+)$/i);
    if (pedido) {
      let conteudoCaixinha = semPonto(pedido[1])
        .replace(/\bque eu falo como\b/gi, "que eu te conto como")
        .replace(/\belas\s+(\w+)\b/gi, (m, verbo) =>
          VERBO_SINGULAR[verbo.toLowerCase()] ? `você ${VERBO_SINGULAR[verbo.toLowerCase()]}` : m)
        .replace(/\brotina delas\b/gi, "sua rotina")
        .replace(/\belas\b/gi, "você").replace(/\bela\b/gi, "você");
      caixinhaTexto = `Coloca aqui ${conteudoCaixinha}.`;
    } else {
      caixinhaTexto = monta(selecionar(frasesCompletas(r.caixinha.replace(/\bnessa caixinha\s+/gi, "")),
        { maxFrases: 2, maxPalavras: 36, vistos }));
    }
    const abertura = conversa.length && !sobreposicao(conteudo(conversa[0]), conteudo(pergunta))
      ? [...conversa, pergunta] : [pergunta];
    telas = [
      tela(junta(monta(abertura), FOTO), { enquete: { pergunta, opcoes } }),
      tela(monta(mostrar)),
      tela(junta(caixinhaTexto,
        "[Caixinha de perguntas. Se não chegar pergunta, coloca as primeiras você mesma pra puxar conversa]"),
      { caixinha: true }),
    ];
  } else if (tipo === "identificacao") {
    // Sentimento da cliente no centro: desabafo, sensação, pensamento,
    // virada e o que ajuda, nas palavras dela.
    const desabafo = desabafoEmPrimeiraPessoa(r.reclamam);
    if (desabafo.texto) vistos.push(conteudo(desabafo.texto));
    const sente = selecionar(frasesCompletas(r.sente),
      { maxFrases: 2, maxPalavras: 40, vistos });
    const pensa = selecionar(frasesCompletas(r.pensa),
      { maxFrases: 2, maxPalavras: 40, vistos });
    const perceba = selecionar(frasesCompletas(r.perceba),
      { maxFrases: 2, maxPalavras: 40, vistos });
    const ajuda = selecionar(frasesCompletas(r.ajuda),
      { maxFrases: 3, maxPalavras: 48, vistos });
    const sentimento = sentimentoDe(`${r.reclamam} ${r.sente}`);
    const fechamento = sentimento
      ? `Você também se sente ${sentimento} assim?`
      : "Você também passa por isso?";
    telas = [
      tela(junta(monta(desabafo.citado ? `“${desabafo.texto}”` : desabafo.texto), FOTO)),
      tela(monta(sente)),
      tela(monta(pensa)),
      tela(monta(perceba)),
      tela(monta(ajuda.slice(0, ajuda.length > 2 ? 2 : ajuda.length))),
      tela(monta(ajuda.length > 2 ? ajuda.slice(2) : [], fechamento)),
    ];
  } else {
    throw new Error("estrutura inválida");
  }
  // Nenhuma tela vazia e nenhuma palavra que ela proibiu no fechamento.
  telas = telas.filter((t) => t.texto || t.enquete || t.caixinha);
  for (const t of telas) {
    t.texto = t.texto.replace(/\bsolução\b/gi, "o que eu vendo");
  }
  return telas;
}

// Semana: distribuição aprovada, alternância entre semanas, peso do objetivo.
export function montarSemana(opcoes, dias, semanaIndice = 0) {
  const ordenados = DIAS.filter((d) => dias.includes(d));
  const n = ordenados.length;
  const alterna = semanaIndice % 2 === 0 ? "identificacao" : "relacionamento";
  const alterna2 = semanaIndice % 2 === 0 ? "relacionamento" : "identificacao";
  let tipos;
  if (n <= 2) tipos = ["posicionamento", "venda"];
  else if (n === 3) tipos = ["posicionamento", "venda", alterna];
  else if (n === 4) tipos = ["posicionamento", "venda", "relacionamento", "identificacao"];
  else if (n === 5) tipos = ["posicionamento", "venda", "relacionamento", "identificacao", "venda"];
  else if (n === 6) tipos = ["posicionamento", "venda", "relacionamento", "identificacao", "venda", "posicionamento"];
  else tipos = ["posicionamento", "venda", "relacionamento", "identificacao", "venda", "posicionamento", alterna2];

  // Peso do objetivo: autoridade troca a venda extra por posicionamento;
  // conexão troca a venda extra por relacionamento. Venda continua na semana.
  if (n >= 5 && opcoes.includes("autoridade") && !opcoes.some((o) => o.startsWith("vender"))) {
    tipos[tipos.lastIndexOf("venda")] = "posicionamento";
  } else if (n >= 5 && opcoes.includes("conexao") && !opcoes.some((o) => o.startsWith("vender"))) {
    tipos[tipos.lastIndexOf("venda")] = "relacionamento";
  }
  return ordenados.map((dia, i) => ({ dia, tipo: tipos[i] }));
}

export function segundaDaSemana(dataLocal) {
  const d = new Date(`${dataLocal}T12:00:00Z`);
  const dow = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - dow);
  return d.toISOString().slice(0, 10);
}
export function indiceSemana(dataLocal) {
  const seg = new Date(`${segundaDaSemana(dataLocal)}T12:00:00Z`);
  return Math.floor(seg.getTime() / (7 * 24 * 3600 * 1000));
}
export function dataDoDia(dataLocal, dia) {
  // Próxima ocorrência do dia escolhido, de hoje em diante: dia que já
  // passou nesta semana cai na semana seguinte, nunca em data passada.
  const d = new Date(`${dataLocal}T12:00:00Z`);
  const hojeDow = (d.getUTCDay() + 6) % 7;
  const delta = (DIAS.indexOf(dia) - hojeDow + 7) % 7;
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().slice(0, 10);
}
export function hojeSaoPaulo(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
}

const EMAIL_PRODUTORA = "nellypimentelsm@gmail.com";

export class FerramentaService {
  constructor(store, config = {}) {
    this.store = store;
    this.config = config;
  }
  hoje() { return hojeSaoPaulo(this.config.now ? this.config.now() : new Date()); }
  async contaProdutora(accountId) {
    const account = await this.store.getAccountById(accountId);
    return account?.email?.trim().toLowerCase() === EMAIL_PRODUTORA;
  }

  async estado(accountId) {
    const [pesquisa, planejamento, banco, conjuntos] = await Promise.all([
      this.store.getPesquisa(accountId),
      this.store.getPlanejamento(accountId),
      this.store.listBanco(accountId),
      this.store.listConjuntos(accountId),
    ]);
    const hoje = this.hoje();
    let semana = [];
    if (planejamento) {
      const base = montarSemana(planejamento.opcoes, planejamento.dias, indiceSemana(hoje));
      const trocas = planejamento.trocas || {};
      semana = base.map((s) => {
        const data = dataDoDia(hoje, s.dia);
        return {
          ...s,
          tipo: trocas[`${segundaDaSemana(data)}|${s.dia}`]
            || trocas[`${segundaDaSemana(hoje)}|${s.dia}`] || s.tipo,
          data,
        };
      }).sort((a, b) => a.data.localeCompare(b.data));
    }
    return {
      pesquisa: pesquisa ? pesquisa.respostas : null,
      objetivo: planejamento
        ? { opcoes: planejamento.opcoes, dias: planejamento.dias, semana }
        : null,
      banco: ordenarBanco(banco),
      conjuntos,
      hoje,
    };
  }

  async salvarPesquisa(accountId, respostas) {
    const limpas = {};
    for (const q of PESQUISA) {
      const v = limpo(respostas?.[q.id]).slice(0, 1500);
      if (!v) return { ok: false, error: "responda todas as perguntas" };
      limpas[q.id] = v;
    }
    await this.store.savePesquisa(accountId, limpas, new Date().toISOString());
    return { ok: true };
  }

  async salvarObjetivo(accountId, opcoes, dias) {
    const ops = [...new Set(opcoes || [])].filter((o) => OBJETIVOS.some((x) => x.id === o));
    const ds = DIAS.filter((d) => (dias || []).includes(d));
    if (!ops.length || ops.length > 3) return { ok: false, error: "marque de 1 a 3 objetivos" };
    if (ds.length < 2) return { ok: false, error: "escolha pelo menos 2 dias de postar" };
    const atual = await this.store.getPlanejamento(accountId);
    await this.store.savePlanejamento(accountId, {
      opcoes: ops, dias: ds, trocas: atual?.trocas || {},
    }, new Date().toISOString());
    return { ok: true };
  }

  async trocarEstrutura(accountId, dia, tipo) {
    if (!DIAS.includes(dia) || !TIPOS.includes(tipo)) return { ok: false, error: "dia ou estrutura inválidos" };
    const atual = await this.store.getPlanejamento(accountId);
    if (!atual || !atual.dias.includes(dia)) return { ok: false, error: "monte a semana primeiro" };
    const data = dataDoDia(this.hoje(), dia);
    const trocas = { ...(atual.trocas || {}), [`${segundaDaSemana(data)}|${dia}`]: tipo };
    await this.store.savePlanejamento(accountId, { ...atual, trocas }, new Date().toISOString());
    return { ok: true };
  }

  async criar(accountId, dia, criacao, bancoId) {
    const estado = await this.estado(accountId);
    if (!estado.objetivo) return { ok: false, error: "monte a semana primeiro" };
    const slot = estado.objetivo.semana.find((s) => s.dia === dia);
    if (!slot) return { ok: false, error: "esse dia não está na sua semana" };
    for (const q of PERGUNTAS_CRIACAO[slot.tipo]) {
      if (limpo(criacao?.respostas?.[q.id]).length < 3) {
        return { ok: false, error: "responda todas as perguntas" };
      }
    }

    const produtora = await this.contaProdutora(accountId);
    // Uma sequência por dia planejado: ela pode deixar a semana inteira
    // pronta no mesmo dia, mas dia que já tem sequência não cria outra.
    // A produtora continua sem trava para testar.
    if (!produtora && estado.conjuntos.some((c) => c.dataAlvo === slot.data)) {
      return { ok: false, error: "Esse dia já tem uma sequência pronta." };
    }
    const conjunto = {
      id: crypto.randomUUID(),
      accountId,
      dia,
      tipo: slot.tipo,
      dataAlvo: slot.data,
      criadaEm: new Date().toISOString(),
      telas: gerarSequencia(slot.tipo, criacao, estado.pesquisa || {}),
      criacao,
    };
    await this.store.addConjunto(conjunto);
    if (bancoId) await this.store.marcarBancoUsada(accountId, bancoId, new Date().toISOString());
    return { ok: true, conjunto };
  }

  async salvarEdicao(accountId, conjuntoId, telas) {
    if (!Array.isArray(telas) || !telas.length || telas.length > 20) {
      return { ok: false, error: "telas inválidas" };
    }
    const limpas = telas.map((t) => ({
      texto: limpo(t.texto).slice(0, 3000),
      enquete: t.enquete && Array.isArray(t.enquete.opcoes)
        ? { pergunta: limpo(t.enquete.pergunta).slice(0, 300), opcoes: t.enquete.opcoes.slice(0, 4).map((o) => limpo(o).slice(0, 80)) }
        : null,
      caixinha: !!t.caixinha,
    })).filter((t) => t.texto || t.enquete || t.caixinha);
    const ok = await this.store.updateConjuntoTelas(accountId, conjuntoId, limpas);
    return ok ? { ok: true } : { ok: false, error: "sequência não encontrada" };
  }

  async excluirConjunto(accountId, conjuntoId) {
    const ok = await this.store.deleteConjunto(accountId, conjuntoId);
    return ok ? { ok: true } : { ok: false, error: "sequência não encontrada" };
  }

  async addBanco(accountId, texto) {
    const t = limpo(texto).slice(0, 3000);
    if (!t) return { ok: false, error: "escreve a história primeiro" };
    const item = {
      id: crypto.randomUUID(), accountId, texto: t,
      criadaEm: new Date().toISOString(), usadaEm: null,
    };
    await this.store.addBanco(item);
    return { ok: true, item };
  }
  async editBanco(accountId, id, texto) {
    const t = limpo(texto).slice(0, 3000);
    if (!t) return { ok: false, error: "escreve a história primeiro" };
    const ok = await this.store.updateBanco(accountId, id, t);
    return ok ? { ok: true } : { ok: false, error: "história não encontrada" };
  }
  async deleteBanco(accountId, id) {
    const ok = await this.store.deleteBanco(accountId, id);
    return ok ? { ok: true } : { ok: false, error: "história não encontrada" };
  }
}

export function ordenarBanco(banco) {
  return [...banco].sort((a, b) => {
    const ua = a.usadaEm ? 1 : 0;
    const ub = b.usadaEm ? 1 : 0;
    if (ua !== ub) return ua - ub;
    return String(b.criadaEm).localeCompare(String(a.criadaEm));
  });
}
