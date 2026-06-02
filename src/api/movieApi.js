const API_KEY = "2b34cf64";

export async function searchMovies(query) {
  const response = await fetch(
    `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
  );

  const data = await response.json();
  return data;
}

export async function getMovieDetails(id) {
  const response = await fetch(
    `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
  );

  const data = await response.json();
  return data;
}