import Button from "@/components/ui/Button";
import ProductVisual from "@/components/product/ProductVisual";
import { hero } from "@/lib/data/sections";

// Split hero: copy left, visual right. Copy comes from data so the
// seasonal message can change without editing JSX.
export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="hero-text">{hero.text}</p>
        <div className="hero-actions">
          <Button href={hero.cta.href}>{hero.cta.label}</Button>
          <Button href={hero.secondaryCta.href} variant="outline">{hero.secondaryCta.label}</Button>
        </div>
      </div>
      <ProductVisual panel={hero.panel} label="Gift guide" image={hero.image} wide />
    </section>
  );
}
