(() => {
'use strict';
const TENT = 6, CHAVE = 'termo:v1', BLITZ_INI = 90, BLITZ_BONUS = 8, BLITZ_ACERTO_BONUS = 10;
const $ = s => document.querySelector(s);
const { norm } = Prazo;
const RANK = { ausente: 1, presente: 2, certo: 3 };
const EMOJI = { certo: '🟩', presente: '🟨', ausente: '⬛' };
const LINHAS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

const I18N = {
  pt: {
    htmlLang: 'pt-BR',
    toqueDeNovo: 'Toque de novo para confirmar.',
    desafiar: 'Desafiar amigo', desafioCopiado: 'Link do desafio copiado', desafioRecebido: 'Desafio de um amigo: descubra a palavra!', desafioInvalido: 'Link de desafio inválido',
    diario: 'Diário',
    livre: 'Livre',
    statsAria: 'Estatísticas',
    ajudaAria: 'Como jogar',
    tecladoAria: 'Teclado',
    gradeAria: 'Tentativas',
    enter: 'Enter',
    backAria: 'Apagar',
    limpar: 'Limpar',
    dica: 'Dica',
    ajustes: 'Ajustes',
    rotulo: { certo: 'posição certa', presente: 'posição errada', ausente: 'não está na palavra' },
    elogios: ['Genial', 'Magnífico', 'Impressionante', 'Esplêndido', 'Muito bom', 'Ufa'],
    faltamLetras: 'Faltam letras',
    palavraInvalida: 'Palavra não encontrada',
    tempoEsgotado: 'Tempo esgotado!',
    naoFoiDessaVez: 'Não foi dessa vez',
    acertouEm: (n, t) => `Você acertou em ${n} de ${t} tentativas.`,
    eraPalavra: w => `A palavra era ${w}.`,
    jogarLivre: 'Jogar no modo livre',
    novaPalavra: 'Nova palavra',
    proximaBlitz: 'Próxima palavra',
    verDic: 'Ver significado no Dicio',
    dicaToast: (pos, l) => `Dica: a ${pos}ª letra é ${l}`,
    linhaLimpa: 'Linha limpa',
    difPosCerto: (pos, l) => `A ${pos}ª letra deve ser ${l}`,
    difPosErrada: (l, pos) => `${l} não pode ficar na ${pos}ª posição`,
    difContem: l => `A palavra deve conter ${l}`,
    conquistaToast: nome => `Conquista: ${nome}`,
    resultadoCopiado: 'Resultado copiado',
    descartarConfirm: 'Descartar a palavra atual e sortear outra?',
    novaVersao: 'Nova versão disponível — toque para atualizar',
    letrasBadge: n => `${n} letras`,
    blitzBadge: 'Blitz',
    comboBadge: n => `${n} resolvida${n === 1 ? '' : 's'}`,
    tempoChip: s => `Tempo: ${s}`,
    tentChip: (n, t) => `${n}/${t} tentativas`,
    blitzResChip: n => `${n} no Blitz`,
    ajudaTitulo: 'Como jogar',
    ajudaIntro: 'Descubra a palavra de 5 letras em 6 tentativas. Cada palpite precisa ser uma palavra válida. Acentos e cedilha são opcionais ao digitar.',
    ajudaEx1: '<b>P</b> está na palavra e na posição certa.',
    ajudaEx2: '<b>E</b> está na palavra, mas em outra posição.',
    ajudaEx3: '<b>S</b> não está na palavra.',
    ajudaModos: 'Modo <b>Diário</b>: uma palavra por dia. Modo <b>Livre</b>: palavras ilimitadas de 4 a 6 letras, com maratona no Blitz (+8s por palpite válido, +10s por acerto).',
    ajudaOk: 'Entendi',
    stTitulo: 'Estatísticas',
    stJogos: 'jogos',
    stVit: 'vitórias',
    stSeq: 'sequência',
    stMelhor: 'melhor',
    stMedia: v => `Média de tentativas: ${v}`,
    stBlitzRecorde: n => `Recorde no Blitz: ${n} palavra${n === 1 ? '' : 's'}`,
    stHDist: 'Acertos por tentativa',
    stTempo: t => `Melhor tempo: ${t}`,
    stHCal: 'Histórico do mês',
    stHConq: 'Conquistas',
    fechar: 'Fechar',
    proxPalavra: 'Próxima palavra em',
    compartilhar: 'Compartilhar',
    ajTitulo: 'Ajustes',
    ajIdiomaLbl: 'Idioma das palavras',
    ajIdiomaDesc: 'PT-BR, EN+PT-BR ou EN',
    ajTamLbl: 'Letras no modo Livre',
    ajTamDesc: 'Tamanho das palavras sorteadas',
    ajBlitzLbl: 'Modo Blitz (Livre)',
    ajBlitzDesc: '90s no relógio (+8s por palpite, +10s por acerto)',
    ajDificilLbl: 'Modo difícil',
    ajDificilDesc: 'Letras reveladas devem ser reutilizadas',
    ajSomLbl: 'Efeitos sonoros',
    ajSomDesc: 'Sons sintetizados ao digitar e concluir',
    ajVibLbl: 'Vibração',
    ajVibDesc: 'Em erros e vitória, no celular',
    ajDaltLbl: 'Modo daltônico',
    ajDaltDesc: 'Símbolos nas peças e cores alternativas',
    ajContrasteLbl: 'Alto contraste',
    comDica: ' (com dica)',
    shareDiario: (data, res, dica) => `Prazo ${data} ${res}${dica}`,
    shareLivre: (n, res, dica) => `Prazo (${n} letras) ${res}${dica}`
  },
  en: {
    htmlLang: 'en',
    toqueDeNovo: 'Tap again to confirm.',
    desafiar: 'Challenge a friend', desafioCopiado: 'Challenge link copied', desafioRecebido: "A friend's challenge: guess the word!", desafioInvalido: 'Invalid challenge link',
    diario: 'Daily',
    livre: 'Free',
    statsAria: 'Statistics',
    ajudaAria: 'How to play',
    tecladoAria: 'Keyboard',
    gradeAria: 'Guesses',
    enter: 'Enter',
    backAria: 'Delete',
    limpar: 'Clear',
    dica: 'Hint',
    ajustes: 'Settings',
    rotulo: { certo: 'correct spot', presente: 'wrong spot', ausente: 'not in word' },
    elogios: ['Genius', 'Magnificent', 'Impressive', 'Splendid', 'Great job', 'Phew'],
    faltamLetras: 'Not enough letters',
    palavraInvalida: 'Word not found',
    tempoEsgotado: 'Time is up!',
    naoFoiDessaVez: 'Not this time',
    acertouEm: (n, t) => `You got it in ${n} of ${t} tries.`,
    eraPalavra: w => `The word was ${w}.`,
    jogarLivre: 'Play Free mode',
    novaPalavra: 'New word',
    proximaBlitz: 'Next word',
    verDic: 'See definition on Dictionary',
    dicaToast: (pos, l) => `Hint: letter #${pos} is ${l}`,
    linhaLimpa: 'Row cleared',
    difPosCerto: (pos, l) => `Letter #${pos} must be ${l}`,
    difPosErrada: (l, pos) => `${l} cannot be in spot #${pos}`,
    difContem: l => `Guess must contain ${l}`,
    conquistaToast: nome => `Achievement: ${nome}`,
    resultadoCopiado: 'Result copied',
    descartarConfirm: 'Discard current word and draw a new one?',
    novaVersao: 'New version available — tap to reload',
    letrasBadge: n => `${n} letters`,
    blitzBadge: 'Blitz',
    comboBadge: n => `${n} solved`,
    tempoChip: s => `Time: ${s}`,
    tentChip: (n, t) => `${n}/${t} tries`,
    blitzResChip: n => `${n} in Blitz`,
    ajudaTitulo: 'How to play',
    ajudaIntro: 'Guess the 5-letter word in 6 tries. Every guess must be a valid word.',
    ajudaEx1: '<b>P</b> is in the word and in the correct spot.',
    ajudaEx2: '<b>E</b> is in the word but in a different spot.',
    ajudaEx3: '<b>S</b> is not in the word.',
    ajudaModos: '<b>Daily</b> mode: one word per day. <b>Free</b> mode: unlimited words of 4 to 6 letters, with Blitz marathon (+8s per valid guess, +10s per solve).',
    ajudaOk: 'Got it',
    stTitulo: 'Statistics',
    stJogos: 'played',
    stVit: 'win %',
    stSeq: 'streak',
    stMelhor: 'best',
    stMedia: v => `Average guesses: ${v}`,
    stBlitzRecorde: n => `Blitz record: ${n} word${n === 1 ? '' : 's'}`,
    stHDist: 'Guess distribution',
    stTempo: t => `Best time: ${t}`,
    stHCal: 'Monthly history',
    stHConq: 'Achievements',
    fechar: 'Close',
    proxPalavra: 'Next word in',
    compartilhar: 'Share',
    ajTitulo: 'Settings',
    ajIdiomaLbl: 'Word language',
    ajIdiomaDesc: 'PT-BR, EN+PT-BR or EN',
    ajTamLbl: 'Free mode length',
    ajTamDesc: 'Number of letters per word',
    ajBlitzLbl: 'Blitz mode (Free)',
    ajBlitzDesc: '90s on the clock (+8s per guess, +10s per solve)',
    ajDificilLbl: 'Hard mode',
    ajDificilDesc: 'Revealed hints must be reused',
    ajSomLbl: 'Sound effects',
    ajSomDesc: 'Synthesized sounds on keys and finish',
    ajVibLbl: 'Vibration',
    ajVibDesc: 'On errors and wins on mobile',
    ajDaltLbl: 'Colorblind mode',
    ajDaltDesc: 'Tile symbols and high-visibility colors',
    ajContrasteLbl: 'High contrast',
    comDica: ' (with hint)',
    shareDiario: (data, res, dica) => `Prazo ${data} ${res}${dica}`,
    shareLivre: (n, res, dica) => `Prazo (${n} letters) ${res}${dica}`
  }
};

const CONQ_META = {
  primeira: { pt: ['Primeira vitória', 'Acerte uma palavra'], en: ['First win', 'Solve a word'] },
  sorte: { pt: ['Na sorte', 'Acerte de primeira'], en: ['Lucky guess', 'Solve on the first try'] },
  olho: { pt: ['Olho clínico', 'Acerte em até 3 tentativas'], en: ['Sharp eye', 'Solve in 3 tries or fewer'] },
  ufa: { pt: ['Por pouco', 'Acerte na última tentativa'], en: ['Close call', 'Solve on the final try'] },
  dez: { pt: ['Veterano', 'Some 10 vitórias no Diário'], en: ['Veteran', 'Reach 10 Daily wins'] },
  seq3: { pt: ['Embalado', '3 vitórias seguidas no Diário'], en: ['On a roll', '3 Daily wins in a row'] },
  seq7: { pt: ['Semana perfeita', '7 vitórias seguidas no Diário'], en: ['Perfect week', '7 Daily wins in a row'] },
  livre5: { pt: ['Treino', 'Acerte 5 palavras no modo livre'], en: ['Practice', 'Solve 5 words in Free mode'] },
  dificil: { pt: ['Sem moleza', 'Vença no modo difícil'], en: ['No mercy', 'Win in Hard mode'] },
  blitz3: { pt: ['Relâmpago', 'Resolva 3 palavras num mesmo Blitz'], en: ['Lightning', 'Solve 3 words in one Blitz'] }
};

const extrairLista = src => {
  if (!src) return [];
  if (Array.isArray(src)) return src;
  if (src instanceof Set) return [...src];
  return [4, 5, 6].flatMap(k => src[k] || []);
};

const RAW_RESP_PT = extrairLista(typeof RESPOSTAS !== 'undefined' ? RESPOSTAS : null);
const RAW_VAL_PT = extrairLista(typeof VALIDAS !== 'undefined' ? VALIDAS : null);
const RAW_RESP_EN = extrairLista(typeof RESPOSTAS_EN !== 'undefined' ? RESPOSTAS_EN : null);
const RAW_VAL_EN = extrairLista(typeof VALIDAS_EN !== 'undefined' ? VALIDAS_EN : null);

const DEF_PT = typeof DEFINICOES !== 'undefined' && DEFINICOES ? DEFINICOES : {};
const DEF_EN = typeof DEFINICOES_EN !== 'undefined' && DEFINICOES_EN ? DEFINICOES_EN : {};

const FALLBACK_PT = {
  4: ['amor','casa','vida','arte','fogo','agua','pato','gato','mesa','vela','rede','ouro','neve','onda','alto','dado','jogo','mapa','nota','peso'],
  5: ['prazo','termo','livro','nuvem','pedra','vento','festa','noite','sonho','mundo','tempo','terra','chave','porta','carta','campo','ponto','plano','valor','poder'],
  6: ['brasil','codigo','estado','futuro','janela','musica','nuvens','objeto','pessoa','quatro','rapido','semana','teoria','ultimo','viagem','xadrez']
};

const FALLBACK_EN = {
  4: ['tree','book','star','wind','fire','ship','wolf','moon','gold','time','word','hand','city','road','bird','rain','snow','game','song','door'],
  5: ['frame','slate','plant','stone','cloud','river','light','night','dream','world','heart','water','house','table','chair','music','paper','earth','sound','smile'],
  6: ['planet','bridge','forest','garden','silver','window','winter','summer','castle','spirit','travel','wonder','anchor','beacon','candle','ember']
};

function criarBanco(respList, valList, fallbackTam) {
  const respTam = { 4: [], 5: [], 6: [] };
  const valTam = { 4: new Set(), 5: new Set(), 6: new Set() };
  const acentos = new Map();

  respList.forEach(raw => {
    if (typeof raw !== 'string') return;
    const limpa = raw.trim();
    const n = [...norm(limpa)].length;
    if (respTam[n]) {
      respTam[n].push(limpa);
      valTam[n].add(norm(limpa));
      acentos.set(norm(limpa), limpa);
    }
  });

  valList.forEach(raw => {
    if (typeof raw !== 'string') return;
    const limpa = raw.trim();
    const n = [...norm(limpa)].length;
    if (valTam[n]) {
      valTam[n].add(norm(limpa));
      if (!acentos.has(norm(limpa))) acentos.set(norm(limpa), limpa);
    }
  });

  [4, 5, 6].forEach(k => {
    if (!respTam[k].length) {
      fallbackTam[k].forEach(w => {
        respTam[k].push(w);
        valTam[k].add(norm(w));
        acentos.set(norm(w), w);
      });
    }
  });

  return { respTam, valTam, acentos };
}

const BANCO_PT = criarBanco(RAW_RESP_PT, RAW_VAL_PT, FALLBACK_PT);
const BANCO_EN = criarBanco(RAW_RESP_EN, RAW_VAL_EN, FALLBACK_EN);

function mesclarBancos(b1, b2) {
  const respTam = { 4: [], 5: [], 6: [] };
  const valTam = { 4: new Set(), 5: new Set(), 6: new Set() };
  const acentos = new Map();

  [4, 5, 6].forEach(k => {
    const vistos = new Set();
    [...b1.respTam[k], ...b2.respTam[k]].forEach(w => {
      const chave = norm(w);
      if (!vistos.has(chave)) {
        vistos.add(chave);
        respTam[k].push(w);
      }
    });
    b1.valTam[k].forEach(w => valTam[k].add(w));
    b2.valTam[k].forEach(w => valTam[k].add(w));
  });

  b1.acentos.forEach((v, k) => acentos.set(k, v));
  b2.acentos.forEach((v, k) => { if (!acentos.has(k)) acentos.set(k, v); });

  return { respTam, valTam, acentos };
}

const BANCO_MISTO = mesclarBancos(BANCO_PT, BANCO_EN);
const obterBanco = idioma => idioma === 'en' ? BANCO_EN : idioma === 'misto' ? BANCO_MISTO : BANCO_PT;
const uiLang = () => salvo.ajustes.idioma === 'en' ? 'en' : 'pt';
const T = () => I18N[uiLang()];
const idiomaJogo = () => (jogo && jogo.idioma) || salvo.ajustes.idioma;
const blitzOn = () => modo === 'livre' && salvo.ajustes.blitz && !(jogo && jogo.desafio);

function buscarDefinicao(palavra) {
  const chave = norm(palavra);
  const lang = idiomaJogo();
  if (lang === 'en') return DEF_EN[chave] || '';
  if (lang === 'misto') return DEF_PT[chave] || DEF_EN[chave] || '';
  return DEF_PT[chave] || '';
}

function urlDicionario(palavra) {
  const chave = norm(palavra);
  const lang = idiomaJogo();
  if (lang === 'en') return `https://www.merriam-webster.com/dictionary/${encodeURIComponent(chave)}`;
  if (lang === 'misto') {
    const ehEn = BANCO_EN.valTam[[...chave].length]?.has(chave) && !BANCO_PT.valTam[[...chave].length]?.has(chave);
    return ehEn
      ? `https://www.merriam-webster.com/dictionary/${encodeURIComponent(chave)}`
      : `https://www.dicio.com.br/${encodeURIComponent(chave)}/`;
  }
  return `https://www.dicio.com.br/${encodeURIComponent(chave)}/`;
}

let audioCtx = null;
function tocarSom(tipo) {
  if (!salvo.ajustes.som) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const nota = (freq, dur, delay = 0, gainVal = 0.06, wave = 'sine') => {
      const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
      osc.type = wave; osc.frequency.setValueAtTime(freq, now + delay);
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.exponentialRampToValueAtTime(gainVal, now + delay + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(now + delay); osc.stop(now + delay + dur + 0.02);
    };
    if (tipo === 'tecla') nota(420, 0.045, 0, 0.035, 'triangle');
    else if (tipo === 'apagar') nota(290, 0.045, 0, 0.03, 'triangle');
    else if (tipo === 'erro') { nota(160, 0.12, 0, 0.07, 'sawtooth'); nota(130, 0.14, 0.09, 0.06, 'sawtooth'); }
    else if (tipo === 'flip') nota(520, 0.06, 0, 0.03, 'sine');
    else if (tipo === 'vitoria') { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => nota(f, 0.22, i * 0.09, 0.065, 'triangle')); }
    else if (tipo === 'derrota') { [330, 293.66, 246.94].forEach((f, i) => nota(f, 0.24, i * 0.14, 0.055, 'sine')); }
  } catch {}
}

const padrao = () => ({
  versao: 1, diario: null, diariosPorIdioma: {}, ultimaVitoria: null, histDias: {}, conq: {},
  cont: { livre: 0, dificil: 0, blitzMax: 0 }, tempo: 0,
  ajustes: { dalt: false, contraste: false, vib: true, dificil: false, som: true, blitz: false, tam: 5, idioma: 'pt' },
  stats: { jogos: 0, vitorias: 0, seq: 0, melhor: 0, dist: [0, 0, 0, 0, 0, 0] }
});
let salvo = padrao();
try {
  const lido = JSON.parse(localStorage.getItem(CHAVE) || '{}');
  salvo = {
    ...padrao(), ...lido,
    diariosPorIdioma: lido.diariosPorIdioma || {},
    histDias: lido.histDias || {},
    cont: { ...padrao().cont, ...(lido.cont || {}) },
    ajustes: { ...padrao().ajustes, ...(lido.ajustes || {}) },
    stats: { ...padrao().stats, ...(lido.stats || {}) }
  };
  if (!['pt', 'misto', 'en'].includes(salvo.ajustes.idioma)) salvo.ajustes.idioma = 'pt';
} catch {
  // Dados ilegíveis: guarda uma cópia antes que o próximo gravar() sobrescreva.
  try { const bruto = localStorage.getItem(CHAVE); if (bruto) localStorage.setItem(CHAVE + '-corrompido', bruto); } catch {}
}
const gravar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(salvo)); } catch {} };

