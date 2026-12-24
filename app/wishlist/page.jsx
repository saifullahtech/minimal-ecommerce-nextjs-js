"use client";

// Wishlist reads slugs from WishlistContext and looks products up in
// the data file — same pattern as the cart, on purpose.
import { useWishlist } from "@/context/WishlistContext";
import { getProduct } from "@/lib/data/products";
import Breadcrumb from "@/components/ui/Breadcrumb";
import EmptyState from "@/components/ui/EmptyState";
import ProductGrid from "@/components/product/ProductGrid";

export default function WishlistPage() {
  const { slugs } = useWishlist();
  const products = slugs.map(getProduct).filter(Boolean);

  return (
    <main className="container page">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
      <h1>Wishlist</h1>
      {products.length === 0 ? (
        <EmptyState title="Nothing saved yet" text="Tap the heart on any product to save it here." />
      ) : (
        <ProductGrid products={products} />
      )}
    </main>
  );
}
