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

export const getExcursions = createAsyncThunk<
  Excursion[],
  QueryParams,
  { rejectValue: string }
>("excursions/get-excursions", async (params = {}, { rejectWithValue }) => {
  try {
    const defaultParams: QueryParams = {
      limit: 5,
      active: true,
      draft: false,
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
    return rejectWithValue(error?.message || "Fetch Excursions failed");
  }
});

export const getExcursionById = createAsyncThunk<
  Excursion,
  { id: number },
  { rejectValue: string }
>("excursions/getExcursionById", async ({ id }, { rejectWithValue }) => {
  try {
    const res = await apiService.get<{ Excursion: Excursion }>(
      `Excursions/get-excursions?id=${id}`
    );
    return res.Excursion;
  } catch (error: any) {
    return rejectWithValue(error?.message || "Fetch Excursion failed");
  }
});

const excursionsSlice = createSlice({
  name: "excursions",
  initialState,
  reducers: {
    clearExcursions: (state) => {
      state.data = [];
      state.status = "idle";
      state.error = null;
      state.page = 1;
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getExcursions.pending, (state) => {
        if (state.page === 1) {
          state.data = [];
        }
        state.status = "loading";
        state.error = null;
      })
      .addCase(getExcursions.fulfilled, (state, action) => {
        state.status = "succeeded";
        const newItems = action.payload.filter(
          (newItem) =>
            !state.data.some((existingItem) => existingItem.id === newItem.id)
        );
        state.data = [...state.data, ...newItems];
        state.page += 1;
        state.hasMore = action.payload.length === (state.limit || 5);
      })
      .addCase(getExcursions.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { clearExcursions } = excursionsSlice.actions;
export default excursionsSlice.reducer;
