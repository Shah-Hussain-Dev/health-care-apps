// store/profileSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiCall } from "@/api/services/api";

// Async thunk to fetch profile from API
export const fetchProfile = createAsyncThunk("profile/fetchProfile", async (_, { rejectWithValue }) => {
  try {
    const response = await apiCall.getProfile();
    if (response?.status) {
      return response.data;
    } else {
      return rejectWithValue(response?.message || "Failed to fetch profile");
    }
  } catch (error: any) {
    return rejectWithValue(error.message || "Something went wrong");
  }
});

interface ProfileState {
  data: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  data: null,
  loading: false,
  error: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    clearProfile: (state) => {
      state.data = null;
      state.error = null;
      state.loading = false;
    },
    updateProfileLocally: (state, action) => {
      // update profile data after edit without calling API again
      state.data = { ...state.data, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearProfile, updateProfileLocally } = profileSlice.actions;
export default profileSlice.reducer;
