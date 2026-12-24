import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ProductVisual from "@/components/product/ProductVisual";
import { hero } from "@/lib/data/sections";

// Split hero: copy left, visual right on desktop. On mobile the CSS
// reorders it to eyebrow -> heading -> image -> full-width buttons
// (see .hero rules in globals.css). Copy comes from data so the
// seasonal message can change without editing JSX.
export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="hero-text">{hero.text}</p>
        <div className="hero-actions">
          <Button href={hero.cta.href}>
            {hero.cta.label}
            <Icon name="arrow-right" size={17} />
          </Button>
          <Button href={hero.secondaryCta.href} variant="outline">{hero.secondaryCta.label}</Button>
        </div>
        {/* Small trust row under the buttons (same terms as the
            product page: free shipping over $75, 60-day returns). */}
        <p className="hero-trust">
          <Icon name="truck" size={18} />
          Free shipping over $75 · 60-day returns
        </p>
      </div>
      <ProductVisual panel={hero.panel} label="Gift guide" image={hero.image} wide />
    </section>
  );
}
