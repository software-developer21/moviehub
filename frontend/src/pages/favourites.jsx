import { useState, useEffect } from "react";
import MovieCard from "../component/MovieCard";
import "./Home.css";

function Favourites() {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    // Load favourites from localStorage
    const saved = JSON.parse(localStorage.getItem('favourites') || '[]');
    setFavourites(saved);
  }, []);

  return (
    <div className="home">
      <nav className="navbar">
        <h1>🎬 <span>Movie</span>Hub</h1>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/favourites" className="active">⭐ Favourites</a></li>
        </ul>
      </nav>

      <div className="search-container">
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>
          ⭐ Your Favourite Movies
        </h2>
      </div>

      <div className="movies-grid">
        {favourites.length > 0 ? (
          favourites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        ) : (
          <div className="no-movies">
            No favourite movies yet. Start adding some! 🎬
          </div>
        )}
      </div>
    </div>
  );
}

export default Favourites;