const fmtData = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const hoje = () => fmtData(new Date());
const ontem = () => { const d = new Date(); d.setDate(d.getDate() - 1); return fmtData(d); };
function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const respostaDoDia = (d, idioma = salvo.ajustes.idioma) => {
  const lista = obterBanco(idioma).respTam[5];
  return lista[hash(`termo-${idioma}-${d}`) % lista.length];
};
const respostaAleatoria = (tam, idioma = salvo.ajustes.idioma) => {
  const lista = obterBanco(idioma).respTam[tam] || obterBanco(idioma).respTam[5];
  return lista[Math.floor(Math.random() * lista.length)];
};

let N = 5, t0 = 0, modo = 'diario', jogo = null, letras = Array(5).fill(''), cursor = 0, linha = 0, travado = false, tec = {};
let timer = null, blitzTimer = null, blitzRestante = BLITZ_INI, blitzResolvidas = 0;

function avaliar(resp, chute) { return Prazo.avaliar(resp, chute, obterBanco(idiomaJogo()).acentos); }

function registrar(venceu) { Prazo.registrarDia(salvo, venceu, jogo.hist.length, hoje(), ontem()); }

function pararBlitz() {
  clearInterval(blitzTimer); blitzTimer = null;
  $('#blitz-bar').hidden = true;
  $('#blitz-tempo').hidden = true;
  $('#blitz-combo').hidden = true;
}
function atualizarBlitzUI() {
  const m = String(Math.floor(blitzRestante / 60)).padStart(2, '0');
  const s = String(blitzRestante % 60).padStart(2, '0');
  const el = $('#blitz-tempo');
  el.textContent = `${m}:${s}`;
  el.classList.toggle('alerta', blitzRestante <= 15);
  const combo = $('#blitz-combo');
  combo.hidden = false;
  combo.textContent = T().comboBadge(blitzResolvidas);
  const fill = $('#blitz-fill');
  fill.style.transform = `scaleX(${Math.max(0, Math.min(1, blitzRestante / BLITZ_INI))})`;
  fill.classList.toggle('alerta', blitzRestante <= 15);
}
function iniciarBlitz(reiniciarSessao = true) {
  pararBlitz();
  if (modo !== 'livre' || !salvo.ajustes.blitz || jogo.fim) return;
  if (reiniciarSessao) {
    blitzRestante = BLITZ_INI;
    blitzResolvidas = 0;
  }
  $('#blitz-bar').hidden = false;
  $('#blitz-tempo').hidden = false;
  atualizarSubBarra();
  atualizarBlitzUI();
  blitzTimer = setInterval(() => {
    if (travado || jogo.fim) return;
    blitzRestante--;
    atualizarBlitzUI();
    if (blitzRestante <= 0) {
      pararBlitz();
      jogo.fim = true; jogo.venceu = false; jogo.tempoEsgotado = true;
      fimDeJogo(false);
      setTimeout(mostrarFim, 350);
    }
  }, 1000);
}

