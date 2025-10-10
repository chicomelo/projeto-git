const API_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p";
const IMG_SIZE = "w500";

function buildImage(path, size = IMG_SIZE) {
  return path ? `${IMG_BASE}/${size}${path}` : "img/placeholder-poster.png";
}

function truncate(text, n = 120) {
  if (!text) return "";
  return text.length > n ? text.slice(0, n - 1) + "…" : text;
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

function getSeriesByCategory(cat = "popular", page = 1) {
  const map = {
    popular: "/tv/popular",
    top_rated: "/tv/top_rated",
    on_the_air: "/tv/on_the_air",
  };
  return fetchJson(map[cat] || map.popular, { page });
}

function getDetails(type, id) {
  return fetchJson(`/${type}/${id}`, {});
}
function getCredits(type, id) {
  return fetchJson(`/${type}/${id}/credits`, {});
}

window.API = {
  buildImage,
  truncate,
  getMoviesByCategory,
  getSeriesByCategory,
  getDetails,
  getCredits,
};
