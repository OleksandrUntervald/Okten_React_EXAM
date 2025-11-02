import type { FC } from "react";

interface StarsRatingProps {
    rating: number; // Movie rating from 0–10
    maxStars?: number; // Number of stars to display, default 5
    size?: number; // Star size in pixels
}

const StarsRating: FC<StarsRatingProps> = ({
                                               rating,
                                               maxStars = 5,
                                               size = 20
                                           }) => {
    // Convert 0–10 rating to 0–5 star scale
    const value = rating / 2;

    // Build array of stars based on rating
    const stars = Array.from({ length: maxStars }, (_, i) => {
        if (value >= i + 1) return "full";
        if (value >= i + 0.5) return "half";
        return "empty";
    });

    return (
        <div className="flex items-center gap-1">
            {/* Render stars with appropriate symbol and color */}
            {stars.map((type, idx) => (
                <span
                    key={idx}
                    style={{ fontSize: size, color: "#f59e0b" }}
                    className={`star ${
                        type === "half" ? "star-half" : type === "empty" ? "text-gray-400" : ""
                    }`}
                >
                    {type === "full" ? "★" : type === "half" ? "⯨" : "☆"}
                </span>
            ))}
            {/* Display numeric rating */}
            <span className="text-gray-300 text-sm ml-2">{rating.toFixed(1)}/10</span>
        </div>
    );
};

export default StarsRating;
