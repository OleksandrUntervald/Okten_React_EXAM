import type { FC } from "react";
import type { IMovie } from "../../modules/IMovieResponse.ts";

interface PosterPreviewProps {
    movie: IMovie; // Movie object containing poster path
}

const PosterPreview: FC<PosterPreviewProps> = ({ movie }) => {
    // Show placeholder text if no poster is available
    if (!movie.poster_path) {
        return <span className="text-gray-400 text-sm">No Image</span>;
    }

    // Render poster image
    return (
        <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} // Construct image URL
            alt={movie.title}
            className="w-full h-full object-cover"
        />
    );
};

export default PosterPreview;
