import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "Velora_wishlist";

function loadWishlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { ids: loadWishlist() },
  reducers: {
    toggleWishlist(state, action) {
      const id = action.payload;
      state.ids = state.ids.includes(id)
        ? state.ids.filter((x) => x !== id)
        : [...state.ids, id];
    },
  },
});

export const { toggleWishlist } = wishlistSlice.actions;
export const WISHLIST_STORAGE_KEY = STORAGE_KEY;
export default wishlistSlice.reducer;