import { configureStore } from '@reduxjs/toolkit';
import appointmentsSlice from './appointmentsSlice';
import authSlice from './authSlice';
import doctorSlice from './doctorSlice';
import profileSlice from './profileSlice';
import scheduleSlice from './scheduleSlice';
import userSlice from './userSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    appointments: appointmentsSlice,
    doctor: doctorSlice,
    schedule: scheduleSlice,
    user: userSlice,
    profile:profileSlice
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;