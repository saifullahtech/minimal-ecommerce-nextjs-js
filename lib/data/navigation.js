// Navigation structure as data. The header and mobile drawer render
// from these lists, so reordering the menu never touches JSX.
// Labels/order mirror the public muji.us top-level structure
// (factual labels only); hrefs point at OUR routes.
export const primaryNav = [
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Apparel", href: "/collections/apparel" },
  { label: "Home", href: "/collections/home" },
  { label: "Bedding", href: "/collections/bedding" },
  { label: "Tableware", href: "/collections/tableware" },
  { label: "Stationery", href: "/collections/stationery" },
  { label: "Aroma & Fragrances", href: "/collections/personal-care" },
  { label: "Bags", href: "/collections/bags" },
  { label: "Gift Guide", href: "/gift-guide" },
];

// Secondary links shown in the mobile drawer / footer help column.
export const utilityNav = [
  { label: "Shop All", href: "/shop" },
  { label: "Search", href: "/search" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Account", href: "/account" },
  { label: "Orders", href: "/account/orders" },
  { label: "FAQ", href: "/faq" },
  { label: "Shipping", href: "/shipping" },
  { label: "Returns", href: "/returns" },
  { label: "Contact", href: "/contact" },
];

// Apparel sub-navigation seen on the new-arrivals collection page.
export const apparelNav = [
  { label: "Shop Women's", href: "/collections/apparel" },
  { label: "Shop Men's", href: "/collections/apparel" },
  { label: "T-Shirts", href: "/collections/apparel" },
  { label: "Hoodies & Sweatshirts", href: "/collections/apparel" },
  { label: "Accessories", href: "/collections/apparel" },
];
