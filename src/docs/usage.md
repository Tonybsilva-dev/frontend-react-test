## Fluxo de uso da aplicação

Fluxo principal para ser direto: entrar na página, carregar o usuário do GitHub que consta no figma e navegar pelos repositórios desse perfil.

### 1. Buscar o usuário

1. Ao abrir a aplicação, usamos um usuário padrão definido no store.

### 2. Navegar entre abas

Na parte superior do conteúdo principal temos as abas:

- **Repositories**: lista de repositórios públicos.
- **Starred**: lista de repositórios que o usuário marcou com estrela.

A aba ativa é controlada pelo estado global, então conseguimos alternar entre elas sem perder o contexto de filtros ou busca.

### 3. Busca e filtros

Logo abaixo das abas exibimos:

- **Campo de busca**: filtra os repositórios localmente pelo nome ou descrição.
- **Filtros**: opções para filtrar por linguagem, fork e repositórios arquivados.

(Visualmente falando essa foi a parte mais chatinha de se construir, dado a disposição dos elementos bem diferentes nos diferentes tipos de tela apresentados no FIGMA)

Em telas menores, a barra de busca e os filtros se reorganizam para manter a leitura confortável:

- No mobile, tudo fica em um único bloco com ícone de busca.
- No tablet, os filtros sobem para uma linha acima do campo.
- No desktop, campo e filtros ficam lado a lado.

### 4. Detalhes do repositório

Na lista de repositórios (tanto em Repositories quanto em Starred), cada item é clicável:

1. Ao clicar, navegamos para `/repo/[owner]/[name]`.
2. A página de detalhes mostra:
   - header com botão de voltar;
   - avatar e nome completo do repositório;
   - descrição;
   - estatísticas de stars, forks e issues abertas;
   - uma lista com até 3 issues abertas.

O botão de voltar leva de volta ao contexto anterior, respeitando o padrão visual do restante da aplicação.

### 5. Comportamento responsivo

Tomei cuidado para que:

- o conteúdo principal fique centralizado em telas grandes;
- a sidebar recue ou esconda partes menos importantes em telas pequenas;
- textos e espaçamentos sejam ajustados por breakpoint, mantendo legibilidade;
- elementos clicáveis (botões, itens de lista) tenham áreas de toque confortáveis em dispositivos móveis.
