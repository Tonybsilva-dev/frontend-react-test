
<div align="center">

# Magazord | GitHub Explorer

![Status](https://img.shields.io/badge/Status-In_Progress-success?style=for-the-badge)
![Framework](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=for-the-badge&logo=tailwind-css)

<img src="public/logo-magazord.png" alt="Magazord | GitHub Explorer" width="300">

**Magazord | GitHub Explorer - Rio do Sul, SC 🇧🇷**

</div>

---

## 📖 Sobre o Projeto

### 🎯 O Desafio

Gerenciar múltiplos estados de carregamento e sincronizar a aba de repositórios com a de favoritos (starred) sem realizar chamadas excessivas à API, respeitando o rate limit do GitHub.

### 💡 A Solução

- Cache: Implementação do React Query para interceptar requisições repetidas.
- Estado: Zustand para gerenciar o usuário selecionado e persistir filtros de UI.
- Performance: Debounce na busca para evitar disparos desnecessários a cada tecla pressionada.

### 🧩 Desafios e Decisões

Durante a implementação tomei algumas decisões importantes:

- **Rate limit do GitHub**: optei por usar React Query e filtros locais para evitar requisições repetidas e depender menos da API em tempo real.
- **Responsividade**: ajustei o layout, tipografia e espaçamentos para mobile, tablet e desktop, garantindo que busca, filtros e listas continuem usáveis em qualquer resolução.
- **Tela de detalhes do repositório**: criei (com base em uma sugestão do desafio) uma página dedicada para detalhes, mantendo a identidade visual do perfil e focando apenas nas informações mais úteis (overview, estatísticas e últimas issues).

---

## ✨ Funcionalidades Principais

- Busca em Tempo Real: Gatilho no Enter e validação de input.
- Filtros Dinâmicos: Filtragem local de repositórios por nome/linguagem.
- Persistent Tabs: Alternância entre Repositórios e Starred com preservação de scroll.
- SEO & Acessibilidade: Uso de HTML semântico (main, section, article).
- Aria-labels em campos de busca e botões sem texto.
- Suporte total a navegação por teclado.
- Meta tags configuradas para indexação básica.

---

## 🛠️ Stack Tecnológica

### Core

- **Framework**: React 19 + TypeScript + Next.js 16
- **Arquitetura**: Domain Driven Design + Split Feature
- **Estilo**: Tailwind CSS v4
- **Gerenciamento de estado**:
  - **Interface**: Zustand
  - **Server**: React Query (TanStack Query)
- **Linting**: ESLint com estilo Google e ordenação automática de imports

### Referências de Estilo

As regras de linting e formatação seguem o [Google JavaScript Style Guide](https://google.github.io/styleguide/jsguide.html), incluindo:

- Indentação de 2 espaços
- Aspas duplas para strings
- Ponto e vírgula obrigatório
- Limite de 100 caracteres por linha
- Espaçamento e formatação conforme padrões do Google
- Uso de `const` e `let` (não `var`)
- Preferência por arrow functions

### Principais Dependências

- `next`: 16.1.4
- `react`: 19.2.3
- `typescript`: 5
- `@tanstack/react-query`: 5.90.20
- `zustand`: 5.0.10
- `tailwindcss`: 4

---

## 📦 Instalação e Desenvolvimento

### Pré-requisitos

- Node.js 20+
- npm ou pnpm

### Instalação

```bash
# Clone o repositório
git clone https://github.com/Tonybsilva-dev/frontend-react-test.git

# Entre no diretório
cd frontend-react-test

# Instale as dependências
npm install

# Crie o arquivo de variáveis de ambiente
cp .env.example .env # ou crie manualmente

# Edite o arquivo .env e defina o token do GitHub
NEXT_PUBLIC_GITHUB_TOKEN=seu_token_github

# Sem esse token a API do GitHub pode responder 403 rapidamente
```

> Para mais detalhes sobre setup, consulte também `src/docs/setup.md`.

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
npm run dev
```

Aplicação disponível em `http://localhost:3000`

### Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento

# Build e produção
npm run build        # Cria build otimizado
npm run start        # Inicia servidor de produção

# Qualidade de código
npm run lint         # Verifica problemas no código
npm run lint:fix     # Corrige automaticamente problemas
npm run format       # Formata código (alias para lint:fix)
```

---

## 📂 Estrutura do Projeto

```
frontend-react-test/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (profile)/          # Grupo de rotas do perfil
│   │   │   ├── layout.tsx      # Layout do perfil
│   │   │   ├── page.tsx         # Página de repositórios
│   │   │   └── starred/        # Página de favoritos
│   │   ├── layout.tsx           # Layout raiz
│   │   └── globals.css         # Estilos globais
│   ├── core/                    # Camada de infraestrutura
│   │   ├── github/             # Cliente e queries GitHub
│   │   ├── providers/          # Providers React (React Query)
│   │   └── store/              # Estado global (Zustand)
│   ├── domain/                  # Camada de domínio (DDD)
│   │   ├── repositories/      # Domínio de repositórios
│   │   ├── starred/            # Domínio de favoritos
│   │   └── user/               # Domínio de usuário
│   └── shared/                  # Componentes compartilhados
│       └── components/         # Componentes reutilizáveis
├── public/                      # Arquivos estáticos
├── eslint.config.mjs           # Configuração ESLint
├── next.config.ts              # Configuração Next.js
├── package.json                 # Dependências e scripts
└── tsconfig.json               # Configuração TypeScript
```

---

## 📈 Performance

- **Code Splitting**: Automático via Next.js
- **Cache**: React Query para requisições à API GitHub
- **Otimizações**: Imagens otimizadas com Next.js Image
- **Bundle**: Otimizado automaticamente pelo Next.js

## 🚀 Possíveis Melhorias

- **Performance**: implementar paginação ou scroll infinito nas listas de repositórios, ter um cache mais agressivo para detalhes de repositório e skeletons adicionais em telas críticas.
- **Estrutura**: adicionar testes automatizados (unitários e de integração), separar ainda mais responsabilidades entre domínios, reforçar tipagens em pontos sensíveis e centralizar decisoes como centralização das configuraçoes de cache em constants compartilháveis `src/shared/constants/cache.constants.ts`.
- **UX e acessibilidade**: mensagens de erro mais claras, estados vazios mais ricos, mais atributos `aria-*` e, no futuro, suporte a internacionalização (i18n).

---

## 📝 Licença

Este projeto foi desenvolvido para um teste técnico apenas. **Magazord** - Rio do Sul, SC.

---

## 👨‍💻 Desenvolvedor

**Antonio Silva**  
Coordenador de Desenvolvimento Frontend

- 💼 LinkedIn: [acesse aqui](https://www.linkedin.com/in/tony-silva/)
- 📧 Email: <contato@antoniobsilva.com.br>

---

## 🙏 Agradecimentos

Agradecimento especial a empresa **Magazord** pela confiança no projeto e pela oportunidade de estar realizando este teste técnico.

---

<div align="center">

**Desenvolvido com muito carinho e apreço**

[⬆ Voltar ao topo](#magazord--github-explorer)

</div>
