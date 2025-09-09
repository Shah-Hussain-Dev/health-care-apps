import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { currentUserType } from 'type/usersTypes';




interface SwitchUserState {
  currentUser: currentUserType | null;
}

const initialState: SwitchUserState = {
  currentUser: null,
};

const switchUserSlice = createSlice({
  name: 'switchUser',
  initialState,
  reducers: {
    switchUser: (state, action: PayloadAction<currentUserType>) => {
      state.currentUser = action.payload;
    },
    clearCurrentUser: (state) => {
      state.currentUser = null;
    },
  },
});

export const { switchUser, clearCurrentUser } = switchUserSlice.actions;

export default switchUserSlice.reducer;
