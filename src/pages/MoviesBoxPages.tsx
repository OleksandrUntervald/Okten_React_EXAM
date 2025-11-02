import { useState } from "react";
import GenreBadgeList from "../components/moviesComponent/GenreBadgeList";
import MoviesList from "../components/moviesComponent/MoviesList.tsx";
import { clearSearchQuery } from "../redux/searchSlice/searchSlice";
import { useAppDispatch } from "../redux/hooks/useAppDispatch.ts";
import { useAppSelector } from "../redux/hooks/useAppSelector.ts";

const MoviesBoxPages = () => {
    const dispatch = useAppDispatch();
    const searchQuery = useAppSelector(state => state.searchSlice.query);
    const [selectedGenre, setSelectedGenre] = useState<number | null>(null);

    // Handle selecting a genre: updates local state and clears search query
    const handleSelectGenre = (genreId: number | null) => {
        setSelectedGenre(genreId);
        dispatch(clearSearchQuery()); // Clear search when selecting a genre
    };

    return (
        <div className="p-4">
            {/* Render genre badges and handle selection */}
            <GenreBadgeList onSelectGenre={handleSelectGenre} />

            {/* Render filtered & paginated movies list */}
            <MoviesList
                genreId={selectedGenre || undefined} // Optional genre filter
                searchQuery={searchQuery || ""}      // Optional search term
            />
        </div>
    );
};

export default MoviesBoxPages;
