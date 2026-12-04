import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products, emptyText = "No products found." }) {
  if (products.length === 0) {
    return (
      <div className="state-box">
        <p>{emptyText}</p>
      </div>
    );
  }
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}