function aplicarIdiomaUI() {
  const m = T();
  const lang = salvo.ajustes.idioma;
  document.documentElement.lang = m.htmlLang;
  $('#btn-diario').textContent = m.diario;
  $('#btn-livre').textContent = m.livre;
  $('#btn-stats').setAttribute('aria-label', m.statsAria);
  $('#btn-ajuda').setAttribute('aria-label', m.ajudaAria);
  $('#grade').setAttribute('aria-label', m.gradeAria);
  $('#teclado').setAttribute('aria-label', m.tecladoAria);
  $('#btn-limpar').textContent = m.limpar;
  $('#btn-dica').textContent = m.dica;
  $('#btn-ajustes').textContent = m.ajustes;

  const enterBtn = $('.k[data-k="ENTER"]');
  const backBtn = $('.k[data-k="BACK"]');
  if (enterBtn) enterBtn.textContent = m.enter;
  if (backBtn) backBtn.setAttribute('aria-label', m.backAria);

  $('#ajuda-titulo').textContent = m.ajudaTitulo;
  $('#ajuda-intro').textContent = m.ajudaIntro;
  $('#ajuda-ex1').innerHTML = m.ajudaEx1;
  $('#ajuda-ex2').innerHTML = m.ajudaEx2;
  $('#ajuda-ex3').innerHTML = m.ajudaEx3;
  $('#ajuda-modos').innerHTML = m.ajudaModos;
  $('#ajuda-ok').textContent = m.ajudaOk;

  $('#st-titulo').textContent = m.stTitulo;
  $('#st-lbl-jogos').textContent = m.stJogos;
  $('#st-lbl-vit').textContent = m.stVit;
  $('#st-lbl-seq').textContent = m.stSeq;
  $('#st-lbl-melhor').textContent = m.stMelhor;
  $('#st-h-dist').textContent = m.stHDist;
  $('#st-h-cal').textContent = m.stHCal;
  $('#st-h-conq').textContent = m.stHConq;
  $('#st-fechar').textContent = m.fechar;

  $('#fim-prox-lbl').textContent = m.proxPalavra;
  $('#fim-share').textContent = m.compartilhar;
  $('#fim-fechar').textContent = m.fechar;

  $('#aj-titulo').textContent = m.ajTitulo;
  $('#aj-idioma-lbl').textContent = m.ajIdiomaLbl;
  $('#aj-idioma-desc').textContent = m.ajIdiomaDesc;
  $('#aj-tam-lbl').textContent = m.ajTamLbl;
  $('#aj-tam-desc').textContent = m.ajTamDesc;
  $('#aj-blitz-lbl').textContent = m.ajBlitzLbl;
  $('#aj-blitz-desc').textContent = m.ajBlitzDesc;
  $('#aj-dificil-lbl').textContent = m.ajDificilLbl;
  $('#aj-dificil-desc').textContent = m.ajDificilDesc;
  $('#aj-som-lbl').textContent = m.ajSomLbl;
  $('#aj-som-desc').textContent = m.ajSomDesc;
  $('#aj-vib-lbl').textContent = m.ajVibLbl;
  $('#aj-vib-desc').textContent = m.ajVibDesc;
  $('#aj-dalt-lbl').textContent = m.ajDaltLbl;
  $('#aj-dalt-desc').textContent = m.ajDaltDesc;
  $('#aj-contraste-lbl').textContent = m.ajContrasteLbl;
  $('#aj-fechar').textContent = m.fechar;

  document.querySelectorAll('.lang-btn').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
}

