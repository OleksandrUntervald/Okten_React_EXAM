import axios from "axios";
import type { IMoviesResponse } from "../modules/IMovieResponse.ts";

// ✅ Axios instance with base URL and Authorization header
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`
    }
});

// 🔹 Search movies by query and page
export const searchMovies = async (query: string, page: number): Promise<IMoviesResponse> => {
    const res = await api.get(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
    return res.data;
};

// 🔹 Fetch movies with optional genre filter and pagination
export const getMovie = (page: number, genreId?: number): Promise<IMoviesResponse> => {
    const genreParam = genreId ? `&with_genres=${genreId}` : "";
    return api
        .get<IMoviesResponse>(`/discover/movie?page=${page}${genreParam}`)
        .then(res => res.data);
};

// 🔹 Fetch all genres
export const getGenres = async () => {
    const res = await api.get("/genre/movie/list");
    return res.data.genres; // Return only genres array
};

// 🔹 Fetch detailed info about a single movie
export const getMovieDetails = async (id: number) => {
    const res = await api.get(`/movie/${id}`);
    return res.data;
};
