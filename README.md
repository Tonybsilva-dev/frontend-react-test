
<div align="center">

# Magazord | GitHub Explorer

![Status](https://img.shields.io/badge/Status-In_Progress-success?style=for-the-badge)
![Framework](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=[LOGO])
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![CSS Framework](https://img.shields.io/badge/Tailwind_CSS-4-blue?style=for-the-badge&logo=[LOGO])

<img src="public/logo-magazord.png" alt="Magazord | GitHub Explorer" width="300">

**Magazord | GitHub Explorer - Rio do Sul, SC 🇧🇷**

[Ver Demo]([URL_DEMO]) • [Ação Principal]([URL_ACAO_PRINCIPAL]) • [Painel Admin]([URL_ADMIN])

</div>

---

## 📖 Sobre o Projeto

### 🎯 O Desafio

Gerenciar múltiplos estados de carregamento e sincronizar a aba de repositórios com a de favoritos (starred) sem realizar chamadas excessivas à API, respeitando o rate limit do GitHub.

### 💡 A Solução

- Cache: Implementação do React Query para interceptar requisições repetidas.
- Estado: Zustand para gerenciar o usuário selecionado e persistir filtros de UI.
- Performance: Debounce na busca para evitar disparos desnecessários a cada tecla pressionada.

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

- **Framework**: React 19 + TypeScript + NextJS 16
- **Arquitetura**: Domain Driven Design + Split Feature
- **Estilo**: Tailwind CSS v4
- **Gerenciamento de estado**:
  - **Interface**: Zustand
  - **Server**: React Query

### Deploy & Infra

- **Hospedagem**: Vercel + Cloudflare
- **Analytics**: Vercel Analystics
- **CI/CD**: Github action

---

## 📦 Instalação e Desenvolvimento

### Pré-requisitos

- Node.js [VERSÃO]+
- npm ou pnpm

### Instalação

```bash
# Clone o repositório
git clone https://github.com/Tonybsilva-dev/frontend-react-test.git

# Entre no diretório
cd frontend-react-test

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Preencha com suas credenciais do [SERVIÇO_1] e [SERVIÇO_2]
```

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
npm run dev
```

Aplicação disponível em `http://localhost:[PORTA]`

### Build para Produção

```bash
# Crie o build otimizado
npm run build

# Preview do build
npm run preview
```

---

## 📂 Estrutura do Projeto

```
A Definir
```

---

## 📈 Métricas e Impacto

### Performance

- **Lighthouse Score**: 85+ (Performance, Accessibility, Best Practices, SEO)
- **First Contentful Paint**: < 2.0s
- **Time to Interactive**: < 3s
- **Bundle Size**: Otimizado com code splitting

---

## 📝 Licença

Este projeto foi desenvolvido para um teste técnico apenas **Magazord** - Rio do Sul, SC.

---

## 👨‍💻 Desenvolvedor

**Antonio Silva**  
Coordenador de Desenvolvimento Frontend

- 💼 LinkedIn: [acesse aqui](https://www.linkedin.com/in/tony-silva/)
- 📧 Email: <[contato@antoniobsilva.com.br]>

---

## 🙏 Agradecimentos

Agradecimento especial a empresa **Magazord** pela confiança no projeto e pela oportunidade de estar realizando este teste técnico.

---

<div align="center">

**Desenvolvido com muito carinho e apreço**

[⬆ Voltar ao topo](#-nome_do_projeto---título_do_projeto)

</div>