function atualizarSubBarra() {
  const sb = $('#sub-barra'), badge = $('#badge-modo');
  const tags = [];
  if (salvo.ajustes.idioma === 'misto') tags.push('EN+PT-BR');
  else if (salvo.ajustes.idioma === 'en') tags.push('EN');
  if (modo === 'livre' && N !== 5) tags.push(T().letrasBadge(N));
  if (blitzOn()) tags.push(T().blitzBadge);
  badge.textContent = tags.join(' · ');
  badge.hidden = !tags.length;
  sb.hidden = !tags.length && $('#blitz-tempo').hidden;
}

function montarGrade() {
  const g = $('#grade'); g.innerHTML = '';
  document.documentElement.style.setProperty('--cols', N);
  for (let r = 0; r < TENT; r++) {
    const row = document.createElement('div'); row.className = 'linha'; row.setAttribute('role', 'row');
    for (let c = 0; c < N; c++) {
      const t = document.createElement('div'); t.className = 'tile'; t.setAttribute('role', 'gridcell');
      t.style.setProperty('--i', c);
      t.onclick = () => { if (!travado && !jogo.fim && r === linha) { cursor = c; desenhar(); } };
      row.append(t);
    }
    g.append(row);
  }
}

function montarTeclado() {
  const el = $('#teclado'), m = T();
  el.innerHTML = LINHAS.map((l, i) => '<div class="tr">'
    + (i === 2 ? `<button class="k big" data-k="ENTER">${m.enter}</button>` : '')
    + [...l].map(c => `<button class="k" data-k="${c}">${c}</button>`).join('')
    + (i === 2 ? `<button class="k big" data-k="BACK" aria-label="${m.backAria}">⌫</button>` : '') + '</div>').join('');
  el.addEventListener('click', e => { const b = e.target.closest('.k'); if (b) tecla(b.dataset.k); });
}

