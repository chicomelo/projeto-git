$(async function () {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const type = params.get("type"); // "movie" ou "tv"

  const wrap_html = $("#detalhe-wrap");
  const titulo_html = $("#titulo");
  const meta_html = $("#meta");
  const sinopse_html = $("#sinopse");
  const elenco_html = $("#elenco");
  const genero_html = $("#genero");

  if (!id || !type || !["movie", "tv"].includes(type)) {
    wrap_html.html("<p class='muted'>Item não encontrado.</p>");
    return;
  }

  try {
    // Busca detalhes e créditos em paralelo
    const [detalhe, credits] = await Promise.all([
      API.getDetails(type, id),
      API.getCredits(type, id),
    ]);

    // Campos variam entre movie e tv
    const titulo =
      type === "movie"
        ? detalhe.title || "(sem título)"
        : detalhe.name || "(sem nome)";
    const data =
      type === "movie"
        ? detalhe.release_date || "—"
        : detalhe.first_air_date || "—";

    const generos = detalhe.genres
      .map((item) => {
        return `<span class="genero">${item.name}</span>`;
      })
      .join("");

    const nota = detalhe.vote_average ? detalhe.vote_average.toFixed(1) : "—";
    const poster = API.buildImage(detalhe.backdrop_path, "w1280");

    // Durações: runtime (movie) / episode_run_time (tv)
    let duracaoTxt = "—";
    if (type === "movie" && detalhe.runtime) {
      duracaoTxt = `${detalhe.runtime} min`;
    } else if (
      type === "tv" &&
      detalhe.episode_run_time &&
      detalhe.episode_run_time.length > 0
    ) {
      duracaoTxt = `${detalhe.episode_run_time[0]} min (por episódio)`;
    }

    genero_html.html(`${generos}`);
    wrap_html
      .find(".skeleton")
      .first()
      .replaceWith(`<img src="${poster}" alt="${titulo}">`);
    titulo_html.text(titulo);

    meta_html.html(
      `<b>Nota:</b> ${nota} <br /> <b>Data:</b> ${data} <br /> <b>Duração:</b> ${duracaoTxt}`
    );
    sinopse_html.text(detalhe.overview || "Sem sinopse disponível.");

    // Elenco (top 5)
    elenco_html.empty();
    const top5 = (credits?.cast || []).slice(0, 5);
    if (top5.length === 0) {
      elenco_html.append(`<li class="muted">Sem elenco listado.</li>`);
    } else {
      top5.forEach((p) => {
        const papel = p.character ? ` — ${p.character}` : "";
        elenco_html.append(`<li>${p.name}${papel}</li>`);
      });
    }
  } catch (err) {
    console.error(err);
    wrap_html.html(
      "<p class='muted'>Erro ao carregar detalhes. Tente novamente.</p>"
    );
  }
});
