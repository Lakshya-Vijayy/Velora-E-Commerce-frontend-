import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductGrid from "../components/ProductGrid.jsx";
import FilterBar from "../components/FilterBar.jsx";
import Pagination from "../components/Pagination.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { setPage } from "../store/filtersSlice.js";
import {
  selectFilteredProducts,
  selectFilters,
  selectProductsStatus,
  selectProductsError,
} from "../store/selectors.js";

const PAGE_SIZE = 12;

export default function Products() {
  const dispatch = useDispatch();
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);
  const filtered = useSelector(selectFilteredProducts);
  const { page } = useSelector(selectFilters);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Scroll to top when the page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <div className="container section">
      <h1>All Products</h1>
      <FilterBar />

      {status === "loading" || status === "idle" ? (
        <Loader text="Loading products..." />
      ) : status === "failed" ? (
        <ErrorMessage message={error} />
      ) : (
        <>
          <p className="result-count">{filtered.length} product(s) found</p>
          <ProductGrid products={visible} emptyText="No products match your search." />
          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={(p) => dispatch(setPage(p))}
          />
        </>
      )}
    </div>
  );
}