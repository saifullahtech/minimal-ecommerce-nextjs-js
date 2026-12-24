import "./globals.css";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

// Root layout wraps every page: providers first (so header/drawer can
// read cart state), then announcement bar, header, page, footer.
export const metadata = {
  title: "BWS Buy Wholesale — buywholesale.com",
  description: "BWS Buy Wholesale (buywholesale.com) — everyday goods at wholesale prices. Next.js + JavaScript storefront.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <WishlistProvider>
            <AnnouncementBar />
            <Header />
            {children}
            <Footer />
            <CartDrawer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
