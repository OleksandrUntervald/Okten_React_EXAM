import type { FC } from "react";

interface PaginationProps {
    page: number; // Current page number
    setPage: (value: number | ((prev: number) => number)) => void; // Function to update page
    hasNext?: boolean; // Optional flag to disable "Next" button on last page
}

const Pagination: FC<PaginationProps> = ({ page, setPage, hasNext = true }) => {
    return (
        <div className="flex justify-center items-center gap-4 mt-8">
            {/* Previous page button */}
            <button
                className="px-4 cursor-pointer py-2 border border-amber-500 text-amber-500 font-semibold rounded-md hover:bg-amber-500 hover:text-gray-900 transition"
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page <= 1} // Disable if on first page
            >
                Prev
            </button>

            {/* Current page display */}
            <span className="text-gray-300 font-medium">Page {page}</span>

            {/* Next page button */}
            <button
                className="px-4 cursor-pointer py-2 border border-amber-500 text-amber-500 font-semibold rounded-md hover:bg-amber-500 hover:text-gray-900 transition"
                onClick={() => setPage((prev) => prev + 1)}
                disabled={!hasNext} // Disable if no next page
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;
