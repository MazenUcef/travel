import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiService } from "@/config";
import { Excursion } from "@/types";

interface ExcursionByIdState {
  data: Excursion | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ExcursionByIdState = {
  data: null,
  status: "idle",
  error: null,
};

export const getExcursionById = createAsyncThunk<
  Excursion,
  number,
  { rejectValue: string }
>("excursionById/getExcursionById", async (id, { rejectWithValue }) => {
  try {
    const res = await apiService.get<{ Excursion: Excursion }>(
      `Excursions?id=${id}`
    );
    return res.Excursion;
  } catch (error: any) {
    return rejectWithValue(error?.message || "Fetch Excursion failed");
  }
});

const excursionByIdSlice = createSlice({
  name: "excursionById",
  initialState,
  reducers: {
    clearExcursionById: (state) => {
      state.data = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getExcursionById.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getExcursionById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(getExcursionById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      });
  },
});

export const { clearExcursionById } = excursionByIdSlice.actions;
export default excursionByIdSlice.reducer;