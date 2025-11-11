// Pagination.tsx
interface PaginationProps {
    page: number;
    setPage: (newPage: number) => void; // 🔥 ось тут
}

const Pagination = ({ page, setPage }: PaginationProps) => {
    return (
        <div className="flex justify-center gap-2 my-4">
            <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="px-3 py-1 bg-gray-700 rounded disabled:opacity-50"
            >
                Prev
            </button>
            <span className="px-2">{page}</span>
            <button
                onClick={() => setPage(page + 1)}
                className="px-3 py-1 bg-gray-700 rounded"
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;
