// BWS Buy Wholesale logo — Saifullah's original logo artwork,
// extracted from the image he provided (background removed, saved
// as transparent artwork in /public). We use the real artwork instead
// of recreating it with text, so the design stays exactly as his.
//
// Props:
//   size    "compact" for the header, "large" for the footer
//   variant "dark" = original teal/gold logo for light backgrounds
//           "light" = white/gold version for the deep-teal footer
export default function Logo({ size = "compact", variant = "dark" }) {
  const src = variant === "light" ? "/logo-white.svg" : "/logo.svg";
  return (
    // Plain <img> (not next/image) keeps this simple: the logo is a
    // small local file and needs no optimization pipeline.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`brand-logo brand-logo-${size}`}
      src={src}
      alt="BWS Buy Wholesale — buywholesale.com"
      width={900}
      height={188}
    />
  );
}
