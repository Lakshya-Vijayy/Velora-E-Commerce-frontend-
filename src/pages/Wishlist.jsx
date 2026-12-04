import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductGrid from "../components/ProductGrid.jsx";
import Loader from "../components/Loader.jsx";
import { selectWishlistProducts, selectProductsStatus } from "../store/selectors.js";

export default function Wishlist() {
  const products = useSelector(selectWishlistProducts);
  const status = useSelector(selectProductsStatus);

  return (
    <div className="container section">
      <h1>My Wishlist</h1>
      {status === "loading" || status === "idle" ? (
        <Loader />
      ) : products.length === 0 ? (
        <div className="state-box">
          <p>Your wishlist is empty.</p>
          <Link to="/products" className="btn btn-primary">Browse products</Link>
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}