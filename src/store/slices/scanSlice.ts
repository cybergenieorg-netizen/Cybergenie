import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ScanResult {
  url: string;
  risk: 'high' | 'medium' | 'low' | 'safe';
  timestamp: string;
  indicators: string[];
}

interface ScanState {
  history: ScanResult[];
  loading: boolean;
  error: string | null;
}

const initialState: ScanState = {
  history: [],
  loading: false,
  error: null,
};

const scanSlice = createSlice({
  name: 'scan',
  initialState,
  reducers: {
    addScanResult: (state, action: PayloadAction<ScanResult>) => {
      state.history.unshift(action.payload);
    },
    setScanLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setScanError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { addScanResult, setScanLoading, setScanError } = scanSlice.actions;
export default scanSlice.reducer;