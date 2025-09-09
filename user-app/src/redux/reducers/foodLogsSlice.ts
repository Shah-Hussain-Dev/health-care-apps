// foodLogsSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'redux/store/store';
import { FoodLog, FoodLogByImage, FoodLogsState } from 'redux/types/statetypes';



const initialState: FoodLogsState = {
  foodLogs: [],
  foodLogsImage:[]
};

const foodLogsSlice = createSlice({
  name: 'foodLogs',
  initialState,
  reducers: {
    addFoodLog: (state, action: PayloadAction<FoodLog>) => {
      state.foodLogs.push(action.payload);
    },
    clearFoodLog: (state) => {
      state.foodLogs = [];
    },
    clearImageLog: (state) => {
      state.foodLogsImage = [];
    },
    updateFoodLog: (state, action: PayloadAction<FoodLog>) => {
      const index = state.foodLogs.findIndex((log) => log.n_id === action.payload.n_id);
      if (index !== -1) {
        state.foodLogs[index] = action.payload;
      }
    },
    deleteFoodLog: (state, action: PayloadAction<number>) => {
      state.foodLogs = state.foodLogs.filter((log) => log.n_id !== action.payload);
    },
    addImageLog: (state, action: PayloadAction<FoodLogByImage>) => {
        state.foodLogsImage.push(action.payload);
    },
    deleteImageLog: (state, action: PayloadAction<number>) => {
      state.foodLogsImage = state.foodLogsImage.filter((log) => log.id !== action.payload);
    },
  },
});

export const { addFoodLog, updateFoodLog, deleteFoodLog,addImageLog,deleteImageLog,clearFoodLog,clearImageLog} = foodLogsSlice.actions;

export default foodLogsSlice.reducer;
