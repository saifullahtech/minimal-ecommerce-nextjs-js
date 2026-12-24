import ProductCard from "./ProductCard";
import EmptyState from "@/components/ui/EmptyState";

// Grid + empty handling in one place so every listing page behaves
// the same when a filter returns nothing.
export default function ProductGrid({ products }) {
  if (!products.length) {
    return <EmptyState title="Nothing found" text="Try a different category or search term." />;
  }
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
