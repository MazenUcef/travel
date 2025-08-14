import { apiService } from "@/config";
import { MyProgramRequest, MyProgramResponse, MyProgramState } from "@/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";



const initialState: MyProgramState = {
    data: null,
    status: "idle",
    error: null,
};

export const getMyProgram = createAsyncThunk<MyProgramResponse, MyProgramRequest, { rejectValue: string }>(
    "myProgram/get-my-program",
    async (body, { rejectWithValue }) => {
        try {
            const res = await apiService.post<MyProgramResponse>("/Users/MyProgram", body);
            
            return res;
        } catch (error: any) {
            return rejectWithValue(error?.message || "Fetch MyProgram failed");
        }
    }
);

const myProgramSlice = createSlice({
    name: "myProgram",
    initialState,
    reducers: {
        clearMyProgram: (state) => {
            state.data = null;
            state.status = "idle";
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getMyProgram.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(getMyProgram.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.data = action.payload;
            })
            .addCase(getMyProgram.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            });
    },
});

export const { clearMyProgram } = myProgramSlice.actions;
export default myProgramSlice.reducer;