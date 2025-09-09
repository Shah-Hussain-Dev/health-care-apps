import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ApiSchedule } from '../types';

interface ScheduleState {
  schedules: ApiSchedule[];
}

const initialState: ScheduleState = {
  schedules: [], // Start empty, will be filled from API
};

const scheduleSlice = createSlice({
  name: 'schedule',
  initialState,
  reducers: {
    setSchedules: (state, action: PayloadAction<ApiSchedule[]>) => {
      state.schedules = action.payload;
    },
    addSchedule: (state, action: PayloadAction<ApiSchedule>) => {
      state.schedules.push(action.payload);
    },
    updateSchedule: (state, action: PayloadAction<ApiSchedule>) => {
      const index = state.schedules.findIndex(sch => sch.id === action.payload.id);
      if (index !== -1) {
        state.schedules[index] = action.payload;
      }
    },
    deleteSchedule: (state, action: PayloadAction<number>) => {
      state.schedules = state.schedules.filter(sch => sch.id !== action.payload);
    },
  },
});

export const { setSchedules, addSchedule, updateSchedule, deleteSchedule } = scheduleSlice.actions;
export default scheduleSlice.reducer;