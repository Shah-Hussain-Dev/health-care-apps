import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, LoginProfile } from '../types';

const initialState: AuthState = {
  isAuthenticated: false,
  doctor: null,
  token: null,
  hasSeenOnboarding: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ doctor: LoginProfile; token: string }>) => {
      state.isAuthenticated = true;
      state.doctor = action.payload.doctor;
      state.token = action.payload.token;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.doctor = null;
      state.token = null;
    },
    updateDoctor: (state, action: PayloadAction<LoginProfile>) => {
      state.doctor = action.payload;
    },
    setHasSeenOnboarding: (state, action: PayloadAction<boolean>) => {
      state.hasSeenOnboarding = action.payload;
    },
  },
});

export const { login, logout, updateDoctor, setHasSeenOnboarding } = authSlice.actions;
export default authSlice.reducer;