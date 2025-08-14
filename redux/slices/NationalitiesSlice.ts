import { apiService } from "@/config";
import { NationalitiesResponse, NationalitiesState, Nationality } from "@/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


const initialState: NationalitiesState = {
    data: [],
    status: "idle",
    error: null,
};

export const getNationalities = createAsyncThunk<Nationality[], void, { rejectValue: string }>(
    "Nationalities/get-nationalities",
    async (_, { rejectWithValue }) => {
        try {
            const res = await apiService.get<NationalitiesResponse>('Nationalities/get-nationalities?limit=10000000');
            
            return res.Nationalities;
        } catch (error: any) {
            return rejectWithValue(error?.message || 'Fetch Nationalities failed');
        }
    }
);

const nationalitiesSlice = createSlice({
    name: "nationalities",
    initialState,
    reducers: {
        clearNationalities: (state) => {
            state.data = [];
            state.status = "idle";
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getNationalities.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(getNationalities.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.data = action.payload;
            })
            .addCase(getNationalities.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            });
    },
});

export const { clearNationalities } = nationalitiesSlice.actions;
export default nationalitiesSlice.reducer;