import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentLanguage: "hi", // Default language is Hindi
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    setLanguage: (state, action) => {
      state.currentLanguage = action.payload;
      sessionStorage.setItem("language", action.payload);
    },
  },

  /*asyncACtion*/
  // extraReducers: (builder) => {
  //   builder.addCase("persist/REHYDRATE", (state, action) => {
  //     const persistedLanguage = action.payload.language.currentLanguage;
  //     if (persistedLanguage) {
  //       state.currentLanguage = persistedLanguage;
  //     }
  //   });
  // },
});

// export const selectLanguage = createAsyncThunk(
//   "language/selectLanguage",
//   async (language) => {
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     return language;
//   }
// );

export const { setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
