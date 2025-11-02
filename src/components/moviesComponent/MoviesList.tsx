import { useEffect, useState, useMemo, type FC } from "react";
import { MoviesListCard } from "./MoviesListCard.tsx";
import { loadMovies } from "../../redux/movieSlice/movieSlice";
import { loadGenres } from "../../redux/ganreSlice/ganreSlice";
import { useAppDispatch } from "../../redux/hooks/useAppDispatch.ts";
import { useAppSelector } from "../../redux/hooks/useAppSelector.ts";
import Pagination from "./Pagination.tsx";

interface MoviesListComponentProps {
    searchQuery?: string; // Optional search term for filtering movies
    genreId?: number; // Optional genre filter
}

const MoviesList: FC<MoviesListComponentProps> = ({ searchQuery }) => {
    const [page, setPage] = useState(1);
    const dispatch = useAppDispatch();

    const { movies, isLoading: moviesLoading } = useAppSelector(state => state.movieSlice);
    const { genres, isLoading: genresLoading, selectedGenreId } = useAppSelector(state => state.genreSlice);

    // Map genre IDs to names for quick lookup in movie cards
    const genresMap = useMemo(() => {
        const map: Record<number, string> = {};
        genres.forEach(g => (map[g.id] = g.name));
        return map;
    }, [genres]);

    // Load genres on mount
    useEffect(() => { dispatch(loadGenres()); }, [dispatch]);

    // Load movies when page, genre, or search query changes
    useEffect(() => {
        dispatch(loadMovies({ page, genreId: selectedGenreId ?? undefined, searchQuery }));
    }, [page, selectedGenreId, searchQuery, dispatch]);

    // Reset page to 1 when genre or search query changes
    useEffect(() => setPage(1), [selectedGenreId, searchQuery]);

    if (moviesLoading || genresLoading) return <p className="text-gray-400 text-center">Loading...</p>;

    return (
        <div className="px-4 py-6">
            {/* Top pagination */}
            <div className="mb-2">
                <Pagination page={page} setPage={setPage} />
            </div>

            {/* Grid of movie cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {movies.map(movie => (
                    <MoviesListCard
                        key={movie.id}
                        movie={movie}
                        genresMap={genresMap} // Map to display genre names
                    />
                ))}
            </div>

            {/* Bottom pagination */}
            <div className="mt-4">
                <Pagination page={page} setPage={setPage} />
            </div>
        </div>
    );
};

export default MoviesList;
