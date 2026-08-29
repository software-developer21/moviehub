const API_KEY = '262c437c1960d85f0401a638437313e9';
const API_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNjJjNDM3YzE5NjBkODVmMDQwMWE2Mzg0MzcxM2U5Iiwic3ViIjoiNjRkM2Y5ZTY5YmJkODVmMDQwMWE2Mzg0MzcxM2U5Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.2abYq1tvw7kBLLKrXH2ABvh_uDamsMv0';

const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const fetchFromAPI = async (endpoint, query = '') => {
    const url = `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=en-US&page=1${query}`;
    
    try {
        const response = await fetch(url, {
            headers: {
                'Authorization': `Bearer ${API_TOKEN}`,
                'Content-Type': 'application/json;charset=utf-8'
            }
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        
        return data.results.map(movie => ({
            ...movie,
            poster_path: movie.poster_path ? `${IMG_URL}${movie.poster_path}` : null
        }));
        
    } catch (error) {
        console.error('Error fetching movies:', error);
        throw error;
    }
};

export const searchMovies = async (query) => {
    return fetchFromAPI('/search/movie', `&query=${encodeURIComponent(query)}`);
};

export const getPopularMovies = async () => {
    return fetchFromAPI('/movie/popular');
};

// Step 6: Movie Details ka function
export const getMovieDetails = async (movieId) => {
    // Yahan hum fetchFromAPI use nahi kar rahe kyunki wo map karta hai, 
    // lekin details ek single object hoti hai. Isliye direct fetch kiya hai.
    try {
        const response = await fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`, {
            headers: {
                'Authorization': `Bearer ${API_TOKEN}`,
                'Content-Type': 'application/json;charset=utf-8'
            }
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        return await response.json();
        
    } catch (error) {
        console.error('Error fetching movie details:', error);
        throw error;
    }
};
export const getMovieTrailer = async (movieId) => {
    try {
        const response = await fetch(`${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`, {
            headers: {
                'Authorization': `Bearer ${API_TOKEN}`,
                'Content-Type': 'application/json;charset=utf-8'
            }
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        // Sirf official YouTube trailer dhoondhein
        const trailer = data.results.find(video => video.site === 'YouTube' && video.type === 'Trailer');
        return trailer ? trailer.key : null; // YouTube video ID return karega
    } catch (error) {
        console.error('Error fetching trailer:', error);
        return null;
    }
};