function corTecla(x) {
  const k = norm(x.l).toUpperCase(), b = document.querySelector(`.k[data-k="${k}"]`);
  if (b && RANK[x.e] > (tec[k] || 0)) { tec[k] = RANK[x.e]; b.classList.remove('presente', 'ausente'); b.classList.add(x.e); }
}

function pintarLinha(r, res, animar) {
  const tiles = $('#grade').children[r].children;
  const rotulo = T().rotulo;
  const aplicar = (t, x) => {
    t.textContent = x.l; t.className = 'tile ' + x.e + (animar ? ' flip' : '');
    t.removeAttribute('data-dica');
    t.setAttribute('aria-label', `${x.l}, ${rotulo[x.e]}`); corTecla(x);
  };
  if (!animar) { res.forEach((x, i) => aplicar(tiles[i], x)); return Promise.resolve(); }
  return new Promise(ok => {
    res.forEach((x, i) => setTimeout(() => {
      tocarSom('flip');
      tiles[i].classList.add('flip');
      setTimeout(() => aplicar(tiles[i], x), 220);
    }, i * 280));
    setTimeout(ok, (N - 1) * 280 + 520);
  });
}

function desenhar() {
  if (linha >= TENT) return;
  const temAlguma = letras.some(Boolean);
  $('#btn-limpar').disabled = !temAlguma || travado || jogo.fim;
  [...$('#grade').children[linha].children].forEach((t, i) => {
    const temDica = jogo.dicaPos === i;
    t.textContent = (letras[i] || '').toUpperCase();
    t.className = 'tile editavel'
      + (letras[i] ? ' cheio' : '')
      + (!jogo.fim && i === cursor ? ' ativo' : '')
      + (temDica ? ' dica' : '');
    if (temDica) t.setAttribute('data-dica', jogo.dicaLetra);
    else t.removeAttribute('data-dica');
  });
}

function limparLinha() {
  if (travado || jogo.fim || !letras.some(Boolean)) return;
  letras = Array(N).fill('');
  cursor = jogo.dicaPos ?? 0;
  tocarSom('apagar');
  desenhar();
  toast(T().linhaLimpa, 1100);
}

function toast(m, ms = 1600, onClick = null) {
  const t = $('#toast'); t.textContent = m;
  t.classList.toggle('clicavel', !!onClick);
  t.onclick = onClick;
  t.classList.add('on');
  clearTimeout(toast.id);
  toast.id = setTimeout(() => { t.classList.remove('on', 'clicavel'); t.onclick = null; }, ms);
}
const vibrar = p => { try { if (salvo.ajustes.vib) navigator.vibrate?.(p); } catch {} };
function erro(m) {
  toast(m); vibrar(80); tocarSom('erro');
  const l = $('#grade').children[linha]; l.classList.remove('shake'); void l.offsetWidth; l.classList.add('shake');
}

function obterDiarioAtual(d, idioma) {
  if (idioma === 'pt' && salvo.diario && salvo.diario.data === d) {
    salvo.diariosPorIdioma.pt = salvo.diario;
  }
  const atual = salvo.diariosPorIdioma[idioma];
  if (!atual || atual.data !== d) {
    const criado = { data: d, idioma, resp: respostaDoDia(d, idioma), hist: [], fim: false, venceu: false };
    salvo.diariosPorIdioma[idioma] = criado;
    if (idioma === 'pt') salvo.diario = criado;
    gravar();
  }
  return salvo.diariosPorIdioma[idioma];
}

