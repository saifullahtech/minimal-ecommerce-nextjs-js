import Link from "next/link";
import { categoryTiles } from "@/lib/data/sections";
import ProductVisual from "@/components/product/ProductVisual";

// Six homepage tiles (Outerwear, Sweaters & Cardigans, Pajamas &
// Loungewear, Slippers, Aroma & Fragrances, Gift Wrapping) — labels
// and order mirror the reference homepage; data lives in sections.js.
export default function CategoryTiles() {
  return (
    <section className="container section">
      <div className="tile-grid">
        {categoryTiles.map((tile) => (
          <Link key={tile.title} href={tile.href} className="tile">
            <ProductVisual panel={tile.panel} label={tile.title} image={tile.image} />
            <h3>{tile.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
