// Product visual with two modes:
//  1. image set   -> shows YOUR product photo (plain <img> so any
//     /public path works; swap to next/image later for optimisation).
//  2. image null  -> muted CSS placeholder panel (category colour +
//     geometric symbol + initials), square like the reference grid.
// No third-party photos are hotlinked or embedded.
// To add photos: set `image: "/products/<slug>.jpg"` in
// lib/data/products.js and drop the file in /public/products/.
export default function ProductVisual({ panel, label, image = null, large = false }) {
  const { bg, accent, symbol } = panel || { bg: "#f0ece2", accent: "#7d7466", symbol: "○" };
  const initials = (label || "")
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  if (image) {
    return (
      <div className={large ? "visual visual-large" : "visual"} style={{ background: bg }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="visual-img" src={image} alt={label || "Product image"} loading="lazy" />
      </div>
    );
  }

  return (
    <div
      className={large ? "visual visual-large" : "visual"}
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
