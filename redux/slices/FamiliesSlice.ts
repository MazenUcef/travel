import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiService } from "@/config";
import { FamiliesResponse } from "@/types";

interface FamiliesState {
    data: FamiliesResponse | null;
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
    page: number;
    hasMore: boolean;
}

const initialState: FamiliesState = {
    data: null,
    status: "idle",
    error: null,
    page: 1,
    hasMore: true,
};

export const getFamilies = createAsyncThunk<
    FamiliesResponse,
    { userId: number },
    { rejectValue: string }
>("/Families/get-Families", async ({ userId }, { getState, rejectWithValue }) => {
    try {
        const state = getState() as { family: FamiliesState };
        const page = state?.family.page;
        const res = await apiService.get<FamiliesResponse>(
            `/Users/get-families?page=${page}&userId=${userId}&limit=5`
        );
        return res;
    } catch (error: any) {
        return rejectWithValue(error?.message || "Fetch Families failed");
    }
});



const familiesSlice = createSlice({
    name: "family",
    initialState,
    reducers: {
        clearFamilies: (state) => {
            state.data = null;
            state.status = "idle";
            state.error = null;
            state.page = 1;
            state.hasMore = true;
        },
        incrementPage: (state) => {
            state.page += 1;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getFamilies.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(getFamilies.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (state.page === 1) {
                    state.data = action.payload;
                } else {
                    if (state.data && action.payload) {
                        state.data.Families = [...state.data.Families, ...action.payload.Families];
                        state.data.totalCount = action.payload.totalCount;
                    }
                }
                if (action.payload.Families.length < 5) {
                    state.hasMore = false;
                }
            })
            .addCase(getFamilies.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            })
    },
});

export const { clearFamilies, incrementPage } = familiesSlice.actions;
export default familiesSlice.reducer;