## Decisões de usabilidade

Ao montar a interface nós priorizamos clareza e previsibilidade:

- Hierarquia visual simples, com perfil à esquerda e conteúdo à direita.
- Tipografia leve, mas legível.
- Lista de repositórios em cartões com resumos curtos e estatísticas próximas.
- Limitado a quantidade de informações exibidas por vez na tela de detalhes (por exemplo, apenas 3 issues abertas).

Em dispositivos móveis, a barra de busca, os filtros e as abas foram pensados para ocupar bem a largura disponível sem exigir gestos complexos.

## Acessibilidade aplicada

Alguns cuidados que já adotamos:

- Uso de HTML semântico nas views (por exemplo, `main`, `section`, `header`).
- Navegação por teclado respeitando a ordem natural dos elementos.
- Ícones que usam `currentColor` para manter contraste adequado em diferentes fundos.
- Textos auxiliares para estados vazios e mensagens de erro simples.

Escolhas feitas para ajudar quem navega com teclado ou leitores de tela a entender melhor a estrutura das páginas.

## Melhorias futuras

- Refinar atributos `aria-*` em componentes interativos (botões, abas, filtros).
- Mensagens de erro e de loading mais descritivas, especialmente em conexões lentas.
- Feedback visual mais claro em ações longas (como por exemplo, skeletons).
- Testes de contraste e revisão de tamanhos de fonte em dispositivos menores.
- Explorar atalhos de teclado simples para troca de abas ou foco na barra de busca.
