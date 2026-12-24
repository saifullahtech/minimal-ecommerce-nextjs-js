// Reusable inline SVG icons for the whole store.
//
// Why SVG instead of unicode glyphs (☰ ⌕ ○ ♡ ▢)? Those characters
// render differently — or barely at all — depending on the phone's
// font. SVG paths look identical and crisp on every device, and
// they inherit colour from CSS via `currentColor`.
//
// Usage: <Icon name="cart" />  or  <Icon name="heart" filled />
// The button/link around the icon provides the aria-label, so the
// SVG itself is aria-hidden (decorative for screen readers).

const PATHS = {
  // Three horizontal lines (mobile menu open)
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  // X (mobile menu close)
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </>
  ),
  // Magnifying glass
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.8-3.8" />
    </>
  ),
  // Person: head circle + shoulders arc
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5" />
    </>
  ),
  // Heart (wishlist). Pass `filled` when the item is saved.
  heart: (
    <path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.9 5c1.7 0 3.2.9 4.1 2.3C12.9 5.9 14.4 5 16.1 5c2.5 0 4.4 2 4.4 4.6 0 3.7-3.5 6.9-8.5 10.9z" />
  ),
  // Shopping bag with handle
  bag: (
    <>
      <path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H8a1.8 1.8 0 0 1-1.8-1.6L5 8z" />
      <path d="M8.5 10.5V6.8a3.5 3.5 0 0 1 7 0v3.7" />
    </>
  ),
  // Chevron (mobile drawer link rows)
  "chevron-right": <path d="M9 5l7 7-7 7" />,
  // Right arrow (hero primary button)
  "arrow-right": (
    <>
      <path d="M4 12h15" />
      <path d="M13.5 6l6 6-6 6" />
    </>
  ),
  // Delivery truck (hero trust row)
  truck: (
    <>
      <path d="M3 7h11v9H3z" />
      <path d="M14 10h4l3 3v3h-7" />
      <circle cx="7" cy="18" r="1.8" />
      <circle cx="17.5" cy="18" r="1.8" />
    </>
  ),
  // ---- Footer: social brands (pass `filled` for solid glyphs) ----
  facebook: (
    <path d="M13.6 21v-6.8h2.3l.35-2.7h-2.65V9.7c0-.78.22-1.3 1.34-1.3h1.43V5.95c-.25-.03-1.1-.11-2.08-.11-2.06 0-3.47 1.26-3.47 3.56v1.6H8.5v2.7h2.32V21z" />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.1" cy="6.9" r="0.6" fill="currentColor" />
    </>
  ),
  // X logo: two crossing strokes
  x: (
    <>
      <path d="M4.5 4.5l15 15" />
      <path d="M19.5 4.5l-15 15" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.8" y="5.5" width="18.4" height="13" rx="3.5" />
      <path d="M10.2 9.3v5.4l4.8-2.7z" fill="currentColor" stroke="none" />
    </>
  ),
  // TikTok: musical note with the signature top hook
  tiktok: (
    <>
      <path d="M14.5 4v10.6" />
      <path d="M14.5 4c.4 2.6 2 4.4 4.8 4.9" />
      <circle cx="10.8" cy="17.6" r="3.7" />
    </>
  ),
  // WhatsApp: speech bubble with a phone handset inside
  whatsapp: (
    <>
      <path d="M12 3.8a8.2 8.2 0 0 0-7 12.4L4 20.2l4.1-1A8.2 8.2 0 1 0 12 3.8z" />
      <path d="M9.2 8.6c.2-.5.5-.5.8-.5h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4-.1.6l-.6.7c.6 1.1 1.5 1.9 2.6 2.4l.7-.6c.2-.1.4-.2.6-.1l1.9.8c.5.2.5.4.5.6v.6c0 .3-.1.6-.6.8-3.9 1-8.6-3.6-7.8-7.7z" fill="currentColor" stroke="none" />
    </>
  ),
  // ---- Footer: contact + trust ----
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  phone: (
    <path d="M5.5 4h3.6l1.6 4.2-2.2 1.7a12.5 12.5 0 0 0 5.6 5.6l1.7-2.2 4.2 1.6v3.6c0 .9-.7 1.6-1.6 1.5C10.6 19.4 4.6 13.4 4 5.6 3.9 4.7 4.6 4 5.5 4z" />
  ),
  "map-pin": (
    <>
      <path d="M12 21s-6.5-5.4-6.5-10.3A6.5 6.5 0 0 1 12 4.2a6.5 6.5 0 0 1 6.5 6.5C18.5 15.6 12 21 12 21z" />
      <circle cx="12" cy="10.6" r="2.3" />
    </>
  ),
  // Shield with tick (secure checkout)
  shield: (
    <>
      <path d="M12 3.5l7 2.6v5.4c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6.1z" />
      <path d="M9 11.8l2.1 2.1 3.9-4" />
    </>
  ),
  // Banknote (cash on delivery)
  banknote: (
    <>
      <rect x="2.8" y="6" width="18.4" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.8" />
      <path d="M6 9.4h.01M18 14.6h.01" />
    </>
  ),
  // Circular arrow (easy returns)
  returns: (
    <>
      <path d="M4.5 9.5A8 8 0 1 1 4 14" />
      <path d="M4 4.5v5h5" />
    </>
  ),
  "arrow-up": (
    <>
      <path d="M12 19V5" />
      <path d="M6 11l6-6 6 6" />
    </>
  ),
};

export default function Icon({ name, size = 22, filled = false, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
