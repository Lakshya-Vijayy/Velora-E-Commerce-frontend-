
import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { setSearch } from "../store/filtersSlice.js";

export default function SearchBar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const search = useSelector((state) => state.filters.search);
  const products = useSelector((state) => state.products.items);

  const [value, setValue] = useState(search);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchRef = useRef(null);

  useEffect(() => {
    setValue(search);
  }, [search]);

  // Filter matching products for suggestions
  const suggestions = products
    .filter((product) =>
      product.title.toLowerCase().includes(value.toLowerCase())
    )
    .slice(0, 5);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearch(value));
    setShowSuggestions(false);

    if (location.pathname !== "/products") {
      navigate("/products");
    }
  };

  const handleChange = (e) => {
    const next = e.target.value;
    setValue(next);
    setShowSuggestions(true);

    if (location.pathname === "/products") {
      dispatch(setSearch(next));
    }
  };

  const handleSuggestionClick = (product) => {
    setValue(product.title);
    dispatch(setSearch(product.title));
    setShowSuggestions(false);
    navigate(`/products/${product.id}`);
  };

  return (
    <div className="search-container" ref={searchRef}>
      <form
        className="search-bar"
        onSubmit={handleSubmit}
        role="search"
      >
        <input
          type="search"
          placeholder="Search products..."
          value={value}
          onChange={handleChange}
          onFocus={() => setShowSuggestions(true)}
          aria-label="Search products"
        />

        <button type="submit" aria-label="Search">
          🔍
        </button>
      </form>

      {showSuggestions && value.trim() && (
        <div className="search-suggestions">
          {suggestions.length > 0 ? (
            suggestions.map((product) => (
              <button
                type="button"
                className="suggestion-item"
                key={product.id}
                onClick={() => handleSuggestionClick(product)}
              >
                <img src={product.thumbnail} alt="" />
                <span>{product.title}</span>
              </button>
            ))
          ) : (
            <p className="no-suggestions">
              No matching products found
            </p>
          )}
        </div>
      )}
    </div>
  );
}
