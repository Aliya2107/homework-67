import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const correctPin = '4321';

interface PinState {
  value: string;
  status: 'default' | 'success' | 'error';
}

const initialState: PinState = {
  value: '',
  status: 'default',
};

const pinSlice = createSlice({
  name: 'pin',
  initialState,
  reducers: {
    addNum: (state, action: PayloadAction<string>) => {
      if (state.value.length < 4) {
        state.value += action.payload;
      }
    },

    removeNum: (state) => {
      state.value = state.value.slice(0, -1);
    },

    checkPin: (state) => {
      if (state.value === correctPin) {
        state.status = 'success';
      } else {
        state.status = 'error';
      }
    },
  },
});

export const { addNum, removeNum, checkPin } = pinSlice.actions;

export default pinSlice.reducer;