// Product/section visual with two modes:
//  1. image set   -> shows the photo (plain <img> so any URL or
//     /public path works; swap to next/image later if you want
//     optimisation). Prototype photos are free Pexels stock URLs
//     stored in the data files; backend image URLs will drop into
//     the same `image` field with no component change.
//  2. image null  -> muted CSS placeholder panel (category colour +
//     geometric symbol + initials) as a graceful fallback.
// Shapes: default portrait 4/5 (product cards, tiles), `large`
// portrait for the product detail page, `wide` landscape 3/2 for
// hero / promo / category banners. CSS lives in globals.css
// (.visual, .visual-large, .visual-wide, .visual-img).
export default function ProductVisual({ panel, label, image = null, large = false, wide = false }) {
  const { bg, accent, symbol } = panel || { bg: "#f0ece2", accent: "#7d7466", symbol: "○" };
  const initials = (label || "")
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  const shapeClass = wide ? "visual visual-wide" : large ? "visual visual-large" : "visual";

  if (image) {
    return (
      <div className={shapeClass} style={{ background: bg }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="visual-img" src={image} alt={label || "Product image"} loading="lazy" />
      </div>
    );
  }

  return (
    <div
      className={shapeClass}
      style={{ background: bg }}
      role="img"
      aria-label={label ? `Placeholder image for ${label}` : "Placeholder image"}
    >
      <span className="visual-ring" style={{ borderColor: accent }} aria-hidden="true" />
      <span className="visual-symbol" style={{ color: accent }} aria-hidden="true">{symbol}</span>
      <span className="visual-initials" style={{ color: accent }} aria-hidden="true">{initials}</span>
    </div>
  );
}
