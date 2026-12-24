import Hero from "@/components/sections/Hero";
import CategoryTiles from "@/components/sections/CategoryTiles";
import PromoBanner from "@/components/sections/PromoBanner";
import Newsletter from "@/components/sections/Newsletter";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductGrid from "@/components/product/ProductGrid";
import { promos, homeStories, discoverSection } from "@/lib/data/sections";
import { getNewArrivals } from "@/lib/data/products";

// Homepage = composition only. Each block is a reusable section fed by
// data, mirroring a classic minimalist storefront order: hero gift
// guide, category tiles, seasonal promos, home stories, new products.
export default function HomePage() {
  const discover = getNewArrivals().slice(0, 8);

  return (
    <main>
      <Hero />
      <CategoryTiles />

      <section className="container section">
        <SectionHeading title="Seasonal picks" href="/new-arrivals" />
        <div className="promo-grid">
          {promos.map((promo) => (
            <PromoBanner key={promo.title} promo={promo} />
          ))}
        </div>
      </section>

      <section className="container section">
        <SectionHeading title="For the home" href="/collections/home" />
        <div className="promo-grid promo-grid-3">
          {homeStories.map((story) => (
            <PromoBanner key={story.title} promo={story} />
          ))}
        </div>
      </section>

      <section className="container section">
        <SectionHeading title={discoverSection.title} href={discoverSection.href} />
        <ProductGrid products={discover} />
      </section>

      <Newsletter />
    </main>
  );
}
