import { configureStore } from "@reduxjs/toolkit";

import languageReducer from "./slicer/languageSlice";
import themeReducer from "./slicer/themeSlicer";

export const store = configureStore({
  reducer: {
    language: languageReducer,
    theme: themeReducer,
  },
});
