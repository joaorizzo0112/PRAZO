# Prazo

> **Jogo de palavras em português para o navegador — zero dependências, funciona offline e instala como app (PWA).**

[![CI Tests](https://img.shields.io/github/actions/workflow/status/joaorizzo0112/PRAZO/testes.yml?label=CI%20TESTS&style=flat-square&labelColor=353535)](https://github.com/joaorizzo0112/PRAZO/actions/workflows/testes.yml)
[![License: MIT](https://img.shields.io/github/license/joaorizzo0112/PRAZO?style=flat-square&labelColor=353535)](LICENSE)
![Language: JavaScript](https://img.shields.io/badge/LANGUAGE-JavaScript-EAB308?style=flat-square&labelColor=353535)
![Platform: Web / PWA](https://img.shields.io/badge/PLATFORM-Web%20%2F%20PWA-4472C4?style=flat-square&labelColor=353535)
![Modes: Diário, Livre & Blitz](https://img.shields.io/badge/MODES-Di%C3%A1rio%20%7C%20Livre%20%7C%20Blitz-7952B3?style=flat-square&labelColor=353535)

[![Jogar Online](https://img.shields.io/badge/PLAY-GitHub%20Pages-22C55E?style=flat-square&labelColor=353535)](https://joaorizzo0112.github.io/PRAZO/)
[![Reportar Bug](https://img.shields.io/badge/ISSUES-Reportar%20Bug-EF4444?style=flat-square&labelColor=353535)](https://github.com/joaorizzo0112/PRAZO/issues)
[![Versão Offline](https://img.shields.io/badge/OFFLINE-Arquivo%20%C3%9Anico-FF8C00?style=flat-square&labelColor=353535)](#vers%C3%A3o-offline-arquivo-%C3%BAnico)

---

## Capturas de Tela

| Demo | Modo Livre | Como Jogar | Ajustes |
| :---: | :---: | :---: | :---: |
| <img src="docs/demo.gif" alt="Demonstração do Prazo" width="185"> | <img src="docs/livre.png" alt="Modo Livre" width="185"> | <img src="docs/como-jogar.png" alt="Como Jogar" width="185"> | <img src="docs/ajustes.png" alt="Ajustes" width="185"> |

---

## Indice

- [Sobre](#sobre-o-projeto)
- [Como Jogar](#como-jogar)
- [Atalhos do Teclado](#atalhos-do-teclado)
- [Funcionalidades](#funcionalidades)
- [Instalar no Celular](#instalar-no-celular)
- [Seus Dados](#seus-dados)
- [Banco de Palavras](#banco-de-palavras)
- [Arquitetura](#arquitetura-e-estrutura)
- [Desenvolvimento](#desenvolvimento)
- [Versao Offline](#versao-offline-arquivo-unico)
- [Proximos Passos](#proximos-passos)
- [Tecnologias](#tecnologias-utilizadas)
- [Licenca](#licenca)

---

## Sobre o Projeto

O **Prazo** é um jogo de dedução de palavras inspirado no *Termo* e no *Wordle*, feito inteiramente com **HTML, CSS e JavaScript puros**:

- **Sem frameworks** — nada de React, Vue, Svelte ou bundlers
- **Sem servidor** — roda 100% no navegador do jogador
- **Offline-first** — Service Worker com estratégia *stale-while-revalidate*
- **Instalavel (PWA)** — adiciona à tela inicial no Android e iOS
- **Testavel** — lógica pura isolada da UI, testada com `node:test`
- **Acessivel** — modo daltônico, alto contraste, `prefers-reduced-motion`, temas claro/escuro automáticos

---

## Como Jogar

Descubra a palavra secreta em **até 6 tentativas**. Cada palpite deve ser uma palavra válida do dicionário.

### Cores das peças

| Cor | Significado |
| :---: | :--- |
| **Verde** | A letra está na palavra **e** na posição correta |
| **Amarelo** | A letra está na palavra, **mas em outra posição** |
| **Cinza** | A letra **não** está na palavra |

> **Dica:** Acentos e cedilha são **opcionais** ao digitar — o jogo preenche a grafia correta automaticamente.

---

## Atalhos do Teclado

| Tecla | Ação |
| :--- | :--- |
| `A–Z` | Digita na posição do cursor |
| `Enter` | Envia o palpite |
| `Backspace` | Apaga a letra anterior |
| `←` `→` | Move o cursor na linha atual |
| `Esc` | Limpa a linha atual |
| `Tab` | Navega entre botões e elementos |

> Em dispositivos móveis, use o teclado virtual na tela.

---

## Funcionalidades

### Modos de Jogo

| Modo | Descrição |
| :--- | :--- |
| **Diário** | Uma palavra por dia, igual para todos. Calculada por hash da data local — sem servidor, troca à meia-noite do fuso de cada jogador. |
| **Livre** | Partidas ilimitadas com palavras de **4, 5 ou 6 letras**. Escolha o tamanho nas configurações. |
| **Blitz** | Maratona contra o relógio dentro do modo Livre. Começa com **90 s**; **+8 s** por palpite válido, **+10 s** por palavra descoberta (máx. 90 s). |
| **Desafio por Link** | Gere uma URL com uma palavra escolhida por você (`#d=token`) e envie para desafiar amigos. |

### Idiomas & Dicionarios

- **PT-BR** — português brasileiro (lista completa)
- **EN** — inglês (lista pequena embutida: 56 palavras)
- **EN+PT-BR** — modo bilíngue combinando as duas listas

### Acessibilidade & Experiencia

- **Modo daltônico** — símbolos nas peças + paleta alternativa
- **Alto contraste** — para melhor legibilidade
- **Tema claro/escuro automático** — respeita `prefers-color-scheme`
- **Respeita `prefers-reduced-motion`** — desativa animações se solicitado
- **Efeitos sonoros sintetizados** (Web Audio API) — digitação, acerto, erro, vitória
- **Vibração no celular** — feedback tátil em erros e vitória
- **Tudo desligável** nas configurações

### Progresso & Compartilhamento

- **Estatísticas completas** — calendário mensal, sequência atual/recorde, distribuição de tentativas, melhor tempo, conquistas
- **Compartilhamento** — grade de emojis (verde/amarelo/cinza) + Web Share API nativa no mobile
- **Definições** — 474 palavras mostram o significado ao final; demais linkam para o Dicio / Merriam-Webster

### PWA & Offline

- **Instalável** na tela inicial (Chrome Android, Safari iOS)
- **Funciona 100% offline** após primeira visita
- **Atualizações em segundo plano** — avisa quando nova versão estiver pronta

---

## Instalar no Celular

O Prazo é um **PWA (Progressive Web App)** — não precisa de loja de aplicativos.

### Android (Chrome / Edge / Firefox)

1. Abra o jogo no navegador
2. Toque no menu (tres pontos) → **Instalar app** ou **Adicionar à tela inicial**
3. Confirme a instalação

### iPhone / iPad (Safari **obrigatório**)

1. Abra no **Safari** (não funciona no Chrome/iOS)
2. Toque no botao de compartilhar
3. Role para baixo → **Adicionar à Tela de Início**
4. Toque em **Adicionar**

> **Importante:** Abra o jogo **pelo menos uma vez com internet** para que o Service Worker guarde todos os arquivos no aparelho. Depois disso, abre e funciona offline.

---

## Seus Dados

| Dado | Onde fica | Observação |
| :--- | :--- | :--- |
| Estatísticas, histórico, conquistas, ajustes, partida do Diário em andamento | `localStorage` do navegador | Sem conta, sem servidor, sem rastreadores |
| Partida em andamento do modo Livre | **Não é salva** | Se recarregar a página, a partida se perde. O resultado entra nas estatísticas ao terminar. |
| Backup de dados corrompidos | Chave `...-corrompido` | Se o `localStorage` estiver ilegível, o jogo guarda uma cópia antes de recomeçar |

> **Nota iOS:** No iPhone, o Safari e o app instalado na Tela de Início **guardam dados separadamente**. Progresso num não passa pro outro.

---

## Banco de Palavras

O arquivo [`js/palavras.js`](js/palavras.js) contém duas listas por tamanho:

| Tamanho | Respostas (sorteáveis) | Palpites Aceitos (válidos) |
| :---: | :---: | :---: |
| 4 letras | 543 | 3.887 |
| 5 letras | 1.493 | 13.193 |
| 6 letras | 716 | 12.758 |
| **Total (PT-BR)** | **2.752** | **29.838** |

### Detalhes

- **Respostas:** palavras-base comuns do PT-BR, sem plurais nem conjugações. O Diário usa a lista de 5 letras; o Livre usa a do tamanho escolhido.
- **Palpites generosos:** aceitam plurais, femininos, conjugações e palavras menos comuns — para não recusar uma palavra válida.
- **Acentos automáticos:** 4.682 palavras guardadas com acento. Você digita sem, o jogo corrige.
- **Definições:** 474 palavras mostram significado no fim da partida; as demais linkam para o Dicio.
- **Inglês:** 56 palavras embutidas (20 de 4, 20 de 5, 16 de 6). Para ampliar, defina `RESPOSTAS_EN` e `VALIDAS_EN` em `palavras.js`.
- **Origem:** dicionários open source ([pythonprobr/palavras](https://github.com/pythonprobr/palavras), [fserb/pt-br](https://github.com/fserb/pt-br), [hermitdave/FrequencyWords](https://github.com/hermitdave/FrequencyWords)), filtradas por tamanho e frequência.
- **Consistência garantida por testes:** toda resposta é um palpite válido; sem duplicatas.

---

## Arquitetura e Estrutura

A lógica pura fica separada da interface — permite testes unitários nativos sem emular DOM:

```text
PRAZO/
├── .github/
│   └── workflows/
│       └── testes.yml          # CI: sintaxe + testes a cada push
├── assets/
│   ├── icons/                  # Favicons + ícones PWA (192, 512, maskable)
│   └── og-image.png            # Preview ao compartilhar link
├── css/
│   └── style.css               # Design system, temas, animações, responsivo
├── docs/                       # Screenshots e GIF do README
├── js/
│   ├── palavras.js             # Dicionários (respostas, palpites, definições)
│   ├── logica.js               # Motor puro: avaliação, letras repetidas, streaks, links
│   └── app.js                  # UI, estado, áudio, storage, PWA
├── scripts/
│   └── gerar-offline.js        # Gera HTML único com tudo embutido
├── tests/
│   ├── logica.test.js          # Testes unitários da lógica (node:test)
│   └── integridade.test.js     # Caminhos, manifest, SW, versões, ids, traduções
├── index.html                  # HTML semântico + <dialog> nativos
├── manifest.webmanifest        # Metadados PWA
├── sw.js                       # Service Worker (stale-while-revalidate)
├── package.json                # Scripts: check, test, offline
├── LICENSE                     # MIT
└── README.md
```

### Separação de responsabilidades

| Arquivo | Responsabilidade |
| :--- | :--- |
| `logica.js` | Regras do jogo puras (funções exportadas, testáveis no Node) |
| `app.js` | DOM, eventos, estado, áudio, `localStorage`, registro do SW |
| `palavras.js` | Dados estáticos (arrays/objetos congelados) |

---

## Desenvolvimento

### Pré-requisitos

- **Node.js 18+** (para testes e geração offline)
- **Python 3** ou **VS Code + Live Server** (para servidor local)

### Executar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/joaorizzo0112/PRAZO.git
cd PRAZO

# 2. Inicie um servidor local (necessário para Service Worker)
python3 -m http.server 8000
# ou: npx serve .
# ou: use a extensão "Live Server" no VS Code

# 3. Acesse http://localhost:8000
```

> O servidor local é **obrigatório** para o Service Worker registrar e para testar o modo offline.

### Testes e Checagens

```bash
# Checagem de sintaxe (todos os arquivos JS)
npm run check

# Testes automatizados (node:test)
npm test
```

**O que os testes cobrem:**

- Avaliação de palpites (acentos, letras duplicadas, casos de borda)
- Regras do Modo Dificil
- Calculo de sequencias (vitorias, derrotas, multiplos idiomas no mesmo dia)
- Codificacao/decodificacao de desafio por link (com acentos)
- Consistência dos dicionários (tamanho, validade, sem duplicatas)
- Integridade: arquivos citados existem, versões batem, offline gera HTML valido, chaves PT/EN iguais

### Publicar Nova Versão

Como o SW usa *stale-while-revalidate*, quem já instalou só vê a novidade após recarregar. A cada release:

1. **Atualize a versão** em dois lugares (devem ser iguais):
   - `sw.js` → `const V = 'prazo-vN'`
   - `index.html` → todos os `?v=N` (CSS, JS, ícones)
2. Rode `npm run check && npm test`
3. Faça `git commit` e `git push`
4. O GitHub Pages publica automaticamente; jogadores recebem aviso de "Nova versão disponível"

> O teste de integridade falha se as versões do SW e do HTML divergirem.

---

## Versao Offline (Arquivo Unico)

Para jogar sem depender do site (ex.: repassar como arquivo único), gere um HTML com **CSS, JS, palavras e ícone embutidos**:

```bash
npm run offline
```

O arquivo sai em **`dist/prazo-offline.html`** — basta copiar para o celular e abrir no navegador.

| Limitações do arquivo offline |
| :--- |
| Em alguns navegadores mobile, `localStorage` **não persiste** em `file://` (progresso não salva) |
| Links de definição (Dicio, Merriam-Webster) exigem internet |
| Para uso diário, o **PWA instalado** é a melhor opção |

---

## Proximos Passos

Ideias em aberto — **contribuicoes sao bem-vindas!**

- [ ] **Revisar lista de respostas do Diário** — remover flexões (femininos, conjugações) e palavras obscuras. Como o sorteio depende da lista, o ideal é fazer isso **uma vez** e depois mantê-la fixa.
- [ ] **Exportar/importar progresso** (JSON) + solicitar armazenamento persistente (`navigator.storage.persist()`)
- [ ] **Salvar partida em andamento do modo Livre** no `localStorage`
- [ ] **Avisar** quando o navegador bloquear gravação (modo privado, storage cheio, etc.)
- [ ] Mover sorteio do dia e montagem dos bancos para `logica.js` com testes
- [ ] Teste de fumaça no navegador (Playwright) no CI

---

## Tecnologias Utilizadas

| Categoria | Tecnologias |
| :--- | :--- |
| **Core** | HTML5 semântico, CSS3 (Custom Properties, Grid/Flexbox), JavaScript ES6+ |
| **APIs Nativas** | Service Workers, Web Storage (`localStorage`), Web Audio API, Web Share API, Vibration API |
| **Qualidade & CI** | Node.js Native Test Runner (`node:test`), GitHub Actions |
| **PWA** | Web App Manifest, `stale-while-revalidate` caching strategy |

---

## Licenca

Distribuído sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE).

---

## Autor

Desenvolvido por **João Rizzo** ([@joaorizzo0112](https://github.com/joaorizzo0112)).

---

<p align="center">
  <sub>Feito com insônia e coração — se gostou, deixe uma estrela no repositorio!</sub>
</p>
