import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

interface SearchState {
    query: string;
}

const initialState: SearchState = {
    query: "",
};

const searchSlice = createSlice({
    name: "searchSlice",
    initialState,
    reducers: {
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.query = action.payload;
        },
        clearSearchQuery: (state) => {
            state.query = "";
        },
    },
});

export const { setSearchQuery, clearSearchQuery } = searchSlice.actions;
export const searchSliceReducer = searchSlice.reducer;
