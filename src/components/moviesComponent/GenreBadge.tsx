import { type FC } from "react";

interface GenreBadgeProps {
    name: string;
    isSelected?: boolean; // Highlighted state
    onClick?: () => void;  // Click handler
}

const GenreBadge: FC<GenreBadgeProps> = ({ name, isSelected, onClick }) => {
    return (
        // Clickable genre badge with dynamic styling
        <span
            onClick={onClick}
            className={`cursor-pointer select-none px-3 py-1 rounded-full text-sm font-medium transition 
      ${
                isSelected
                    ? "bg-amber-400 text-gray-900 shadow-md" // Selected state styling
                    : "bg-amber-600 text-white hover:bg-amber-500 hover:shadow-sm" // Default state styling
            }`}
        >
            {name} {/* Display genre name */}
        </span>
    );
};

export default GenreBadge;
