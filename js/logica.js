// Lógica pura do jogo (sem DOM): usada pelo app.js no navegador e pelos testes no Node.
const Prazo = (() => {
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // Avalia um palpite letra a letra ('certo' | 'presente' | 'ausente'), tratando letras repetidas.
  function avaliar(resp, chute, acentos = new Map()) {
    const r0 = resp.normalize('NFC'), a = [...norm(r0)], c = [...norm(chute)];
    const g0 = [...(acentos.get(norm(chute)) || chute).normalize('NFC')];
    const r = c.map((l, i) => ({ l: g0[i].toUpperCase(), e: 'ausente' }));
    const sobra = {};
    a.forEach((l, i) => { if (l !== c[i]) sobra[l] = (sobra[l] || 0) + 1; });
    c.forEach((l, i) => { if (l === a[i]) r[i] = { l: [...r0][i].toUpperCase(), e: 'certo' }; });
    c.forEach((l, i) => { if (r[i].e !== 'certo' && sobra[l] > 0) { r[i].e = 'presente'; sobra[l]--; } });
    return r;
  }

  // Estatísticas do Diário. Vários diários no mesmo dia (um por idioma) contam uma vez na sequência.
  function registrarDia(salvo, venceu, tentativas, d, ontem) {
    const s = salvo.stats;
    s.jogos++;
    if (venceu || salvo.histDias[d] !== 'ok') salvo.histDias[d] = venceu ? 'ok' : 'err';
    if (venceu) {
      s.vitorias++;
      if (salvo.ultimaVitoria !== d) s.seq = salvo.ultimaVitoria === ontem ? s.seq + 1 : 1;
      salvo.ultimaVitoria = d;
      s.melhor = Math.max(s.melhor, s.seq);
      s.dist[tentativas - 1]++;
    } else if (salvo.ultimaVitoria !== d) s.seq = 0;
  }

  // Modo difícil: devolve a primeira regra violada (ou null). O app converte em mensagem.
  function violacaoDificil(avaliacoes, hist, letras) {
    for (let k = 0; k < hist.length; k++) {
      const res = avaliacoes[k], w = hist[k], need = {};
      for (let i = 0; i < letras.length; i++) {
        if (res[i].e === 'certo' && letras[i] !== w[i]) return { tipo: 'pos', i, l: w[i].toUpperCase() };
        if (res[i].e === 'presente' && letras[i] === w[i]) return { tipo: 'errada', i, l: w[i].toUpperCase() };
        if (res[i].e !== 'ausente') need[w[i]] = (need[w[i]] || 0) + 1;
      }
      for (const l in need) if (letras.filter(z => z === l).length < need[l]) return { tipo: 'contem', l: l.toUpperCase() };
    }
    return null;
  }

  // Desafio por link: "#d=<token>" com idioma e palavra (base64 url-safe).
  const codificarDesafio = (idioma, resp) =>
    btoa(String.fromCharCode(...new TextEncoder().encode(`${idioma}|${resp}`))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  function lerDesafio(token) {
    try {
      const raw = new TextDecoder().decode(Uint8Array.from(atob(token.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
      const [idioma, resp] = raw.split('|'), n = [...norm(resp || '')].length;
      if (!['pt', 'misto', 'en'].includes(idioma) || n < 4 || n > 6 || !/^[a-zà-ú]+$/i.test(resp)) return null;
      return { idioma, resp };
    } catch { return null; }
  }

  return { norm, avaliar, registrarDia, violacaoDificil, codificarDesafio, lerDesafio };
})();
if (typeof module !== 'undefined') module.exports = Prazo;
