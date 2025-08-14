import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { apiService } from "@/config";
import { UserProfile, UserProfileResponse, UserProfileState } from "@/types";

const initialState: UserProfileState = {
  profile: null,
  status: "idle",
  error: null,
};

export const fetchUserProfile = createAsyncThunk<
  UserProfileResponse,
  number,
  { rejectValue: string }
>("userProfile/fetch", async (userId, { rejectWithValue }) => {
  try {
    const res = await apiService.get<UserProfileResponse>(
      `/userProfiles?id=${userId}`
    );
    return res;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message ||
        error.message ||
        "Failed to fetch user profile"
    );
  }
});

export const updateUserProfile = createAsyncThunk<
  UserProfileResponse,
  { userId: number; profileData: Partial<UserProfile> },
  { rejectValue: string }
>("userProfile/update", async ({ userId, profileData }, { rejectWithValue }) => {
  try {
    console.log(profileData);
    
    const res = await apiService.patch<UserProfileResponse>(
      `/users?id=${userId}`,
      profileData
    );
    return res;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message ||
        error.message ||
        "Failed to update user profile"
    );
  }
});

const userProfileSlice = createSlice({
  name: "userProfile",
  initialState,
  reducers: {
    clearProfile: (state) => {
      state.profile = null;
      state.status = "idle";
      state.error = null;
    },
    setProfile: (state, action: PayloadAction<UserProfile>) => {
      state.profile = action.payload;
      state.status = "succeeded";
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.profile = action.payload.userProfile;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch user profile";
      })
      .addCase(updateUserProfile.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.profile = action.payload.userProfile;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to update user profile";
      });
  },
});

export const { clearProfile, setProfile, clearError } =
  userProfileSlice.actions;
export default userProfileSlice.reducer;
