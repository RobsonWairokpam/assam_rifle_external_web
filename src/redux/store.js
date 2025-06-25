import { configureStore } from '@reduxjs/toolkit';

import languageReducer from './slicer/languageSlice';


export const store = configureStore({
  reducer: {
    language: languageReducer,

  }
});
