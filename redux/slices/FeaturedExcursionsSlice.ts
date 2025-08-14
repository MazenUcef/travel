import { apiService } from "@/config";
import {
  Excursion,
  ExcursionsResponse,
  ExcursionsState,
  QueryParams,
} from "@/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState: ExcursionsState = {
  data: [],
  status: "idle",
  error: null,
  page: 1,
  hasMore: true,
  limit: 5,
};

export const getFeaturedExcursions = createAsyncThunk<
  Excursion[],
  QueryParams,
  { rejectValue: string }
>(
  "featuredExcursions/get-featured-excursions",
  async (params = {}, { rejectWithValue }) => {
    try {
      const defaultParams: QueryParams = {
        limit: 5,
        active: true,
        draft: false,
        featured: true,
        ...params,
      };

      const queryString = Object.entries(defaultParams)
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join("&");

      const res = await apiService.get<ExcursionsResponse>(
        `Excursions/get-excursions?${queryString}`
      );

      return res.Excursions;
    } catch (error: any) {
      return rejectWithValue(
        error?.message || "Fetch Featured Excursions failed"
      );
    }
  }
);

const featuredExcursionsSlice = createSlice({
  name: "featuredExcursions",
  initialState,
  reducers: {
    clearFeaturedExcursions: (state) => {
      state.data = [];
      state.status = "idle";
      state.error = null;
      state.page = 1;
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getFeaturedExcursions.pending, (state) => {
        if (state.page === 1) {
          state.data = [];
        }
        state.status = "loading";
        state.error = null;
      })
      .addCase(getFeaturedExcursions.fulfilled, (state, action) => {
        state.status = "succeeded";
        const newItems = action.payload.filter(
          (newItem) =>
            !state.data.some((existingItem) => existingItem.id === newItem.id)
        );
        state.data = [...state.data, ...newItems];
        state.page += 1;
        state.hasMore = action.payload.length > 0;
      })
      .addCase(getFeaturedExcursions.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { clearFeaturedExcursions } = featuredExcursionsSlice.actions;
export default featuredExcursionsSlice.reducer;
