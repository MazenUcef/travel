import { apiService } from "@/config";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CartHistoryState, CartQueryParams, CartItem, CartHistoryResponse } from "@/types";

const initialState: CartHistoryState = {
  data: [],
  upcoming: [],
  history: [],
  status: "idle",
  error: null,
  page: 1,
  hasMore: true,
  limit: 10,
  order: "DESC",
};

export const getCartHistory = createAsyncThunk<
  CartItem[],
  CartQueryParams,
  { rejectValue: string }
>("cart/get-history", async (params = {}, { rejectWithValue }) => {
  try {
    const defaultParams: CartQueryParams = {
      limit: 5,
      page: 1,
      userId: 96,
      ...params,
    };

    const queryString = Object.entries(defaultParams)
      .filter(([_, value]) => value !== undefined)
      .map(([key, value]) => `${key}=${encodeURIComponent(value as string | number)}`)
      .join("&");

    const res = await apiService.get<CartHistoryResponse>(`/Cart/cartsHistory?${queryString}`);
    
    return res.Cart; // Updated to match the response structure
  } catch (error: any) {
    return rejectWithValue(error?.message || "Fetch Cart History failed");
  }
});

const cartHistorySlice = createSlice({
  name: "cartHistory",
  initialState,
  reducers: {
    clearCartHistory: (state) => {
      state.data = [];
      state.upcoming = [];
      state.history = [];
      state.status = "idle";
      state.error = null;
      state.page = 1;
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCartHistory.pending, (state) => {
        if (state.page === 1) {
          state.data = [];
          state.upcoming = [];
          state.history = [];
        }
        state.status = "loading";
        state.error = null;
      })
      .addCase(getCartHistory.fulfilled, (state, action) => {
        state.status = "succeeded";
        
        const newItems = action.payload.filter(
          (newItem) => !state.data.some((existingItem) => existingItem.id === newItem.id)
        );
        
        state.data = [...state.data, ...newItems];

        const now = new Date();
        newItems.forEach(item => {
          const reservationDate = new Date(item.reservationDate);
          if (reservationDate > now) {
            state.upcoming.push(item);
          } else {
            state.history.push(item);
          }
        });

        state.upcoming.sort((a, b) => new Date(a.reservationDate).getTime() - new Date(b.reservationDate).getTime());
        state.history.sort((a, b) => new Date(b.reservationDate).getTime() - new Date(a.reservationDate).getTime());

        state.page += 1;
        state.hasMore = action.payload.length === state.limit;
      })
      .addCase(getCartHistory.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { clearCartHistory } = cartHistorySlice.actions;
export default cartHistorySlice.reducer;