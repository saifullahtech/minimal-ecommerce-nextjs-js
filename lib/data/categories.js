// Categories are data, not hard-coded markup. Header, footer, tiles,
// shop filters and collection pages all read from this one list, so
// adding a category here updates the whole store.
//
// Category / subcategory names mirror the public muji.us structure
// (factual labels only). `sourceUrl` = reference collection page.
// `image` = prototype Pexels stock photo (free license) shown as
// the collection banner; `panel` is the placeholder fallback.
export const categories = [
  { slug: "apparel", name: "Apparel", tagline: "Outerwear, sweaters, shirts and everyday layers",
    subcategories: ["Outerwear", "Sweaters & Cardigans", "Pajamas & Loungewear", "Slippers", "T-Shirts", "Bottoms", "Dresses", "Socks & Accessories"],
    sourceUrl: "https://www.muji.us/collections/new-arrivals",
    image: "https://images.pexels.com/photos/8346027/pexels-photo-8346027.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
    panel: { bg: "#e4ece4", accent: "#14524e", symbol: "○" } },
  { slug: "home", name: "Home", tagline: "Wall furniture, home fabrics and storage",
    subcategories: ["Wall Furniture", "Home Fabrics", "Storage", "Kitchen & Dining"],
    sourceUrl: "https://www.muji.us/collections/home",
    image: "https://images.pexels.com/photos/1125130/pexels-photo-1125130.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
    panel: { bg: "#dce9dc", accent: "#2e6b52", symbol: "□" } },
  { slug: "bedding", name: "Bedding", tagline: "Pillowcases, fitted sheets and duvets",
    subcategories: ["Flannel Bedding", "Washed Cotton", "Cotton Jersey", "Quick Dry"],
    sourceUrl: "https://www.muji.us/collections/bedding",
    image: "https://images.pexels.com/photos/6970025/pexels-photo-6970025.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
    panel: { bg: "#e6efe7", accent: "#14524e", symbol: "○" } },
  { slug: "tableware", name: "Tableware", tagline: "Bowls, plates and dishes for everyday meals",
    subcategories: ["Bowls", "Plates", "Dishes", "Kitchen Tools"],
    sourceUrl: "https://www.muji.us/collections/tableware",
    image: "https://images.pexels.com/photos/9071259/pexels-photo-9071259.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
    panel: { bg: "#eef3ea", accent: "#3f6f66", symbol: "◎" } },
  { slug: "stationery", name: "Stationery", tagline: "Notebooks, pens and desk tools",
    subcategories: ["Notebooks", "Pens", "Planners", "Files", "Desk"],
    sourceUrl: "https://www.muji.us/collections/stationery",
    image: "https://images.pexels.com/photos/3944416/pexels-photo-3944416.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
    panel: { bg: "#e7efe6", accent: "#2c5f57", symbol: "△" } },
  { slug: "personal-care", name: "Aroma & Fragrances", tagline: "Diffusers, essential oils and candles",
    subcategories: ["Aroma & Fragrances", "Relaxation & Self-Care", "Skincare"],
    sourceUrl: "https://www.muji.us/collections/relaxation-self-care",
    image: "https://images.pexels.com/photos/6724359/pexels-photo-6724359.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
    panel: { bg: "#dfece2", accent: "#1d6a63", symbol: "◇" } },
  { slug: "bags", name: "Bags", tagline: "Canvas totes and everyday carry",
    subcategories: ["Bags", "Tote Bags", "Gift Wrapping"],
    sourceUrl: "https://www.muji.us/collections/new-arrivals",
    image: "https://images.pexels.com/photos/7735446/pexels-photo-7735446.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
    panel: { bg: "#e9f0e4", accent: "#b57f22", symbol: "▽" } },
  { slug: "travel", name: "Travel", tagline: "Travel accessories and organisers",
    subcategories: ["Travel Accessories", "Packing", "Bottles"],
    sourceUrl: "https://www.muji.us/",
    image: "https://images.pexels.com/photos/4246101/pexels-photo-4246101.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
    panel: { bg: "#dcebe8", accent: "#1d6a63", symbol: "▽" } },
  { slug: "snacks", name: "Snacks", tagline: "Small treats and pantry goods",
    subcategories: ["Snacks", "Biscuits", "Teas"],
    sourceUrl: "https://www.muji.us/",
    image: "https://images.pexels.com/photos/1758207/pexels-photo-1758207.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop",
    panel: { bg: "#f7ecd4", accent: "#c98f2b", symbol: "◎" } },
];

export function getCategory(slug) {
  return categories.find((category) => category.slug === slug);
}
