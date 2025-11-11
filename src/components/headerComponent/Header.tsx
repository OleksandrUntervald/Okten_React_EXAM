import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import type {FormEvent} from "react";

const Header = () => {
    const [query, setQuery] = useState("");
    const location = useLocation();
    const navigate = useNavigate();
    const [, setSearchParams] = useSearchParams();

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const trimmed = query.trim();

        const params = new URLSearchParams(); // 🔥 чисті параметри

        if (trimmed) {
            params.set("search", trimmed);
            params.set("page", "1");
        }

        setSearchParams(params);
        if (location.pathname !== "/") navigate("/");
        setQuery("");
    };


    const isDetailsPage = location.pathname.startsWith("/movie/");

    return (
        <header className="sticky top-0 z-50 bg-gray-900 text-white shadow-md">
            <div className="max-w-7xl mx-auto flex flex-wrap sm:flex-nowrap justify-between items-center gap-3 p-4">
                <h1 className="text-xl sm:text-2xl font-bold w-full sm:w-auto text-center sm:text-left">
                    <Link to="/">🎬 MovieDB App</Link>
                </h1>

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
