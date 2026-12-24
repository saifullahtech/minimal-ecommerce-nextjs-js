// Small shared helpers live here so formatting rules stay consistent
// across every page (one place to change currency, for example).

export function formatPrice(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

// Join conditional class names without needing an extra library.
export function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}
