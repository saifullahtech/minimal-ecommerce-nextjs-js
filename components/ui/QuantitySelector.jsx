"use client";

// Controlled component: the parent owns the quantity, this only
// reports changes. That is why cart page and product page can share it.
export default function QuantitySelector({ qty, onChange, label = "Quantity" }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(qty - 1)} aria-label="Decrease quantity">−</button>
      <span aria-live="polite">{qty}</span>
      <button type="button" onClick={() => onChange(qty + 1)} aria-label="Increase quantity">+</button>
    </div>
  );
}
