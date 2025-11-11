import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { loadMovies } from "../../../redux/movieSlice/movieSlice";
import { MoviesListCard } from "./MoviesListCard";
import Pagination from "./Pagination";
import { useAppDispatch } from "../../../redux/hooks/useAppDispatch";
import { useAppSelector } from "../../../redux/hooks/useAppSelector";

const MoviesList = () => {
    const dispatch = useAppDispatch();
    const { movies, isLoading } = useAppSelector((state) => state.movieSlice);
    const { genres } = useAppSelector((state) => state.genreSlice);
    const [searchParams, setSearchParams] = useSearchParams();

    // 🔹 Зчитуємо параметри з URL
    const page = Number(searchParams.get("page")) || 1;
    const genreId = searchParams.get("genre") ? Number(searchParams.get("genre")) : undefined;
    const searchQuery = searchParams.get("search") || "";

    // 🔹 Коли змінюється будь-який параметр → завантажуємо фільми
    useEffect(() => {
        dispatch(loadMovies({ page, genreId, searchQuery }));
    }, [page, genreId, searchQuery, dispatch]);

    // 🔹 Зміна сторінки (тільки оновлює параметр `page`)
    const handlePageChange = (newPage: number) => {
        const params = new URLSearchParams(searchParams);
        params.set("page", String(newPage));
        setSearchParams(params);
    };

    // 🔹 Зручно зберегти мапу жанрів для відображення назв у картках
    const genresMap = Object.fromEntries(genres.map((g) => [g.id, g.name]));

    if (isLoading) return <p className="text-gray-400 text-center">Loading...</p>;

    return (
        <div>
            <Pagination page={page} setPage={handlePageChange} />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {movies.map((movie) => (
                    <MoviesListCard key={movie.id} movie={movie} genresMap={genresMap} />
                ))}
            </div>
            <Pagination page={page} setPage={handlePageChange} />
        </div>
    );
};

export default MoviesList;
