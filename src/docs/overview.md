## Visão geral

Magazord | GitHub Explorer é uma aplicação web que ajuda a explorar rapidamente o perfil público de qualquer usuário do GitHub.

O fluxo principal gira em torno da área de perfil: à esquerda ficam as informações do usuário (avatar, bio e links principais) e à direita ficam as abas de conteúdo (Repositories, Starred e detalhes de repositório). A interface foi pensada para funcionar bem tanto em desktop quanto em telas menores, com ajustes específicos para mobile e tablet.

## Telas principais

- **Perfil**: mostra avatar, nome, bio e links rápidos do usuário.
- **Repositories**: lista de repositórios públicos com busca e filtros locais.
- **Starred**: lista de repositórios marcados com estrela pelo usuário.
- **Detalhes do repositório**: visão focada em um único repositório, com header de navegação, overview, estatísticas (stars, forks, issues abertas) e uma lista das issues mais recentes.

## Tecnologias usadas

Implementamos o projeto em cima de:

- **Next.js 16 (App Router)** para estrutura de rotas e renderização.
- **React 19 + TypeScript** para a camada de interface e tipagem.
- **Tailwind CSS v4** para estilização e responsividade.
- **React Query (TanStack Query)** para cache e gerenciamento de dados vindos da API do GitHub.
- **Zustand** para armazenar o estado de UI (usuário atual, filtros, aba ativa).
