import { type FormEvent, useState } from "react";
import { useAppDispatch } from "../../redux/hooks/useAppDispatch";
import { setSearchQuery } from "../../redux/searchSlice/searchSlice";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
    // Local state for search input
    const [query, setQuery] = useState("");
    const dispatch = useAppDispatch();
    const location = useLocation();

    // Handle search form submission
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const trimmed = query.trim();
        if (trimmed) {
            dispatch(setSearchQuery(trimmed)); // Update Redux store with search query
            setQuery(""); // Clear input after submission
        }
    };

    // Check if the current page is a movie details page
    const isDetailsPage = location.pathname.startsWith("/movie/");

    return (
        // Sticky top header with shadow and background color
        <header className="sticky top-0 z-50 bg-gray-900 text-white shadow-md">
            <div className="max-w-7xl mx-auto flex flex-wrap sm:flex-nowrap justify-between items-center gap-3 p-4">

                {/* App title linking to home */}
                <h1 className="text-xl sm:text-2xl font-bold w-full sm:w-auto text-center sm:text-left">
                    <Link to="/">🎬 MovieDB App</Link>
                </h1>

                {/* Search form, hidden on details pages */}
                {!isDetailsPage && (
                    <form
                        onSubmit={handleSubmit}
                        className="flex items-center flex-grow sm:flex-grow-0 bg-gray-800 rounded-full px-3 py-1 w-full sm:w-auto"
                    >
                        <input
                            type="text"
                            placeholder="Search movies..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="bg-transparent outline-none text-white placeholder-gray-400 px-2 w-full sm:w-64"
                        />
                        <button
                            type="submit"
                            className="text-sm bg-amber-600 hover:bg-amber-700 px-3 py-1 rounded-full transition whitespace-nowrap"
                        >
                            Search
                        </button>
                    </form>
                )}

                {/* User profile display */}
                <div className="flex items-center gap-2 bg-gray-800 px-3 py-1 rounded-full w-full sm:w-auto justify-center sm:justify-end">
                    <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center font-bold">
                        A
                    </div>
                    <span className="text-sm sm:text-base">Alex</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
