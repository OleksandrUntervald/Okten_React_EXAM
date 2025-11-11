import { type FC, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { loadGenres } from "../../../redux/genreSlice/genreSlice";
import { useAppDispatch } from "../../../redux/hooks/useAppDispatch";
import { useAppSelector } from "../../../redux/hooks/useAppSelector";
import GenreBadge from "../../../components/moviesComponent/GenreBadge";

const GenreBadgeList: FC = () => {
    const dispatch = useAppDispatch();
    const { genres, isLoading } = useAppSelector((state) => state.genreSlice);
    const [searchParams, setSearchParams] = useSearchParams();

    useEffect(() => {
        dispatch(loadGenres());
    }, [dispatch]);

    if (isLoading) return <p className="text-gray-400">Loading genres...</p>;

    const selectedGenreId = searchParams.get("genre");

    const handleSelectGenre = (genreId: number | null) => {
        const params = new URLSearchParams();
        if (genreId) params.set("genre", String(genreId));
        params.set("page", "1");
        setSearchParams(params);
    };

    return (
        <div className="flex flex-wrap gap-2 mb-6">
            <GenreBadge
                name="All"
                isSelected={!selectedGenreId}
                onClick={() => handleSelectGenre(null)}
            />
            {genres.map((genre) => (
                <GenreBadge
                    key={genre.id}
                    name={genre.name}
                    isSelected={selectedGenreId === String(genre.id)}
                    onClick={() => handleSelectGenre(genre.id)}
                />
            ))}
        </div>
    );
};

export default GenreBadgeList;
