import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
  category: "all",
  sort: "default", // default | price-asc | price-desc | rating-desc
  page: 1,
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
      state.page = 1;
    },
    setCategory(state, action) {
      state.category = action.payload;
      state.page = 1;
    },
    setSort(state, action) {
      state.sort = action.payload;
      state.page = 1;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setSearch, setCategory, setSort, setPage, resetFilters } =
  filtersSlice.actions;
export default filtersSlice.reducer;