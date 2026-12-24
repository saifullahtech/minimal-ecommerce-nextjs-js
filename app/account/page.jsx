import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata = { title: "Your account — BWS Buy Wholesale" };

// Account hub: simple cards linking to each account area.
const cards = [
  { href: "/account/orders", title: "Orders", text: "Track deliveries and view past orders." },
  { href: "/wishlist", title: "Wishlist", text: "Products you saved for later." },
  { href: "/cart", title: "Cart", text: "Review what you are about to buy." },
];

export default function AccountPage() {
  return (
    <main className="container page">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Account" }]} />
      <h1>Your account</h1>
      <p className="page-intro">Welcome back. This demo account uses static sample data.</p>
      <div className="account-grid">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="account-card">
            <h2>{card.title}</h2>
            <p>{card.text}</p>
            <span className="text-link">Open →</span>
          </Link>
        ))}
      </div>
      <p>
        Not signed in? <Link href="/login" className="text-link">Sign in</Link> or{" "}
        <Link href="/signup" className="text-link">create an account</Link>.
      </p>
    </main>
  );
}
