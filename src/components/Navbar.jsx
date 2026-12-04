import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SearchBar from "./SearchBar.jsx";
import { toggleTheme } from "../store/themeSlice.js";
import { selectCartTotalItems, selectWishlistIds } from "../store/selectors.js";

export default function Navbar() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const theme = useSelector((state) => state.theme.mode);
  const cartCount = useSelector(selectCartTotalItems);
  const wishCount = useSelector(selectWishlistIds).length;

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={close}>
          Vel<span>ora</span>
        </Link>

        <div className="nav-search">
          <SearchBar />
        </div>

        <button
          className="menu-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>

        <nav className={open ? "nav-links open" : "nav-links"}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/products" onClick={close}>Products</NavLink>
          <NavLink to="/wishlist" onClick={close}>
            Wishlist {wishCount > 0 && <span className="badge">{wishCount}</span>}
          </NavLink>
          <NavLink to="/cart" onClick={close}>
            Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </NavLink>
          <NavLink to="/login" onClick={close}>Login</NavLink>
          <button
            className="theme-btn"
            onClick={() => dispatch(toggleTheme())}
            aria-label="Toggle dark mode"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </nav>
      </div>
    </header>
  );
}