// ============================================
// JavaScript Final Project - Movie Search Starter
// Chris: read the comments. They explain WHY.
// Change the IDs below to match YOUR index.html.
// ============================================

// 1) Your OMDb API key goes here.
// Get a free key at omdbapi.com, paste it between the quotes.
// Never share this key in chat.
const API_KEY = "PASTE_YOUR_OMDB_KEY_HERE";

// 2) Grab the parts of the page we need.
// TODO: check your index.html for the real id names.
// Common names: searchInput, searchBtn, results, filter, loading
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultsBox = document.getElementById("results");
const filterSelect = document.getElementById("filter");
const loadingBox = document.getElementById("loading");

// This holds the movies we got back, so sorting can reuse them.
let movies = [];

// 3) Show or hide the loading spinner.
function setLoading(isLoading) {
  if (!loadingBox) return;
  loadingBox.style.display = isLoading ? "block" : "none";
}

// 4) Draw the movies on the page.
function showMovies(list) {
  if (!resultsBox) return;
  resultsBox.innerHTML = "";

  if (!list.length) {
    resultsBox.innerHTML = "<p>No movies found. Try another search.</p>";
    return;
  }

  list.forEach(function (movie) {
    const card = document.createElement("div");
    card.className = "movie-card";

    const poster = movie.Poster !== "N/A" ? movie.Poster : "";
    card.innerHTML =
      (poster ? '<img src="' + poster + '" alt="' + movie.Title + ' poster">' : "") +
      "<h3>" + movie.Title + "</h3>" +
      "<p>" + movie.Year + "</p>";

    resultsBox.appendChild(card);
  });
}

// 5) Sort the movies the way the filter says.
// Keep it simple, like the lesson says:
// A to Z, Z to A, newest to oldest, oldest to newest.
function sortMovies() {
  const choice = filterSelect ? filterSelect.value : "az";
  const sorted = [...movies]; // copy, so we don't wreck the original

  if (choice === "az") {
    sorted.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (choice === "za") {
    sorted.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (choice === "newest") {
    sorted.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
  } else if (choice === "oldest") {
    sorted.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
  }

  showMovies(sorted);
}

// 6) Ask OMDb for movies. This is the API fetch part.
async function searchMovies() {
  const searchWord = searchInput.value.trim();
  if (!searchWord) return;

  setLoading(true);
  try {
    const url =
      "https://www.omdbapi.com/?apikey=" + API_KEY +
      "&s=" + encodeURIComponent(searchWord);

    const response = await fetch(url);      // go get the data
    const data = await response.json();     // turn it into JavaScript

    movies = data.Search || [];             // OMDb puts results in Search
    sortMovies();                           // draw them, sorted
  } catch (error) {
    resultsBox.innerHTML = "<p>Something went wrong. Check your key and internet.</p>";
  } finally {
    setLoading(false);                      // spinner off, no matter what
  }
}

// 7) Connect the buttons.
// Click Search, or press Enter in the search bar.
if (searchBtn) searchBtn.addEventListener("click", searchMovies);
if (searchInput) {
  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") searchMovies();
  });
}
if (filterSelect) filterSelect.addEventListener("change", sortMovies);
