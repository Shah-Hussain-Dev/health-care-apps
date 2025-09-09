import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Appointment, AppointmentFilters } from '../types';
import { mockAppointments } from '../utils/mockData';

interface AppointmentsState {
  appointments: Appointment[];
  filters: AppointmentFilters;
  isOnline: boolean;
}

const initialState: AppointmentsState = {
  appointments: mockAppointments,
  filters: {
    status: 'all',
    searchQuery: '',
  },
  isOnline: true,
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    setAppointments: (state, action: PayloadAction<Appointment[]>) => {
      state.appointments = action.payload;
    },
    addAppointment: (state, action: PayloadAction<Appointment>) => {
      state.appointments.push(action.payload);
    },
    updateAppointment: (state, action: PayloadAction<Appointment>) => {
      const index = state.appointments.findIndex(apt => apt.id === action.payload.id);
      if (index !== -1) {
        state.appointments[index] = action.payload;
      }
    },
    setFilters: (state, action: PayloadAction<AppointmentFilters>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    toggleOnlineStatus: (state) => {
      state.isOnline = !state.isOnline;
    },
  },
});

export const { 
  setAppointments, 
  addAppointment, 
  updateAppointment, 
  setFilters, 
  toggleOnlineStatus 
} = appointmentsSlice.actions;
export default appointmentsSlice.reducer;