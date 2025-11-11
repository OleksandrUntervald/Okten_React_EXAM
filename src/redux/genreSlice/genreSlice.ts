import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { IGenre } from "../../modules/IGenre";
import { getGenres } from "../../services/api.service";

type GenreSliceState = {
    genres: IGenre[];
    isLoading: boolean;
    error: string | null;
};

const initialState: GenreSliceState = {
    genres: [],
    isLoading: false,
    error: null,
};

export const loadGenres = createAsyncThunk(
    "genreSlice/loadGenres",
    async (_, { rejectWithValue }) => {
        try {
            return await getGenres();
        } catch {
            return rejectWithValue("Failed to load genres");
        }
    }
);

const genreSlice = createSlice({
    name: "genreSlice",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loadGenres.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(loadGenres.fulfilled, (state, action: PayloadAction<IGenre[]>) => {
                state.isLoading = false;
                state.genres = action.payload;
            })
            .addCase(loadGenres.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });
    },
});

export const genreSliceReducer = genreSlice.reducer;
