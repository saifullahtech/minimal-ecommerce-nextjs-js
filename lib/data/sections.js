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
  panel: { bg: "#d9e8d8", accent: "#14524e", symbol: "◎" },
  sourceUrl: "https://www.muji.us/collections/holiday-gift-guide",
};

// Six tiles under the hero, same labels/order as the reference homepage.
export const categoryTiles = [
  { title: "Outerwear", href: "/collections/apparel", panel: { bg: "#dfece0", accent: "#14524e", symbol: "○" } },
  { title: "Sweaters & Cardigans", href: "/collections/apparel", panel: { bg: "#f3ecd9", accent: "#14524e", symbol: "◎" } },
  { title: "Pajamas & Loungewear", href: "/collections/apparel", panel: { bg: "#e4ece4", accent: "#8a6d2f", symbol: "◇" } },
  { title: "Slippers", href: "/collections/apparel", panel: { bg: "#e8f0e6", accent: "#2e6b52", symbol: "□" } },
  { title: "Aroma & Fragrances", href: "/collections/personal-care", panel: { bg: "#dfece2", accent: "#1d6a63", symbol: "◇" } },
  { title: "Gift Wrapping", href: "/gift-guide", panel: { bg: "#f7ecd4", accent: "#c98f2b", symbol: "△" } },
];

// Seasonal promo row (same four topics/order as the reference homepage).
export const promos = [
  { eyebrow: "Make room for more", title: "Wall Furniture", text: "Shelves and hooks that turn empty walls into calm storage.", href: "/collections/home", panel: { bg: "#dce9dc", accent: "#2e6b52", symbol: "□" } },
  { eyebrow: "Warmth in the details", title: "Winter Accessories", text: "Socks, scarves and small layers for the cold months.", href: "/collections/apparel", panel: { bg: "#d3e2d2", accent: "#8a6d2f", symbol: "○" } },
  { eyebrow: "Pack, store, organize", title: "Travel Accessories", text: "Cubes, bottles and pouches that keep trips simple.", href: "/collections/travel", panel: { bg: "#dcebe8", accent: "#1d6a63", symbol: "▽" } },
  { eyebrow: "Carry with ease", title: "Bags", text: "Canvas totes built to be carried every day.", href: "/collections/bags", panel: { bg: "#e9f0e4", accent: "#b57f22", symbol: "◇" } },
];

// Home-story row (home fabrics / tableware / bedding).
export const homeStories = [
  { eyebrow: "Everyday home comfort", title: "Home Fabrics", text: "Curtains, cushions and throws in natural fibres and quiet tones.", href: "/collections/home", panel: { bg: "#e9efe0", accent: "#c98f2b", symbol: "△" }, sourceUrl: "https://www.muji.us/collections/home-fabrics-sale" },
  { eyebrow: "Gather around", title: "Tableware", text: "Stoneware and glass for meals that are not in a hurry.", href: "/collections/tableware", panel: { bg: "#eef3ea", accent: "#3f6f66", symbol: "◎" }, sourceUrl: "https://www.muji.us/collections/tableware" },
  { eyebrow: "Your place to recharge", title: "Bedding", text: "Washed cotton and flannel for a softer end to the day.", href: "/collections/bedding", panel: { bg: "#e6efe7", accent: "#14524e", symbol: "○" }, sourceUrl: "https://www.muji.us/collections/bedding" },
];

export const discoverSection = {
  title: "Discover What's New",
  href: "/new-arrivals",
};
