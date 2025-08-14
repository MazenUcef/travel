import { apiService } from "@/config";
import {
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  AuthResponse,
  AuthState,
  User,
  UserRegistration,
  FamilyResponse,
  FamilyMember,
} from "@/types";

export interface FamilyLoginPayload {
  SurName: string;
  Voucher: string;
}

const initialState: AuthState = {
  user: null,
  status: "idle",
  error: null,
  isAuthenticated: false,
  token: null,
  familyMembers: [],
  selectedMember: null,
};

export const signupUser = createAsyncThunk<
  AuthResponse,
  UserRegistration,
  { rejectValue: string }
>("auth/signup", async (userData, { rejectWithValue }) => {
  try {
    const payload = { ...userData };
    delete payload.confirmPassword;
    const res = await apiService.post<AuthResponse>("Users/signup", payload);
    
    return res;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || error.message || "Registration failed"
    );
  }
});

export const loginBySurName = createAsyncThunk<
  FamilyResponse,
  FamilyLoginPayload,
  { rejectValue: string }
>("auth/loginBySurName", async ({ SurName, Voucher }, { rejectWithValue }) => {
  try {
    const res = await apiService.post<FamilyResponse>("Users/LoginBySurName", {
      SurName,
      Voucher,
    });
    
    
    return res;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || error.message || "Family login failed"
    );
  }
});

export const registerWithFamilyMember = createAsyncThunk<
  AuthResponse,
  { userData: UserRegistration; mus_number: string },
  { rejectValue: string }
>(
  "auth/registerWithFamilyMember",
  async ({ userData, mus_number }, { rejectWithValue }) => {
    try {
      const payload = {
        ...userData,
        mus_number,
      };

      const res = await apiService.post<AuthResponse>("Users/signup", payload);
      return res;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Registration failed"
      );
    }
  }
);

export const signinUser = createAsyncThunk<
  AuthResponse,
  { email: string; password: string },
  { rejectValue: string }
>("auth/login", async (credentials, { rejectWithValue }) => {
  try {
    const res = await apiService.post<AuthResponse>("Users/login", credentials);
    return res;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || error.message || "Login failed"
    );
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.familyMembers = [];
      state.selectedMember = null;
      state.token = null;
      AsyncStorage.removeItem("token");
    },
    setAuthState: (state, action: PayloadAction<{ user: User | null }>) => {
      state.user = action.payload.user;
      state.isAuthenticated = !!action.payload.user;
    },
    restoreAuthState: (state, action: PayloadAction<{ user: User | null }>) => {
      state.user = action.payload.user;
      state.isAuthenticated = !!action.payload.user;
      state.status = "idle";
      state.error = null;
      state.token = null;
    },
    selectFamilyMember: (state, action: PayloadAction<FamilyMember | null>) => {
      state.selectedMember = action.payload;
    },
    setFamilyMembers: (state, action: PayloadAction<FamilyMember[]>) => {
      state.familyMembers = action.payload;
    },
    clearFamilyMembers: (state) => {
      state.familyMembers = [];
      state.selectedMember = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signupUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.createdUser ?? action.payload.user ?? null;
        state.token = action.payload.accessToken;
        AsyncStorage.setItem("token",action.payload.accessToken)
        state.isAuthenticated = !!action.payload.accessToken;
        state.familyMembers = [];
        state.selectedMember = null;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "An unknown error occurred";
      })

      .addCase(loginBySurName.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginBySurName.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.familyMembers = action.payload.family;
      })
      .addCase(loginBySurName.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Family login failed";
      })

      .addCase(registerWithFamilyMember.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerWithFamilyMember.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user ?? null;
        state.token = action.payload.accessToken;
        AsyncStorage.setItem("token",action.payload.accessToken)
        state.isAuthenticated = !!action.payload?.accessToken;
        state.familyMembers = [];
        state.selectedMember = null;
      })
      .addCase(registerWithFamilyMember.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Registration failed";
      })

      .addCase(signinUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(signinUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user ?? null;
        state.token = action.payload.accessToken;
        AsyncStorage.setItem("token",action.payload.accessToken)
        state.isAuthenticated = !!action.payload?.accessToken;
      })
      .addCase(signinUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Login failed";
      });
  },
});

export const {
logout,
  setAuthState,
  restoreAuthState,
  selectFamilyMember,
  setFamilyMembers,
  clearFamilyMembers,
  clearError,
} = authSlice.actions;
export default authSlice.reducer;