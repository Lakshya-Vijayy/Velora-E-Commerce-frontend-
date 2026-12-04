import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import CartItem from "../components/CartItem.jsx";
import { clearCart } from "../store/cartSlice.js";
import {
  selectCartItems,
  selectCartTotalItems,
  selectCartTotalPrice,
} from "../store/selectors.js";

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalItems = useSelector(selectCartTotalItems);
  const totalPrice = useSelector(selectCartTotalPrice);

  if (items.length === 0) {
    return (
      <div className="container section state-box">
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn btn-primary">Start shopping</Link>
      </div>
    );
  }

  return (
    <div className="container section">
      <h1>Shopping Cart</h1>
      <div className="cart-layout">
        <div className="cart-list">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          <button className="btn btn-outline" onClick={() => dispatch(clearCart())}>
            Clear cart
          </button>
        </div>

        <aside className="summary">
          <h3>Order Summary</h3>
          <div className="row">
            <span>Total items</span>
            <strong>{totalItems}</strong>
          </div>
          <div className="row">
            <span>Shipping</span>
            <strong>Free</strong>
          </div>
          <div className="row total">
            <span>Total price</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>
          <button
            className="btn btn-primary btn-lg full"
            onClick={() => alert("Checkout is not part of this demo project.")}
          >
            Checkout
          </button>
        </aside>
      </div>
    </div>
  );
}