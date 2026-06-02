import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { searchMovies } from "../api/movieApi";

function Home() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("batman");
  const [query, setQuery] = useState("batman");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [favorites, setfavorites] = useState([]);

  const API_KEY = "2b34cf64";



 useEffect(() => {
  async function fetchMovies() {
    setLoading(true);
    setError("");

    const data = await searchMovies(query);

    if (data.Response === "False") {
      setMovies([]);
      setError(data.Error);
    } else {
      setMovies(data.Search);
    }

    setLoading(false);
  }

  fetchMovies();
}, [query]);

function addToFavorites(movie) {
    const alreadyExists = favorites.find(
    (fav) => fav.imdbID === movie.imdbID
  );

  if (alreadyExists) {
    return;
  }
    setfavorites([...favorites, movie]);
}

function removeFromFavorites(id) {
  const updatedFavorites = favorites.filter(
    (movie) => movie.imdbID !== id
  );

  setFavorites(updatedFavorites);
}

function handleSearch() {
  if (search.trim() === "") {
    setError("Please enter a movie name");
    return;
  }

  setQuery(search);
}

  return (
    <div>
      <Navbar />

      <div className="search-box">
        <input
          type="text"
          placeholder="Search movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
                handleSearch();
                }
          }}
        />

        <button onClick={handleSearch}>
        Search
        </button>
      </div>

      <h2 style={{textAlign: "center"}}>
        Favorites : {favorites.length}
      </h2>

      <div style={{ padding: "20px" }}>
  <h2>Favorite Movies</h2>

  <div className="movie-list">
    {favorites.map((movie) => (
      <MovieCard
        key={movie.imdbID}
        id={movie.imdbID}
        title={movie.Title}
        image={movie.Poster}
        rating={movie.Year}
        movie={movie}
        addToFavorites={addToFavorites}
        removeFromFavorites={removeFromFavorites}
        />
    ))}
  </div>
</div>

      {loading && <h2 style={{ textAlign: "center" }}>Loading movies...</h2>}

      {error && (
        <h2 style={{ textAlign: "center", color: "red" }}>
          {error}
        </h2>

      )}

      <div className="movie-list">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            id={movie.imdbID}
            title={movie.Title}
            image={movie.Poster}
            rating={movie.Year}
            movie={movie}
            addToFavorites={addToFavorites}
          />
        ))}
      </div>

      {!loading && movies.length === 0 && !error && (
        <h2 style={{ textAlign: "center" }}>
            No movies found
        </h2>
        )}
    </div>

    
  );
}

export default Home;