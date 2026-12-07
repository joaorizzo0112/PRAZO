// Testes de integridade do projeto: pegam erros de caminho e de tradução antes de irem ao ar.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), ler = f => fs.readFileSync(path.join(raiz, f), 'utf8'), existe = f => fs.existsSync(path.join(raiz, f));
const html = ler('index.html'), app = ler('js/app.js');

test('arquivos citados no index.html existem', () => {
  const refs = [...html.matchAll(/(?:href|src)="([^"#?]+)/g)].map(m => m[1]).filter(r => !/^(https?:|data:)/.test(r));
  assert.ok(refs.length >= 6);
  for (const r of refs) assert.ok(existe(r), `index.html cita ${r}`);
});

test('manifest: ícones existem, há ícone maskable, id e scope definidos', () => {
  const m = JSON.parse(ler('manifest.webmanifest'));
  assert.ok(m.id && m.scope && m.start_url);
  assert.ok(m.icons.some(i => i.purpose === 'maskable'));
  for (const i of m.icons) assert.ok(existe(i.src), `manifest cita ${i.src}`);
});

test('service worker: fica na raiz, só cacheia arquivos que existem e é o que o app registra', () => {
  assert.ok(existe('sw.js'), 'sw.js precisa estar na raiz para controlar o site todo');
  const arq = ler('sw.js').match(/const ARQ = \[([\s\S]*?)\]/)[1];
  for (const f of [...arq.matchAll(/'([^']+)'/g)].map(m => m[1])) assert.ok(f === './' || existe(f), `sw.js cacheia ${f}`);
  const reg = app.match(/serviceWorker\.register\('([^']+)'/)[1];
  assert.ok(existe(reg), `app.js registra ${reg}`);
});

test('ids usados no app.js existem no HTML e não há ids duplicados', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'id duplicado no HTML');
  const usados = new Set([...app.matchAll(/\$\('#([\w-]+)'\)/g)].map(m => m[1]));
  for (const id of usados) assert.ok(ids.includes(id), `app.js usa #${id}, que não existe no HTML`);
});

test('mensagens PT e EN têm as mesmas chaves', () => {
  const I18N = new Function('return ' + app.match(/const I18N = (\{[\s\S]*?\n\});/)[1])();
  const pt = Object.keys(I18N.pt).sort(), en = Object.keys(I18N.en).sort();
  assert.deepEqual(pt.filter(k => !en.includes(k)), [], 'faltam em EN');
  assert.deepEqual(en.filter(k => !pt.includes(k)), [], 'faltam em PT');
});

test('imagens citadas no README existem', () => {
  const r = ler('README.md').replace(/<!--[\s\S]*?-->/g, '');
  for (const f of new Set([...r.matchAll(/(?:src="|\]\()((?!https?:|#)[^")\s]+)/g)].map(m => m[1]))) assert.ok(existe(f), `README cita ${f}`);
});

test('versão do cache (sw.js) é a mesma dos assets do index.html', () => {
  const v = ler('sw.js').match(/prazo-v(\d+)/)[1];
  const versoes = [...html.matchAll(/\?v=(\d+)/g)].map(m => m[1]);
  assert.ok(versoes.length >= 4);
  for (const x of versoes) assert.equal(x, v, `index.html usa ?v=${x}, mas o sw.js é prazo-v${v}`);
});

test('versão offline: arquivo único, sem referências locais e com scripts válidos', () => {
  const out = require('../scripts/gerar-offline.js').gerar();
  assert.ok(!/(?:src|href)="(?:js|css|assets)\//.test(out), 'sobrou referência a arquivo local');
  assert.ok(!/rel="manifest"/.test(out));
  const js = [...out.matchAll(/<script>\n([\s\S]*?)\n<\/script>/g)].map(m => m[1]);
  assert.equal(js.length, 3);
  new Function(js.join('\n'));
});
