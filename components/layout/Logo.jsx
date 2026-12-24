// BWS Buy Wholesale logo, drawn with text + one small SVG smile.
// Why not an image file? Text/SVG stays crisp at every size, weighs
// almost nothing, and recolours through the CSS variables in
// globals.css (--accent = deep teal, --gold = mustard gold).
//
// Props:
//   size    "compact" for the header, "large" for the footer
//   variant "dark" on light backgrounds, "light" on the teal footer
export default function Logo({ size = "compact", variant = "dark" }) {
  return (
    <span
      className={`brand-logo brand-logo-${size} brand-logo-${variant}`}
      role="img"
      aria-label="BWS Buy Wholesale"
    >
      {/* The "bws" wordmark. The gold smile sits under the "w",
          matching Saifullah's logo artwork. */}
      <span className="brand-mark" aria-hidden="true">
        b
        <span className="brand-w">
          w
          <svg className="brand-smile" viewBox="0 0 24 10" focusable="false">
            <path
              d="M2 2 Q12 11 22 2"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </svg>
        </span>
        s
      </span>

      {/* Stacked name + domain beside the wordmark. */}
      <span className="brand-words" aria-hidden="true">
        <span className="brand-name">
          <span className="brand-buy">BUY</span> WHOLESALE
        </span>
        <span className="brand-domain">buywholesale.com</span>
      </span>
    </span>
  );
}
