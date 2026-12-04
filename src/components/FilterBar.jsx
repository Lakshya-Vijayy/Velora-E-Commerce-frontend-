import { useDispatch, useSelector } from "react-redux";
import { setCategory, setSort, resetFilters } from "../store/filtersSlice.js";
import { selectCategories, selectFilters } from "../store/selectors.js";

export default function FilterBar() {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const { category, sort } = useSelector(selectFilters);

  return (
    <div className="filter-bar">
      <label>
        Category
        <select value={category} onChange={(e) => dispatch(setCategory(e.target.value))}>
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <label>
        Sort by
        <select value={sort} onChange={(e) => dispatch(setSort(e.target.value))}>
          <option value="default">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-desc">Top rated</option>
        </select>
      </label>

      <button className="btn btn-outline" onClick={() => dispatch(resetFilters())}>
        Reset
      </button>
    </div>
  );
}