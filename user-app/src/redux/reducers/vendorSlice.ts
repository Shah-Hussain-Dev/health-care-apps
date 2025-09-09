import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { defaultTheme, ThemeConfig } from 'vendor/themeConfig';

interface VendorState {
  theme: ThemeConfig;
}

const initialState: VendorState = {
  theme: defaultTheme,
};

const vendorSlice = createSlice({
  name: 'vendor',
  initialState,
  reducers: {
    setVendorConfig(state, action: PayloadAction<any>) {
      state.theme = action.payload;
    },
  },
});

export const { setVendorConfig } = vendorSlice.actions;
export default vendorSlice.reducer;
