# Prazo

**Jogo de palavras diário e ilimitado para o navegador — zero dependências, offline-first e instalável (PWA).**

[![Testes CI](https://img.shields.io/github/actions/workflow/status/joaorizzo0112/PRAZO/testes.yml?label=CI%20TESTS&style=flat-square&labelColor=353535)](https://github.com/joaorizzo0112/PRAZO/actions/workflows/testes.yml)
[![Linguagem: JavaScript](https://img.shields.io/badge/LANGUAGE-JavaScript-EAB308?style=flat-square&labelColor=353535)](https://developer.mozilla.org/docs/Web/JavaScript)
![Frontend: HTML5 & CSS3](https://img.shields.io/badge/FRONTEND-HTML5%20%26%20CSS3-3776AB?style=flat-square&labelColor=353535)
![Plataforma: Web / PWA](https://img.shields.io/badge/PLATFORM-Web%20%2F%20PWA-4472C4?style=flat-square&labelColor=353535)
![Modos: Diário, Livre & Blitz](https://img.shields.io/badge/MODES-Di%C3%A1rio%20%7C%20Livre%20%7C%20Blitz-7952B3?style=flat-square&labelColor=353535)

[![Jogar Online](https://img.shields.io/badge/PLAY-GitHub%20Pages-22C55E?style=flat-square&labelColor=353535)](https://joaorizzo0112.github.io/PRAZO/)
[![Reportar Bug](https://img.shields.io/badge/ISSUES-Reportar%20Bug-EF4444?style=flat-square&labelColor=353535)](https://github.com/joaorizzo0112/PRAZO/issues)

[Sobre](#sobre-o-projeto) · [Funcionalidades](#funcionalidades) · [Palavras](#banco-de-palavras) · [Arquitetura](#arquitetura-e-estrutura) · [Executar](#como-executar-localmente) · [Testes](#testes-automatizados) · [Offline](#versão-offline-arquivo-único) · [Tecnologias](#tecnologias-utilizadas) · [Autor](#autor)

---

<p align="center">
  <img src="assets/og-image.png" alt="Prazo — jogo de palavras em português" width="700">
</p>

<p align="center">
  <img src="docs/demo.gif" alt="Demonstração do Prazo" width="300">
</p>

| Modo Livre | Como Jogar | Ajustes |
| :---: | :---: | :---: |
| <img src="docs/livre.png" alt="Modo Livre" width="260"> | <img src="docs/como-jogar.png" alt="Como Jogar" width="260"> | <img src="docs/ajustes.png" alt="Ajustes" width="260"> |

## Sobre o Projeto

O **Prazo** é um jogo de dedução de palavras inspirado no *Termo* e no *Wordle*, desenvolvido inteiramente com **HTML, CSS e JavaScript puros**. Sem bundlers, frameworks ou servidores externos, o projeto foca em performance instantânea, acessibilidade e arquitetura limpa, separando as regras de negócio da manipulação de interface.

---

## Funcionalidades

### Modos de Jogo
- **Modo Diário:** Uma palavra única por dia para todos os jogadores, sincronizada localmente por um algoritmo de hash baseado na data.
- **Modo Livre:** Partidas ilimitadas com palavras de **4, 5 ou 6 letras**.
- **Modo Blitz:** Maratona contra o relógio dentro do modo Livre — comece com **90 segundos** e ganhe **+8s** por palpite válido e **+10s** a cada palavra descoberta.
- **Desafio por Link:** Gere uma URL codificada com uma palavra escolhida por você e envie para desafiar amigos.

### Jogabilidade & Dicionários
- **Multi-idioma:** Suporte a bancos de palavras em **PT-BR**, **EN** (lista pequena) ou **EN+PT-BR**. Veja [Banco de Palavras](#banco-de-palavras).
- **Digitação Inteligente:** Não exige acentos ou cedilha ao digitar; o sistema normaliza o palpite e preenche a grafia correta automaticamente.
- **Regras Fiéis:** Tratamento preciso de letras repetidas, **Modo Difícil** (obriga a reutilizar dicas já reveladas), **Dica** (1 por partida), cursor clicável para edição livre na linha e botão **Limpar**.

### Progresso & Acessibilidade
- **Estatísticas Completas:** Histórico mensal em calendário, sequência atual e recorde de vitórias, distribuição de tentativas, melhor tempo e sistema de conquistas (salvos em `localStorage`).
- **Compartilhamento:** Resumo visual em grade de emojis com integração nativa à **Web Share API** em dispositivos móveis.
- **Inclusão & Experiência:** Modo daltônico (ícones de apoio nas peças e paleta de alto contraste), tema claro/escuro automático, efeitos sonoros sintetizados via **Web Audio API** e feedback tátil (vibração).
- **PWA & Offline:** Instalável na tela inicial e totalmente jogável sem internet graças ao **Service Worker**.

---

## Banco de Palavras

O arquivo [`js/palavras.js`](js/palavras.js) guarda duas listas por tamanho de palavra: as **respostas** (o que o jogo pode sortear) e os **palpites aceitos** (o que você pode digitar).

| Tamanho | Respostas possíveis | Palpites aceitos |
| :---: | :---: | :---: |
| 4 letras | 543 | 3.887 |
| 5 letras | 1.493 | 13.193 |
| 6 letras | 716 | 12.758 |
| **Total (PT-BR)** | **2.752** | **29.838** |

- **Respostas curadas:** palavras-base comuns do português brasileiro, sem plurais nem conjugações. O modo Diário sorteia da lista de 5 letras; o Livre, da lista do tamanho escolhido.
- **Palpites generosos:** além das respostas, aceitam-se plurais, femininos, conjugações verbais e palavras menos comuns, para que uma palavra válida não seja recusada.
- **Acentos automáticos:** 4.682 palavras ficam guardadas com acento. Você digita sem, e o jogo preenche a grafia correta.
- **Definições:** 474 palavras mostram a definição na tela de fim de jogo; para as demais, há o link para o Dicio.
- **Inglês:** o modo EN usa uma lista embutida pequena, com 56 palavras (20 de 4 letras, 20 de 5 e 16 de 6). Para ampliar, defina `RESPOSTAS_EN` e `VALIDAS_EN` em `palavras.js`. O modo EN+PT-BR combina as duas listas.
- **Origem da lista de palpites:** dicionários e listas de frequência de português brasileiro de código aberto ([pythonprobr/palavras](https://github.com/pythonprobr/palavras), [fserb/pt-br](https://github.com/fserb/pt-br) e [hermitdave/FrequencyWords](https://github.com/hermitdave/FrequencyWords)), filtradas por tamanho e uso.
- **Consistência:** os testes automáticos garantem que toda resposta também é um palpite válido e que não há duplicatas.

---

## Arquitetura e Estrutura

O projeto foi organizado para isolar a lógica pura do jogo da camada de interface, permitindo testes unitários nativos sem necessidade de emular o DOM:

```text
PRAZO/
├── .github/
│   └── workflows/
│       └── testes.yml          # Pipeline de CI rodando testes a cada push
├── assets/
│   ├── icons/                  # Favicons (.ico, .svg) e ícones do PWA (192px, 512px e maskable)
│   └── og-image.png            # Imagem de pré-visualização ao compartilhar o link
├── docs/                       # Capturas de tela e GIF usados neste README
├── css/
│   └── style.css               # Design system, temas, animações e responsividade
├── js/
│   ├── palavras.js             # Dicionários curados (respostas e palpites válidos)
│   ├── logica.js               # Motor puro: validação, repetição de letras, streaks e links
│   └── app.js                  # Controlador de DOM, estado, áudio, armazenamento e PWA
├── scripts/
│   └── gerar-offline.js        # Gera um HTML único (tudo embutido) para jogar sem internet
├── tests/
│   ├── logica.test.js          # Testes unitários da lógica pura (node:test)
│   └── integridade.test.js     # Caminhos, manifest, service worker, ids e traduções
├── index.html                  # Marcação semântica e diálogos nativos (<dialog>)
├── manifest.webmanifest        # Metadados de instalação do Progressive Web App
├── sw.js                       # Estratégia de cache e funcionamento offline
├── package.json                # Metadados do projeto
├── LICENSE                     # Licença MIT
└── README.md                   # Documentação
```

---

## Como Executar Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/joaorizzo0112/PRAZO.git
   cd PRAZO
   ```

2. **Inicie um servidor local** *(necessário para ativar o Service Worker e testar o modo offline)*:
   ```bash
   python -m http.server 8000
   ```
   Acesse `http://localhost:8000` no navegador (ou utilize a extensão **Live Server** no VS Code).

---

## Testes Automatizados

Os testes cobrem a avaliação de palpites (incluindo acentuação e letras duplicadas), regras do modo difícil, cálculo de sequências, codificação de desafios por link e integridade dos dicionários.

Para rodar localmente (requer **Node.js 18+**):

```bash
node --test
```

Os **testes de integridade** (`tests/integridade.test.js`) garantem que todo arquivo citado no `index.html`, no manifest e no cache offline existe (evitando regressões como um `sw.js` fora do lugar), que a versão do cache (`sw.js`) é a mesma dos arquivos do `index.html` (`?v=`), que o gerador da versão offline produz um arquivo único válido e que as mensagens em PT e EN têm as mesmas chaves.

A checagem de sintaxe roda com `npm run check`.

---

## Versão Offline (arquivo único)

Para jogar sem internet (por exemplo, no celular), gere um único arquivo HTML com CSS, JavaScript, palavras e ícone embutidos:

```bash
npm run offline
```

O arquivo sai em `dist/prazo-offline.html`. Basta copiá-lo para o aparelho e abri-lo no navegador. Em alguns navegadores de celular, arquivos locais não guardam o progresso (estatísticas); o jogo funciona normalmente, só não lembra. Os links de definição (Dicio e Merriam-Webster) exigem internet.

---

## Tecnologias Utilizadas

- **Core:** HTML5 Semântico, CSS3 (Custom Properties, Grid/Flexbox), JavaScript ES6+
- **APIs Nativas do Navegador:** Web Audio API, Web Share API, Vibration API, Service Workers, Web Storage (`localStorage`)
- **Qualidade & Automação:** Node.js Native Test Runner (`node:test`) & GitHub Actions

---

## Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).

---

## Autor

Desenvolvido por **João Rizzo** ([@joaorizzo0112](https://github.com/joaorizzo0112)).