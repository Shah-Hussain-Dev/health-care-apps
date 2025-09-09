// appointmentSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { currentUserType, membersTypes } from 'type/usersTypes';

interface AppointmentState {
  formData: {
    appointment_type: string;
    doctor_id: string;
    is_primary: boolean | string;
    date: string;
    patient_id: string;
    problem: string;
    time: string;
  };
}

const initialState: AppointmentState = {
  formData: {
    appointment_type: 'Video',
    doctor_id: '',
    is_primary: '',
    date: '',
    patient_id: '',
    problem: '',
    time: '',
  },
};

const appointmentSlice = createSlice({
  name: 'appointment',
  initialState,
  reducers: {
    updateAppointmentData: (state, action: PayloadAction<{ [key: string]: string | boolean }>) => {
      const newData = action.payload;
      state.formData = { ...state.formData, ...newData } as AppointmentState['formData'];
    },
    clearAppointmentData: (state) => {
      state.formData = { ...initialState.formData };
    },
  },
});

export const { updateAppointmentData, clearAppointmentData } = appointmentSlice.actions;
export default appointmentSlice.reducer;
