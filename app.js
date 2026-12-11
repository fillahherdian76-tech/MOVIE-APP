import api from "./api.js";
import { imageBaseUrl } from "./config.js";

const movieContainer = document.getElementById("movie-list");
const app = () => {
  function loading() {
    movieContainer.innerHTML = `
      <div class="d-flex justify-content-center my-5"></div>
        <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
        </div>
      </div>
    `;
  }
  function alertMessage(message) {
    movieContainer.innerHTML = `
      <div class="alert alert-warning text-center" role="alert">
        ${message}
      </div>
    `;
  }
  function renderMovies(movies) {
    if (movies.length === 0) {
      alertMessage("Film tidak ditemukan!");
      return;
    }
    movieContainer.innerHTML = '<div class="row g-3">';
    movies.forEach((movie) => {
      const movieEl = document.createElement("div");
      movieEl.classList.add("col-md-3", "mb-4");
      movieEl.innerHTML = `
        <div class="card h-100">
          <img src="${
            imageBaseUrl + movie.poster_path
          }" class="card-img-top" alt="${movie.title}">
          <div class="card-body">
            <h5 class="card-title font-weight">${movie.original_title}</h5>
            <p class="card-title card-overview text-truncate">${movie.overview || "Sinopsis belum tersedia."}</p>
            <p class="card-text">Rating: <span class="text-info">${
              movie.vote_average
            }</span></p>
            <button data-id="${movie.id}" type="button" class="btn btn-primary detail-btn" data-bs-toggle="modal" data-bs-target="#movieDetailModal">
              Lihat Detail
            </button>
          </div>
        </div>
      `;
      movieContainer.appendChild(movieEl);
    });
    movieContainer.innerHTML += "</div>";
  }

  const detailModal = document.getElementById("movieDetailModal");
  const detailTitle = document.getElementById("movieDetailTitle");
  const detailBody = document.getElementById("movieDetailBody");

  movieContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".detail-btn");
    if (!button) return;

    detailTitle.textContent = "Memuat detail...";
    detailBody.textContent = "Memuat detail film...";
    api.detail(button.dataset.id)
      .then((movie) => {
        if (movie.success === false) throw new Error(movie.status_message);
        detailTitle.textContent = movie.title;
        detailBody.innerHTML = `
          <div class="row g-3">
            <div class="col-md-4">
              ${movie.poster_path ? `<img src="${imageBaseUrl + movie.poster_path}" class="img-fluid rounded" alt="Poster ${movie.title}">` : ""}
            </div>
            <div class="col-md-8">
              <p>${movie.overview || "Sinopsis belum tersedia."}</p>
              <p><strong>Tanggal rilis:</strong> ${movie.release_date || "Tidak diketahui"}</p>
              <p><strong>Rating:</strong> ${movie.vote_average ?? "-"}/10</p>
              <p><strong>Genre:</strong> ${(movie.genres || []).map((genre) => genre.name).join(", ") || "Tidak diketahui"}</p>
            </div>
          </div>
        `;
      })
      .catch((error) => {
        detailTitle.textContent = "Detail film";
        detailBody.textContent = `Detail gagal dimuat: ${error.message}`;
      });
  });
  function routes() {
    const hash = window.location.hash;
    if (hash === "#top_rated") {
      loading();
      api.top_rated().then((data) => {
        loading();
        renderMovies(data.results);
      });
      return;
    }
    api.nowPlaying().then((data) => {
      loading();
      renderMovies(data.results);
    });
  }

  const searchText = document.querySelector("input[type='search']");
  const searchBtn = document.querySelector("#btn-search");
  searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    doSearch();
  });

  searchText.addEventListener("search", (e) => {
    e.preventDefault();
    if (e.target.value.length === 0) {
      routes();
    }
  });
  searchBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      doSearch();
    }
  });


  function doSearch() {
    const query = searchText.value;
    if (query.length === 0) {
      return;
    }
    loading();
    api.search(query).then((data) => {
      console.log(data);
      renderMovies(data.results);
    });
  }
  window.addEventListener("hashchange", routes);
  window.addEventListener("DOMContentLoaded", routes);
};

export default app;

