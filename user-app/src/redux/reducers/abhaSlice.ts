import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AbhaState {
  mobile: string | null;
  abhaNumber: string | null;
  phrAddress: string | null;
  txnId: string | null;
  abhaAddress: string | null;
  profileToken: string | null;
}

const initialState: AbhaState = {
  mobile: null,
  abhaNumber: null,
  phrAddress: null,
  txnId: null,
  abhaAddress: null,
  profileToken: null,
};

const abhaSlice = createSlice({
  name: 'abha',
  initialState,
  reducers: {
    setPhone: (state, action: PayloadAction<string>) => {
      state.mobile = action.payload;
    },
    setAbhaNumber: (state, action: PayloadAction<string>) => {
      state.abhaNumber = action.payload;
    },
    setPhrAddress: (state, action: PayloadAction<string>) => {
      state.phrAddress = action.payload;
    },
    setTxnId: (state, action: PayloadAction<string>) => {
      state.txnId = action.payload;
    },
    setAbhaAddress: (state, action: PayloadAction<string>) => {
      state.abhaAddress = action.payload;
    },
    setProfileToken: (state, action: PayloadAction<string>) => {
      state.profileToken = action.payload;
    },
    setAbhaData: (
      state,
      action: PayloadAction<{
        mobile: string;
        abhaNumber: string;
        phrAddress: string;
        txnId: string;
        abhaAddress: string;
        profileToken: string;
      }>
    ) => {
      state.mobile = action.payload.mobile;
      state.abhaNumber = action.payload.abhaNumber;
      state.phrAddress = action.payload.phrAddress;
      state.txnId = action.payload.txnId;
      state.abhaAddress = action.payload.abhaAddress;
      state.profileToken = action.payload.profileToken;
    },
    resetAbha: () => initialState,
  },
});

export const {
  setPhone,
  setAbhaNumber,
  setPhrAddress,
  setTxnId,
  setAbhaAddress,
  setAbhaData,
  setProfileToken,
  resetAbha,
} = abhaSlice.actions;

export default abhaSlice.reducer;
