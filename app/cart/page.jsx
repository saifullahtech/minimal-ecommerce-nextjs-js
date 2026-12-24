"use client";

// Cart page: edit quantities, remove lines, see totals. All maths is
// derived in CartContext — this page only renders and reports changes.
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import QuantitySelector from "@/components/ui/QuantitySelector";
import ProductVisual from "@/components/product/ProductVisual";

const FREE_SHIPPING_OVER = 75;
const SHIPPING = 6.95;

export default function CartPage() {
  const { lines, subtotal, setQty, removeItem } = useCart();
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING;

  return (
    <main className="container page">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <h1>Your cart</h1>

      {lines.length === 0 ? (
        <EmptyState title="Your cart is empty" text="Add something simple and useful from the shop." />
      ) : (
        <div className="cart-layout">
          <ul className="cart-lines">
            {lines.map(({ product, qty }) => (
              <li key={product.slug} className="cart-line">
                <ProductVisual panel={product.panel} label={product.name} image={product.image} />
                <div>
                  <h3><Link href={`/product/${product.slug}`}>{product.name}</Link></h3>
                  <p>{formatPrice(product.price)} each</p>
                  <QuantitySelector qty={qty} onChange={(next) => setQty(product.slug, next)} label={`Quantity for ${product.name}`} />
                  <button type="button" className="text-btn" onClick={() => removeItem(product.slug)}>Remove</button>
                </div>
                <strong>{formatPrice(product.price * qty)}</strong>
              </li>
            ))}
          </ul>

          <aside className="summary-card" aria-label="Order summary">
            <h2>Summary</h2>
            <p className="summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
            <p className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </p>
            {shipping > 0 ? (
              <p>Add {formatPrice(FREE_SHIPPING_OVER - subtotal)} more for free shipping.</p>
            ) : null}
            <p className="summary-row summary-total"><span>Total</span><strong>{formatPrice(subtotal + shipping)}</strong></p>
            <Button href="/checkout" className="btn-block">Proceed to checkout</Button>
            <Button href="/shop" variant="outline" className="btn-block">Continue shopping</Button>
          </aside>
        </div>
      )}
    </main>
  );
}
