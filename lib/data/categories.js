// Categories are data, not hard-coded markup. Header, footer, tiles,
// shop filters and collection pages all read from this one list, so
// adding a category here updates the whole store.
//
// Category / subcategory names mirror the public muji.us structure
// (factual labels only). `sourceUrl` = reference collection page.
// `panel` drives the CSS placeholder visual until real images arrive.
export const categories = [
  { slug: "apparel", name: "Apparel", tagline: "Outerwear, sweaters, shirts and everyday layers",
    subcategories: ["Outerwear", "Sweaters & Cardigans", "Pajamas & Loungewear", "Slippers", "T-Shirts", "Bottoms", "Dresses", "Socks & Accessories"],
    sourceUrl: "https://www.muji.us/collections/new-arrivals",
    panel: { bg: "#e9e2d4", accent: "#8a7a5f", symbol: "○" } },
  { slug: "home", name: "Home", tagline: "Wall furniture, home fabrics and storage",
    subcategories: ["Wall Furniture", "Home Fabrics", "Storage", "Kitchen & Dining"],
    sourceUrl: "https://www.muji.us/collections/home",
    panel: { bg: "#e4e7de", accent: "#6f7a63", symbol: "□" } },
  { slug: "bedding", name: "Bedding", tagline: "Pillowcases, fitted sheets and duvets",
    subcategories: ["Flannel Bedding", "Washed Cotton", "Cotton Jersey", "Quick Dry"],
    sourceUrl: "https://www.muji.us/collections/bedding",
    panel: { bg: "#eee7dc", accent: "#8a7a5f", symbol: "○" } },
  { slug: "tableware", name: "Tableware", tagline: "Bowls, plates and dishes for everyday meals",
    subcategories: ["Bowls", "Plates", "Dishes", "Kitchen Tools"],
    sourceUrl: "https://www.muji.us/collections/tableware",
    panel: { bg: "#f0ece2", accent: "#7d7466", symbol: "◎" } },
  { slug: "stationery", name: "Stationery", tagline: "Notebooks, pens and desk tools",
    subcategories: ["Notebooks", "Pens", "Planners", "Files", "Desk"],
    sourceUrl: "https://www.muji.us/collections/stationery",
    panel: { bg: "#e8e4da", accent: "#6b6252", symbol: "△" } },
  { slug: "personal-care", name: "Aroma & Fragrances", tagline: "Diffusers, essential oils and candles",
    subcategories: ["Aroma & Fragrances", "Relaxation & Self-Care", "Skincare"],
    sourceUrl: "https://www.muji.us/collections/relaxation-self-care",
    panel: { bg: "#e7e9e2", accent: "#5f737d", symbol: "◇" } },
  { slug: "bags", name: "Bags", tagline: "Canvas totes and everyday carry",
    subcategories: ["Bags", "Tote Bags", "Gift Wrapping"],
    sourceUrl: "https://www.muji.us/collections/new-arrivals",
    panel: { bg: "#ece5d8", accent: "#96786a", symbol: "▽" } },
  { slug: "travel", name: "Travel", tagline: "Travel accessories and organisers",
    subcategories: ["Travel Accessories", "Packing", "Bottles"],
    sourceUrl: "https://www.muji.us/",
    panel: { bg: "#dfe5e7", accent: "#5f737d", symbol: "▽" } },
  { slug: "snacks", name: "Snacks", tagline: "Small treats and pantry goods",
    subcategories: ["Snacks", "Biscuits", "Teas"],
    sourceUrl: "https://www.muji.us/",
    panel: { bg: "#f2e8d5", accent: "#a07b45", symbol: "◎" } },
];

export function getCategory(slug) {
  return categories.find((category) => category.slug === slug);
}
