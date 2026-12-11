import { baseUrl, apiToken } from "./config.js";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${apiToken}`,
  },
};

const api = {
  nowPlaying() {
    return fetch(`${baseUrl}/movie/now_playing`, options).then((response) =>
      response.json()
    );
  },
  top_rated() {
    return fetch(`${baseUrl}/movie/top_rated`, options).then((response) =>
      response.json()
    );
  },
  search(query) {
    return fetch(`${baseUrl}/search/movie?query=${query}`, options).then(
      (response) => response.json()
    );
  },
  detail(id) {
    return fetch(`${baseUrl}/movie/${id}`, options).then((response) =>
      response.json()
    );
  }
};

export default api;

