# AGENTS.md

Orientações para agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

`clone-tabnews-ia` é uma implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), desenvolvida com agentes de IA (conforme o `README.md`).

## Stack

- Next.js (App Router, diretório `app/`)
- React
- JavaScript (sem TypeScript)

## Comandos

```bash
npm run dev    # servidor de desenvolvimento
npm run build  # build de produção
npm run start  # servir o build

npm run services:up    # sobe o Postgres local (Docker), necessário para os testes
npm run services:stop  # para o Postgres
npm run services:down  # remove o contêiner do Postgres
npm test               # build de produção + testes E2E
```

## Convenções

- O idioma do projeto é português (pt-BR): textos da interface, nomes de variáveis e funções, e mensagens de commit.
- Toda rota (página em `app/**/page.js` ou API em `app/**/route.js`) precisa de um teste E2E em `testes/integracao/`, espelhando o caminho da rota (ex.: `/api/v1/status` → `testes/integracao/api/v1/status.test.js`).
  - O teste acessa o servidor de verdade, via `fetch` na `urlBase` fornecida por `testes/servidor.js` (que sobe o `next start`), e o banco de dados de verdade (o Postgres local do Docker).
  - Não use mocks do servidor, do `fetch` nem do banco de dados.
  - Uma rota nova só está pronta quando o seu teste E2E passa em `npm test`.
