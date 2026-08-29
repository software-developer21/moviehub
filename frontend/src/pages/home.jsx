import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPopularMovies, searchMovies } from '../services/api';
import './home.css';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const navigate = useNavigate(); 

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const data = await getPopularMovies();
      setMovies(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      loadMovies();
      return;
    }
    try {
      setLoading(true);
      const data = await searchMovies(query);
      setMovies(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handleMovieClick = (id) => {
    navigate(`/movie/${id}`);
  };

  return (
    <div className="home-container">
      <div className="hero">
        <h1 className="hero-title">Unlimited Movies, <span className="highlight">Anytime.</span></h1>
        <p className="hero-subtitle">Search and discover your next favorite movie.</p>
        
        <form onSubmit={handleSearch} className="search-bar">
          <input 
            type="text" 
            placeholder="Search for movies..." 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      <div className="section-header">
        <h2>{query ? `Results for "${query}"` : '🔥 Trending Now'}</h2>
      </div>

      {loading ? (
        <div className="loader">Loading Amazing Movies...</div>
      ) : movies.length === 0 ? (
        <div className="not-found">
          <h2>😢 Movie not found</h2>
          <p>Please try a different title.</p>
        </div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <div 
              key={movie.id} 
              className="movie-card" 
              onClick={() => handleMovieClick(movie.id)} 
              style={{ cursor: 'pointer' }}
            >
              <div className="poster-wrapper">
                {movie.poster_path ? (
                  <img src={movie.poster_path} alt={movie.title} />
                ) : (
                  <div className="no-image">No Image</div>
                )}
                <div className="rating-badge">⭐ {movie.vote_average}</div>
              </div>
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;