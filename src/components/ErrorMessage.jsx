import { useDispatch } from "react-redux";
import { fetchProducts } from "../store/productsSlice.js";

export default function ErrorMessage({ message }) {
  const dispatch = useDispatch();
  return (
    <div className="state-box error" role="alert">
      <h3>Something went wrong</h3>
      <p>{message || "Unable to load data."}</p>
      <button className="btn btn-primary" onClick={() => dispatch(fetchProducts())}>
        Try again
      </button>
    </div>
  );
}