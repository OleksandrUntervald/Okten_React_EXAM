import type { FC } from "react";
import type { IMovie } from "../../../modules/IMovieResponse";
import { Link, useNavigate } from "react-router-dom";
import StarsRating from "../../../components/moviesComponent/StarRating";
import PosterPreview from "../../../components/moviesComponent/PosterPreview";
import GenreBadge from "../../../components/moviesComponent/GenreBadge";

interface MoviesListCardComponentProps {
    movie: IMovie;
    genresMap: Record<number, string>; // Map to convert genre IDs to names
}

export const MoviesListCard: FC<MoviesListCardComponentProps> = ({ movie, genresMap }) => {
    const maxVisibleGenres = 6;
    const visibleGenres = movie.genre_ids?.slice(0, maxVisibleGenres) || [];
    const hiddenCount = (movie.genre_ids?.length || 0) - visibleGenres.length;

    const navigate = useNavigate();

    // ✅ Клік по жанру — оновлюємо URL і переходимо на головну
    const handleGenreClick = (id: number) => {
        // формуємо чистий URL із потрібними параметрами
        const params = new URLSearchParams();
        params.set("genre", String(id));
        params.set("page", "1");

        navigate({
            pathname: "/",   // завжди переходимо на головну сторінку
            search: `?${params.toString()}`, // додаємо параметри
        });
    };

    return (
        <div className="flex flex-col border border-gray-300 rounded-lg p-3 h-[520px]">
            {/* Poster preview */}
            <div className="w-full h-[250px] rounded-lg bg-gray-800 mb-2 flex items-center justify-center overflow-hidden">
                <PosterPreview key={movie.id} movie={movie} />
            </div>

            {/* Movie title */}
            <h3 className="text-base font-medium mb-1 truncate">{movie.title}</h3>

            {/* Movie rating */}
            <StarsRating rating={movie.vote_average} size={20} />

            {/* Genre badges */}
            <div className="flex flex-wrap gap-1 mt-1 max-h-[76px] overflow-hidden items-start">
                {visibleGenres.map((id) => {
                    const genre = genresMap[id];
                    return genre ? (
                        <GenreBadge key={id} name={genre} onClick={() => handleGenreClick(id)} />
                    ) : null;
                })}
                {hiddenCount > 0 && <GenreBadge name={`+${hiddenCount}`} />}
            </div>

            {/* Release date and Details button */}
            <div className="mt-auto flex flex-col">
                <p className="text-gray-400 text-sm">Release Date: {movie.release_date}</p>
                <Link
                    to={`/movie/${movie.id}`}
                    className="mt-1 inline-block bg-amber-600 hover:bg-amber-700 px-3 py-1 rounded text-sm font-semibold text-center transition"
                >
                    Details →
                </Link>
            </div>
        </div>
    );
};
