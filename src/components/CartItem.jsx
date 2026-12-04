import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../store/cartSlice.js";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <Link to={`/products/${item.id}`}>
        <img src={item.thumbnail} alt={item.title} />
      </Link>

      <div className="cart-info">
        <Link to={`/products/${item.id}`} className="card-title">
          {item.title}
        </Link>
        <span className="category">{item.category}</span>
        <span className="price">${item.price.toFixed(2)}</span>
      </div>

      <div className="qty">
        <button onClick={() => dispatch(decreaseQuantity(item.id))} aria-label="Decrease quantity">
          −
        </button>
        <span>{item.quantity}</span>
        <button onClick={() => dispatch(increaseQuantity(item.id))} aria-label="Increase quantity">
          +
        </button>
      </div>

      <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>

      <button
        className="remove-btn"
        onClick={() => dispatch(removeFromCart(item.id))}
        aria-label={`Remove ${item.title}`}
      >
        🗑
      </button>
    </div>
  );
}