import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { IGenre } from "../../modules/IGenre";
import { getGenres } from "../../services/api.service";

// ✅ State type for genres
type GenreSliceType = {
    genres: IGenre[];            // List of all genres
    isLoading: boolean;          // Loading state
    error: string | null;        // Error message if API fails
    selectedGenreId: number | null; // Currently selected genre
};

// ✅ Initial state
const initialState: GenreSliceType = {
    genres: [],
    isLoading: false,
    error: null,
    selectedGenreId: null,
};

// 🔹 Async thunk to fetch genres from API
export const loadGenres = createAsyncThunk(
    "genreSlice/loadGenres",
    async (_, { rejectWithValue }) => {
        try {
            const data = await getGenres();
            return data;
        } catch (err) {
            console.log(err);
            return rejectWithValue("Failed to load genres");
        }
    }
);

// 🔹 Slice definition
export const genreSlice = createSlice({
    name: "genreSlice",
    initialState,
    reducers: {
        // Set selected genre (or clear with null)
        setSelectedGenre: (state, action: PayloadAction<number | null>) => {
            state.selectedGenreId = action.payload;
        },
    },
    extraReducers: (builder) =>
        builder
            .addCase(loadGenres.pending, (state) => {
                state.isLoading = true; // Set loading while fetching
            })
            .addCase(loadGenres.fulfilled, (state, action: PayloadAction<IGenre[]>) => {
                state.isLoading = false; // Stop loading
                state.genres = action.payload; // Save fetched genres
            })
            .addCase(loadGenres.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string; // Save error message
            }),
});

export const genreSliceReducer = genreSlice.reducer;
export const genreSliceActions = genreSlice.actions;
