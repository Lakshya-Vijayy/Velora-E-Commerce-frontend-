import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductGrid from "../components/ProductGrid.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import {
  selectFeaturedProducts,
  selectProductsStatus,
  selectProductsError,
  selectCategories,
} from "../store/selectors.js";
import { setCategory } from "../store/filtersSlice.js";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const featured = useSelector(selectFeaturedProducts);
  const categories = useSelector(selectCategories);
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);

  const goToCategory = (cat) => {
    dispatch(setCategory(cat));
    navigate("/products");
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <h1>Discover products you'll love</h1>
            <p>
              Fresh arrivals, top-rated picks and everyday essentials, all in
              one place.
            </p>
            <Link to="/products" className="btn btn-primary btn-lg">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>Shop by category</h2>
        {status === "succeeded" && (
          <div className="chips">
            {categories.slice(0, 12).map((c) => (
              <button key={c} className="chip" onClick={() => goToCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Featured products</h2>
          <Link to="/products">View all →</Link>
        </div>
        {status === "loading" || status === "idle" ? (
          <Loader text="Loading featured products..." />
        ) : status === "failed" ? (
          <ErrorMessage message={error} />
        ) : (
          <ProductGrid products={featured} />
        )}
      </section>
    </>
  );
}