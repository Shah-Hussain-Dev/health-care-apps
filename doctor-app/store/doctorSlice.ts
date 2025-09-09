import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Doctor } from '../types';

interface DoctorState {
  profile: Doctor;
}

const initialState: DoctorState = {
  profile: null as unknown as Doctor, // Initialize with null or a default doctor object
};

const doctorSlice = createSlice({
  name: 'doctor',
  initialState,
  reducers: {
    updateProfile: (state, action: PayloadAction<Doctor>) => {
      state.profile = action.payload;
    },
  },
});

export const { updateProfile } = doctorSlice.actions;
export default doctorSlice.reducer;