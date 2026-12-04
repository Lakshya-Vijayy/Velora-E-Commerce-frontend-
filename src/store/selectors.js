import { createSelector } from "@reduxjs/toolkit";

// ---------- Products ----------
export const selectAllProducts = (state) => state.products.items;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;

export const selectProductById = (id) => (state) =>
  state.products.items.find((p) => p.id === Number(id));

export const selectFeaturedProducts = createSelector(
  [selectAllProducts],
  (products) =>
    [...products].sort((a, b) => b.rating - a.rating).slice(0, 8)
);

export const selectCategories = createSelector(
  [selectAllProducts],
  (products) => [...new Set(products.map((p) => p.category))].sort()
);

// ---------- Filters ----------
export const selectFilters = (state) => state.filters;

export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectFilters],
  (products, { search, category, sort }) => {
    const term = search.trim().toLowerCase();
    let result = products.filter((p) => {
      const matchesSearch = !term || p.title.toLowerCase().includes(term);
      const matchesCategory = category === "all" || p.category === category;
      return matchesSearch && matchesCategory;
    });

    switch (sort) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return result;
  }
);

// ---------- Cart ----------
export const selectCartItems = (state) => state.cart.items;

export const selectCartTotalItems = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.quantity, 0)
);

export const selectCartTotalPrice = createSelector([selectCartItems], (items) =>
  items.reduce((sum, i) => sum + i.price * i.quantity, 0)
);

// ---------- Wishlist ----------
export const selectWishlistIds = (state) => state.wishlist.ids;

export const selectWishlistProducts = createSelector(
  [selectAllProducts, selectWishlistIds],
  (products, ids) => products.filter((p) => ids.includes(p.id))
);