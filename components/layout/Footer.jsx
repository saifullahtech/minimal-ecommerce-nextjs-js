import Link from "next/link";
import { categories } from "@/lib/data/categories";

// Footer links mirror the route map, grouped the way shoppers think:
// shop / help / company. Category links come from data, like the header.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          {/* LOGO SWAP: replace with your own logo image (see Header.jsx). */}
          <p className="logo">MINIMAL<span className="logo-dot">.</span></p>
          <p className="footer-note">Simple, honest goods for everyday life. Demo storefront with static sample data.</p>
        </div>
        <nav aria-label="Shop">
          <h3>Shop</h3>
          <Link href="/shop">Shop all</Link>
          <Link href="/new-arrivals">New arrivals</Link>
          {categories.map((category) => (
            <Link key={category.slug} href={`/collections/${category.slug}`}>{category.name}</Link>
          ))}
        </nav>
        <nav aria-label="Help">
          <h3>Help</h3>
          <Link href="/faq">FAQ</Link>
          <Link href="/shipping">Shipping</Link>
          <Link href="/returns">Returns</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Company">
          <h3>Company</h3>
          <Link href="/about">About</Link>
          <Link href="/gift-guide">Gift Guide</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} MINIMAL. Demo project — replace sample data before launch.</p>
      </div>
    </footer>
  );
}