function iniciar(novoModo, manterBlitz = false, desafio = null) {
  const blitzAtivoAntes = blitzOn() && manterBlitz && blitzRestante > 0;
  if (!blitzAtivoAntes) pararBlitz();
  modo = novoModo;
  const idioma = salvo.ajustes.idioma;
  if (modo === 'diario') {
    N = 5;
    jogo = obterDiarioAtual(hoje(), idioma);
  } else {
    N = desafio ? [...norm(desafio.resp)].length : (salvo.ajustes.tam || 5);
    jogo = desafio ? { idioma: desafio.idioma, resp: desafio.resp, hist: [], fim: false, venceu: false, desafio: true }
                   : { idioma, resp: respostaAleatoria(N, idioma), hist: [], fim: false, venceu: false };
  }

  $('#btn-diario').setAttribute('aria-pressed', modo === 'diario');
  $('#btn-livre').setAttribute('aria-pressed', modo === 'livre');
  $('#btn-dica').disabled = !!jogo.dica || jogo.fim;
  $('#btn-limpar').disabled = true;
  atualizarSubBarra();
  montarGrade(); tec = {};
  document.querySelectorAll('.k').forEach(b => b.classList.remove('certo', 'presente', 'ausente'));
  letras = Array(N).fill(''); cursor = 0; linha = 0; travado = false; t0 = 0; jogo.duracaoSeg = 0;
  jogo.hist.forEach((w, r) => { pintarLinha(r, avaliar(jogo.resp, w), false); linha++; });
  if (jogo.fim) { travado = true; setTimeout(mostrarFim, 400); }
  else {
    desenhar();
    if (blitzOn()) iniciarBlitz(!blitzAtivoAntes);
  }
}

function tecla(k) {
  if (travado || jogo.fim) return;
  if (k === 'ENTER') return enviar();
  if (k === 'LEFT') { cursor = Math.max(0, cursor - 1); return desenhar(); }
  if (k === 'RIGHT') { cursor = Math.min(N - 1, cursor + 1); return desenhar(); }
  if (k === 'BACK') {
    if (letras[cursor]) { letras[cursor] = ''; tocarSom('apagar'); }
    else if (cursor > 0) { cursor--; letras[cursor] = ''; tocarSom('apagar'); }
    return desenhar();
  }
  if (!t0) t0 = Date.now();
  letras[cursor] = k.toLowerCase();
  tocarSom('tecla');
  const prox = letras.findIndex((l, i) => i > cursor && !l);
  cursor = prox !== -1 ? prox : Math.min(N - 1, cursor + 1);
  desenhar();
}

const CONQ = [
  ['primeira', s => s.stats.vitorias >= 1],
  ['sorte', (s, j) => j.venceu && j.hist.length === 1],
  ['olho', (s, j) => j.venceu && j.hist.length <= 3],
  ['ufa', (s, j) => j.venceu && j.hist.length === TENT],
  ['dez', s => s.stats.vitorias >= 10],
  ['seq3', s => s.stats.melhor >= 3],
  ['seq7', s => s.stats.melhor >= 7],
  ['livre5', s => s.cont.livre >= 5],
  ['dificil', s => s.cont.dificil >= 1],
  ['blitz3', s => s.cont.blitzMax >= 3]
];
const reduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function conquistas() {
  let n = 0;
  const lang = uiLang();
  CONQ.forEach(([id, ok]) => {
    if (!salvo.conq[id] && ok(salvo, jogo)) {
      salvo.conq[id] = hoje();
      const nome = (CONQ_META[id][lang] || CONQ_META[id].pt)[0];
      setTimeout(() => toast(T().conquistaToast(nome), 3000), 1500 + 3200 * n++);
    }
  });
  gravar();
}
function confete() {
  if (reduzido()) return;
  const cores = ['#1f9d7a', '#c98a1b', '#2b6cb0', '#e5484d', '#f5f5f7'];
  for (let i = 0; i < 70; i++) {
    const c = document.createElement('i'); c.className = 'confete';
    c.style.cssText = `left:${Math.random() * 100}vw;background:${cores[i % 5]};animation-duration:${1.6 + Math.random() * 1.6}s;animation-delay:${Math.random() * .6}s`;
    document.body.append(c); setTimeout(() => c.remove(), 4200);
  }
}
function tremor() {
  if (reduzido()) return;
  const g = $('#grade'); g.classList.add('tremor'); setTimeout(() => g.classList.remove('tremor'), 600);
}
function fimDeJogo(venceu) {
  const emBlitzContinuo = venceu && blitzOn() && blitzRestante > 0;
  if (!emBlitzContinuo) pararBlitz();
  if (venceu) {
    if (modo === 'livre') salvo.cont.livre++;
    if (salvo.ajustes.dificil) salvo.cont.dificil++;
    if (blitzOn()) {
      blitzResolvidas++;
      salvo.cont.blitzMax = Math.max(salvo.cont.blitzMax || 0, blitzResolvidas);
      if (blitzRestante > 0) blitzRestante = Math.min(BLITZ_INI, blitzRestante + BLITZ_ACERTO_BONUS);
      atualizarBlitzUI();
    }
    if (t0) {
      const s = Math.max(1, Math.round((Date.now() - t0) / 1000));
      jogo.duracaoSeg = s;
      if (!salvo.tempo || s < salvo.tempo) salvo.tempo = s;
    }
  } else {
    vibrar(200);
  }
  $('#btn-dica').disabled = true;
  $('#btn-limpar').disabled = true;
  conquistas();
  setTimeout(() => {
    tocarSom(venceu ? 'vitoria' : 'derrota');
    venceu ? confete() : tremor();
  }, N * 280 + 250);
}
function dica() {
  if (travado || jogo.fim || jogo.dica) return;
  const r = [...jogo.resp.normalize('NFC')], ok = new Set();
  jogo.hist.forEach(w => [...w].forEach((l, i) => { if (l === norm(r[i])) ok.add(i); }));
  const livres = r.map((_, i) => i).filter(i => !ok.has(i));
  if (!livres.length) return;
  const i = livres[Math.floor(Math.random() * livres.length)];
  jogo.dica = true;
  jogo.dicaPos = i;
  jogo.dicaLetra = r[i].toUpperCase();
  $('#btn-dica').disabled = true;
  if (modo === 'diario') gravar();
  desenhar();
  toast(T().dicaToast(i + 1, jogo.dicaLetra), 3000);
}

