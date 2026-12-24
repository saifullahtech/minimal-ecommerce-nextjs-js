"use client";

// Slide-over mini cart. It reads the same CartContext as the cart page,
// so quantities edited here are instantly correct everywhere else.
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import QuantitySelector from "@/components/ui/QuantitySelector";
import ProductVisual from "@/components/product/ProductVisual";

export default function CartDrawer() {
  const { lines, subtotal, drawerOpen, setDrawerOpen, setQty, removeItem } = useCart();
  if (!drawerOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-head">
          <h2>Your cart</h2>
          <button type="button" className="icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close cart">✕</button>
        </div>

        {lines.length === 0 ? (
          <p className="drawer-empty">Your cart is empty.</p>
        ) : (
          <>
            <ul className="drawer-lines">
              {lines.map(({ product, qty }) => (
                <li key={product.slug} className="drawer-line">
                  <ProductVisual panel={product.panel} label={product.name} image={product.image} />
                  <div>
                    <Link href={`/product/${product.slug}`} onClick={() => setDrawerOpen(false)}>{product.name}</Link>
                    <p>{formatPrice(product.price)}</p>
                    <QuantitySelector qty={qty} onChange={(next) => setQty(product.slug, next)} label={`Quantity for ${product.name}`} />
                  </div>
                  <button type="button" className="text-btn" onClick={() => removeItem(product.slug)}>Remove</button>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <p className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></p>
              <Link href="/checkout" className="btn btn-primary btn-block" onClick={() => setDrawerOpen(false)}>Checkout</Link>
              <Link href="/cart" className="btn btn-outline btn-block" onClick={() => setDrawerOpen(false)}>View cart</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
