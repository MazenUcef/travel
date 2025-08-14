import { apiService } from "@/config";
import { Package, PackagesResponse, PackagesState, QueryParams } from "@/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState: PackagesState = {
  data: [],
  status: "idle",
  error: null,
  page: 1,
  hasMore: true,
  limit: 5
};

export const getPackages = createAsyncThunk<
  Package[],
  QueryParams,
  { rejectValue: string }
>("packages/get-packages", async (params = {}, { rejectWithValue }) => {
  try {
    const defaultParams: QueryParams = {
      limit: 5,
      active: true,
      draft: false,
      ...params
    };

    const queryString = Object.entries(defaultParams)
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join("&");
      
    const res = await apiService.get<PackagesResponse>(`Packages/get-packages?${queryString}`);
    
    return res.Packages;
  } catch (error: any) {
    return rejectWithValue(error?.message || "Fetch Packages failed");
  }
});

const packagesSlice = createSlice({
  name: "packages",
  initialState,
  reducers: {
    clearPackages: (state) => {
      state.data = [];
      state.status = "idle";
      state.error = null;
      state.page = 1;
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getPackages.pending, (state, action) => {
        if (action.meta.arg.page === 1) {
          state.data = [];
        }
        state.status = "loading";
        state.error = null;
      })
      .addCase(getPackages.fulfilled, (state, action) => {
        state.status = "succeeded";
        const newItems = action.payload.filter(
          newItem => !state.data.some(existingItem => existingItem.id === newItem.id)
        );
        state.data = [...state.data, ...newItems];
        state.page = action.meta.arg.page + 1;
        state.hasMore = action.payload.length >= (action.meta.arg.limit || 5);
      })
      .addCase(getPackages.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { clearPackages } = packagesSlice.actions;
export default packagesSlice.reducer;