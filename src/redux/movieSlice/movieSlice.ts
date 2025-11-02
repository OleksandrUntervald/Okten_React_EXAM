
import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {IMovie} from "../../modules/IMovieResponse.ts";
import {getMovie, searchMovies} from "../../services/api.service.ts";



type MovieSliceType = {
    movies: IMovie[];
    isLoading: boolean;
    error: string | null;
}
const initialState: MovieSliceType = {
    movies: [],
    isLoading: false,
    error: null

};

export const loadMovies = createAsyncThunk(
    "movieSlice/loadMovies",
    async (
        { page, genreId, searchQuery }: { page: number; genreId?: number; searchQuery?: string },
        { rejectWithValue }
    ) => {
        try {
            // 🔹 Якщо є пошук — шукаємо по назві
            if (searchQuery && searchQuery.trim() !== "") {
                const data = await searchMovies(searchQuery, page);
                return data.results;
            }

            // 🔹 Якщо пошуку нема — вантажимо за жанром або всі фільми
            const data = await getMovie(page, genreId);
            return data.results;
        } catch (err) {
            console.log(err)
            return rejectWithValue("Failed to load movies");
        }
    }
);



export const movieSlice = createSlice({
    name: "movieSlice",
    initialState,
    reducers: {},
    extraReducers: (builder) =>
        builder
            .addCase(loadMovies.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loadMovies.fulfilled, (state, action:PayloadAction<IMovie[]>) => {
                state.isLoading = false;
                state.movies = action.payload;
            })
            .addCase(loadMovies.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            })
});

export const movieSliceReducer = movieSlice.reducer;