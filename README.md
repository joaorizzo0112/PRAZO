# Prazo

Jogo de palavras em português inspirado no Termo e no Wordle: descubra a palavra em 6 tentativas. Roda direto no navegador, sem frameworks, dependências ou build, e pode ser instalado como app (PWA).

![Demonstração do Prazo](docs/demo.gif)

**Jogue online:** https://joaorizzo0112.github.io/NOME-DO-REPOSITORIO/

| Diário | Estatísticas | Modo Blitz |
|---|---|---|
| ![Diário](docs/diario.png) | ![Estatísticas](docs/estatisticas.png) | ![Blitz](docs/blitz.png) |

## Funcionalidades

**Jogo**
- Modo **Diário**: uma palavra por dia, igual para todos os jogadores.
- Modo **Livre**: palavras de 4, 5 ou 6 letras, com **Blitz** (maratona contra o relógio).
- **Desafio por link**: gere um link com a sua palavra e mande para um amigo jogar a mesma.
- Palavras em **PT-BR**, **EN** ou **EN+PT-BR**.
- Digite sem acento: o jogo preenche os acentos e a cedilha. Letras repetidas funcionam como no Termo.
- Modo difícil, dica (uma por jogo), cursor editável e botão de limpar linha.

**Progresso**
- Estatísticas, sequência de vitórias, distribuição de acertos, melhor tempo e calendário do mês.
- Conquistas com aviso na tela; tudo salvo no navegador (`localStorage`).
- Resultado compartilhável em emojis, com a Web Share API no celular.

**Acessibilidade e experiência**
- Modo daltônico (símbolos nas peças), alto contraste, tema claro e escuro automático.
- Sons sintetizados, vibração e animações (respeitam a preferência de movimento reduzido).
- Funciona offline e é instalável (Service Worker + Web App Manifest).

## Palavras

`palavras.js` tem cerca de 30 mil palavras aceitas como palpite (com acentos) e uma lista menor e curada de respostas, só palavras-base (sem plurais ou conjugações). A palavra do dia é escolhida por um hash da data, então não depende de servidor.

## Estrutura

```
index.html        interface e diálogos
style.css         tema, layout e animações
app.js            interface, estado e modos de jogo
logica.js         regras puras do jogo (avaliação, sequência, modo difícil, desafio)
logica.test.js    testes automáticos
palavras.js       respostas, palpites válidos e definições
sw.js             cache offline
manifest.webmanifest, favicon.*, icon-*.png
```

## Executando localmente

Abra o `index.html` no navegador. Para testar o modo offline (Service Worker), sirva a pasta por HTTP:

```bash
python -m http.server 8000
```

## Testes

Requer Node.js 18 ou superior, sem instalar nada:

```bash
node --test
```

Os testes cobrem a avaliação das letras (inclusive repetidas e acentos), a sequência de vitórias, o modo difícil, o desafio por link e a consistência das listas de palavras. Um workflow do GitHub Actions roda os testes a cada push.

## Tecnologias

HTML, CSS e JavaScript puros · Web Audio API · Web Share API · Service Worker · Web App Manifest · `localStorage`

## Autor

**joaorizzo0112** — [github.com/joaorizzo0112](https://github.com/joaorizzo0112)
