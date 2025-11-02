import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getMovieDetails } from "../../services/api.service";
import type { IMovieDetails } from "../../modules/IMovieDetails";

// ✅ State type for movie details
interface MovieDetailsState {
    movie: IMovieDetails | null; // Detailed info for selected movie
    isLoading: boolean;          // Loading state for API call
    error: string | null;        // Error message if fetch fails
}

// ✅ Initial state
const initialState: MovieDetailsState = {
    movie: null,
    isLoading: false,
    error: null,
};

// 🔹 Async thunk to fetch movie details by ID
export const loadMovieDetails = createAsyncThunk(
    "movieDetails/loadMovieDetails",
    async (movieId: number, { rejectWithValue }) => {
        try {
            const data = await getMovieDetails(movieId);
            return data;
        } catch {
            return rejectWithValue("Failed to load movie details");
        }
    }
);

// 🔹 Slice definition
const movieDetailsSlice = createSlice({
    name: "movieDetails",
    initialState,
    reducers: {
        // Clear movie details (used on unmount)
        clearMovieDetails: (state) => {
            state.movie = null;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadMovieDetails.pending, (state) => {
                state.isLoading = true; // Set loading while fetching
                state.error = null;     // Clear previous errors
            })
            .addCase(loadMovieDetails.fulfilled, (state, action) => {
                state.isLoading = false;
                state.movie = action.payload; // Save fetched movie details
            })
            .addCase(loadMovieDetails.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string; // Save error message
            });
    },
});

export const { clearMovieDetails } = movieDetailsSlice.actions;
export const movieDetailsSliceReducer = movieDetailsSlice.reducer;
