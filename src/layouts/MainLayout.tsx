import { Outlet } from "react-router-dom";
import Header from "../components/headerComponent/Header.tsx";
import Footer from "../components/footerComponent/Footer.tsx";

const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-950 text-white">
            {/* Header */}
            <Header />

            {/* main */}
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Outlet />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default MainLayout;
