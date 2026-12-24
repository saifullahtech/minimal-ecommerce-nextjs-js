# MINIMAL. — Next.js E-commerce Frontend (JavaScript)

A complete, minimalist e-commerce **front-end** built with Next.js (App Router)
and plain JavaScript — no TypeScript, no Tailwind, only `next`, `react` and
`react-dom` as dependencies. The layout/structure follows a calm, MUJI-inspired
design language (white/beige, muted red accent, clean grids), but the branding,
**factual static data** (product names, prices, badges, category/section
labels — see `DATA_REFERENCE.md`) is included so the design can be studied
and converted, but no third-party logo, product photos or marketing copy
are used or hotlinked; descriptions are original one-liners and visuals are
CSS placeholder panels you can swap for your own photos (see below).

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
  layout/   AnnouncementBar, Header (mobile drawer + search), Footer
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

1. **Your logo:** drop it in `public/` and replace the marked `MINIMAL.`
   text in `components/layout/Header.jsx` / `Footer.jsx`.
2. **Real images:** set `image: "/products/<slug>.jpg"` per product in
   `lib/data/products.js` (files in `public/products/`).
   `ProductVisual.jsx` shows the photo everywhere automatically;
   `image: null` keeps the placeholder panel. Full guide: `DATA_REFERENCE.md`.
3. **Real API:** replace the arrays in `lib/data/*` with `fetch()` calls that
   return the same shape; pages and components do not change.
4. **Branding/colours:** edit the CSS variables at the top of
   `app/globals.css` and the store name in `components/layout/Header.jsx` /
   `Footer.jsx`.
5. **Backend:** checkout, auth and forms show demo success states — connect
   your payment/auth/email APIs at the marked `onSubmit` handlers.

## Notes

- JavaScript only (`.js` / `.jsx`), `jsconfig.json` provides the `@/` alias.
- Responsive: grids collapse 4 → 3 → 2 columns, nav becomes a mobile drawer.
- Accessible labels, focus states, and aria-live regions on counts/results.
