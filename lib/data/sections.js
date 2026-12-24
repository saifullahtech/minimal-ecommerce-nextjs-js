// Homepage sections as data, in the same order as the reference
// homepage audit: announcement -> gift-guide hero -> category tiles
// -> seasonal promos (wall furniture / winter / travel / bags)
// -> home stories (home fabrics / tableware / bedding)
// -> "Discover what's new" product row -> newsletter.
// Headings/labels are short factual labels; body text is original.
// Panels are CSS placeholders (no third-party photos hotlinked).

export const announcement = {
  text: "30% OFF Apparel — Welcome Winter Special!",
  links: [
    { label: "Shop Women's", href: "/collections/apparel" },
    { label: "Shop Men's", href: "/collections/apparel" },
  ],
};

export const hero = {
  eyebrow: "Holiday Gift Guide",
  title: "Thoughtful gifts, made simple",
  text: "Simple, well-made things for the people you like most — ready to give, easy to live with.",
  cta: { label: "Shop Gift Guides", href: "/gift-guide" },
  secondaryCta: { label: "New Arrivals", href: "/new-arrivals" },
  panel: { bg: "#e7ddcb", accent: "#7f0019", symbol: "◎" },
  sourceUrl: "https://www.muji.us/collections/holiday-gift-guide",
};

// Six tiles under the hero, same labels/order as the reference homepage.
export const categoryTiles = [
  { title: "Outerwear", href: "/collections/apparel", panel: { bg: "#e3e6dd", accent: "#5c6650", symbol: "○" } },
  { title: "Sweaters & Cardigans", href: "/collections/apparel", panel: { bg: "#eee6d6", accent: "#8a7a5f", symbol: "◎" } },
  { title: "Pajamas & Loungewear", href: "/collections/apparel", panel: { bg: "#e6e2d8", accent: "#7a6a52", symbol: "◇" } },
  { title: "Slippers", href: "/collections/apparel", panel: { bg: "#e9e7dc", accent: "#6f7a63", symbol: "□" } },
  { title: "Aroma & Fragrances", href: "/collections/personal-care", panel: { bg: "#e7e9e2", accent: "#5f737d", symbol: "◇" } },
  { title: "Gift Wrapping", href: "/gift-guide", panel: { bg: "#f0e6d6", accent: "#a07b45", symbol: "△" } },
];

// Seasonal promo row (same four topics/order as the reference homepage).
export const promos = [
  { eyebrow: "Make room for more", title: "Wall Furniture", text: "Shelves and hooks that turn empty walls into calm storage.", href: "/collections/home", panel: { bg: "#e4e7de", accent: "#6f7a63", symbol: "□" } },
  { eyebrow: "Warmth in the details", title: "Winter Accessories", text: "Socks, scarves and small layers for the cold months.", href: "/collections/apparel", panel: { bg: "#e2d8c8", accent: "#7a6a52", symbol: "○" } },
  { eyebrow: "Pack, store, organize", title: "Travel Accessories", text: "Cubes, bottles and pouches that keep trips simple.", href: "/collections/travel", panel: { bg: "#dfe5e7", accent: "#5f737d", symbol: "▽" } },
  { eyebrow: "Carry with ease", title: "Bags", text: "Canvas totes built to be carried every day.", href: "/collections/bags", panel: { bg: "#ece5d8", accent: "#96786a", symbol: "◇" } },
];

// Home-story row (home fabrics / tableware / bedding).
export const homeStories = [
  { eyebrow: "Everyday home comfort", title: "Home Fabrics", text: "Curtains, cushions and throws in natural fibres and quiet tones.", href: "/collections/home", panel: { bg: "#e8e0d2", accent: "#a07b45", symbol: "△" }, sourceUrl: "https://www.muji.us/collections/home-fabrics-sale" },
  { eyebrow: "Gather around", title: "Tableware", text: "Stoneware and glass for meals that are not in a hurry.", href: "/collections/tableware", panel: { bg: "#f0ece2", accent: "#7d7466", symbol: "◎" }, sourceUrl: "https://www.muji.us/collections/tableware" },
  { eyebrow: "Your place to recharge", title: "Bedding", text: "Washed cotton and flannel for a softer end to the day.", href: "/collections/bedding", panel: { bg: "#eee7dc", accent: "#8a7a5f", symbol: "○" }, sourceUrl: "https://www.muji.us/collections/bedding" },
];

export const discoverSection = {
  title: "Discover What's New",
  href: "/new-arrivals",
};
