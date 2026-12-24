import Breadcrumb from "@/components/ui/Breadcrumb";
import PromoBanner from "@/components/sections/PromoBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductGrid from "@/components/product/ProductGrid";
import { promos, categoryTiles } from "@/lib/data/sections";
import { products } from "@/lib/data/products";

export const metadata = { title: "Gift Guide — BWS Buy Wholesale" };

// Gift guide = category tiles + seasonal promos + giftable products
// (aroma, bags, stationery). Rule is visible in code, not hard-coded.
export default function GiftGuidePage() {
  const gifts = products
    .filter((product) => ["personal-care", "bags", "stationery"].includes(product.category))
    .slice(0, 8);

  return (
    <main className="container page">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Gift Guide" }]} />
      <h1>Holiday Gift Guide</h1>
      <p className="page-intro">Well-loved things that are easy to give — add a gift message at checkout.</p>

      <div className="promo-grid" style={{ marginBottom: "2.5rem" }}>
        {promos.map((promo) => (
          <PromoBanner key={promo.title} promo={promo} />
        ))}
      </div>

      <SectionHeading title="Gifts by category" href="/shop" />
      <div className="tile-grid" style={{ marginBottom: "2.5rem" }}>
        {categoryTiles.map((tile) => (
          <PromoBanner key={tile.title} promo={{ ...tile, text: "Shop this category", eyebrow: "Gift idea" }} />
        ))}
      </div>
      <SectionHeading title="Easy-to-give picks" href="/shop" />
      <ProductGrid products={gifts} />
    </main>
  );
}
