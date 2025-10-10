$(async function () {
  const gridFilmes = $('[data-role="grid-filmes-populares"]');
  const gridSeries = $('[data-role="grid-series-populares"]');

  for (let i = 0; i < 4; i++) gridFilmes.append('<div class="skeleton"></div>');
  for (let i = 0; i < 4; i++) gridSeries.append('<div class="skeleton"></div>');

  try {
    const filmes = await API.getMoviesByCategory("popular");
    gridFilmes.empty();
    filmes.results.slice(0, 4).forEach((item) => {
      gridFilmes.append(`
        <a class="card" href="detalhe/?id=${item.id}&type=movie">
          <img src="${API.buildImage(item.poster_path)}" alt="${
        item.title || ""
      }">
          <div class="card-body">
            <h3 class="title">${item.title || "(sem título)"}</h3>
            <p class="muted">${API.truncate(
              item.overview || "Sem descrição cadastrada"
            )}</p>
          </div>
        </a>
      `);
    });

    const series = await API.getSeriesByCategory("popular");
    gridSeries.empty();
    series.results.slice(0, 4).forEach((item) => {
      gridSeries.append(`
        <a class="card" href="detalhe.html?id=${item.id}&type=tv">
          <img src="${API.buildImage(item.poster_path)}" alt="${
        item.name || ""
      }">
          <div class="card-body">
            <h3 class="title">${item.name || "(sem nome)"}</h3>
            <p class="muted">${API.truncate(
              item.overview || "Sem descrição cadastrada"
            )}</p>
          </div>
        </a>
      `);
    });
  } catch (e) {
    gridFilmes.html('<p class="muted">Erro ao carregar filmes.</p>');
    gridSeries.html('<p class="muted">Erro ao carregar séries.</p>');
  }
});
