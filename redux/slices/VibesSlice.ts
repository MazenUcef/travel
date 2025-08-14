import { apiService } from "@/config";
import { Feeling, FeelingsResponse, FeelingsState } from "@/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";



const initialState: FeelingsState = {
    data: [],
    status: "idle",
    error: null,
};


export const getFeelings = createAsyncThunk<Feeling[], void, { rejectValue: string }>(
    "/Feelings/get-Feelings",
    async (_, { rejectWithValue }) => {
        try {
            const res = await apiService.get<FeelingsResponse>('Feelings/get-Feelings');
            return res.Feelings;
        } catch (error: any) {
            return rejectWithValue(error?.message || 'Fetch Feelings failed');
        }
    }
);


const feelingsSlice = createSlice({
    name: "feelings",
    initialState,
    reducers: {
        clearFeelings: (state) => {
            state.data = [];
            state.status = "idle";
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getFeelings.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(getFeelings.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.data = action.payload;
            })
            .addCase(getFeelings.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            });
    },
});

export const { clearFeelings } = feelingsSlice.actions;
export default feelingsSlice.reducer;