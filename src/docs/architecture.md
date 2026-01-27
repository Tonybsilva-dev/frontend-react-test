## Arquitetura e organização

Mantemos o código organizado em camadas claras dentro de `src/`:

- `app/`: rotas do Next.js (App Router) e layout raiz.
- `core/`: integração com serviços externos, estado global e providers.
- `domain/`: regras de apresentação por domínio (user, repositories, starred).
- `shared/`: componentes genéricos que podem ser reaproveitados em qualquer tela.

Essa divisão me ajuda a isolar responsabilidades e facilita a manutenção do projeto à medida que novas features são adicionadas.

Apesar do trade-off entre ter algo simples, optei por utilizar algo mais confortável dado meu estilo de programação em projetos pessoais.

## Rotas e layout

App Router do Next.js com agrupamento de rotas `(profile)`:

- `src/app/(profile)/page.tsx`: lista de repositórios.
- `src/app/(profile)/starred/page.tsx`: lista de repositórios starred.
- `src/app/(profile)/repo/[owner]/[name]/page.tsx`: detalhes de um repositório específico.
- `src/app/(profile)/layout.tsx`: layout padrão do perfil (header, sidebar, conteúdo principal).

Na tela de detalhes do repositório (`repo/[owner]/[name]`) reaproveita a disposição visual das outras telas, mas segui também o outro layout recomendado.

## Camada core

Fica em `src/core/github` tudo o que conversa com a API do GitHub:

- `github.client.ts`: função `githubGet` que cuida de headers, token e tratamento de erros.
- `github.endpoints.ts`: construção das URLs da API, incluindo filtros de ordenação e paginação.
- `github.queries.ts`: hooks do React Query (`useUserRepos`, `useUserStarred`, `useRepoDetails`, `useRepoIssues`, `useUserProfile`).
- `github.types.ts`: tipagem dos objetos retornados pela API.

Já o estado de UI fica em `src/core/store/github-ui.store.ts`, usando Zustand para:

- guardar o `username` atual;
- controlar a aba ativa;
- armazenar texto de busca e filtros aplicados;
- manter o repositório selecionado quando necessário.

## Domínios de apresentação

Agora em `src/domain` fica a interface em três domínios:

- `user/`: componentes ligados ao perfil (sidebar, avatar, tabs, barra de busca, links).
- `repositories/`: lista de repositórios, item de lista e tela de detalhes.
- `starred/`: lista de repositórios favoritados.

Dentro de cada domínio seguimos um padrão:

- `container/`: hooks de dados, composição com store e queries.
- `view/`: layout da página, recebendo dados prontos para renderizar.
- `components/`: componentes menores e reaproveitáveis dentro daquele domínio.

A minha decisão foi a seguinte: containers lidam com dados, views montam o layout e components focam em apresentação.

## Fluxo de dados resumido

1. Um usuário padrão é carregado na inicializaçãao pela API do GitHub. (INfelizmente não encontrei exatamente o mesmo usuário que estava presente no FIGMA)
2. O store (`useGithubUiStore`) salva esse valor.
3. Os hooks do React Query usam o valor do store para buscar dados na API.
4. As views em `domain` recebem esses dados já tipados e os repassam para os componentes.
5. A interface reage automaticamente quando filtros, busca ou tab ativa mudam.
