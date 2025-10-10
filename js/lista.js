$(function () {
  const params = new URLSearchParams(location.search);
  const cat = (params.get("cat") || "popular").toLowerCase();

  // Detecta type pela página atual
  const isSeries = location.pathname.toLowerCase().includes("series");
  const type = isSeries ? "tv" : "movie";

  const grid = $("#grid-lista");
  const btnMais = $("#btn-mais");
  const titulo = $("#titulo-categoria");

  // Mapeia labels
  const labels = {
    movie: {
      popular: "Filmes - Populares",
      top_rated: "Filmes - Mais bem avaliados",
      now_playing: "Filmes - Lançamentos",
    },
    tv: {
      popular: "Séries - Populares",
      top_rated: "Séries - Mais bem avaliadas",
      on_the_air: "Séries - No ar",
    },
  };

  // Validação de categorias suportadas
  const allowedCats = isSeries
    ? ["popular", "top_rated", "on_the_air"]
    : ["popular", "top_rated", "now_playing"];

  const catValida = allowedCats.includes(cat) ? cat : allowedCats[0];

  titulo.text(labels[type][catValida]);

  let page = 1;
  const perPage = 12; // exibir 12 por clique

  // skeleton inicial
  function addSkeletons(n = 12) {
    for (let i = 0; i < n; i++)
      grid.append(
        '<div class="col-12 col-md-4 col-lg-3"><div class="skeleton"></div></div>'
      );
  }
  addSkeletons(perPage);

  async function fetchPage() {
    try {
      const data = isSeries
        ? await API.getSeriesByCategory(catValida, page)
        : await API.getMoviesByCategory(catValida, page);

      grid.find(".skeleton").remove();

      const items = data.results || [];
      const mostrar = items.slice(0, perPage);

      if (mostrar.length === 0 && page === 1) {
        grid.html('<p class="muted">Sem resultados para esta categoria.</p>');
        btnMais.hide();
        return;
      }

      // Render
      for (const item of mostrar) {
        const title = isSeries
          ? item.name || "(sem nome)"
          : item.title || "(sem título)";

        const generoObj = isSeries
          ? await API.getTvGenreById(item.genre_ids[0])
          : await API.getMovieGenreById(item.genre_ids[0]);

        const genero = generoObj ? generoObj.name : "Gênero não encontrado";

        const poster = API.buildImage(item.poster_path);
        const overview = item.overview;
        const href = `detalhe.html?id=${item.id}&type=${type}`;

        grid.append(`
          <div class="col-12 col-md-4 col-lg-3">
            <a class="card" href="${href}">
              <div class="thumb">
                <img src="${poster}" alt="${title}">
              </div>
              
              <div class="card-content">
                <p class="genero">${genero}</p>
                <h3 class="titulo">${title}</h3>
                <p class="resumo">${overview}</p>
                <p class="btn">Detalhes</p>
              </div>
            </a>
          </div>
        `);
      }

      // Controle do botão "Carregar mais"
      if (data.page >= data.total_pages) {
        btnMais.hide();
      } else {
        btnMais.show();
      }
    } catch (e) {
      if (page === 1) {
        grid.html(
          '<p class="muted">Erro ao carregar a listagem. Tente novamente.</p>'
        );
      }
      btnMais.hide();
    }
  }

  // Primeira carga
  fetchPage();

  // Botão "Carregar mais"
  btnMais.on("click", function () {
    page += 1;
    addSkeletons(perPage);
    fetchPage();
  });
});
