import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../components/MovieDetails.css";
import { getMovieDetails } from "../api/movieApi";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
  async function fetchMovieDetails() {
    setLoading(true);
    setError("");

    const data = await getMovieDetails(id);

    if (data.Response === "False") {
      setError(data.Error);
      setMovie(null);
    } else {
      setMovie(data);
    }

    setLoading(false);
  }

  fetchMovieDetails();
}, [id]);

  if (error) {
  return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;
}

  if (loading) {
  return <h2 style={{ textAlign: "center" }}>Loading details...</h2>;
}

  if (!movie) {
    return <h2>Loading details...</h2>;
  }

  return (
    <>
        <Link
        to="/"
        style={{
            color: "white",
            display: "block",
            margin: "20px",
        }}
        >
        ← Back to Home
        </Link>
    <div className="movie-details">
    <img src={movie.Poster} alt={movie.Title} />

    <div className="movie-info">
      <h1>{movie.Title}</h1>
      <p>Year: {movie.Year}</p>
      <p>Rating: ⭐ {movie.imdbRating}</p>
      <p>Runtime: {movie.Runtime}</p>
      <p>Genre: {movie.Genre}</p>
      <p>Plot: {movie.Plot}</p>
    </div>
  </div>
  </>
  );
}

export default MovieDetails;