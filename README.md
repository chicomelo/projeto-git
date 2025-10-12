# Hannah Movies

Aplicacao web estatica que consome a API do The Movie Database (TMDb) para exibir filmes e series populares, com paginas de lista por categoria e detalhes completos de cada titulo.

## Stack principal

- HTML5 + CSS3 com Bootstrap 5 para layout responsivo
- JavaScript com jQuery para manipulacao do DOM e chamadas assincornas
- Fetch API para integrar com os endpoints REST do TMDb

## Requisitos

- Navegador moderno (Chrome, Edge, Firefox etc.)
- Chave de API valida do TMDb

## Configuracao do TMDb

1. Crie uma conta gratuita em https://www.themoviedb.org/ e gere uma API key v3.
2. Duplique o arquivo `js/config_sample.js` para `js/config.js`.
3. Edite `js/config.js` e insira a chave:
   ```js
   const TMDB_API_KEY = "SUA_CHAVE_AQUI";
   ```
   Nunca versione o arquivo com a chave real.

## Como executar localmente

- Opcao rapida: abra `index.html` diretamente no navegador (Ctrl+O / File > Open).

## Estrutura de pastas

- `index.html`: pagina inicial destacando filmes e series populares.
- `filmes/` e `series/`: paginas com listagem paginada por categoria (popular, top rated, etc.).
- `detalhe/`: pagina de detalhes com sinopse, nota, duracao e elenco principal.
- `js/`: scripts da aplicacao (`api.js`, `main.js`, `lista.js`, `detalhe.js`) e dependencias (`jquery`, `bootstrap`). Arquivo `config.js` guarda a API key.
- `css/`: estilos personalizados (`styles.css`) e Bootstrap.
- `images/`: logotipo e assets utilizados no layout.
