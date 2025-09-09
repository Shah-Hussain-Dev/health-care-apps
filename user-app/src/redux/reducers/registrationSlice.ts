// registrationSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface RegistrationState {
  mobileNumber: string;
  email: string;
  name: string;
  gender: string;
  dob: string;
}

const initialState: RegistrationState = {
  mobileNumber: '',
  email: '',
  name: '',
  gender: '',
  dob: '',
};

const registrationSlice = createSlice({
  name: 'registration',
  initialState,
  reducers: {
    setMobileNumber: (state, action: PayloadAction<string>) => {
      state.mobileNumber = action.payload;
    },
    setEmailAddress: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
    },
    setName: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
    setGender: (state, action: PayloadAction<string>) => {
      state.gender = action.payload;
    },
    setDob: (state, action: PayloadAction<string>) => {
      state.dob = action.payload;
    },
  },
});

export const {
  setMobileNumber,
  setEmailAddress,
  setName,
  setGender,
  setDob,
} = registrationSlice.actions;

export default registrationSlice.reducer;
