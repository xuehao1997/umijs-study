import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CounterState {
  value: number;
  history: number[];
}

const initialState: CounterState = {
  value: 0,
  history: [],
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.history.push(state.value);
      state.value += 1;
    },
    decrement: (state) => {
      state.history.push(state.value);
      state.value -= 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.history.push(state.value);
      state.value += action.payload;
    },
    reset: (state) => {
      state.history = [];
      state.value = 0;
    },
    undo: (state) => {
      if (state.history.length > 0) {
        const lastValue = state.history.pop();
        if (lastValue !== undefined) {
          state.value = lastValue;
        }
      }
    },
  },
});

export const { increment, decrement, incrementByAmount, reset, undo } = counterSlice.actions;
export default counterSlice.reducer;
