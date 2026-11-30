# Prazo

**Jogo de palavras diário e ilimitado para o navegador — zero dependências, offline-first e instalável (PWA).**

[![Testes CI](https://img.shields.io/github/actions/workflow/status/joaorizzo0112/PRAZO/testes.yml?label=CI%20TESTS&style=flat-square&labelColor=353535)](https://github.com/joaorizzo0112/PRAZO/actions/workflows/testes.yml)
[![Linguagem: JavaScript](https://img.shields.io/badge/LANGUAGE-JavaScript-EAB308?style=flat-square&labelColor=353535)](https://developer.mozilla.org/docs/Web/JavaScript)
![Frontend: HTML5 & CSS3](https://img.shields.io/badge/FRONTEND-HTML5%20%26%20CSS3-3776AB?style=flat-square&labelColor=353535)
![Plataforma: Web / PWA](https://img.shields.io/badge/PLATFORM-Web%20%2F%20PWA-4472C4?style=flat-square&labelColor=353535)
![Modos: Diário, Livre & Blitz](https://img.shields.io/badge/MODES-Di%C3%A1rio%20%7C%20Livre%20%7C%20Blitz-7952B3?style=flat-square&labelColor=353535)

[![Jogar Online](https://img.shields.io/badge/PLAY-GitHub%20Pages-22C55E?style=flat-square&labelColor=353535)](https://joaorizzo0112.github.io/PRAZO/)
[![Reportar Bug](https://img.shields.io/badge/ISSUES-Reportar%20Bug-EF4444?style=flat-square&labelColor=353535)](https://github.com/joaorizzo0112/PRAZO/issues)

[Sobre](#sobre-o-projeto) · [Funcionalidades](#funcionalidades) · [Arquitetura](#arquitetura-e-estrutura) · [Executar](#como-executar-localmente) · [Testes](#testes-automatizados) · [Tecnologias](#tecnologias-utilizadas) · [Autor](#autor)

---

<!-- Adicionar as imagens na pasta docs/
<p align="center">
  <img src="docs/demo.gif" alt="Demonstração do Prazo" width="600">
</p>

| Modo Livre | Como Jogar | Ajustes |
| :---: | :---: | :---: |
| <img src="docs/livre.png" alt="Modo Livre" width="260"> | <img src="docs/como-jogar.png" alt="Como Jogar" width="260"> | <img src="docs/ajustes.png" alt="Ajustes" width="260"> |
-->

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
- **Multi-idioma:** Suporte a bancos de palavras em **PT-BR**, **EN** ou **EN+PT-BR**.
- **Digitação Inteligente:** Não exige acentos ou cedilha ao digitar; o sistema normaliza o palpite e preenche a grafia correta automaticamente.
- **Regras Fiéis:** Tratamento preciso de letras repetidas, **Modo Difícil** (obriga a reutilizar dicas já reveladas), **Dica** (1 por partida), cursor clicável para edição livre na linha e botão **Limpar**.

### Progresso & Acessibilidade
- **Estatísticas Completas:** Histórico mensal em calendário, sequência atual e recorde de vitórias, distribuição de tentativas, melhor tempo e sistema de conquistas (salvos em `localStorage`).
- **Compartilhamento:** Resumo visual em grade de emojis com integração nativa à **Web Share API** em dispositivos móveis.
- **Inclusão & Experiência:** Modo daltônico (ícones de apoio nas peças e paleta de alto contraste), tema claro/escuro automático, efeitos sonoros sintetizados via **Web Audio API** e feedback tátil (vibração).
- **PWA & Offline:** Instalável na tela inicial e totalmente jogável sem internet graças ao **Service Worker**.

---

## Arquitetura e Estrutura

O projeto foi organizado para isolar a lógica pura do jogo da camada de interface, permitindo testes unitários nativos sem necessidade de emular o DOM:

```text
PRAZO/
├── .github/
│   └── workflows/
│       └── testes.yml          # Pipeline de CI rodando testes a cada push
├── assets/
│   └── icons/                  # Favicons (.ico, .svg) e ícones do PWA (192px, 512px)
├── css/
│   └── style.css               # Design system, temas, animações e responsividade
├── js/
│   ├── palavras.js             # Dicionários curados (respostas e palpites válidos)
│   ├── logica.js               # Motor puro: validação, repetição de letras, streaks e links
│   └── app.js                  # Controlador de DOM, estado, áudio, armazenamento e PWA
├── tests/
│   └── logica.test.js          # Suíte de testes unitários com node:test
├── index.html                  # Marcação semântica e diálogos nativos (<dialog>)
├── manifest.webmanifest        # Metadados de instalação do Progressive Web App
├── sw.js                       # Estratégia de cache e funcionamento offline
├── package.json                # Metadados do projeto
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

---

## Tecnologias Utilizadas

- **Core:** HTML5 Semântico, CSS3 (Custom Properties, Grid/Flexbox), JavaScript ES6+
- **APIs Nativas do Navegador:** Web Audio API, Web Share API, Vibration API, Service Workers, Web Storage (`localStorage`)
- **Qualidade & Automação:** Node.js Native Test Runner (`node:test`) & GitHub Actions

---

## Autor

Desenvolvido por **João Rizzo** ([@joaorizzo0112](https://github.com/joaorizzo0112)).
