import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import StarRating from "./StarRating.jsx";
import { addToCart } from "../store/cartSlice.js";
import { toggleWishlist } from "../store/wishlistSlice.js";
import { selectWishlistIds } from "../store/selectors.js";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wishlistIds = useSelector(selectWishlistIds);
  const wished = wishlistIds.includes(product.id);

  return (
    <article className="card">
      <button
        className={wished ? "wish-btn active" : "wish-btn"}
        onClick={() => dispatch(toggleWishlist(product.id))}
        aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
      >
        {wished ? "♥" : "♡"}
      </button>

      <Link to={`/products/${product.id}`} className="card-img">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </Link>

      <div className="card-body">
        <span className="category">{product.category}</span>
        <Link to={`/products/${product.id}`} className="card-title">
          {product.title}
        </Link>
        <StarRating rating={product.rating} />
        <div className="card-footer">
          <strong className="price">${product.price.toFixed(2)}</strong>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => dispatch(addToCart({ product }))}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}