"use client";

// Cart state lives in ONE context so the header badge, product cards,
// cart drawer, cart page and checkout all read the same truth.
// Items store only { slug, qty } — product details are looked up from
// lib/data, so prices can never go stale inside the cart.
import { createContext, useContext, useMemo, useState } from "react";
import { getProduct } from "@/lib/data/products";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // [{ slug, qty }]
  const [drawerOpen, setDrawerOpen] = useState(false);

  function addItem(slug, qty = 1) {
    setItems((prev) => {
      const existing = prev.find((item) => item.slug === slug);
      if (existing) {
        return prev.map((item) =>
          item.slug === slug ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { slug, qty }];
    });
    setDrawerOpen(true); // Immediate feedback: show what was just added.
  }

  function removeItem(slug) {
    setItems((prev) => prev.filter((item) => item.slug !== slug));
  }

  function setQty(slug, qty) {
    if (qty < 1) return removeItem(slug);
    setItems((prev) =>
      prev.map((item) => (item.slug === slug ? { ...item, qty } : item))
    );
  }

  function clearCart() {
    setItems([]);
  }

  // Derived values are computed, never stored — one source of truth.
  const lines = useMemo(
    () =>
      items
        .map((item) => ({ ...item, product: getProduct(item.slug) }))
        .filter((line) => line.product),
    [items]
  );
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = lines.reduce(
    (sum, line) => sum + line.product.price * line.qty,
    0
  );

  const value = {
    lines, count, subtotal,
    addItem, removeItem, setQty, clearCart,
    drawerOpen, setDrawerOpen,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
