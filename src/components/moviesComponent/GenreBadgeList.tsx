import { type FC, useEffect } from "react";
import { loadGenres, genreSliceActions } from "../../redux/ganreSlice/ganreSlice";
import { useAppDispatch } from "../../redux/hooks/useAppDispatch";
import { useAppSelector } from "../../redux/hooks/useAppSelector";
import GenreBadge from "./GenreBadge.tsx";

interface GenreBadgeListProps {
    onSelectGenre?: (genreId: number | null) => void; // Optional callback for external logic
}

const GenreBadgeList: FC<GenreBadgeListProps> = ({ onSelectGenre }) => {
    const dispatch = useAppDispatch();
    const { genres, isLoading, selectedGenreId } = useAppSelector(state => state.genreSlice);

    // Load genres on component mount
    useEffect(() => {
        dispatch(loadGenres());
    }, [dispatch]);

    if (isLoading) return <p className="text-gray-400">Loading genres...</p>;

    // Handle selecting a genre (updates Redux and optional external callback)
    const handleSelectGenre = (genreId: number | null) => {
        dispatch(genreSliceActions.setSelectedGenre(genreId));
        if (onSelectGenre) onSelectGenre(genreId);
    };

    return (
        <div className="flex flex-wrap gap-2 mb-6">
            {/* "All" genre button */}
            <GenreBadge
                name="All"
                isSelected={selectedGenreId === null}
                onClick={() => handleSelectGenre(null)}
            />

            {/* Render list of genres */}
            {genres.map((genre) => (
                <GenreBadge
                    key={genre.id}
                    name={genre.name}
                    isSelected={selectedGenreId === genre.id}
                    onClick={() => handleSelectGenre(genre.id)}
                />
            ))}
        </div>
    );
};

export default GenreBadgeList;
