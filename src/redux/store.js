import { configureStore } from "@reduxjs/toolkit";

import languageReducer from "./slicer/languageSlice";
import themeReducer from "./slicer/themeSlicer";
import textReducer from "./slicer/textSlicer";

export const store = configureStore({
  reducer: {
    language: languageReducer,
    theme: themeReducer,
    text: textReducer,
  },
});
