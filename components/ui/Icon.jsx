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
