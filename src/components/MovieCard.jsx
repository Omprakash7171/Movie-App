import { Link } from "react-router-dom";
import "./MovieCard.css";

function MovieCard(props) {
  return (
    <Link to={`/movie/${props.id}`} className="movie-card-link">
      <div className="movie-card">
        <img src={props.image} alt={props.title} />

        <h3>{props.title}</h3>

        <p>📅 {props.rating}</p>
        <button 
        onClick={(e) => {
          e.preventDefault();
          props.addToFavorites(props.movie);
        }}
        >❤️ Favorite</button>

        {props.removeFromFavorites && (
        <button
          onClick={(e) => {
            e.preventDefault();
            props.removeFromFavorites(props.movie.imdbID);
          }}
        >
          ❌ Remove
        </button>
      )}
      </div>
    </Link>
  );
}

export default MovieCard;