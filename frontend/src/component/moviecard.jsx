import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card-link">
      <div className="movie-card">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : 'https://via.placeholder.com/500x750?text=No+Poster'
          }
          alt={movie.title}
          className="movie-poster"
        />
        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>
          <p className="movie-year">
            {movie.release_date?.split('-')[0] || 'N/A'}
          </p>
          <p className="movie-rating">⭐ {movie.vote_average?.toFixed(1) || 'N/A'}</p>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;