import { createSlice } from "@reduxjs/toolkit";

interface ButtonState {
  count: number;
  isClicked: boolean;
  isLoading: boolean;
  error: boolean;
}

const initialState: ButtonState = {
  count: 0,
  isClicked: false,
  isLoading: false,
  error: false,
};

export const buttonSliceApi = createSlice({
  name: "buttonApi",
  initialState,
  reducers: {
    handleClick: (state) => {
      state.count = state.count + 1;
    },
    handleResetCount: (state) => {
      state.count = 0;
    },
    startApi: (state) => {
      state.isClicked = true;
      state.isLoading = true;
    },
    apiSuccess: (state) => {
      state.isLoading = false;
      state.isClicked = false;
    },
    apiError: (state) => {
      state.isLoading = false;
      state.isClicked = false;
      state.error = true;
    },
  },
});

export const { handleClick, handleResetCount, startApi, apiSuccess, apiError } =
  buttonSliceApi.actions;
export default buttonSliceApi.reducer;
