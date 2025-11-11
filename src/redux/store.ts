import { configureStore } from "@reduxjs/toolkit";
import { movieSliceReducer } from "./movieSlice/movieSlice";
import { genreSliceReducer } from "./genreSlice/genreSlice"; // 🔹 додай це
import { movieDetailsSliceReducer } from "./movieDetailsSlice/movieDetailsSlice";

export const store = configureStore({
    reducer: {
        movieSlice: movieSliceReducer,
        genreSlice: genreSliceReducer, // 🔹 і сюди додай
        movieDetailsSlice: movieDetailsSliceReducer,
    },
});

// 🔹 типізація для хуків
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
