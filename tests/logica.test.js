const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('fs'), vm = require('vm'), P = require('../js/logica.js');
const est = (r, c, ac) => P.avaliar(r, c, ac).map(x => x.e);
const novoSalvo = () => ({ stats: { jogos: 0, vitorias: 0, seq: 0, melhor: 0, dist: [0, 0, 0, 0, 0, 0] }, histDias: {}, ultimaVitoria: null });

test('norm remove acentos e cedilha', () => assert.equal(P.norm('Ação'), 'acao'));

test('avaliar: acerto total e letras repetidas', () => {
  assert.deepEqual(est('prazo', 'prazo'), Array(5).fill('certo'));
  assert.deepEqual(est('arara', 'aaaaa'), ['certo', 'ausente', 'certo', 'ausente', 'certo']);
  assert.deepEqual(est('arara', 'rarar'), ['presente', 'presente', 'presente', 'presente', 'ausente']);
  assert.deepEqual(est('amigo', 'aaaaa'), ['certo', 'ausente', 'ausente', 'ausente', 'ausente']);
});

test('avaliar: acentos aparecem nas peças', () => {
  assert.deepEqual(P.avaliar('força', 'forca').map(x => x.l), ['F', 'O', 'R', 'Ç', 'A']);
  assert.equal(P.avaliar('prazo', 'lapis', new Map([['lapis', 'lápis']]))[1].l, 'Á');
});

test('sequência: dois diários no mesmo dia contam uma vez', () => {
  const s = novoSalvo();
  P.registrarDia(s, true, 3, '2026-11-10', '2026-11-09');
  P.registrarDia(s, true, 4, '2026-11-10', '2026-11-09');
  assert.equal(s.stats.seq, 1); assert.equal(s.stats.vitorias, 2);
});

test('sequência: derrota no mesmo dia não zera nem apaga a vitória', () => {
  const s = novoSalvo();
  P.registrarDia(s, true, 2, '2026-11-10', '2026-11-09');
  P.registrarDia(s, false, 6, '2026-11-10', '2026-11-09');
  assert.equal(s.stats.seq, 1); assert.equal(s.histDias['2026-11-10'], 'ok');
});

test('sequência: dias seguidos somam, pular um dia reinicia, derrota zera', () => {
  const s = novoSalvo();
  P.registrarDia(s, true, 3, '2026-11-10', '2026-11-09');
  P.registrarDia(s, true, 3, '2026-11-11', '2026-11-10');
  assert.equal(s.stats.seq, 2); assert.equal(s.stats.melhor, 2);
  P.registrarDia(s, true, 1, '2026-11-13', '2026-11-12');
  assert.equal(s.stats.seq, 1); assert.equal(s.stats.dist[0], 1);
  P.registrarDia(s, false, 6, '2026-11-14', '2026-11-13');
  assert.equal(s.stats.seq, 0); assert.equal(s.histDias['2026-11-14'], 'err'); assert.equal(s.stats.melhor, 2);
});

test('modo difícil: aponta a regra violada', () => {
  const hist = ['pedra'], av = [P.avaliar('prazo', 'pedra')], v = l => P.violacaoDificil(av, hist, [...l]);
  assert.equal(v('prazo'), null);
  assert.deepEqual(v('tinta'), { tipo: 'pos', i: 0, l: 'P' });
  assert.deepEqual(v('pxxrx'), { tipo: 'errada', i: 3, l: 'R' });
  assert.deepEqual(v('pxxxx'), { tipo: 'contem', l: 'R' });
});

test('desafio por link: ida e volta e entradas inválidas', () => {
  for (const w of ['ônibus', 'limão', 'maçã']) assert.deepEqual(P.lerDesafio(P.codificarDesafio('pt', w)), { idioma: 'pt', resp: w });
  for (const t of [P.codificarDesafio('xx', 'prazo'), P.codificarDesafio('pt', 'ab'), P.codificarDesafio('pt', 'pra2o'), '###', '']) assert.equal(P.lerDesafio(t), null);
});

test('palavras.js: listas consistentes', () => {
  const { RESPOSTAS, VALIDAS } = vm.runInNewContext(fs.readFileSync(__dirname + '/../js/palavras.js', 'utf8') + '\n({ RESPOSTAS, VALIDAS })');
  const val = new Set([...VALIDAS].map(P.norm));
  for (const n of [4, 5, 6]) {
    const lista = RESPOSTAS[n];
    assert.ok(lista.length > 100, `respostas de ${n} letras`);
    assert.ok(lista.every(w => [...P.norm(w)].length === n && val.has(P.norm(w))), `${n} letras: tamanho e validade`);
    assert.equal(new Set(lista.map(P.norm)).size, lista.length, `${n} letras: sem duplicatas`);
  }
  assert.ok([...VALIDAS].every(w => /^[a-zà-ú]{4,6}$/.test(w)), 'VALIDAS: só letras, 4 a 6');
});