function violaDificil() {
  const v = Prazo.violacaoDificil(jogo.hist.map(w => avaliar(jogo.resp, w)), jogo.hist, letras), m = T();
  if (!v) return '';
  return v.tipo === 'pos' ? m.difPosCerto(v.i + 1, v.l) : v.tipo === 'errada' ? m.difPosErrada(v.l, v.i + 1) : m.difContem(v.l);
}

async function enviar() {
  const m = T();
  if (letras.some(l => !l)) return erro(m.faltamLetras);
  const atual = letras.join('');
  if (salvo.ajustes.dificil) { const msgDif = violaDificil(); if (msgDif) return erro(msgDif); }
  const banco = obterBanco(idiomaJogo());
  if (!banco.valTam[N].has(atual)) return erro(m.palavraInvalida);
  travado = true;
  if (blitzOn() && !jogo.fim) {
    blitzRestante = Math.min(BLITZ_INI, blitzRestante + BLITZ_BONUS);
    atualizarBlitzUI();
  }
  const res = avaliar(jogo.resp, atual), venceu = res.every(x => x.e === 'certo');
  jogo.hist.push(atual); jogo.venceu = venceu; jogo.fim = venceu || jogo.hist.length >= TENT;
  if (modo === 'diario') { if (jogo.fim) registrar(venceu); gravar(); }
  if (jogo.fim) fimDeJogo(venceu);
  const r = linha; letras = Array(N).fill(''); cursor = 0; linha++;
  await pintarLinha(r, res, true);
  if (venceu) {
    const row = $('#grade').children[r]; row.classList.add('pulo'); vibrar([60, 40, 60]);
  }
  travado = false;
  if (jogo.fim) setTimeout(mostrarFim, venceu ? 900 : 300);
  else desenhar();
}

function abrir(sel) {
  document.querySelectorAll('dialog[open]').forEach(d => d.close());
  $(sel).showModal();
}

const fmtDuracao = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;

function mostrarFim() {
  const n = jogo.hist.length, diario = modo === 'diario', m = T();
  const blitzContinuo = blitzOn() && jogo.venceu && blitzRestante > 0;
  $('#fim-titulo').textContent = jogo.venceu ? m.elogios[n - 1] : (jogo.tempoEsgotado ? m.tempoEsgotado : m.naoFoiDessaVez);
  $('#fim-texto').textContent = jogo.venceu
    ? m.acertouEm(n, TENT)
    : m.eraPalavra(jogo.resp.toUpperCase());

  const chips = [m.tentChip(n, TENT)];
  if (jogo.duracaoSeg) chips.push(m.tempoChip(fmtDuracao(jogo.duracaoSeg)));
  if (blitzOn()) chips.push(m.blitzResChip(blitzResolvidas));
  $('#fim-resumo').innerHTML = chips.map(c => `<span>${c}</span>`).join('');

  const defEl = $('#fim-def');
  const defTxt = buscarDefinicao(jogo.resp);
  defEl.textContent = defTxt || '';
  defEl.hidden = !defTxt;
  $('#fim-prox-linha').hidden = !diario;
  $('#fim-novo').textContent = diario ? m.jogarLivre : (blitzContinuo ? m.proximaBlitz : m.novaPalavra);
  $('#fim-desafio').hidden = diario; $('#fim-desafio').textContent = m.desafiar;
  $('#fim-dic').textContent = m.verDic;
  $('#fim-dic').href = urlDicionario(jogo.resp);
  abrir('#dlg-fim'); contagem(); clearInterval(timer); timer = setInterval(contagem, 1000);
}

function contagem() {
  if (modo === 'diario' && jogo && jogo.data && jogo.data !== hoje()) { document.querySelectorAll('dialog[open]').forEach(d => d.close()); return iniciar('diario'); }
  const a = new Date(), amanha = new Date(a.getFullYear(), a.getMonth(), a.getDate() + 1);
  const s = Math.floor((amanha - a) / 1000);
  $('#fim-prox').textContent = [s / 3600 | 0, (s % 3600) / 60 | 0, s % 60].map(n => String(n).padStart(2, '0')).join(':');
}

