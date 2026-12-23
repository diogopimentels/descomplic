// Tela da compradora: ferramenta Descomplic dentro do login.
// Mobile primeiro, paleta do Descomplic, sem verde, sem laranja,
// sem rodapé de protótipo e sem mencionar acesso ou plataforma de venda.
import { MODELOS } from "./modelos.js";
import { ESTRUTURAS_MODELO } from "./estruturas.js";
import {
  PESQUISA, PERGUNTAS_CRIACAO, OBJETIVOS,
  DIAS, DIA_NOME, TIPOS, TIPO_NOME,
} from "./ferramenta.js";

export function appPage(env, account) {
  const dados = JSON.stringify({
    nome: account.name ? String(account.name).trim().split(/\s+/).filter(Boolean)[0] || "" : "",
    pesquisa: PESQUISA,
    criacao: PERGUNTAS_CRIACAO,
    objetivos: OBJETIVOS,
    dias: DIAS, diaNome: DIA_NOME, tipos: TIPOS, tipoNome: TIPO_NOME,
    modelos: MODELOS,
    estruturas: ESTRUTURAS_MODELO,
    whatsapp: env.WHATSAPP_URL || "",
  }).replace(/</g, "\\u003c");

  return new Response(`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Descomplic</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Quicksand:wght@600;700&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: Montserrat, system-ui, -apple-system, sans-serif; background:#f5dabf; color:#2b2b2b; }
  header { background:#6c151e; color:#f5dabf; padding:18px 20px 26px; }
  header .topo { display:flex; justify-content:space-between; align-items:center; max-width:760px; margin:0 auto; }
  header .marca { font-size:26px; font-weight:800; color:#ffffff; }
  header form { margin:0; }
  .topo-acoes { display:flex; align-items:center; gap:10px; }
  .sininho { position:relative; width:42px; height:42px; border-radius:50%; border:1px solid #f5dabf; background:transparent; color:#f5dabf; cursor:pointer; display:grid; place-items:center; padding:0; }
  .sininho svg { width:21px; height:21px; fill:none; stroke:currentColor; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
  .sininho .ponto { position:absolute; top:7px; right:8px; width:10px; height:10px; border-radius:50%; background:#f5dabf; border:2px solid #6c151e; }
  .notificacoes { max-width:760px; margin:14px auto 0; background:#ffffff; color:#2b2b2b; border-radius:16px; padding:18px; }
  .notificacoes h2 { font-size:20px; margin:0 0 6px; }
  .notificacoes p { line-height:1.55; margin:0 0 14px; }
  .suporte { background:#ffffff; border-radius:18px; padding:26px 22px; }
  .suporte p { line-height:1.55; }
  .suporte a { display:block; text-align:center; background:#6c151e; color:#ffffff; text-decoration:none; font-weight:800; border-radius:12px; padding:16px; margin-top:16px; }
  .suporte a:hover, .suporte a:focus-visible { background:#2b2b2b; color:#ffffff; outline:2px solid #f5dabf; outline-offset:2px; }
  .sair { background:transparent; border:1px solid #f5dabf; color:#f5dabf; border-radius:999px; padding:7px 16px; font-weight:700; cursor:pointer; }
  nav { display:flex; flex-wrap:wrap; gap:8px; max-width:760px; margin:16px auto 0; }
  nav a { color:#f5dabf; text-decoration:none; border:1px solid rgba(245,218,191,.55); border-radius:999px; padding:8px 14px; font-size:14px; font-weight:700; }
  nav a.ativo { background:#ffffff; color:#6c151e; border-color:#ffffff; }
  .abertura { max-width:760px; margin:26px auto 0; }
  .selo { letter-spacing:.14em; font-size:12px; font-weight:800; text-transform:uppercase; }
  .abertura h1 { color:#ffffff; font-size:clamp(32px,8vw,52px); line-height:1.08; margin:10px 0; }
  .abertura p { font-size:17px; line-height:1.55; margin:0; max-width:620px; }
  main { max-width:760px; margin:0 auto; padding:22px 16px 60px; }
  section { margin:0 0 34px; }
  section > .selo { color:#6c151e; }
  h2 { color:#6c151e; font-size:27px; margin:6px 0 8px; }
  .sub { line-height:1.55; margin:0 0 16px; }
  .cartao { background:#ffffff; border-radius:18px; padding:22px 20px; }
  .passos { display:grid; gap:10px; }
  .passo { background:#ffffff; border:0; border-radius:14px; padding:16px 18px; display:flex; gap:14px; width:100%; text-align:left; font-family:inherit; color:#2b2b2b; cursor:pointer; }
  .passo b { background:#6c151e; color:#fff; width:30px; height:30px; border-radius:50%; display:grid; place-items:center; flex:none; }
  .passo h3 { margin:2px 0 4px; font-size:17px; }
  .passo p { margin:0; line-height:1.5; }
  .atalhos { display:flex; flex-wrap:wrap; gap:8px; margin:0 0 26px; }
  .atalho { border:0; border-radius:10px; padding:12px 16px; font-weight:800; cursor:pointer; font-family:inherit; background:#ffffff; color:#2b2b2b; }
  .atalho.ativo { background:#6c151e; color:#ffffff; }
  button.acao { width:100%; background:#6c151e; color:#ffffff; border:0; border-radius:12px; padding:16px; font-size:16px; font-weight:800; cursor:pointer; margin-top:18px; }
  button.secundario { background:#ffffff; color:#6c151e; border:2px solid #6c151e; }
  button:disabled { opacity:.45; cursor:default; }
  textarea, input[type=text], input[type=search], select { width:100%; padding:14px; border:1px solid #d8c9b8; border-radius:12px; font-size:16px; font-family:inherit; background:#ffffff; }
  textarea { min-height:110px; resize:vertical; }
  .apoio { color:#5a4a3a; line-height:1.5; margin:6px 0 14px; }
  .contador { font-weight:800; color:#6c151e; margin:0 0 6px; }
  .opcoes { display:grid; gap:10px; }
  .opcao { text-align:left; background:#ffffff; border:2px solid #e4d2ba; border-radius:14px; padding:16px; font-size:16px; font-weight:700; cursor:pointer; font-family:inherit; color:#2b2b2b; }
  .opcao.marcada { border-color:#6c151e; background:#6c151e; color:#ffffff; }
  .dias { display:flex; flex-wrap:wrap; gap:8px; }
  .dia-chip { border:2px solid #e4d2ba; background:#ffffff; border-radius:999px; padding:10px 16px; font-weight:800; cursor:pointer; font-family:inherit; }
  .dia-chip.marcada { background:#6c151e; border-color:#6c151e; color:#ffffff; }
  .semana { display:grid; gap:12px; }
  /* Grade visual da semana, aprovada pela Nelly: grade compacta de
     3 colunas para bater o olho e ver a semana. Cartão baixo e
     cheio, estrutura grande e inteira no centro, objetivo do mês
     como cartão na grade. Lista de cartões intacta abaixo. */
  .planejamento { margin:0 0 18px; }
  .planejamento-titulo { color:#6c151e; font-size:clamp(21px,5.6vw,28px); font-weight:700; line-height:1.12; letter-spacing:-.01em; margin:0 0 12px; }
  .tabela-semana { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:7px; margin:0 -2px; }
  .tabela-dia { display:flex; flex-direction:column; gap:0; padding:0; background:#ffffff; border:1px solid #e4d2ba; border-radius:14px; overflow:hidden; min-height:112px; height:100%; min-width:0; font-family:inherit; color:#2b2b2b; cursor:pointer; text-align:center; }
  .tabela-dia.hoje { border:2px solid #6c151e; }
  .tabela-dia .cabecalho { display:grid; place-items:center; padding:8px 4px; font-size:12.5px; font-weight:800; line-height:1.15; white-space:nowrap; }
  .tabela-dia.bege .cabecalho { background:#f5dabf; color:#6c151e; }
  .tabela-dia.marsala .cabecalho { background:#9c3d47; color:#f5dabf; }
  .tabela-dia .celula { flex:1; background:#ffffff; padding:10px 2px 12px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:7px; }
  .tabela-dia .estrutura { color:#6c151e; font-size:13.5px; font-weight:800; line-height:1.2; letter-spacing:-.035em; white-space:nowrap; }
  .tabela-dia .status { font-size:10.5px; font-weight:700; letter-spacing:.05em; text-transform:uppercase; color:#5c554e; }
  .tabela-dia.hoje .status, .tabela-dia .status.criada { color:#6c151e; font-weight:800; }
  .objetivo-cartao { background:#6c151e; border-radius:14px; padding:12px 14px; min-height:112px; display:flex; flex-direction:column; justify-content:center; gap:6px; }
  .objetivo-cartao.span-2 { grid-column:span 2; }
  .objetivo-cartao.span-3 { grid-column:span 3; min-height:0; padding:14px 16px; }
  .objetivo-cartao .rotulo { color:#f5dabf; font-size:10.5px; font-weight:800; letter-spacing:.12em; text-transform:uppercase; }
  .objetivo-cartao ul { margin:0; padding:0; list-style:none; display:grid; gap:3px; }
  .objetivo-cartao li { color:#ffffff; font-size:12px; font-weight:600; line-height:1.35; }
  .objetivo-cartao li::before { content:"· "; color:#f5dabf; font-weight:800; }
  .dia-card { background:#ffffff; border-radius:16px; padding:18px; min-width:0; overflow:hidden; }
  .dia-card .quando { font-size:13px; font-weight:800; letter-spacing:.08em; text-transform:uppercase; color:#6c151e; }
  .dia-card h3 { margin:4px 0 12px; font-size:21px; color:#6c151e; }
  .dia-card .linha { display:flex; gap:8px; flex-wrap:wrap; }
  .dia-card select { flex:1; min-width:150px; }
  .mini { border:0; border-radius:10px; padding:12px 16px; font-weight:800; cursor:pointer; font-family:inherit; background:#6c151e; color:#ffffff; }
  .mini.claro { background:#f5dabf; color:#6c151e; }
  .feita { font-weight:800; color:#6c151e; }
  .areas { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; }
  .area-chip { border:2px solid #6c151e; color:#6c151e; background:transparent; border-radius:999px; padding:9px 15px; font-weight:800; cursor:pointer; font-family:inherit; }
  .area-chip.marcada { background:#6c151e; color:#ffffff; }
  .estruturas { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:16px; }
  .story { max-width:340px; margin:0 auto; aspect-ratio:9/16; max-height:600px; width:100%; border-radius:22px; background:#6c151e; color:#ffffff; padding:18px; display:flex; flex-direction:column; position:relative; overflow:hidden; }
  .story.alt { background:#f5dabf; color:#6c151e; }
  .story.alt .barrinhas i { background:rgba(108,21,30,.25); }
  .story.alt .barrinhas i.on { background:#6c151e; }
  .barrinhas { display:flex; gap:5px; margin-bottom:18px; }
  .barrinhas i { flex:1; height:4px; border-radius:99px; background:rgba(255,255,255,.35); }
  .barrinhas i.on { background:#ffffff; }
  .story-conteudo { flex:1; min-height:0; display:flex; flex-direction:column; justify-content:center; }
  /* Edição dela: texto à esquerda, bloco principal maior em negrito,
     blocos menores depois com respiro e frase de destaque.
     Sans parecida com a Classic dela, sem serifa. */
  .story .texto { font-family:Classic, Inter, system-ui, -apple-system, sans-serif;
    font-size:11px; font-weight:600; line-height:1.24; letter-spacing:-.008em; overflow-y:auto;
    display:flex; flex-direction:column; align-items:flex-start; gap:9px; text-align:left;
    text-shadow:none; }
  .story .texto .bloco { margin:0; width:100%; text-align:left; text-shadow:none; }
  .story .texto .bloco.principal { font-size:1.42em; font-weight:750; line-height:1.16; letter-spacing:-.018em; }
  .story .texto .bloco.secundario { font-size:1em; font-weight:600; line-height:1.24; }
  /* Destaque só na cor, sem sombra, sem fundo e sem sublinhado atrás das letras. */
  .story .texto .destaque { color:#f5dabf; font-weight:800; background:none;
    text-decoration:none; text-shadow:none; }
  .story.alt .texto { color:#7a2a32; }
  .story.alt .texto .destaque { color:#6c151e; background:none; padding:0;
    border-radius:0; text-decoration:none; text-shadow:none; }
  .enquete { background:#ffffff; border-radius:20px; padding:12px; margin-top:14px; }
  .enquete .pilula { border-radius:999px; padding:8px 11px; font-weight:800; font-size:12px; display:flex; justify-content:space-between; gap:8px; margin-top:8px; }
  .enquete .pilula:first-child { margin-top:0; background:#6c151e; color:#ffffff; }
  .enquete .pilula:not(:first-child) { background:#f5dabf; color:#6c151e; }
  .caixinha { position:relative; align-self:center; width:92%; background:#ffffff; color:#111111; border-radius:18px; padding:38px 18px 18px; margin-top:34px; text-align:center; box-shadow:none; }
  .caixinha-foto { position:absolute; top:-24px; left:50%; transform:translateX(-50%); width:48px; height:48px; border-radius:50%; background:#f5dabf; color:#6c151e; border:3px solid #ffffff; display:flex; align-items:center; justify-content:center; overflow:hidden; }
  .caixinha-foto svg { width:30px; height:30px; display:block; }
  .caixinha-titulo { font-size:16px; line-height:1.25; font-weight:500; letter-spacing:-.015em; margin:0 2px 18px; color:#111111; }
  .caixinha-campo { background:#e7e7e7; border-radius:12px; min-height:54px; padding:8px 14px; display:flex; align-items:center; justify-content:center; text-align:center; }
  .caixinha-campo span { color:#666666; font-size:13px; line-height:1.2; }
  .nav-telas { display:flex; gap:8px; max-width:340px; margin:12px auto 0; }
  .nav-telas button { flex:1; }
  /* Padrão de todas as sequências: telas menores, uma ao lado da outra
     rolando de lado, fundo marsala e bege intercalados. */
  .telas-lado { display:flex; gap:10px; overflow-x:auto; padding:6px 2px 16px;
    scroll-snap-type:x mandatory; -webkit-overflow-scrolling:touch; }
  .tela-item { flex:0 0 min(39vw, 150px); width:min(39vw, 150px); min-width:0; scroll-snap-align:start; }
  .tela-item .story { box-sizing:border-box; width:100%; height:min(69.5vw, 267px); min-height:0; max-height:267px;
    max-width:none; margin:0; padding:11px 10px; border-radius:15px; }
  .telas-lado .story-conteudo, .telas-lado .story .texto { min-height:0; }
  .telas-lado .barrinhas { margin-bottom:8px; }
  .telas-lado .story .texto { font-size:7.4px; line-height:1.2; gap:7px;
    text-wrap:pretty; overflow-wrap:normal; word-break:normal; hyphens:none; }
  .telas-lado .story .texto.longo { font-size:6.7px; gap:6px; }
  .telas-lado .story .texto.muito-longo { font-size:6.1px; gap:5px; }
  .telas-lado .enquete { border-radius:12px; padding:7px; margin-top:8px; }
  .telas-lado .enquete .pilula { padding:4px 6px; font-size:7px; margin-top:4px; }
  .telas-lado .caixinha { width:96%; border-radius:12px; padding:24px 9px 9px; margin-top:21px; }
  .telas-lado .caixinha-foto { top:-15px; width:30px; height:30px; border-width:2px; }
  .telas-lado .caixinha-foto svg { width:19px; height:19px; }
  .telas-lado .caixinha-titulo { font-size:8.5px; margin-bottom:6px; }
  .telas-lado .caixinha-campo { border-radius:8px; min-height:34px; padding:5px 7px; }
  .telas-lado .caixinha-campo span { font-size:7.5px; }
  .tela-acoes { display:grid; gap:8px; margin-top:10px; }
  .tela-acoes button { width:100%; }
  .tela-acoes textarea { min-height:130px; }
  .dia-abas { width:100%; display:grid; grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr); gap:8px; margin:14px 0 4px; }
  .dia-aba { border:2px solid #6c151e; background:#ffffff; color:#6c151e; border-radius:10px;
    min-width:0; min-height:46px; padding:10px 4px; font-weight:800; cursor:pointer; font-family:inherit;
    font-size:13.5px; line-height:1.15; letter-spacing:-.02em; white-space:nowrap; }
  .dia-aba.marcada { background:#6c151e; color:#ffffff; }
  .dia-card .telas-lado { gap:10px; }
  .dia-card .tela-item { flex-basis:min(35vw, 132px); width:min(35vw, 132px); }
  .dia-card .story { height:min(62.5vw, 235px); max-height:235px; padding:10px 9px; border-radius:14px; }
  .dia-card .barrinhas { margin-bottom:8px; }
  .dia-card .telas-lado .story .texto { font-size:7px; line-height:1.2; gap:6px;
    text-wrap:pretty; overflow-wrap:normal; word-break:normal; hyphens:none; }
  .dia-card .telas-lado .story .texto.longo { font-size:6.3px; gap:5px; }
  .dia-card .telas-lado .story .texto.muito-longo { font-size:5.8px; gap:5px; }
  .dia-card .enquete { border-radius:12px; padding:7px; margin-top:8px; }
  .dia-card .enquete .pilula { padding:4px 6px; font-size:7px; margin-top:4px; }
  .dia-card .caixinha { width:96%; border-radius:12px; padding:24px 9px 9px; margin-top:21px; }
  .dia-card .caixinha-foto { top:-15px; width:30px; height:30px; border-width:2px; }
  .dia-card .caixinha-foto svg { width:19px; height:19px; }
  .dia-card .caixinha-titulo { font-size:8.5px; margin-bottom:6px; }
  .dia-card .caixinha-campo { border-radius:8px; min-height:34px; padding:5px 7px; }
  .dia-card .caixinha-campo span { font-size:7.5px; }
  .dia-card .tela-acoes { margin-top:7px; }
  .dia-card .tela-acoes .mini { padding:9px 6px; font-size:12px; line-height:1.2; }
  @media (min-width:900px){
    .tela-item { flex-basis:150px; }
    .dia-card .tela-item { flex-basis:132px; }
  }
  .banco-item { background:#ffffff; border-radius:14px; padding:16px 18px; margin-bottom:10px; }
  .banco-item p { margin:0 0 10px; line-height:1.55; white-space:pre-wrap; }
  .banco-item .meta { font-size:13px; color:#5a4a3a; margin-bottom:10px; }
  .selo-usada { display:inline-block; background:#2b2b2b; color:#ffffff; border-radius:999px; padding:3px 10px; font-size:12px; font-weight:800; margin-left:8px; }
  .mes { color:#6c151e; font-size:18px; margin:20px 0 10px; }
  .erro { background:#ffffff; border:2px solid #6c151e; color:#6c151e; border-radius:12px; padding:14px 16px; font-weight:700; line-height:1.5; }
  .ok { background:#6c151e; color:#ffffff; border-radius:12px; padding:14px 16px; font-weight:700; line-height:1.5; white-space:pre-wrap; }
  .escondido { display:none !important; }
  .suporte { margin-top:44px; }
  .consultoria { background:#6c151e; color:#f5dabf; border-radius:18px; padding:26px 22px; margin-top:18px; }
  .consultoria .selo { color:#f5dabf; }
  .consultoria h2 { color:#ffffff; }
  .consultoria p { line-height:1.55; }
  .consultoria a { display:block; text-align:center; background:#f5dabf; color:#6c151e; text-decoration:none; font-weight:800; border-radius:12px; padding:16px; margin-top:16px; }
  .consultoria a:hover, .consultoria a:focus-visible { background:#ffffff; color:#6c151e; outline:2px solid #f5dabf; outline-offset:2px; }
  footer { text-align:center; padding:0 16px 34px; color:#5a4a3a; font-size:14px; }
  .escolha-banco { width:100%; text-align:left; background:#ffffff; border:2px solid #e4d2ba; border-radius:14px; padding:14px 16px; margin-bottom:8px; cursor:pointer; font-family:inherit; font-size:15px; line-height:1.5; color:#2b2b2b; }

  /* Início igual ao protótipo: hero bordô largo, fundo creme claro,
     atalhos retangulares e cartões verticais em grade. */
  body { font-family: Inter, system-ui, -apple-system, sans-serif; }
  header { padding:0 20px 84px; }
  header .topo, header nav, .abertura { max-width:1032px; }
  header .topo { padding:22px 0 20px; border-bottom:1px solid rgba(245,218,191,.28); }
  header .marca { font-family:Quicksand, Inter, sans-serif; font-size:27px; font-weight:700; letter-spacing:-.01em; }
  nav { gap:6px; margin-top:14px; }
  nav a { border:0; border-radius:6px; padding:11px 18px; font-size:15px; font-weight:600; }
  nav a.ativo { background:#ffffff; color:#6c151e; }
  .abertura { margin-top:76px; }
  .abertura .selo { color:#f5dabf; font-size:13px; letter-spacing:.18em; }
  .abertura h1 { font-family:Quicksand, Inter, sans-serif; font-size:clamp(38px,6vw,58px); font-weight:700; letter-spacing:-.02em; line-height:1.12; margin:22px 0 26px; max-width:900px; }
  .abertura p:last-child { color:#f7e8d8; font-size:19px; line-height:1.65; max-width:760px; }
  body.inicio { background:#f6efe6; }
  body.inicio main { max-width:1072px; padding:0 20px 64px; }
  section.inicio { margin:0; padding-bottom:8px; }
  section.inicio .saudacao { font-family:Quicksand, Inter, sans-serif; color:#2b2b2b; font-size:28px; margin:34px 0 18px; }
  section.inicio .atalhos { gap:6px; margin:0 0 0; padding:14px 0; border-bottom:1px solid #e7d9c8; }
  section.inicio .atalho { background:#eee1d1; color:#2b2b2b; border-radius:6px; padding:13px 10px; font-size:14px; font-weight:700; }
  section.inicio .atalho.ativo { background:#6c151e; color:#ffffff; }
  section.inicio.atalhos-fim { padding-top:0; }
  section.inicio.atalhos-fim .atalhos { border-top:1px solid #e7d9c8; }
  section.inicio > .selo { margin:54px 0 0; color:#6c151e; font-size:13px; letter-spacing:.18em; }
  section.inicio > h2:last-of-type { font-family:Quicksand, Inter, sans-serif; color:#2b2b2b; font-size:clamp(36px,5vw,46px); letter-spacing:-.02em; margin:14px 0 30px; }
  section.inicio .passos { grid-template-columns:1fr; gap:18px; }
  section.inicio .passo { display:block; border:1px solid #e8dac9; border-radius:18px; padding:28px; }
  section.inicio .passo b { width:38px; height:38px; margin-bottom:20px; font-size:16px; }
  section.inicio .passo h3 { font-size:19px; margin:0 0 10px; }
  section.inicio .passo p { color:#5c554e; font-size:16px; line-height:1.65; }
  section.inicio button.acao { width:auto; min-width:300px; border-radius:8px; padding:16px 30px; margin-top:34px; }
  section.inicio button.secundario { margin-left:10px; }
  @media (min-width:640px){ section.inicio .passos{grid-template-columns:1fr 1fr;} }
  @media (min-width:960px){ section.inicio .passos{grid-template-columns:1fr 1fr 1fr;} }
  @media (max-width:639px){
    header{padding:0 20px 56px;} .abertura{margin-top:48px;}
    .abertura p:last-child{font-size:17px;}
    section.inicio .saudacao{font-size:24px;margin-top:26px;}
    section.inicio .atalho{padding:12px 15px;font-size:14px;}
    section.inicio > .selo{margin-top:42px;}
    section.inicio .passo{padding:24px;}
    section.inicio button.acao{width:100%;min-width:0;}
    section.inicio button.secundario{margin-left:0;}
  }
  .banners { display:grid; gap:18px; max-width:1032px; margin:0 auto; }
  .banner-pagina { display:block; width:100%; text-align:left; font-family:inherit; cursor:pointer;
    border:1px solid #e8dac9; border-radius:18px; padding:34px 30px; background:#ffffff; color:#2b2b2b; }
  .banner-pagina .selo { color:#6c151e; }
  .banner-pagina h3 { font-family:Quicksand, Inter, sans-serif; font-size:clamp(28px,5vw,38px);
    letter-spacing:-.02em; line-height:1.15; margin:12px 0 10px; }
  .banner-pagina p { color:#5c554e; font-size:17px; line-height:1.6; margin:0; max-width:720px; }
  .banner-pagina .abrir { display:inline-block; margin-top:22px; font-weight:800; font-size:16px; color:#6c151e; }
  .banner-pagina.objetivo { background:#6c151e; border-color:#6c151e; color:#ffffff; }
  .banner-pagina.objetivo .selo { color:#f5dabf; }
  .banner-pagina.objetivo p { color:#f7e8d8; }
  .banner-pagina.objetivo .abrir { color:#f5dabf; }
  .banner-pagina.pratica { background:#f5dabf; border-color:#e4c39a; color:#2b2b2b; }
  .banner-pagina.pratica .selo, .banner-pagina.pratica h3,
  .banner-pagina.pratica .abrir { color:#6c151e; }
  .banner-pagina.pratica p { color:#2b2b2b; }
  .banner-pagina.banco { background:#6c151e; border-color:#6c151e; color:#ffffff; }
  .banner-pagina.banco .selo { color:#f5dabf; }
  .banner-pagina.banco p { color:#f7e8d8; }
  .banner-pagina.banco .abrir { color:#f5dabf; }
  @media (max-width:639px){ .banner-pagina{padding:28px 24px;} }
  body.inicio main > section:not(.inicio) { max-width:760px; margin-left:auto; margin-right:auto; }
  body.inicio main > section:not(.inicio) { margin-bottom:44px; }
  /* Principal numa coluna só, a mesma do banner e do Como funciona:
     Pesquisa, Etapa 1, banners, suporte e consultoria alinham nas
     mesmas bordas, com respiro igual entre as seções. */
  body.inicio main > section#pesquisa, body.inicio main > section#etapa1-concluida,
  body.inicio main > section.banners, body.inicio main > section.suporte,
  body.inicio main > section.consultoria { max-width:1032px; }
  body.inicio main > section#pesquisa, body.inicio main > section#etapa1-concluida { margin-top:46px; }
  body.inicio main > section.suporte { margin-top:0; margin-bottom:18px; padding:30px; }
  body.inicio main > section.consultoria { margin-bottom:0; padding:30px; }
  body.inicio main > section#pesquisa .cartao { padding:28px; }
  body.inicio main > section#pesquisa > button.acao,
  body.inicio main > section#etapa1-concluida > button.acao { width:auto; min-width:300px; padding-left:30px; padding-right:30px; }
  @media (min-width:1072px){
    section.inicio button.acao { min-width:332px; }
    section.inicio button.secundario { margin-left:18px; }
  }
  @media (max-width:639px){
    nav { gap:4px; }
    nav a { padding:8px 12px; font-size:14px; }
    section.inicio .atalho { padding:12px 13px; }
    section.inicio button.secundario { margin-top:12px; }
    body.inicio main > section.suporte, body.inicio main > section.consultoria { padding:24px; }
    body.inicio main > section#pesquisa .cartao { padding:24px; }
    body.inicio main > section#pesquisa > button.acao,
    body.inicio main > section#etapa1-concluida > button.acao { width:100%; min-width:0; }
  }
  /* Página prática abre direto no topo próprio dela, sem repetir o hero
     da principal. A principal continua com o banner original. */
  body.pagina-pratica header { padding-bottom:34px; }
  body.pagina-pratica .abertura { display:none; }
  body.inicio.pagina-pratica main > section#pratica, body.inicio.pagina-pratica main > section#minhas { max-width:1032px; margin-top:46px; }
  body.inicio main > section#minhas { max-width:1032px; }
  @media (max-width:480px){ .estruturas{grid-template-columns:1fr 1fr;} .story .texto{font-size:11px;} .telas-lado .story .texto{font-size:7.4px;} .telas-lado .story .texto.longo{font-size:6.7px;} .telas-lado .story .texto.muito-longo{font-size:6.1px;} .dia-card .telas-lado .story .texto{font-size:7px;} .dia-card .telas-lado .story .texto.longo{font-size:6.3px;} .dia-card .telas-lado .story .texto.muito-longo{font-size:5.8px;} }
</style>
</head>
<body>
<header>
  <div class="topo">
    <span class="marca">Descomplic</span>
    <div class="topo-acoes">
      <button class="sininho" id="sininho" type="button" aria-label="Notificações" aria-expanded="false" onclick="alternarNotificacoes()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>
        <span class="ponto escondido" id="sininho-ponto"></span>
      </button>
      <form method="post" action="/sair"><button class="sair" type="submit">Sair</button></form>
    </div>
  </div>
  <div class="notificacoes escondido" id="notificacoes" role="status"></div>
  <nav id="nav">
    <a href="#comecar" data-aba="comecar" class="ativo" onclick="abrirAba('comecar');return false;">Começar</a>
    <a href="#minhas" data-aba="minhas" onclick="abrirAba('minhas');return false;">Sequências prontas</a>
    <a href="#pratica" data-aba="pratica" onclick="abrirAba('pratica');return false;">Descomplicando os stories na prática</a>
    <a href="#banco" data-aba="banco" onclick="abrirAba('banco');return false;">Banco de histórias</a>
  </nav>
  <div class="abertura">
    <p class="selo">Descomplic · Passo a passo</p>
    <h1>4 estruturas. Stories infinitos.</h1>
    <p>Porque sequência pronta qualquer IA te entrega. Aqui você vai aprender a pegar qualquer assunto da rotina e transformar em gancho e narrativa para os stories. Só 4 modelos de estruturas. E conteúdo infinito.</p>
  </div>
</header>
<main id="main"><p class="sub">Carregando...</p></main>
<footer>Descomplic · Nelly Pimentel</footer>
<script>
const D = ${dados};
let S = null;
let abaDesejada = "";
let vista = { nome: "site", aba: "comecar", passo: 0, respostas: {}, opcoes: [], dias: [] };
const main = document.getElementById("main");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

async function api(rota, metodo = "GET", corpo) {
  const r = await fetch(rota, {
    method: metodo,
    headers: corpo ? { "Content-Type": "application/json" } : {},
    body: corpo ? JSON.stringify(corpo) : undefined,
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.ok === false) throw new Error(j.error || "Algo deu errado. Tenta de novo.");
  return j;
}
async function carregar() {
  S = await api("/api/ferramenta/estado");
  // Entrada sempre na página principal Começar, com Pesquisa salva ou não.
  vista = { nome: "site", aba: "comecar", passo: 0, respostas: {}, opcoes: [], dias: [] };
  // Se ela tocar numa aba enquanto o estado carrega, abre a aba que ela pediu.
  // A Pesquisa incompleta nunca prende a navegação no Começar.
  if (abaDesejada) { vista.aba = abaDesejada; abaDesejada = ""; }
  desenhar();
}
function erroHtml(msg) { return msg ? '<p class="erro">' + esc(msg) + "</p>" : ""; }

function sequenciaDeHoje() {
  if (!S || !S.conjuntos) return null;
  return S.conjuntos.find(c => c.dataAlvo === S.hoje) || null;
}
function atualizarSininho() {
  const ponto = document.getElementById("sininho-ponto");
  if (ponto) ponto.classList.toggle("escondido", !sequenciaDeHoje());
}
function alternarNotificacoes() {
  const painel = document.getElementById("notificacoes");
  const botao = document.getElementById("sininho");
  const abrir = painel.classList.contains("escondido");
  if (abrir) {
    const feita = sequenciaDeHoje();
    painel.innerHTML = feita
      ? "<h2>A sequência de hoje já está pronta</h2>" +
        "<p>Ela está salva aqui para você copiar quando for postar.</p>" +
        '<button class="mini" onclick="abrirNotificacao(\\'' + feita.id + '\\')">Ver a sequência de hoje</button>'
      : "<h2>Notificações</h2><p>Nenhuma notificação por enquanto.</p>";
  }
  painel.classList.toggle("escondido", !abrir);
  botao.setAttribute("aria-expanded", String(abrir));
}
function abrirNotificacao(id) {
  document.getElementById("notificacoes").classList.add("escondido");
  document.getElementById("sininho").setAttribute("aria-expanded", "false");
  abrirConjunto(id);
}
function desenharEtapa1() {
  // A mensagem entra dentro da página principal, sem substituir a página:
  // banner, atalhos, Como funciona, banners, suporte e consultoria ficam.
  main.innerHTML = inicioHtml() +
    '<section id="etapa1-concluida"><p class="selo">Pesquisa</p>' +
    "<h2>Etapa 1 concluída com sucesso!</h2>" +
    '<p class="sub">Suas respostas ficarão guardadas na nossa base de dados, são elas que vão direcionar suas sequências.</p>' +
    '<p class="sub">Agora o próximo passo é definir seu objetivo do mês.</p>' +
    '<button class="acao" onclick="irObjetivoAposPesquisa()">Definir seu objetivo do mês</button></section>' +
    bannersHtml() + extrasHtml();
}
function irObjetivoAposPesquisa() {
  vista = S.objetivo
    ? { nome: "site", aba: "objetivo", foco: "semana" }
    : { nome: "site", aba: "objetivo", opcoes: [], dias: [], primeiro: true };
  desenhar(); window.scrollTo(0, 0);
}
function desenhar() {
  document.body.classList.toggle("inicio", vista.nome === "site" || vista.nome === "etapa1");
  document.body.classList.toggle("pagina-pratica", vista.nome === "site" && vista.aba === "pratica");
  document.querySelectorAll("#nav a").forEach(a =>
    a.classList.toggle("ativo", (vista.nome === "site" || vista.nome === "etapa1") && a.dataset.aba === vista.aba));
  atualizarSininho();
  if (!S) { main.innerHTML = '<p class="sub">Carregando...</p>'; return; }
  if (vista.nome === "etapa1") return desenharEtapa1();
  if (vista.nome === "criar") return desenharCriar();
  if (vista.nome === "sequencia") return desenharSequencia();
  return desenharSite();
}
function guardarRascunhoPesquisa() {
  if (!S || S.pesquisa || vista.nome !== "site" || vista.aba !== "comecar") return;
  const q = D.pesquisa[vista.passo || 0];
  const campo = document.getElementById("resp");
  if (q && campo) {
    vista.respostas = vista.respostas || {};
    vista.respostas[q.id] = campo.value;
  }
}
function abrirAba(aba) {
  guardarRascunhoPesquisa();
  if (vista.nome !== "site") vista = { nome: "site", passo: 0, respostas: {}, opcoes: [], dias: [] };
  vista.aba = aba;
  if (!S) abaDesejada = aba;
  desenhar(); window.scrollTo(0, 0);
}
function abrirComecar() { abrirAba("comecar"); }
function comecarPesquisa() { irPara("pesquisa"); }
// Página principal Começar: banner original, Como funciona, Pesquisa e
// banners grandes. Objetivo, Descomplicando e Banco são páginas separadas
// abertas pelos banners, atalhos e passos. Sequências prontas idem.
function irPara(destino) {
  const aba = { comecar: "comecar", pesquisa: "comecar", objetivo: "objetivo",
    semana: "objetivo", pratica: "pratica", banco: "banco", minhas: "minhas" }[destino];
  if (!aba) return;
  guardarRascunhoPesquisa();
  if (vista.nome !== "site") vista = { nome: "site", passo: 0, respostas: {}, opcoes: [], dias: [] };
  const trocou = vista.aba !== aba;
  vista.aba = aba;
  if (!S) abaDesejada = aba;
  desenhar();
  if (destino === "comecar") { window.scrollTo(0, 0); return; }
  if (trocou && destino !== "semana" && destino !== "pesquisa") { window.scrollTo(0, 0); return; }
  const alvo = document.getElementById(destino);
  if (alvo) alvo.scrollIntoView();
}
function atalhosHtml() {
  return '<div class="atalhos">' +
    '<button class="atalho ativo" onclick="irPara(\\'comecar\\')">Antes de começar</button>' +
    '<button class="atalho" onclick="irPara(\\'semana\\')">Sequências da semana</button>' +
    '<button class="atalho" onclick="irPara(\\'minhas\\')">Sequências prontas</button>' +
    '<button class="atalho" onclick="irPara(\\'pesquisa\\')">Pesquisa</button>' +
    '<button class="atalho" onclick="irPara(\\'objetivo\\')">Objetivo e semana</button>' +
    '<button class="atalho" onclick="irPara(\\'pratica\\')">Descomplicando os stories na prática</button>' +
    '<button class="atalho" onclick="irPara(\\'banco\\')">Banco de histórias</button>' +
    "</div>";
}
function inicioHtml() {
  const nome = D.nome ? ", " + esc(D.nome) : "";
  const passos = [
    ["Pesquisa", "Você responde uma vez sobre o seu negócio e as suas clientes.", "pesquisa"],
    ["Objetivo do mês", "Fica em destaque, à vista o mês inteiro.", "objetivo"],
    ["Dias de postar", "Em quais dias da semana você consegue postar.", "objetivo"],
    ["A semana", "Cada dia ganha uma estrutura. Você pode trocar quando quiser.", "semana"],
    ["Sequência do dia", "Você conta a história e sai com a sequência pronta pra copiar e colar.", "semana"],
  ];
  return '<section class="inicio" id="comecar"><h2 class="saudacao">Que bom te ver aqui' + nome + '!</h2>' +
    atalhosHtml() +
    '<p class="selo">Antes de começar</p><h2>Como funciona</h2>' +
    '<div class="passos">' + passos.map((p, i) =>
      '<button class="passo" onclick="irPara(\\'' + p[2] + '\\')"><b>' + (i + 1) + "</b><span><h3>" +
      esc(p[0]) + "</h3><p>" + esc(p[1]) + "</p></span></button>").join("") + "</div>" +
    (S.pesquisa
      ? '<button class="acao" onclick="irPara(\\'semana\\')">Ir para a semana</button>' +
        '<button class="acao secundario" onclick="editarPesquisa()">Editar a Pesquisa</button>'
      : '<button class="acao" onclick="comecarPesquisa()">Começar a Pesquisa</button>') +
    "</section>";
}
function bannersHtml() {
  const banners = [
    ["objetivo", "🎯 Objetivo do mês", "Objetivo do mês",
      "Fica em destaque, à vista o mês inteiro. Marca até 3, escolhe os dias de postar e a semana sai montada."],
    ["pratica", "✨ Na prática", "Descomplicando os stories na prática",
      "Veja o método sendo aplicado em diferentes áreas."],
    ["banco", "📓 Banco de histórias", "Banco de histórias",
      "O seu bloco de notas. Guarda aqui as suas histórias do seu jeito, quando quiser."],
  ];
  return '<section class="banners" aria-label="Abrir">' + banners.map(b =>
    '<button class="banner-pagina ' + b[0] + '" data-pagina="' + b[0] +
    '" onclick="abrirAba(\\'' + b[0] + '\\')"><span class="selo">' + esc(b[1]) + "</span><h3>" +
    esc(b[2]) + "</h3><p>" + esc(b[3]) + '</p><span class="abrir">Abrir</span></button>').join("") + "</section>";
}
function extrasHtml() {
  // Suporte e consultoria sempre visíveis na principal; o destino vem de
  // WHATSAPP_URL, sem número escrito na tela.
  return ('<section class="suporte"><p class="selo">Suporte</p>' +
      "<h2>Precisa de ajuda?</h2>" +
      "<p>Se travar em alguma parte do Descomplic, me chama no WhatsApp que eu te ajudo.</p>" +
      '<a href="' + esc(D.whatsapp || "#") + '" target="_blank" rel="noopener">Falar no WhatsApp</a></section>') +

    ('<section class="consultoria"><p class="selo">O seu próximo passo pode ser esse</p>' +
      "<h2>Quer uma estratégia pensada para o seu negócio?</h2>" +
      "<p>O Descomplic te mostra o caminho para postar nos stories com objetivo claro e de um jeito simples. Se você quer alguém olhando para o seu perfil como um todo, a consultoria individual é o próximo passo.</p>" +
      '<a href="' + esc(D.whatsapp || "#") + '" target="_blank" rel="noopener">Quero saber sobre a consultoria</a></section>');
}
function pesquisaHtml() {
  if (S.pesquisa && !vista.editando) {
    return '<section id="pesquisa"><p class="selo">Pesquisa</p><h2>O seu negócio</h2>' +
      '<p class="sub">Suas respostas ficam guardadas. Você pode editar quando quiser.</p>' +
      '<button class="acao secundario" onclick="editarPesquisa()">Editar a Pesquisa</button></section>';
  }
  const passo = vista.passo || 0;
  const respostas = vista.respostas || {};
  const q = D.pesquisa[passo];
  const respondidas = D.pesquisa.filter(x => (respostas[x.id] || "").trim()).length;
  return '<section id="pesquisa"><p class="selo">Antes de começar · Pesquisa</p><h2>O seu negócio</h2>' +
    '<p class="sub">Você responde uma vez, pergunta por pergunta. Só avança respondendo, sem pular.</p>' +
    '<p class="contador">' + respondidas + " de 10 respondidas</p>" +
    '<div class="cartao"><p class="contador">Pergunta ' + (passo + 1) + " de 10</p>" +
    "<h2>" + esc(q.pergunta) + '</h2><p class="apoio">' + esc(q.apoio) + "</p>" +
    erroHtml(vista.erroPesquisa) +
    '<textarea id="resp" placeholder="Conta com detalhes, como numa conversa informal">' + esc(respostas[q.id] || "") + "</textarea>" +
    '<button class="acao" onclick="avancarPesquisa()">' +
    (passo === 9 ? "Salvar a Pesquisa" : "Avançar") + "</button>" +
    (passo > 0 ? '<button class="acao secundario" onclick="voltarPesquisa()">Voltar</button>' : "") +
    "</div></section>";
}
function objetivoHtml() {
  if (S.objetivo && !vista.editandoPlanejamento) {
    return '<section id="objetivo"><p class="selo">Objetivo do mês</p><h2>' +
      S.objetivo.opcoes.map(o => esc((D.objetivos.find(x => x.id === o) || {}).texto || o)).join("<br>") +
      "</h2></section>";
  }
  const opcoes = vista.opcoes || [];
  const dias = vista.dias || [];
  return '<section id="objetivo"><p class="selo">Objetivo do mês</p><h2>Objetivo do mês</h2>' +
    '<p class="sub">Marca até 3. A plataforma monta a semana a partir disso e escolhe a estrutura de cada dia. O assunto é seu, qualquer um.</p>' +
    erroHtml(vista.erroObjetivo) +
    '<div class="opcoes">' + D.objetivos.map(o =>
      '<button class="opcao' + (opcoes.includes(o.id) ? " marcada" : "") +
      '" onclick="marcarObjetivo(\\'' + o.id + '\\')">' + esc(o.texto) + "</button>").join("") + "</div>" +
    '<h2 style="margin-top:28px">Dias de postar</h2><p class="sub">Em quais dias da semana você consegue postar?</p>' +
    '<div class="dias">' + D.dias.map(d =>
      '<button class="dia-chip' + (dias.includes(d) ? " marcada" : "") +
      '" onclick="marcarDia(\\'' + d + '\\')">' + esc(D.diaNome[d]) + "</button>").join("") + "</div>" +
    '<button class="acao" onclick="salvarObjetivo()">Montar minha semana</button>' +
    (vista.editandoPlanejamento ? '<button class="acao secundario" onclick="vista.editandoPlanejamento=false;desenhar();irPara(\\'semana\\')">Voltar</button>' : "") +
    "</section>";
}
function sequenciaDiaHtml(slot, feita) {
  const aba = (vista.abasDia || {})[slot.data] || "minha";
  const modelo = D.estruturas[feita.tipo];
  return '<p class="feita">Sequência do dia criada.</p>' +
    '<div class="dia-abas" role="tablist" aria-label="Sequência do dia">' +
      '<button class="dia-aba' + (aba === "modelo" ? " marcada" : "") + '" role="tab" aria-selected="' + (aba === "modelo") +
        '" onclick="abrirAbaDia(\\'' + slot.data + '\\',\\'modelo\\')">Modelo na prática</button>' +
      '<button class="dia-aba' + (aba === "minha" ? " marcada" : "") + '" role="tab" aria-selected="' + (aba === "minha") +
        '" onclick="abrirAbaDia(\\'' + slot.data + '\\',\\'minha\\')">Minha sequência pronta</button>' +
    "</div>" +
    (aba === "modelo"
      ? telasLadoHtml(modelo.telas, feita.tipo)
      : telasLadoHtml(feita.telas, feita.tipo, acoesTelaCriada(feita, true)));
}
function abrirAbaDia(data, aba) {
  vista.abasDia = vista.abasDia || {};
  vista.abasDia[data] = aba;
  desenhar();
}
function tabelaSemanaHtml() {
  // Meu planejamento semanal: grade visual compacta de 3 colunas,
  // cartão baixo e cheio, estrutura grande e inteira no centro,
  // objetivo do mês como cartão na grade. Tocar no dia desce até o
  // cartão dele na lista, que continua intacta abaixo.
  const hoje = new Date().toLocaleDateString("en-CA");
  const abreviado = { seg: "Seg", ter: "Ter", qua: "Qua", qui: "Qui", sex: "Sex", sab: "Sáb", dom: "Dom" };
  const objetivosLista = S.objetivo.opcoes.map(o =>
    esc((D.objetivos.find(x => x.id === o) || {}).texto || o));
  const celulas = S.objetivo.semana.map((slot, i) => {
    const feita = S.conjuntos.find(c => c.dataAlvo === slot.data);
    const dataFmt = new Date(slot.data + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
    const ehHoje = slot.data === hoje;
    const status = ehHoje ? "Hoje" : (feita ? "✓ Criada" : "Criar");
    return '<button class="tabela-dia ' + (i % 2 ? "marsala" : "bege") + (ehHoje ? " hoje" : "") +
      '" onclick="irParaDia(\\'' + slot.data + '\\')">' +
      '<span class="cabecalho">' + esc(abreviado[slot.dia] || D.diaNome[slot.dia]) + " · " + dataFmt + "</span>" +
      '<span class="celula"><span class="estrutura">' + esc(D.tipoNome[slot.tipo]) + "</span>" +
      '<span class="status' + (feita && !ehHoje ? " criada" : "") + '">' + status + "</span></span></button>";
  }).join("");
  // Objetivo ocupa o espaço restante da fileira: com 7 dias sobram
  // 2 casas, com 5 ou 3 dias ele vira faixa da fileira inteira para
  // os objetivos caberem legíveis.
  const spanObjetivo = S.objetivo.semana.length === 7 ? 2 : 3;
  const cartaoObjetivo = '<div class="objetivo-cartao span-' + spanObjetivo + '">' +
    '<span class="rotulo">Objetivo do mês</span><ul>' +
    objetivosLista.map(o => "<li>" + o + "</li>").join("") + "</ul></div>";
  return '<div class="planejamento"><h2 class="planejamento-titulo">Meu planejamento semanal</h2>' +
    '<div class="tabela-semana colunas-' + S.objetivo.semana.length + '">' +
    celulas + cartaoObjetivo + "</div></div>";
}
function irParaDia(data) {
  const cartao = document.getElementById("dia-" + data);
  if (cartao) cartao.scrollIntoView({ behavior: "smooth", block: "start" });
}
function desenharSite() {
  const semana = S.objetivo ? S.objetivo.semana.map(slot => {
    const feita = S.conjuntos.find(c => c.dataAlvo === slot.data);
    const dataFmt = new Date(slot.data + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
    return '<div class="dia-card" id="dia-' + slot.data + '"><p class="quando">' + esc(D.diaNome[slot.dia]) + " · " + dataFmt + '</p>' +
      "<h3>" + esc(D.tipoNome[slot.tipo]) + "</h3>" +
      (feita ? sequenciaDiaHtml(slot, feita)
        : '<div class="linha"><button class="mini" onclick="comecarCriar(\\'' + slot.dia + '\\')">Criar a sequência</button>' +
          '<select aria-label="Mudar sequência" onchange="mudarEstrutura(\\'' + slot.dia + '\\', this.value)">' +
          '<option value="">Mudar sequência</option>' +
          D.tipos.filter(t => t !== slot.tipo).map(t => '<option value="' + t + '">' + esc(D.tipoNome[t]) + "</option>").join("") +
          "</select></div>") +
      "</div>";
  }).join("") : "";

  const minhas = S.conjuntos.length ? S.conjuntos.map(c =>
    '<div class="banco-item"><p><strong>' + esc(D.tipoNome[c.tipo]) + "</strong> · " +
    new Date(c.dataAlvo + "T12:00:00").toLocaleDateString("pt-BR") + "</p>" +
    '<div class="linha" style="display:flex;gap:8px;flex-wrap:wrap"><button class="mini" onclick="abrirConjunto(\\'' + c.id + '\\')">Abrir</button>' +
    '<button class="mini claro" onclick="excluirConjunto(\\'' + c.id + '\\')">Excluir</button></div></div>'
  ).join("") : '<p class="sub">Nenhuma sequência criada ainda. Escolhe um dia da semana e cria a primeira.</p>';

  const abaObjetivo = objetivoHtml() +

    '<section id="semana"><p class="selo">A semana</p><h2>Sequências de stories prontas para copiar e colar</h2>' +
    '<p class="sub">A plataforma montou o cronograma e escolheu a estrutura de cada dia. O assunto é seu, qualquer um. Toca num dia pra criar a sequência dele, hoje ou deixar a semana pronta.</p>' +
    erroHtml(vista.erro) +
    (S.objetivo ? tabelaSemanaHtml() + '<div class="semana">' + semana + "</div>" +
      '<button class="acao secundario" onclick="editarPlanejamento()">Editar o planejamento da semana</button>'
      : '<button class="acao" onclick="irPara(\\'objetivo\\')">Montar minha semana</button>') +
    "</section>";
  const abaPratica =
    '<section id="pratica"><p class="selo">Na prática</p><h2>Descomplicando os stories na prática</h2>' +
    '<p class="sub">Veja o método sendo aplicado em diferentes áreas. Um assunto só, nas 4 estruturas, em formato de story, todas as telas uma ao lado da outra, pra você ver como cada objetivo muda a narrativa.</p>' +
    '<p class="sub">Aqui é pra você ir além: se inspirar em áreas diferentes e criar sequências sobre qualquer assunto e adaptar do seu jeito. Não existe limite pra criatividade. Apenas 4 estruturas e possibilidades infinitas de stories. Essa área será sempre atualizada e abastecida com novas sequências.</p>' +
    '<div id="pratica-corpo"></div></section>';
  const abaBanco =
    '<section id="banco"><p class="selo">Banco de histórias</p><h2>O seu bloco de notas</h2>' +
    '<p class="sub">Guarda aqui as suas histórias do seu jeito, quando quiser. Não é tarefa de todo dia: é pra não depender só da cabeça na hora de montar a sequência. Quando for criar, é só escolher uma história guardada e levar para ela.</p>' +
    '<div class="cartao"><label for="nova-historia"><strong>Anotar uma história</strong></label>' +
    '<textarea id="nova-historia" placeholder="O que aconteceu na sua rotina?"></textarea>' +
    '<button class="acao" onclick="addBanco()">Guardar no banco</button></div>' +
    '<div style="margin-top:18px"><input type="search" id="busca-banco" placeholder="Buscar nas suas histórias" oninput="desenharBanco()"></div>' +
    '<div id="banco-lista"></div></section>';
  const abaMinhas =
    '<section id="minhas"><p class="selo">Sequências prontas</p><h2>As 4 estruturas</h2>' +
    '<p class="sub">Uma sequência modelo de cada estrutura, todas as telas uma ao lado da outra, pra você ver como cada uma funciona.</p>' +
    '<div id="estruturas-corpo"></div>' +
    '<h2 style="margin-top:34px">Minhas sequências</h2>' +
    minhas + "</section>";

  const extras = extrasHtml();

  const abaComecar = inicioHtml() + pesquisaHtml() + bannersHtml() + extras;
  main.innerHTML = { comecar: abaComecar, objetivo: abaObjetivo,
    pratica: abaPratica, banco: abaBanco, minhas: abaMinhas }[vista.aba] || abaComecar;

  desenharPratica();
  desenharEstruturas();
  desenharBanco();
  if (vista.foco) {
    const alvo = document.getElementById(vista.foco);
    vista.foco = "";
    if (alvo) alvo.scrollIntoView();
  }
}

let pratica = { area: 0, tipo: "posicionamento", tela: 0 };
function desenharPratica() {
  const el = document.getElementById("pratica-corpo");
  if (!el) return;
  const area = D.modelos[pratica.area];
  const seq = area.estruturas[pratica.tipo];
  let corpo;
  if (!seq || !seq.telas.length) {
    corpo = '<div class="cartao"><p class="sub" style="margin:0">Em breve.</p></div>';
  } else {
    corpo = (area.assunto ? '<p class="apoio">' + esc(area.assunto) + "</p>" : "") +
      (seq.intro ? '<p class="apoio">' + esc(seq.intro) + "</p>" : "") +
      telasLadoHtml(seq.telas, pratica.tipo);
  }
  el.innerHTML =
    '<div class="areas">' + D.modelos.map((a, i) =>
      '<button class="area-chip' + (i === pratica.area ? " marcada" : "") +
      '" onclick="pratica={area:' + i + ',tipo:pratica.tipo,tela:0};desenharPratica()">' + esc(a.nome) + "</button>").join("") + "</div>" +
    '<div class="estruturas">' + D.tipos.map(t =>
      '<button class="area-chip' + (t === pratica.tipo ? " marcada" : "") +
      '" onclick="pratica.tipo=\\'' + t + '\\';pratica.tela=0;desenharPratica()">' + esc(D.tipoNome[t]) + "</button>").join("") + "</div>" +
    corpo;
}

let estruturaModelo = { tipo: "posicionamento", tela: 0 };
function desenharEstruturas() {
  const el = document.getElementById("estruturas-corpo");
  if (!el) return;
  const seq = D.estruturas[estruturaModelo.tipo];
  el.innerHTML =
    '<div class="estruturas">' + D.tipos.map(tipo =>
      '<button class="area-chip' + (tipo === estruturaModelo.tipo ? " marcada" : "") +
      '" onclick="estruturaModelo={tipo:\\'' + tipo + '\\',tela:0};desenharEstruturas()">' +
      esc(D.tipoNome[tipo]) + "</button>").join("") + "</div>" +
    telasLadoHtml(seq.telas, estruturaModelo.tipo);
}

// Edição dela: cada frase vira um bloco à esquerda, o primeiro maior
// em negrito, os seguintes menores com respiro e destaque na frase
// principal e no fechamento. Só a apresentação muda: o texto guardado
// e copiado continua o mesmo.
function destacarBloco(texto) {
  if (/^\\[[^\\]]+\\]$/.test(texto)) return esc(texto);
  const palavras = texto.split(/\\s+/).filter(Boolean);
  let corte = -1;
  const doisPontos = texto.indexOf(":");
  if (doisPontos > 10 && texto.slice(doisPontos + 1).trim().split(/\\s+/).length <= 4) {
    corte = doisPontos + 1;
  } else {
    const separador = Math.max(texto.lastIndexOf(","), texto.lastIndexOf(";"));
    if (separador > 10) {
      const cauda = texto.slice(separador + 1).trim();
      const qtd = cauda.split(/\\s+/).filter(Boolean).length;
      if (qtd >= 2 && qtd <= 4 && cauda.length <= 28) corte = separador + 1;
    }
  }
  if (corte < 0 && palavras.length > 5) {
    corte = texto.lastIndexOf(palavras[palavras.length - 2]);
  }
  if (corte <= 0) return esc(texto);
  const antes = texto.slice(0, corte);
  const destaque = texto.slice(corte).trimStart();
  const espaco = texto.slice(corte).startsWith(" ") ? " " : "";
  return esc(antes) + espaco + '<span class="destaque">' + esc(destaque) + "</span>";
}
function blocosTexto(texto) {
  const linhas = String(texto || "").split(/\\n+/).map(l => l.trim()).filter(Boolean);
  const blocos = [];
  for (const linha of linhas) {
    if (/^\\[[^\\]]+\\]$/.test(linha)) { blocos.push(linha); continue; }
    const protegido = linha.replace(/(\\d)\\.(\\d)/g, "$1\\u0001$2");
    const frases = protegido.match(/[^.!?…]+(?:\\.\\.\\.|[.!?…]+[”"']?|$)/g) || [protegido];
    for (const frase of frases) {
      const bloco = frase.replace(/\\u0001/g, ".").trim();
      if (bloco) blocos.push(bloco);
    }
  }
  return blocos.map((b, i) => {
    const principal = i === 0;
    const fechamento = i === blocos.length - 1 && blocos.length > 1;
    const conteudo = (principal || fechamento) ? destacarBloco(b) : esc(b);
    return '<p class="bloco ' + (principal ? "principal" : "secundario") + '">' + conteudo + "</p>";
  }).join("");
}
function classeTexto(texto) {
  const tamanho = String(texto || "").length;
  if (tamanho > 260) return "texto muito-longo";
  if (tamanho > 175) return "texto longo";
  return "texto";
}

function storyHtml(t, indice, total, tipo) {
  const barras = Array.from({ length: total }, (_, i) => '<i class="' + (i <= indice ? "on" : "") + '"></i>').join("");
  let extra = "";
  const opcoesEnquete = Array.isArray(t.enquete) ? t.enquete : (t.enquete && t.enquete.opcoes);
  if (opcoesEnquete && opcoesEnquete.length) {
    extra = '<div class="enquete">' + opcoesEnquete.map((o, i) =>
      '<div class="pilula"><span>' + esc(o) + "</span><span>" + (i === 0 ? "100%" : "0%") + "</span></div>").join("") + "</div>";
  }
  let textoTela = t.texto || "";
  if (t.caixinha) {
    const orientacao = textoTela.match(/\\[(?:caixinha de perguntas)(?::\\s*([^\\]]+))?\\]/i);
    const titulo = "Consultoria gratuita";
    textoTela = textoTela
      .replace(/\\[(?:caixinha de perguntas)(?::[^\\]]*)?\\]/gi, "")
      .replace(/\\n{3,}/g, "\\n\\n")
      .trim();
    extra += '<div class="caixinha" aria-label="Caixinha de perguntas">' +
      '<div class="caixinha-foto" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6 8-6s7.2 2 8 6z"/></svg></div>' +
      '<div class="caixinha-titulo">' + esc(titulo) + "</div>" +
      '<div class="caixinha-campo"><span>Digite algo...</span></div></div>';
  }
  return '<div class="story' + (indice % 2 === 1 ? " alt" : "") + '">' +
    '<div class="barrinhas">' + barras + '</div><div class="story-conteudo"><div class="' + classeTexto(textoTela) + '">' + blocosTexto(textoTela) + "</div>" + extra + "</div></div>";
}

function telasLadoHtml(telas, tipo, acoes) {
  return '<div class="telas-lado">' + telas.map((t, i) =>
    '<div class="tela-item">' + storyHtml(t, i, telas.length, tipo) +
    (acoes ? acoes(i, t) : "") + "</div>").join("") + "</div>";
}

function desenharBanco() {
  const el = document.getElementById("banco-lista");
  if (!el) return;
  const busca = (document.getElementById("busca-banco")?.value || "").toLowerCase();
  const itens = S.banco.filter(b => !busca || b.texto.toLowerCase().includes(busca));
  if (!itens.length) {
    el.innerHTML = '<p class="sub" style="margin-top:16px">' +
      (busca ? "Nenhuma história com essa palavra." : "Nenhuma história guardada ainda.") + "</p>";
    return;
  }
  let mesAtual = "";
  el.innerHTML = itens.map(b => {
    const d = new Date(b.criadaEm);
    const mes = d.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    const cab = mes !== mesAtual ? '<h3 class="mes">' + esc(mes) + "</h3>" : "";
    mesAtual = mes;
    return cab + '<div class="banco-item"><div class="meta">' +
      d.toLocaleDateString("pt-BR") +
      (b.usadaEm ? '<span class="selo-usada">Já virou sequência</span>' : "") + "</div>" +
      "<p>" + esc(b.texto) + "</p>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="mini claro" onclick="editarBanco(\\'' + b.id + '\\')">Editar</button>' +
      '<button class="mini claro" onclick="excluirBanco(\\'' + b.id + '\\')">Excluir</button></div></div>';
  }).join("");
}
async function addBanco() {
  const texto = document.getElementById("nova-historia").value;
  try { await api("/api/ferramenta/banco", "POST", { texto }); S = await api("/api/ferramenta/estado"); desenhar(); }
  catch (e) { vista.erro = e.message; desenhar(); }
}
async function editarBanco(id) {
  const item = S.banco.find(b => b.id === id);
  const texto = prompt("Editar a história", item.texto);
  if (texto === null) return;
  try { await api("/api/ferramenta/banco/" + id, "PUT", { texto }); S = await api("/api/ferramenta/estado"); desenhar(); }
  catch (e) { alert(e.message); }
}
async function excluirBanco(id) {
  if (!confirm("Excluir essa história do banco?")) return;
  try { await api("/api/ferramenta/banco/" + id, "DELETE"); S = await api("/api/ferramenta/estado"); desenhar(); }
  catch (e) { alert(e.message); }
}
async function mudarEstrutura(dia, tipo) {
  if (!tipo) return;
  try { await api("/api/ferramenta/trocar", "POST", { dia, tipo }); S = await api("/api/ferramenta/estado"); desenhar(); }
  catch (e) { vista.erro = e.message; desenhar(); }
}
async function excluirConjunto(id) {
  if (!confirm("Excluir essa sequência?")) return;
  try { await api("/api/ferramenta/conjuntos/" + id, "DELETE"); S = await api("/api/ferramenta/estado"); desenhar(); }
  catch (e) { alert(e.message); }
}
function editarPlanejamento() {
  vista = { ...vista, nome: "site", aba: "objetivo", opcoes: [...S.objetivo.opcoes], dias: [...S.objetivo.dias], editandoPlanejamento: true };
  desenhar(); window.scrollTo(0, 0);
}
function editarPesquisa() {
  vista = { ...vista, nome: "site", aba: "comecar", passo: 0, respostas: { ...S.pesquisa }, editando: true };
  desenhar(); irPara("pesquisa");
}

function voltarPesquisa() {
  const q = D.pesquisa[vista.passo];
  const campo = document.getElementById("resp");
  if (campo) vista.respostas[q.id] = campo.value;
  vista.erroPesquisa = "";
  vista.passo--;
  desenhar();
}
async function avancarPesquisa() {
  const q = D.pesquisa[vista.passo];
  const valor = document.getElementById("resp").value.trim();
  if (!valor) { vista.erroPesquisa = "Responde essa pergunta para avançar."; desenhar(); return irPara("pesquisa"); }
  vista.respostas[q.id] = valor;
  vista.erroPesquisa = "";
  if (vista.passo < 9) { vista.passo++; desenhar(); return irPara("pesquisa"); }
  try {
    await api("/api/ferramenta/pesquisa", "POST", { respostas: vista.respostas });
    S = await api("/api/ferramenta/estado");
    vista = { nome: "etapa1", aba: "comecar" };
    desenhar();
    const etapa1 = document.getElementById("etapa1-concluida");
    if (etapa1) etapa1.scrollIntoView();
  } catch (e) { vista.erroPesquisa = e.message; desenhar(); irPara("pesquisa"); }
}

function marcarObjetivo(id) {
  const i = vista.opcoes.indexOf(id);
  if (i >= 0) vista.opcoes.splice(i, 1);
  else if (vista.opcoes.length >= 3) { vista.erroObjetivo = "São até 3 objetivos. Desmarca um para trocar."; desenhar(); return; }
  else vista.opcoes.push(id);
  vista.erroObjetivo = ""; desenhar();
}
function marcarDia(d) {
  const i = vista.dias.indexOf(d);
  if (i >= 0) vista.dias.splice(i, 1); else vista.dias.push(d);
  desenhar();
}
async function salvarObjetivo() {
  if (!vista.opcoes.length) { vista.erroObjetivo = "Marca pelo menos um objetivo."; desenhar(); return; }
  if (vista.dias.length < 2) { vista.erroObjetivo = "Escolhe pelo menos 2 dias de postar."; desenhar(); return; }
  try {
    await api("/api/ferramenta/objetivo", "POST", { opcoes: vista.opcoes, dias: vista.dias });
    S = await api("/api/ferramenta/estado");
    vista = { nome: "site", aba: "objetivo", foco: "semana" }; desenhar();
  } catch (e) { vista.erroObjetivo = e.message; desenhar(); }
}

function comecarCriar(dia) {
  const slot = S.objetivo.semana.find(s => s.dia === dia);
  vista = { nome: "criar", dia, tipo: slot.tipo, passo: 0, respostas: {}, bancoId: null };
  desenhar(); window.scrollTo(0, 0);
}
function perguntasCriar() {
  return D.criacao[vista.tipo];
}
function desenharCriar() {
  const perguntas = perguntasCriar();
  const q = perguntas[vista.passo];
  const total = perguntas.length;
  let campo = "";
  campo += '<textarea id="resp" placeholder="Conta com detalhes, como numa conversa informal">' +
    esc(vista.respostas[q.id] || "") + "</textarea>";
  let bancoHtml = "";
  if (vista.passo === 0 && S.banco.length) {
    bancoHtml = '<h3 style="color:#6c151e">Do seu banco de histórias</h3>' +
      '<input type="search" id="busca-criar" placeholder="Buscar nas suas histórias" oninput="desenharBancoCriar()">' +
      '<div id="banco-criar" style="margin-top:10px"></div>';
  }
  main.innerHTML =
    '<section><p class="selo">' + esc(D.diaNome[vista.dia]) + " · " + esc(D.tipoNome[vista.tipo]) + "</p>" +
    "<h2>Sequência do dia</h2>" +
    '<p class="sub">Você responde algumas perguntas e a sequência sai pronta pra copiar e colar.</p>' +
    '<p class="contador">Pergunta ' + (vista.passo + 1) + " de " + total + "</p>" +
    '<div class="cartao"><h2>' + esc(q.pergunta) + '</h2>' +
    (q.apoio ? '<p class="apoio">' + esc(q.apoio) + "</p>" : "") +
    (q.exemplo ? '<p class="apoio">Exemplo de resposta da Nelly: ' + esc(q.exemplo) + "</p>" : "") +
    erroHtml(vista.erro) + campo + bancoHtml +
    '<button class="acao" onclick="avancarCriar()">' +
    (vista.passo === total - 1 ? "Criar a sequência" : "Avançar") + "</button>" +
    (vista.passo > 0 ? '<button class="acao secundario" onclick="vista.passo--;desenhar()">Voltar</button>' : "") +
    '<button class="acao secundario" onclick="vista={nome:\\'site\\',aba:\\'objetivo\\',foco:\\'semana\\'};desenhar()">Cancelar</button>' +
    "</div></section>";
  if (vista.passo === 0) desenharBancoCriar();
  const resp = document.getElementById("resp");
  if (resp) resp.focus();
}
function desenharBancoCriar() {
  const el = document.getElementById("banco-criar");
  if (!el) return;
  const busca = (document.getElementById("busca-criar")?.value || "").toLowerCase();
  const itens = S.banco.filter(b => !busca || b.texto.toLowerCase().includes(busca));
  el.innerHTML = itens.length ? itens.map(b =>
    '<button class="escolha-banco" onclick="usarBanco(\\'' + b.id + '\\')">' + esc(b.texto) +
    (b.usadaEm ? ' <span class="selo-usada">Já virou sequência</span>' : "") + "</button>").join("")
    : '<p class="apoio">Nenhuma história com essa palavra.</p>';
}
function usarBanco(id) {
  const item = S.banco.find(b => b.id === id);
  vista.bancoId = id;
  vista.respostas[perguntasCriar()[0].id] = item.texto;
  desenhar();
}
async function avancarCriar() {
  const perguntas = perguntasCriar();
  const q = perguntas[vista.passo];
  const valor = document.getElementById("resp").value.trim();
  if (!valor) { vista.erro = "Responde essa pergunta para avançar."; desenhar(); return; }
  vista.respostas[q.id] = valor;
  vista.erro = "";
  if (vista.passo < perguntas.length - 1) { vista.passo++; return desenhar(); }
  try {
    const r = await api("/api/ferramenta/criar", "POST", {
      dia: vista.dia,
      bancoId: vista.bancoId,
      criacao: { respostas: vista.respostas },
    });
    S = await api("/api/ferramenta/estado");
    vista = { nome: "sequencia", conjunto: r.conjunto, tela: 0 };
    desenhar(); window.scrollTo(0, 0);
  } catch (e) { vista.erro = e.message; desenhar(); }
}

function abrirConjunto(id) {
  const conjunto = S.conjuntos.find(c => c.id === id);
  vista = { nome: "sequencia", conjunto, tela: 0 };
  desenhar(); window.scrollTo(0, 0);
}
function acoesTelaCriada(conjunto, editavel) {
  // Edição guarda conjunto e tela clicados: na lista da semana há
  // vários dias criados e vista.conjunto pode ser outro. Estado
  // próprio, sem reusar vista.editando, que é da Pesquisa.
  return (i, t) => '<div class="tela-acoes">' +
    '<button class="mini" data-id="' + esc(conjunto.id) + '" data-tela="' + i + '" onclick="copiarTela(this.dataset.id,Number(this.dataset.tela))">Copiar o texto dessa tela</button>' +
    (editavel
      ? (vista.edicao && vista.edicao.id === conjunto.id && vista.edicao.tela === i
        ? '<textarea id="edicao">' + esc(t.texto) + "</textarea>" +
          '<button class="mini" onclick="salvarEdicao()">Salvar a edição</button>'
        : '<button class="mini claro" data-id="' + esc(conjunto.id) + '" data-tela="' + i + '" onclick="editarTela(this.dataset.id,Number(this.dataset.tela))">Editar o texto</button>')
      : "") +
    "</div>";
}
function editarTela(id, tela) {
  vista.edicao = { id, tela };
  desenhar();
}
function voltarParaSemana() { vista = { nome: "site", aba: "objetivo", foco: "semana" }; desenhar(); }
function desenharSequencia() {
  const c = vista.conjunto;
  const aba = vista.abaSequencia || "minha";
  const modelo = D.estruturas[c.tipo];
  main.innerHTML =
    '<section><p class="selo">' + esc(D.tipoNome[c.tipo]) + " · " +
    new Date(c.dataAlvo + "T12:00:00").toLocaleDateString("pt-BR") + "</p>" +
    "<h2>Sequência do dia</h2>" +
    erroHtml(vista.erro) + (vista.aviso ? '<p class="ok">' + esc(vista.aviso) + "</p>" : "") +
    '<div class="dia-abas" role="tablist" aria-label="Sequência do dia">' +
      '<button class="dia-aba' + (aba === "modelo" ? " marcada" : "") + '" role="tab" aria-selected="' + (aba === "modelo") +
        '" onclick="vista.abaSequencia=\\'modelo\\';desenhar()">Modelo na prática</button>' +
      '<button class="dia-aba' + (aba === "minha" ? " marcada" : "") + '" role="tab" aria-selected="' + (aba === "minha") +
        '" onclick="vista.abaSequencia=\\'minha\\';desenhar()">Minha sequência pronta</button>' +
    "</div>" +
    (aba === "modelo"
      ? telasLadoHtml(modelo.telas, c.tipo)
      : telasLadoHtml(c.telas, c.tipo, acoesTelaCriada(c, true))) +
    '<div style="max-width:340px;margin:14px auto 0">' +
    '<button class="acao secundario" onclick="voltarParaSemana()">Voltar para a semana</button>' +
    "</div></section>";
}
async function copiarTela(id, indice) {
  const conjunto = (vista.conjunto && vista.conjunto.id === id)
    ? vista.conjunto : S.conjuntos.find(c => c.id === id);
  const texto = conjunto.telas[indice].texto;
  try {
    await navigator.clipboard.writeText(texto);
    vista.aviso = "Texto copiado. Cola nos stories.";
  } catch {
    const ta = document.createElement("textarea");
    ta.value = texto; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove();
    vista.aviso = "Texto copiado. Cola nos stories.";
  }
  desenhar();
}
async function salvarEdicao() {
  const edicao = vista.edicao;
  if (!edicao) return;
  const conjunto = S.conjuntos.find(c => c.id === edicao.id) ||
    (vista.conjunto && vista.conjunto.id === edicao.id ? vista.conjunto : null);
  if (!conjunto) return;
  const telas = conjunto.telas.map((t, i) =>
    i === edicao.tela ? { ...t, texto: document.getElementById("edicao").value } : t);
  try {
    await api("/api/ferramenta/conjuntos/" + conjunto.id, "PUT", { telas });
    S = await api("/api/ferramenta/estado");
    // Na tela da sequência, vista.conjunto acompanha o estado novo.
    // Na lista da semana, a lista redesenha do estado e ela não sai dela.
    if (vista.nome === "sequencia" && vista.conjunto && vista.conjunto.id === conjunto.id) {
      vista.conjunto = S.conjuntos.find(c => c.id === conjunto.id) || { ...conjunto, telas };
    }
    vista.edicao = null; vista.erro = ""; vista.aviso = "Edição salva.";
  } catch (e) { vista.erro = e.message; }
  desenhar();
}

carregar().catch(e => { main.innerHTML = '<p class="erro">' + esc(e.message) + "</p>"; });

</script>
</body>
</html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}
