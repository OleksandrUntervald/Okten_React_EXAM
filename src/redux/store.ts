import {configureStore} from "@reduxjs/toolkit";
import {movieSliceReducer} from "./movieSlice/movieSlice.ts";
import {genreSliceReducer} from "./ganreSlice/ganreSlice.ts";
import {searchSliceReducer} from "./searchSlice/searchSlice.ts";
import { movieDetailsSliceReducer} from "./movieDetailsSlice/movieDetailsSlice.ts";

export const store = configureStore({
    reducer:{
        movieSlice: movieSliceReducer,
        genreSlice: genreSliceReducer,
        searchSlice: searchSliceReducer,
        movieDetailsSlice: movieDetailsSliceReducer,
    }
})