function montarCalendario() {
  const cal = $('#st-cal');
  const now = new Date(), ano = now.getFullYear(), mes = now.getMonth();
  const primeiroDia = new Date(ano, mes, 1).getDay();
  const totalDias = new Date(ano, mes + 1, 0).getDate();
  const diaHoje = now.getDate();
  let html = '';
  for (let i = 0; i < primeiroDia; i++) html += '<div class="cal-dia vazio"></div>';
  for (let d = 1; d <= totalDias; d++) {
    const chave = `${ano}-${String(mes + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const v = salvo.histDias[chave], st = v === 'ok' || v === 'err' ? v : '';
    const ehHoje = d === diaHoje ? ' hoje' : '';
    html += `<div class="cal-dia ${st}${ehHoje}" title="${d}/${mes + 1}">${d}</div>`;
  }
  cal.innerHTML = html;
}

function mostrarStats() {
  const s = salvo.stats, m = T(), lang = uiLang(), max = Math.max(1, ...s.dist.map(n => Number(n) || 0));
  $('#st-jogos').textContent = s.jogos;
  $('#st-vit').textContent = (s.jogos ? Math.round(100 * s.vitorias / s.jogos) : 0) + '%';
  $('#st-seq').textContent = [hoje(), ontem()].includes(salvo.ultimaVitoria) ? s.seq : 0; $('#st-melhor').textContent = s.melhor;
  const totalTent = s.dist.reduce((acc, q, i) => acc + q * (i + 1), 0);
  const mediaFmt = (totalTent / s.vitorias).toFixed(1);
  $('#st-media').textContent = s.vitorias ? m.stMedia(lang === 'pt' ? mediaFmt.replace('.', ',') : mediaFmt) : '';
  $('#st-blitz-recorde').textContent = (salvo.cont?.blitzMax || 0) > 0 ? m.stBlitzRecorde(salvo.cont.blitzMax) : '';
  const destaque = modo === 'diario' && jogo.fim && jogo.venceu ? jogo.hist.length - 1 : -1;
  $('#st-dist').innerHTML = s.dist.map((n0, i) => {
    const n = Number(n0) || 0, pct = s.vitorias ? Math.round(100 * n / s.vitorias) : 0;
    return `<div class="barra"><span>${i + 1}</span><div class="preench${i === destaque ? ' atual' : ''}" style="width:${Math.max(14, n / max * 100)}%">${n} (${pct}%)</div></div>`;
  }).join('');
  $('#st-tempo').textContent = salvo.tempo ? m.stTempo(fmtDuracao(salvo.tempo)) : '';
  montarCalendario();
  $('#st-conq').innerHTML = CONQ.map(([id]) => {
    const [nome, desc] = CONQ_META[id][lang] || CONQ_META[id].pt;
    return `<div class="conq${salvo.conq[id] ? ' ok' : ''}"><b>${nome}</b><span>${desc}</span></div>`;
  }).join('');
  abrir('#dlg-stats');
}

async function copiarOuPartilhar(txt, msgCopiado) {
  const mobile = navigator.maxTouchPoints > 0;
  if (mobile && navigator.share) { try { await navigator.share({ text: txt }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(txt); }
  catch { const t = document.createElement('textarea'); t.value = txt; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
  toast(msgCopiado);
}

function compartilhar() {
  const m = T();
  const res = `${jogo.venceu ? jogo.hist.length : 'X'}/${TENT}`;
  const dicaStr = jogo.dica ? m.comDica : '';
  const cab = modo === 'diario'
    ? m.shareDiario(hoje().split('-').reverse().join('/'), res, dicaStr)
    : m.shareLivre(N, res, dicaStr);
  const txt = `${cab}\n` + jogo.hist.map(w => avaliar(jogo.resp, w).map(x => EMOJI[x.e]).join('')).join('\n');
  copiarOuPartilhar(txt, m.resultadoCopiado);
}

function abrirDesafio() {
  const m = location.hash.match(/^#d=([\w-]+)$/);
  if (!m) return false;
  const d = Prazo.lerDesafio(m[1]), n = d ? [...norm(d.resp)].length : 0;
  history.replaceState(null, '', location.pathname + location.search);
  if (!d || !obterBanco(d.idioma).valTam[n]?.has(norm(d.resp))) { toast(T().desafioInvalido, 3000); return false; }
  document.querySelectorAll('dialog[open]').forEach(x => x.close());
  iniciar('livre', false, d);
  toast(T().desafioRecebido, 3500);
  return true;
}
function desafiar() {
  const token = Prazo.codificarDesafio(idiomaJogo(), jogo.resp);
  copiarOuPartilhar(location.href.split('#')[0] + '#d=' + token, T().desafioCopiado);
}

let descarteAte = 0;
function avancarLivre() {
  const emAndamento = modo === 'livre' && !jogo.fim && jogo.hist.length > 0;
  if (emAndamento && Date.now() > descarteAte) { descarteAte = Date.now() + 3500; toast(`${T().descartarConfirm} ${T().toqueDeNovo}`, 3500); return; }
  descarteAte = 0;
  const manterBlitz = blitzOn() && jogo.venceu && blitzRestante > 0;
  document.querySelectorAll('dialog[open]').forEach(d => d.close());
  iniciar('livre', manterBlitz);
}

montarTeclado();
$('#btn-diario').onclick = () => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); if (modo !== 'diario') iniciar('diario'); };
$('#btn-livre').onclick = avancarLivre;
$('#btn-limpar').onclick = limparLinha;
$('#btn-ajuda').onclick = () => abrir('#dlg-ajuda');
$('#btn-stats').onclick = mostrarStats;
$('#fim-share').onclick = compartilhar;
$('#fim-novo').onclick = avancarLivre;
$('#fim-desafio').onclick = desafiar;
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
$('#dlg-fim').addEventListener('close', () => clearInterval(timer));

document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
  if (e.key === 'Enter') {
    const b = e.target.closest?.('button, a');
    if (b && !b.classList.contains('k')) return; // deixa o botão focado agir
    e.preventDefault(); tecla('ENTER');
  }
  else if (e.key === 'Backspace') tecla('BACK');
  else if (e.key === 'Escape') limparLinha();
  else if (e.key === 'ArrowLeft') tecla('LEFT');
  else if (e.key === 'ArrowRight') tecla('RIGHT');
  else if (/^[a-zA-ZçÇ]$/.test(e.key)) tecla(norm(e.key).toUpperCase());
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && modo === 'diario' && jogo && jogo.data !== hoje()) iniciar('diario');
});

const aplicarAjustes = () => {
  document.body.classList.toggle('dalt', salvo.ajustes.dalt);
  document.body.classList.toggle('contraste', salvo.ajustes.contraste);
  document.querySelectorAll('.seg-btn').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.tam) === salvo.ajustes.tam));
  aplicarIdiomaUI();
};
['dalt', 'contraste', 'vib', 'dificil', 'som', 'blitz'].forEach(k => {
  const el = $('#aj-' + k); el.checked = salvo.ajustes[k];
  el.onchange = () => {
    salvo.ajustes[k] = el.checked; gravar(); aplicarAjustes();
    if (k === 'blitz' && modo === 'livre') { el.checked ? iniciarBlitz(true) : (pararBlitz(), atualizarSubBarra()); }
  };
});
document.querySelectorAll('.seg-btn').forEach(b => {
  b.onclick = () => {
    const novoTam = Number(b.dataset.tam);
    if (salvo.ajustes.tam === novoTam) return;
    salvo.ajustes.tam = novoTam; gravar(); aplicarAjustes();
    if (modo === 'livre') iniciar('livre', true);
  };
});
document.querySelectorAll('.lang-btn').forEach(b => {
  b.onclick = () => {
    const novoIdioma = b.dataset.lang;
    if (!['pt', 'misto', 'en'].includes(novoIdioma) || salvo.ajustes.idioma === novoIdioma) return;
    salvo.ajustes.idioma = novoIdioma; gravar(); aplicarAjustes();
    iniciar(modo);
  };
});
$('#btn-ajustes').onclick = () => abrir('#dlg-ajustes');
$('#btn-dica').onclick = dica;
aplicarAjustes();

try {
  if (!localStorage.getItem(CHAVE)) setTimeout(() => $('#dlg-ajuda').showModal(), 300);
} catch {}
if (!abrirDesafio()) iniciar('diario');
addEventListener('hashchange', abrirDesafio);

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw?.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) {
          toast(T().novaVersao, 8000, () => location.reload());
        }
      });
    });
  }).catch(() => {});
}
})();