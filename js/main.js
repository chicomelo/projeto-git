$(async function () {
  const gridFilmes = $('[data-role="grid-filmes-populares"]');
  const gridSeries = $('[data-role="grid-series-populares"]');

  for (let i = 0; i < 4; i++)
    gridFilmes.append(
      '<div class="col-12 col-md-4 col-lg-3"><div class="skeleton"></div></div>'
    );
  for (let i = 0; i < 4; i++)
    gridSeries.append(
      '<div class="col-12 col-md-4 col-lg-3"><div class="skeleton"></div></div>'
    );

  try {
    // Carregar filmes populares
    const filmes = await API.getMoviesByCategory("popular");
    gridFilmes.empty();

    for (const item of filmes.results.slice(0, 4)) {
      const genero = await API.getMovieGenreById(item.genre_ids[0]);

      gridFilmes.append(`
        <div class="col-12 col-md-4 col-lg-3">
          <a
            class="card"
            href="../detalhe/?id=${item.id}&type=movie"
            title="${item.title}"
          >
            <div class="thumb">
              <img src="${API.buildImage(item.poster_path)}" alt="${
        item.title || ""
      }">
            </div>
            <div class="card-content">
              <p class="genero">${
                genero ? genero.name : "Gênero não encontrado"
              }</p>
              <h3 class="titulo">${item.title || "(sem título)"}</h3>
              <p class="resumo">
                ${item.overview || "Sem descrição cadastrada"}
              </p>
              <p class="btn">Detalhes</p>
            </div>
          </a>
        </div>
      `);
    }

    // Carregar séries populares
    const series = await API.getSeriesByCategory("popular");
    console.log(series);
    gridSeries.empty();

    for (const item of series.results.slice(0, 4)) {
      const genero = await API.getTvGenreById(item.genre_ids[0]);

      gridSeries.append(`
        <div class="col-12 col-md-4 col-lg-3">
          <a
            class="card"
            href="../detalhe/?id=${item.id}&type=tv"
            title="${item.title}"
          >
            <div class="thumb">
              <img src="${API.buildImage(item.poster_path)}" alt="${
        item.title || ""
      }">
            </div>
            <div class="card-content">
              <p class="genero">${
                genero ? genero.name : "Gênero não encontrado"
              }</p>
              <h3 class="titulo">${item.name || "(sem título)"}</h3>
              <p class="resumo">
                ${item.overview || "Sem descrição cadastrada"}
              </p>
              <p class="btn">Detalhes</p>
            </div>
          </a>
        </div>
      `);
    }
  } catch (e) {
    // Se ocorrer um erro, exibe uma mensagem
    gridFilmes.html('<p class="muted">Erro ao carregar filmes.</p>');
    gridSeries.html('<p class="muted">Erro ao carregar séries.</p>');
  }
});
