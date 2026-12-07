#!/usr/bin/env node
// Gera um único arquivo HTML (CSS, JS e ícone embutidos) para jogar sem internet.
// Uso: npm run offline  ->  dist/prazo-offline.html   (ou: node scripts/gerar-offline.js caminho.html)
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
const ler = f => fs.readFileSync(path.join(raiz, f), 'utf8');

function gerar() {
  const html = ler('index.html'), css = ler('css/style.css');
  const fim = html.indexOf('</head>');
  let cabeca = html.slice(0, fim)
    .replace(/<meta property="og:[^>]*>\n/g, '')
    .replace(/<meta name="twitter:[^>]*>\n/g, '')
    .replace(/<link rel="(?:icon|manifest|apple-touch-icon|stylesheet)"[^>]*>\n/g, '');
  const fav = fs.readFileSync(path.join(raiz, 'assets/icons/favicon.svg')).toString('base64');
  cabeca += `<link rel="icon" href="data:image/svg+xml;base64,${fav}">\n<style>\n${css}\n</style>\n`;
  const scripts = ['js/palavras.js', 'js/logica.js', 'js/app.js'].map(f => {
    const s = ler(f);
    if (s.includes('</script')) throw new Error(`${f} contém "</script" e não pode ser embutido`);
    return `<script>\n${s}\n</script>\n`;
  }).join('');
  const corpo = html.slice(fim).replace(/<script src="[^"]+"><\/script>\n?/g, '').replace('</body>', () => scripts + '</body>');
  return cabeca + corpo;
}

if (require.main === module) {
  const destino = path.resolve(process.argv[2] || path.join(raiz, 'dist', 'prazo-offline.html'));
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  const out = gerar();
  fs.writeFileSync(destino, out);
  console.log(`${destino} (${Math.round(out.length / 1024)} KB)`);
}
module.exports = { gerar };
