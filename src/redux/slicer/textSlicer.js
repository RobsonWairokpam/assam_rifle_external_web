// src/store/textSizeSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialSize = parseInt(localStorage.getItem("textSize")) || 0;

const textSlice = createSlice({
  name: "textSize",
  initialState: {
    size: initialSize, // 0 = base, 1 = large, -1 = small
  },
  reducers: {
    increaseSize: (state) => {
      if (state.size < 2) {
        state.size += 1;
        localStorage.setItem("textSize", state.size);
      }
    },
    decreaseSize: (state) => {
      if (state.size > -2) {
        state.size -= 1;
        localStorage.setItem("textSize", state.size);
      }
    },
    defaultSize: (state) => {
      state.size = 0;
      localStorage.setItem("textSize", 0);
    },
  },
});

export const { increaseSize, decreaseSize, defaultSize } = textSlice.actions;
export default textSlice.reducer;
