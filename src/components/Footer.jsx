import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h4 className="logo">
            Vel<span>ora</span>
          </h4>
          <p>Discover More. Shop Better. Live Better.</p>
        </div>
        <div className="footer-links">
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>
        <p className="copy">© {new Date().getFullYear()} Velora. Demo project.</p>
      </div>
    </footer>
  );
}   