import {createBrowserRouter} from "react-router-dom";
import MainLayout from "../layouts/MainLayout.tsx";
import MovieDetailsPage from "../pages/MovieDetailsPage.tsx";
import MoviesBoxPages from "../pages/MoviesBoxPages.tsx";



const routes = createBrowserRouter([
    {
        path: "/",element: <MainLayout/>, children:[
            {index:true, element:<MoviesBoxPages/>},
            { path: "movie/:id", element: <MovieDetailsPage /> },

        ]
    }
])
export default routes