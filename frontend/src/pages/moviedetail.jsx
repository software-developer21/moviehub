import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails, getMovieTrailer } from '../services/api';
import './moviedetail.css';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [showPlayer, setShowPlayer] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
        
        // Trailer fetch karna
        const key = await getMovieTrailer(id);
        setTrailerKey(key);
      } catch (error) {
        console.error(error);
      }
    };
    fetchDetails();
  }, [id]);

  if (!movie) {
    return <div className="loader" style={{color: '#f5c518', padding: '100px', textAlign: 'center'}}>Loading Movie Details...</div>;
  }

  const handlePlay = () => {
    if (trailerKey) {
      setShowPlayer(true);
    } else {
      alert("Sorry, trailer not available for this movie.");
    }
  };

  return (
    <div className="detail-container">
      <Link to="/" className="back-btn">← Back to Home</Link>
      
      <div className="detail-content">
        <div className="detail-poster">
          {movie.poster_path ? (
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
          ) : (
            <div className="no-image">No Image</div>
          )}
        </div>

        <div className="detail-info">
          <h1>{movie.title}</h1>
          <p className="tagline">{movie.tagline}</p>
          
          <div className="meta">
            <span className="rating">⭐ {movie.vote_average}</span>
            <span>📅 {movie.release_date}</span>
            <span>⏱️ {movie.runtime} mins</span>
          </div>

          <h3>Overview</h3>
          <p className="overview">{movie.overview}</p>
          
          <div className="genres">
            {movie.genres && movie.genres.map((genre) => (
              <span key={genre.id} className="genre-tag">{genre.name}</span>
            ))}
          </div>

          {/* Play Trailer Button */}
          <button className="play-btn" onClick={handlePlay}>
            ▶ Play Trailer
          </button>
        </div>
      </div>

      {/* YouTube Player Modal */}
      {showPlayer && trailerKey && (
        <div className="modal-overlay" onClick={() => setShowPlayer(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowPlayer(false)}>✖</button>
            <iframe
              width="100%"
              height="500"
              src={`https://www.youtube.com/embed/${trailerKey}`}
              title="Movie Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetail;