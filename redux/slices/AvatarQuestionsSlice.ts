import { apiService } from "@/config";
import { AvatarApiResponse, AvatarState, Question } from "@/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";



const initialState: AvatarState = {
    questions: [],
    status: "idle",
    error: null,
};

export const getQuestions = createAsyncThunk<Question[], void, { rejectValue: string }>(
    "Avatar/get-questions",
    async (_, { rejectWithValue }) => {
        try {
            const res = await apiService.get<AvatarApiResponse>('Avatar/get-questions');
            return res?.Questions;
        } catch (error: any) {
            return rejectWithValue(error?.message || 'Fetch Questions failed');
        }
    }
);

const avatarSlice = createSlice({
    name: "avatar",
    initialState,
    reducers: {
        clearQuestions: (state) => {
            state.questions = [];
            state.status = "idle";
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getQuestions.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(getQuestions.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.questions = action.payload;
            })
            .addCase(getQuestions.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            });
    },
});

export const { clearQuestions } = avatarSlice.actions;
export default avatarSlice.reducer;