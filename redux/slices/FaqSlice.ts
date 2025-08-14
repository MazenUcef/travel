import { apiService } from "@/config";
import { APIFAQResponse, FAQGroup } from "@/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface FAQState {
    data: FAQGroup[];
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
    page: number;
    hasMore: boolean;
}

const initialState: FAQState = {
    data: [],
    status: "idle",
    error: null,
    page: 1,
    hasMore: true,
};

export const getFAQs = createAsyncThunk<FAQGroup[], void, { rejectValue: string }>(
    "/FAQ/get-FAQs",
    async (_, { getState, rejectWithValue }) => {
        try {
            const state = getState() as { faq: FAQState };
            const page = state.faq.page;
            const res = await apiService.get<APIFAQResponse>(`/FAQ/get-FAQs?limit=5&page=${page}`);
            return res.FAQGroup;
        } catch (error: any) {
            return rejectWithValue(error?.message || 'Fetch FAQs failed');
        }
    }
);

const faqSlice = createSlice({
    name: "faq",
    initialState,
    reducers: {
        clearFAQs: (state) => {
            state.data = [];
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
            .addCase(getFAQs.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(getFAQs.fulfilled, (state, action) => {
                state.status = "succeeded";
                
                if (state.page === 1) {
                    state.data = action.payload;
                } else {
                    state.data = [...state.data, ...action.payload];
                }
                
                if (action.payload.length < 5) {
                    state.hasMore = false;
                }
            })
            .addCase(getFAQs.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            });
    },
});

export const { clearFAQs, incrementPage } = faqSlice.actions;
export default faqSlice.reducer;