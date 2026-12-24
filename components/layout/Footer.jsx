import Link from "next/link";
import { categories } from "@/lib/data/categories";
import Logo from "@/components/layout/Logo";
import Icon from "@/components/ui/Icon";
import BackToTop from "@/components/ui/BackToTop";
import FooterNewsletter from "@/components/forms/FooterNewsletter";

// Footer: brand + social, link groups, contact + newsletter,
// then a trust row and the bottom bar. Category links come from
// data, like the header, so they never drift out of sync.
//
// PLACEHOLDERS to replace before launch:
//   - social hrefs below ("#") -> real BWS profile URLs
//   - phone number +1 (555) 000-0000 -> real WhatsApp/phone
const SOCIALS = [
  { name: "facebook", label: "BWS on Facebook", filled: true },
  { name: "instagram", label: "BWS on Instagram" },
  { name: "x", label: "BWS on X" },
  { name: "youtube", label: "BWS on YouTube" },
  { name: "tiktok", label: "BWS on TikTok" },
  { name: "whatsapp", label: "Chat with BWS on WhatsApp" },
];

const TRUST = [
  { icon: "shield", label: "Secure checkout" },
  { icon: "banknote", label: "Cash on Delivery" },
  { icon: "returns", label: "Easy 60-day returns" },
  { icon: "truck", label: "Nationwide delivery" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Brand: ORIGINAL logo artwork on a light plate so the
            teal/gold design pops against the deep-teal footer. */}
        <div className="footer-brand">
          <Link href="/" className="footer-logo-plate" aria-label="BWS Buy Wholesale home">
            <Logo size="large" variant="dark" />
          </Link>
          <p className="footer-note">
            Everyday goods at honest wholesale prices.
            <span className="footer-note-extra"> Demo storefront with static sample data.</span>
          </p>
          <div className="footer-socials">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href="#"
                className="footer-social"
                aria-label={social.label}
              >
                <Icon name={social.name} size={18} filled={Boolean(social.filled)} />
              </a>
            ))}
          </div>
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

        {/* Contact details + compact newsletter signup. */}
        <div className="footer-contact">
          <h3>Get in touch</h3>
          <a href="mailto:hello@buywholesale.com">
            <Icon name="mail" size={16} /> hello@buywholesale.com
          </a>
          <a href="tel:+15550000000">
            <Icon name="phone" size={16} /> +1 (555) 000-0000
          </a>
          <span className="footer-contact-line">
            <Icon name="map-pin" size={16} /> United States
          </span>
          <p className="footer-news-label">Wholesale offers, first in your inbox:</p>
          <FooterNewsletter />
        </div>
      </div>

      {/* Trust badges row: fills the width, reassures shoppers. */}
      <div className="container footer-trust">
        {TRUST.map((item) => (
          <span key={item.label} className="footer-trust-pill">
            <Icon name={item.icon} size={17} /> {item.label}
          </span>
        ))}
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} BWS Buy Wholesale (buywholesale.com). Demo project — replace sample data before launch.</p>
        <BackToTop />
      </div>
    </footer>
  );
}
