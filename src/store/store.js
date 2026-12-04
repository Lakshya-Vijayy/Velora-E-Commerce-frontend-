import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice.js";
import cartReducer, { CART_STORAGE_KEY } from "./cartSlice.js";
import wishlistReducer, { WISHLIST_STORAGE_KEY } from "./wishlistSlice.js";
import themeReducer, { THEME_STORAGE_KEY } from "./themeSlice.js";
import filtersReducer from "./filtersSlice.js";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    theme: themeReducer,
    filters: filtersReducer,
  },
});

// Persist cart, wishlist and theme to localStorage on every change
store.subscribe(() => {
  const { cart, wishlist, theme } = store.getState();
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.items));
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist.ids));
    localStorage.setItem(THEME_STORAGE_KEY, theme.mode);
  } catch {
    // storage unavailable - ignore
  }
});