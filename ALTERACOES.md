# Alterações desta versão

Esta pasta é o repositório completo, já corrigido. Para atualizar o GitHub, copie o conteúdo por cima do seu clone e rode:

```bash
git rm js/sw.js docs/.gitkeep   # só se esses arquivos ainda existirem
git add -A
git commit -m "Corrige Enter nos botões, service worker stale-while-revalidate, desafio por link e dados corrompidos; adiciona versão offline"
git push
```

Depois de publicar, este arquivo pode ser apagado.

## Segunda rodada (versão `v15`)
| # | Mudança | Arquivos |
|---|---|---|
| 1 | Enter não sequestra mais botões focados (Dica, Ajustes etc.); as teclas da tela mantêm o comportamento | `js/app.js` |
| 2 | Dados ilegíveis no `localStorage` ganham cópia (`…-corrompido`) antes de serem sobrescritos; campo `versao` no save | `js/app.js` |
| 3 | `escape`/`unescape` (obsoletos) trocados por `TextEncoder`/`TextDecoder` no desafio por link | `js/logica.js` |
| 4 | Service worker agora é stale-while-revalidate: abre na hora e atualiza em segundo plano; cache `prazo-v15` | `sw.js`, `index.html` |
| 5 | Novo `npm run offline`: gera `dist/prazo-offline.html`, arquivo único para jogar sem internet | `scripts/gerar-offline.js`, `package.json`, `.gitignore`, `README.md` |
| 6 | CI com permissão mínima (`contents: read`) | `.github/workflows/testes.yml` |
| 7 | Novos testes: versão do cache = versão dos assets; versão offline válida; desafio por link com acentos | `tests/` |

Com o stale-while-revalidate, troque a versão (`prazo-vN` no `sw.js` e `?v=N` no `index.html`) a cada release. O teste novo avisa se as duas ficarem diferentes.

**Não alterado de propósito:** a lista de respostas do Diário (flexões como *farta*/*narra* e palavras obscuras). Mexer nela muda a palavra de todos os dias futuros, então vale decidir isso uma vez só.

## Primeira rodada
Service worker na raiz, rolagem dupla nos diálogos, contraste das peças e do botão principal, `confirm()` nativo no modo Livre, HTML montado com dados do `localStorage`, controle de idioma e botão Fechar; metatags, manifest completo, `LICENSE`, `package.json`, testes de integridade, CI e documentação.
