import { createSlice } from "@reduxjs/toolkit";
import { type PayloadAction } from "@reduxjs/toolkit";

const MAX_VALUE = 99;
const DEFAULT_VALUE = 0;

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: DEFAULT_VALUE,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
    reducers: {
     updateCount: (state, action: PayloadAction<number>) => {
      const value = action.payload;
      const nextValue = state.value + value;
      
      if (nextValue < 0) {
        state.value = MAX_VALUE;
      } else if (nextValue > MAX_VALUE) {
        state.value = DEFAULT_VALUE;
      } else {
        state.value = nextValue;
      }
     },
      resetCount: (state) => {
        state.value = DEFAULT_VALUE;
      }
    }
  })

  export const { updateCount, resetCount } = counterSlice.actions;
  export default counterSlice.reducer;
  
  /*reducers: {
    updateCount: (state, action) => {
      const valeur = action.payload;
      const nextValue = state.value + valeur;

      if (nextValue < 0) {
        state.value = MAX_VALUE;
      } else if (nextValue > MAX_VALUE) {
        state.value = DEFAULT_VALUE;
      } else {
        state.value = nextValue;
      }
    },
    resetCount: (state) => {
      state.value = DEFAULT_VALUE;
    },
  },
});

export const { updateCount, resetCount } = counterSlice.actions;
export default counterSlice.reducer;
*/