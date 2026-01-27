## Pré-requisitos

Para rodar o projeto:

- Node.js 20 ou superior.
- npm (padrão do projeto) ou outro gerenciador compatível.
- Uma conta no GitHub para gerar um token de acesso de leitura (opicional).

## Passo a passo de instalação

1. Clonar o repositório:

```bash
git clone https://github.com/Tonybsilva-dev/frontend-react-test.git
cd frontend-react-test
```

1. Instalar as dependências:

```bash
npm install
```

1. Configurar variáveis de ambiente (recomendado):

Crie um arquivo `.env` ou `.env.local` na raiz do projeto com o seguinte conteúdo:

```bash
NEXT_PUBLIC_GITHUB_TOKEN=seu_token_github
```

Sem esse token a API do GitHub devolve rapidamente respostas `403` por conta do rate limit de requisições anônimas. Com o token, ganhamos uma cota maior.

## Gerando o token no GitHub

1. Acesse `Settings` > `Developer settings` > `Personal access tokens`.
2. Crie um novo token clássico com permissões de leitura pública (por exemplo, `read:user` e `public_repo`).
3. Copie o valor gerado e cole no campo `NEXT_PUBLIC_GITHUB_TOKEN` do `.env`.
4. Não compartilhe essa informação ao subir quaisquer modificação.

## Scripts principais

Usamos os seguintes comandos no dia a dia:

- `npm run dev`: sobe o servidor de desenvolvimento em `http://localhost:3000`.
- `npm run build`: gera o build otimizado para produção.
- `npm run start`: sobe o servidor de produção usando o build gerado.
- `npm run lint`: roda o ESLint para verificar problemas de código.
- `npm run lint:fix` (ou `npm run format`): tenta corrigir automaticamente problemas simples de lint e formatação.

## Rodando a aplicação

Depois de instalar dependências e configurar o `.env`, basta rodar:

```bash
npm run dev
```

Em seguida abrimos `http://localhost:3000` no navegador e já conseguimos executar a aplicação.
