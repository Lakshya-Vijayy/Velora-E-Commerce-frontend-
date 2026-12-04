import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "Velora_theme";

function loadTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) || "light";
  } catch {
    return "light";
  }
}

const themeSlice = createSlice({
  name: "theme",
  initialState: { mode: loadTheme() },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export const THEME_STORAGE_KEY = STORAGE_KEY;
export default themeSlice.reducer;