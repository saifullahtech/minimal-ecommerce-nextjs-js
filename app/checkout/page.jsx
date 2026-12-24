"use client";

// Checkout UI only — no payment is processed. On submit we show a
// confirmation and clear the cart, which is exactly where a real
// payment API call would go later.
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";

export default function CheckoutPage() {
  const { lines, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 6.95;

  function onSubmit(event) {
    event.preventDefault();
    setPlaced(true);
    clearCart();
  }

  if (placed) {
    return (
      <main className="container page">
        <EmptyState
          title="Order placed — thank you"
          text="This is a front-end demo, so no payment was taken. Connect a payment provider to go live."
          actionLabel="Continue shopping"
          actionHref="/shop"
        />
      </main>
    );
  }

  if (lines.length === 0) {
    return (
      <main className="container page">
        <EmptyState title="Nothing to check out" text="Your cart is empty. Add a product first." />
      </main>
    );
  }

  return (
    <main className="container page">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]} />
      <h1>Checkout</h1>

      <form className="checkout-grid" onSubmit={onSubmit}>
        <div>
          <fieldset>
            <legend>Contact</legend>
            <label>Email<input type="email" autoComplete="email" required /></label>
          </fieldset>

          <fieldset>
            <legend>Shipping address</legend>
            <div className="field-row">
              <label>First name<input autoComplete="given-name" required /></label>
              <label>Last name<input autoComplete="family-name" required /></label>
            </div>
            <label>Address<input autoComplete="street-address" required /></label>
            <div className="field-row">
              <label>City<input autoComplete="address-level2" required /></label>
              <label>ZIP code<input autoComplete="postal-code" required /></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Payment (demo)</legend>
            <label>Card number<input inputMode="numeric" placeholder="4242 4242 4242 4242" required /></label>
            <div className="field-row">
              <label>Expiry<input placeholder="MM / YY" required /></label>
              <label>CVC<input inputMode="numeric" placeholder="123" required /></label>
            </div>
            <label>Gift message (optional)<textarea rows={3} placeholder="We will include a card, no prices shown." /></label>
          </fieldset>
        </div>

        <aside className="summary-card" aria-label="Order summary">
          <h2>Order summary</h2>
          {lines.map(({ product, qty }) => (
            <p key={product.slug} className="mini-line">
              <span>{product.name} × {qty}</span>
              <span>{formatPrice(product.price * qty)}</span>
            </p>
          ))}
          <p className="summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
          <p className="summary-row"><span>Shipping</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></p>
          <p className="summary-row summary-total"><span>Total</span><strong>{formatPrice(subtotal + shipping)}</strong></p>
          <button type="submit" className="btn btn-primary btn-block">Place order</button>
          <Button href="/cart" variant="outline" className="btn-block">Back to cart</Button>
        </aside>
      </form>
    </main>
  );
}
