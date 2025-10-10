const API_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p";
const IMG_SIZE = "w500";

function buildImage(path, size = IMG_SIZE) {
  return path ? `${IMG_BASE}/${size}${path}` : "img/placeholder-poster.png";
}

async function fetchJson(endpoint, params = {}) {
  const url = new URL(API_BASE + endpoint);

  url.searchParams.set("api_key", TMDB_API_KEY);
  url.searchParams.set("language", "pt-BR");

  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  try {
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("API error:", err);
    throw err;
  }
}

function getMoviesByCategory(cat = "popular", page = 1) {
  const map = {
    popular: "/movie/popular",
    top_rated: "/movie/top_rated",
    now_playing: "/movie/now_playing",
  };
  return fetchJson(map[cat] || map.popular, { page });
}
console.log(TMDB_API_KEY);
function getSeriesByCategory(cat = "popular", page = 1) {
  const map = {
    popular: "/tv/popular",
    top_rated: "/tv/top_rated",
    on_the_air: "/tv/on_the_air",
  };
  return fetchJson(map[cat] || map.popular, { page });
}

function getMovieGenre() {
  return fetchJson(`/genre/movie/list`, {});
}

async function getMovieGenreById(id) {
  const generos = await getMovieGenre();
  return generos.genres.find((item) => item.id === id);
}

function getTvGenre() {
  return fetchJson(`/genre/tv/list`, {});
}

async function getTvGenreById(id) {
  const generos = await getTvGenre();
  return generos.genres.find((item) => item.id === id);
}

function getDetails(type, id) {
  return fetchJson(`/${type}/${id}`, {});
}
function getCredits(type, id) {
  return fetchJson(`/${type}/${id}/credits`, {});
}

window.API = {
  buildImage,
  getMoviesByCategory,
  getSeriesByCategory,
  getDetails,
  getCredits,
  getMovieGenreById,
  getTvGenreById,
};
