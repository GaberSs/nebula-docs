# Nebula UI — Documentação do Design System

Site de documentação e showcase do **Nebula UI**, o design system que serve de base para
todo o portfólio. Galeria de componentes com exemplos ao vivo, snippets de código, tokens,
tipografia e um **seletor de tema e acento em tempo real**.

Projeto **09** do portfólio. O código-fonte da biblioteca vive em
[**GaberSs/nebula-ui**](https://github.com/GaberSs/nebula-ui); este repositório é a sua
documentação navegável.

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_v4-06B6D4?logo=tailwindcss&logoColor=white)
![Tests](https://img.shields.io/badge/Vitest_+_Playwright-6E9F18?logo=vitest&logoColor=white)

## O que tem

- **Visão geral** e **Instalação** — como consumir a biblioteca por cópia (tokens + componentes).
- **Fundamentos**: Cores & tokens (swatches ao vivo das CSS variables), Tipografia (escala),
  e **Acentos** — troque entre Navy, Emerald, Violet, Rose, Amber e Sky e veja a página inteira
  reagir.
- **Componentes**: Buttons, Formulários, Dados, Feedback e Overlays — cada um com um
  **Showcase** (preview ao vivo + código com botão de copiar) e tabela de props.
- **Tema claro/escuro** e **seletor de acento** no topo, persistidos em `localStorage`.

Cada componente da documentação é o componente **real** da Nebula, renderizado ao vivo — não
há capturas de tela estáticas.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Radix UI · React Router · Zustand · sonner.

**Qualidade:** Vitest + Testing Library · Playwright (E2E) · oxlint · GitHub Actions.

## Rodando localmente

```bash
npm install
npm run dev          # http://localhost:5173
```

### Scripts

```bash
npm run dev        # servidor de desenvolvimento
npm run build      # typecheck + build de produção
npm run lint       # oxlint
npm run test       # testes unitários (Vitest)
npm run test:e2e   # testes end-to-end (Playwright)
```

## Qualidade

- **Testes unitários** da aplicação de tema/acento no `<html>` e da estrutura de navegação.
- **Testes E2E** cobrindo navegação, troca de acento (reflexo em `data-accent`), alternância
  de tema e exibição de código no Showcase.
- **CI** (GitHub Actions) roda lint, typecheck, testes e build a cada push.

## Licença

MIT — veja [LICENSE](./LICENSE).
