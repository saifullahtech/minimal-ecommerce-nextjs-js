import Link from "next/link";
import ProductVisual from "@/components/product/ProductVisual";

// Reusable promo card used for the seasonal sections (wall furniture,
// winter layers, travel, bags) and the home-story banners.
export default function PromoBanner({ promo }) {
  return (
    <Link href={promo.href} className="promo">
      <ProductVisual panel={promo.panel} label={promo.title} image={promo.image} wide />
      <div className="promo-copy">
        {promo.eyebrow ? <p className="eyebrow">{promo.eyebrow}</p> : null}
        <h3>{promo.title}</h3>
        <p>{promo.text}</p>
        <span className="text-link">Shop now →</span>
      </div>
    </Link>
  );
}
