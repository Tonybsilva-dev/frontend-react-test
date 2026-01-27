## Como colaborar com o projeto

Quero que qualquer pessoa consiga baixar, entender e sugerir melhorias para o Magazord | GitHub Explorer. Abaixo deixei um fluxo simples para possíveis contribuidores.

## Preparando o ambiente

1. Faça um fork do repositório ou crie um branch novo a partir da `main`.
2. Siga os passos de instalação descritos em `src/docs/setup.md`.
3. Certifique‑se de que consegue rodar:

```bash
npm run dev
npm run lint
```

## Estilo de código

Alguns pontos que seguimos no dia a dia:

- TypeScript com tipos explícitos sempre que fizer sentido.
- Imports organizados automaticamente pelo ESLint (`simple-import-sort`).
- Indentação de 2 espaços, aspas duplas e ponto e vírgula, conforme configuração do projeto.
- Componentes divididos em `container`, `view` e `components` dentro de cada domínio.

Antes de abrir um PR, recomendamos rodar:

```bash
npm run lint:fix
```

## Commits e branches

Ajuda bastante quando seguimos assim:

- o título resume bem o que mudou (por exemplo, `feat: add repository details page`);
- o branch tem um nome que conte o objetivo (por exemplo, `feature/repo-details` ou `fix/mobile-layout`).

## Abrindo mudanças

Ao fazer uma nova sugestão:

- Explique rapidamente o problema que você está resolvendo.
- Cite em quais arquivos mexeu e por quê.
- Se possível, anexe prints mostrando o antes e depois em desktop e mobile.

Essa é uma postura que facilita a revisão de código e mantém o projeto saudável a longo prazo.
