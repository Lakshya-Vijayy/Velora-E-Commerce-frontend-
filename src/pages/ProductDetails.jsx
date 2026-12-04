import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ImageGallery from "../components/ImageGallery.jsx";
import StarRating from "../components/StarRating.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { addToCart } from "../store/cartSlice.js";
import { toggleWishlist } from "../store/wishlistSlice.js";
import {
  selectProductById,
  selectProductsStatus,
  selectProductsError,
  selectWishlistIds,
} from "../store/selectors.js";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector(selectProductById(id));
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);
  const wishlistIds = useSelector(selectWishlistIds);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (status === "loading" || status === "idle") return <Loader text="Loading product..." />;
  if (status === "failed") return <ErrorMessage message={error} />;

  if (!product) {
    return (
      <div className="container section state-box">
        <h2>Product not found</h2>
        <Link to="/products" className="btn btn-primary">Back to products</Link>
      </div>
    );
  }

  const wished = wishlistIds.includes(product.id);
  const original =
    product.discountPercentage > 0
      ? product.price / (1 - product.discountPercentage / 100)
      : null;

  const handleAdd = () => {
    dispatch(addToCart({ product, quantity: qty }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="container section">
      <Link to="/products" className="back-link">← Back to products</Link>

      <div className="details">
        <ImageGallery
          images={product.images?.length ? product.images : [product.thumbnail]}
          alt={product.title}
        />

        <div className="details-info">
          <span className="category">{product.category}</span>
          <h1>{product.title}</h1>
          {product.brand && <p className="brand">by {product.brand}</p>}
          <StarRating rating={product.rating} />

          <div className="price-box">
            <span className="price big">${product.price.toFixed(2)}</span>
            {original && (
              <>
                <span className="old-price">${original.toFixed(2)}</span>
                <span className="discount">
                  {Math.round(product.discountPercentage)}% off
                </span>
              </>
            )}
          </div>

          <p className="desc">{product.description}</p>

          <p className={product.stock > 0 ? "stock in" : "stock out"}>
            {product.stock > 0 ? `In stock (${product.stock} available)` : "Out of stock"}
          </p>

          <div className="buy-row">
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Increase">+</button>
            </div>
            <button
              className="btn btn-primary btn-lg"
              onClick={handleAdd}
              disabled={product.stock === 0}
            >
              {added ? "Added ✓" : "Add to Cart"}
            </button>
            <button
              className="btn btn-outline btn-lg"
              onClick={() => dispatch(toggleWishlist(product.id))}
            >
              {wished ? "♥ Wishlisted" : "♡ Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}