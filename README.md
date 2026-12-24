# BWS Buy Wholesale — Next.js E-commerce Frontend (JavaScript)

The **BWS Buy Wholesale** (buywholesale.com) e-commerce **front-end**, built
with Next.js (App Router) and plain JavaScript — no TypeScript, no Tailwind,
only `next`, `react` and `react-dom` as dependencies. Branding is BWS: deep
teal (`#14524e`), mustard gold (`#dfa33c`) and sage panels, with a text/SVG
logo in `components/layout/Logo.jsx`. The layout/structure follows a calm,
reference-inspired design language (clean grids), and
**factual static data** (product names, prices, badges, category/section
labels — see `DATA_REFERENCE.md`) is included so the design can be studied
and converted, but no third-party logo or marketing copy is used;
descriptions are original one-liners. Product/category/section photos are
free stock images from Pexels (free license) for the prototype — swap them
for your own/backend photos later (see below).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
npm start        # serve the production build
```

## Architecture (easy on purpose)

```
app/                  Routes only — pages compose components + data
  page.jsx            Home (hero, tiles, promos, stories, new products)
  shop/  search/  collections/[slug]/  product/[slug]/
  cart/  checkout/  wishlist/
  login/ signup/ account/ account/orders/
  gift-guide/ new-arrivals/
  about/ contact/ faq/ shipping/ returns/ privacy/ terms/
  not-found.jsx  layout.jsx  globals.css (design tokens + all styles)
components/
  layout/   AnnouncementBar, Header (mobile drawer + search), Footer, Logo
  ui/       Button, Badge, Price, Rating, QuantitySelector,
            Breadcrumb, EmptyState, SectionHeading
  product/  ProductCard, ProductGrid, ProductVisual,
            ProductActions, ShopExplorer (filter + sort)
  sections/ Hero, CategoryTiles, PromoBanner, Newsletter, InfoPage
  cart/     CartDrawer
  forms/    AuthForm (login + signup)
context/    CartContext.jsx, WishlistContext.jsx (client state)
lib/
  data/     products.js (52 products), categories.js (9),
            navigation.js, sections.js, content.js
  utils.js  formatPrice, cx
```

**System-design ideas used:** single source of truth (all static data in
`lib/data`), reusable components with one job each, server components by
default with small client "islands" only where interaction is needed,
derived state instead of duplicated state (cart totals are computed, never
stored), and design tokens as CSS variables in `globals.css`.

## Pages (22 routes)

`/` · `/shop` · `/collections/[slug]` (9 categories) · `/product/[slug]`
(52 products) · `/cart` · `/checkout` · `/search` · `/wishlist` · `/login` ·
`/signup` · `/account` · `/account/orders` · `/gift-guide` · `/new-arrivals` ·
`/about` · `/contact` · `/faq` · `/shipping` · `/returns` · `/privacy` ·
`/terms` · 404 page.

Working client-side: add to cart (card + detail), cart drawer, quantity /
remove / subtotal, free-shipping threshold, checkout form + order summary
(demo confirmation, no payment), wishlist hearts, shop filter + sort, search,
mobile menu, newsletter/contact/auth demo forms.

## Make it yours

1. **Logo:** BWS text/SVG logo lives in `components/layout/Logo.jsx`
   (header = compact, footer = large/light). Favicon: `app/icon.svg`.
2. **Images:** all 52 products, 9 categories and homepage sections use
   prototype Pexels stock photo URLs in the `image` field of
   `lib/data/products.js` / `categories.js` / `sections.js`. Replace each
   URL with your own photo (`"/products/<slug>.jpg"` in `public/products/`
   or a backend URL); `ProductVisual.jsx` shows it everywhere
   automatically, and `image: null` falls back to a placeholder panel.
   Full guide: `DATA_REFERENCE.md`.
3. **Real API:** replace the arrays in `lib/data/*` with `fetch()` calls that
   return the same shape; pages and components do not change.
4. **Branding/colours:** BWS tokens (`--accent` teal, `--gold`, sage
   `--bg`/`--surface`) are CSS variables at the top of `app/globals.css`;
   edit them there and the whole store recolours.
5. **Backend:** checkout, auth and forms show demo success states — connect
   your payment/auth/email APIs at the marked `onSubmit` handlers.

## Notes

- JavaScript only (`.js` / `.jsx`), `jsconfig.json` provides the `@/` alias.
- Responsive: grids collapse 4 → 3 → 2 columns, nav becomes a mobile drawer.
- Accessible labels, focus states, and aria-live regions on counts/results.
