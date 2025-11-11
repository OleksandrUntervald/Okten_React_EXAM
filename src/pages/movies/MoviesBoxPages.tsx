import { useSearchParams } from "react-router-dom";
import GenreBadgeList from "./components/GenreBadgeList";
import MoviesList from "./components/MoviesList";

const MoviesPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const handleSelectGenre = (genreId: number | null) => {
        const params = new URLSearchParams(searchParams);
        if (genreId) params.set("genre", String(genreId));
        else params.delete("genre");
        params.set("page", "1");
        setSearchParams(params);
    };

    return (
        <div className="p-4">
            <GenreBadgeList onSelectGenre={handleSelectGenre} />
            <MoviesList />
        </div>
    );
};

export default MoviesPage;
