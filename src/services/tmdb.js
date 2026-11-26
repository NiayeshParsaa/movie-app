const API_KEY =
    process.env.REACT_APP_TMDB_API_KEY;

console.log("API key exists",
Boolean(API_KEY));


const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async (page=1) => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`);//https://api.themoviedb.org/3/movie/popular

    if(!response.ok) {
        throw new Error("Failed to fetch popular movies")
    }
    const data = await response.json();

    return data;
}

export const getMovieDetails = async (id) => {
    
    console.log("movie id:", id);
    
    const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`);

    const data = await response.json();

    return data;
};

export const getMovieReleaseDates = async (id) => {
    const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/release_dates?api_key=${API_KEY}`);

    const data = await response.json();

    return data;
};

export const getMovieCredits = async (id) => {
    const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`);

    const data = await response.json();

    return data;
};

export const getMovieVideos = async (id) => {
    const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`);

    const data = await response.json();

    return data;
};

export const getSimilarMovies = async (id) => {
    const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/similar?api_key=${API_KEY}`)

    const data = await response.json();

    return data.results;
};