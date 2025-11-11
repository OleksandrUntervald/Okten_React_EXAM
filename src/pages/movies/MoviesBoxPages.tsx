
import GenreBadgeList from "./components/GenreBadgeList";
import MoviesList from "./components/MoviesList";

const MoviesPage = () => {
    // тепер не треба нічого передавати
    return (
        <div className="p-4">
            <GenreBadgeList />
            <MoviesList />
        </div>
    );
};

export default MoviesPage;
