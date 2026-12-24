import Link from "next/link";
import { categories } from "@/lib/data/categories";
import Logo from "@/components/layout/Logo";

// Footer links mirror the route map, grouped the way shoppers think:
// shop / help / company. Category links come from data, like the header.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          {/* Brand logo, light variant for the deep-teal footer. */}
          <Logo size="large" variant="light" />
          <p className="footer-note">Everyday goods at honest wholesale prices.<span className="footer-note-extra"> Demo storefront with static sample data.</span></p>
        </div>
        <nav aria-label="Shop" className="footer-shop">
          <h3>Shop</h3>
          <Link href="/shop">Shop all</Link>
          <Link href="/new-arrivals">New arrivals</Link>
          {categories.map((category) => (
            <Link key={category.slug} href={`/collections/${category.slug}`}>{category.name}</Link>
          ))}
        </nav>
        <nav aria-label="Help" className="footer-help">
          <h3>Help</h3>
          <Link href="/faq">FAQ</Link>
          <Link href="/shipping">Shipping</Link>
          <Link href="/returns">Returns</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Company" className="footer-company">
          <h3>Company</h3>
          <Link href="/about">About</Link>
          <Link href="/gift-guide">Gift Guide</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} BWS Buy Wholesale (buywholesale.com). Demo project — replace sample data before launch.</p>
      </div>
    </footer>
  );
}
