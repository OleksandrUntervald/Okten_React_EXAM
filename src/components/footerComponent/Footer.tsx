const Footer = () => {
    // Get the current year dynamically
    const year = new Date().getFullYear();

    return (
        // Footer for the app with responsive layout
        <footer className="bg-gray-900 text-gray-400 py-4 mt-auto border-t border-gray-800">
            <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 px-4 text-sm">
                {/* Project attribution */}
                <p>
                    🎓 Homework project for{" "}
                    <span className="text-amber-500 font-semibold">Okten School</span>
                </p>

                {/* Author credit with dynamic year */}
                <p className="text-gray-500">
                    Made with ❤️ by <span className="text-white font-medium">Oleksandr Untervald</span> © {year}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
