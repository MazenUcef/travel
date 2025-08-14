import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiService } from "@/config";
import { ReviewsResponse } from "@/types";

interface ReviewsState {
    data: ReviewsResponse | null;
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
    page: number;
    hasMore: boolean;
}

const initialState: ReviewsState = {
    data: null,
    status: "idle",
    error: null,
    page: 1,
    hasMore: true,
};

export const getReviews = createAsyncThunk<
    ReviewsResponse,
    { userId: number },
    { rejectValue: string }
>("/Reviews/get-Reviews", async ({ userId }, { getState, rejectWithValue }) => {
    try {
        const state = getState() as { reviews: ReviewsState };
        const page = state.reviews.page;
        const res = await apiService.get<ReviewsResponse>(
            `/Reviews/get-Reviews?userId=${userId}&limit=5&page=${page}`
        );
        return res;
    } catch (error: any) {
        return rejectWithValue(error?.message || "Fetch Reviews failed");
    }
});

export const deleteReview = createAsyncThunk<
    void,
    number,
    { rejectValue: string }
>("/Reviews/delete-Review", async (reviewId, { rejectWithValue }) => {
    try {
        await apiService.delete(`/Reviews?id=${reviewId}`);
    } catch (error: any) {
        return rejectWithValue(error?.message || "Delete Review failed");
    }
});

const reviewsSlice = createSlice({
    name: "reviews",
    initialState,
    reducers: {
        clearReviews: (state) => {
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
            .addCase(getReviews.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(getReviews.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (state.page === 1) {
                    state.data = action.payload;
                } else {
                    if (state.data && action.payload) {
                        state.data.Reviews = [...state.data.Reviews, ...action.payload.Reviews];
                        state.data.totalCount = action.payload.totalCount;
                    }
                }
                if (action.payload.Reviews.length < 5) {
                    state.hasMore = false;
                }
            })
            .addCase(getReviews.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            })
            .addCase(deleteReview.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(deleteReview.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (state.data) {
                    state.data.Reviews = state.data.Reviews.filter(
                        (review) => review.id !== action.meta.arg
                    );
                    state.data.totalCount -= 1;
                }
            })
            .addCase(deleteReview.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            });
    },
});

export const { clearReviews, incrementPage } = reviewsSlice.actions;
export default reviewsSlice.reducer;