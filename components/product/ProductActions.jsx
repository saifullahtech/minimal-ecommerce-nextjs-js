"use client";

// Interactive island on the (otherwise server-rendered) product page:
// quantity + add to cart + wishlist. Keeping interactivity in small
// client components is the core App Router performance pattern.
import { useState } from "react";
import QuantitySelector from "@/components/ui/QuantitySelector";
import Icon from "@/components/ui/Icon";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function ProductActions({ product }) {
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const { slugs, toggle } = useWishlist();
  const wished = slugs.includes(product.slug);

  return (
    <div className="product-actions">
      <QuantitySelector qty={qty} onChange={(next) => setQty(Math.max(1, next))} />
      <button type="button" className="btn btn-primary" onClick={() => addItem(product.slug, qty)}>
        Add to cart
      </button>
      <button
        type="button"
        className="btn btn-outline"
        onClick={() => toggle(product.slug)}
        aria-pressed={wished}
      >
        <Icon name="heart" size={17} filled={wished} /> {wished ? "Saved" : "Wishlist"}
      </button>
    </div>
  );
}
