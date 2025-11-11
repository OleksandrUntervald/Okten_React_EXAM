import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../redux/hooks/useAppDispatch";
import { useAppSelector } from "../../../redux/hooks/useAppSelector";
import { loadMovieDetails, clearMovieDetails } from "../../../redux/movieDetailsSlice/movieDetailsSlice";
import PosterPreview from "../../../components/moviesComponent/PosterPreview";
import StarsRating from "../../../components/moviesComponent/StarRating";
import GenreBadge from "../../../components/moviesComponent/GenreBadge";
import type { IMovie } from "../../../modules/IMovieResponse";

const MovieDetails = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { movie, isLoading, error } = useAppSelector((state) => state.movieDetailsSlice);

    // ✅ Завантаження деталей фільму
    useEffect(() => {
        if (id) dispatch(loadMovieDetails(Number(id)));
        return () => {
            dispatch(clearMovieDetails());
        };
    }, [id, dispatch]);

    if (isLoading) return <p className="text-center text-gray-400 py-10">Loading...</p>;
    if (error) return <p className="text-center text-red-400 py-10">{error}</p>;
    if (!movie) return <p className="text-center text-gray-400 py-10">Movie not found 😢</p>;

    // ✅ Клік по жанру — перехід через query параметри
    const handleGenreClick = (genreId: number) => {
        const params = new URLSearchParams();
        params.set("genre", String(genreId));
        params.set("page", "1");

        navigate({
            pathname: "/", // завжди переходимо на головну
            search: `?${params.toString()}`,
        });
    };

    // 🔹 Створюємо "спрощений" movie-об’єкт для PosterPreview
    const posterMovie: IMovie = {
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        genre_ids: movie.genres.map((g) => g.id),
        adult: false,
        backdrop_path: "",
        original_language: "en",
        original_title: movie.title,
        overview: movie.overview,
        popularity: 0,
        vote_average: movie.vote_average,
        vote_count: 0,
        release_date: movie.release_date,
        video: false,
    };

    return (
        <div className="max-w-5xl mx-auto p-6 text-white">
            {/* Back link */}
            <Link to="/" className="text-amber-500 hover:underline text-sm mb-4 inline-block">
                ← Back to list
            </Link>

            {/* Movie details card */}
            <div className="flex flex-col md:flex-row gap-6 bg-gray-800 rounded-xl p-6 shadow-lg">
                {/* Poster preview */}
                <div className="w-full md:w-1/3 h-[400px]">
                    <PosterPreview movie={posterMovie} />
                </div>

                {/* Movie information */}
                <div className="flex flex-col justify-between flex-1">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">{movie.title}</h2>
                        <div className="text-gray-400 mb-4">
                            📅 {movie.release_date} • <StarsRating rating={movie.vote_average} size={24} />
                        </div>

                        {/* Genre badges with click handling */}
                        <div className="flex flex-wrap gap-2 mb-4">
                            {movie.genres.map((g) => (
                                <GenreBadge key={g.id} name={g.name} onClick={() => handleGenreClick(g.id)} />
                            ))}
                        </div>

                        {/* Movie overview */}
                        <p className="text-gray-300">{movie.overview || "No description available."}</p>
                    </div>

                    {/* Runtime display */}
                    <p className="mt-6 text-gray-400">⏱ Runtime: {movie.runtime} min</p>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
