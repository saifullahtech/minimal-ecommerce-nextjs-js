# Static Data Reference — what was extracted, from where, and how to swap in your own

This project replicates the **layout, structure and design language** of
https://www.muji.us/ as closely as possible in Next.js + JavaScript, with
**all static data included** so you can understand and convert it into your
own system. It is now branded **BWS Buy Wholesale** (buywholesale.com) with
Saifullah's teal/gold/sage theme; product images plug in at the marked spots
below — no component rewrites needed.

> IP note: only **factual** data was extracted (product names, prices,
> badges, category/section labels and order). No logo, product photos or
> long marketing copy were downloaded, hotlinked or embedded. Product
> descriptions are short original one-liners. Branding is BWS Buy Wholesale
> and visuals are CSS placeholder panels until you add your photos.

## Data files

| File | What it contains | Source |
|---|---|---|
| `lib/data/products.js` | **52 products**: name, slug, category, subcategory, price, badge, original one-line description, `image: null`, `sourceUrl`, placeholder panel colours | See per-product `sourceUrl` |
| `lib/data/categories.js` | **9 categories** (Apparel, Home, Bedding, Tableware, Stationery, Aroma & Fragrances, Bags, Travel, Snacks) with subcategories + taglines | muji.us collection structure |
| `lib/data/navigation.js` | Primary nav (New Arrivals, Apparel, Home, Bedding, Tableware, Stationery, Aroma & Fragrances, Bags, Gift Guide), utility nav, apparel sub-nav | muji.us top-level structure |
| `lib/data/sections.js` | Homepage in reference order: announcement, gift-guide hero, 6 category tiles, 4 seasonal promos, 3 home stories, "Discover What's New" | https://www.muji.us/ homepage |
| `lib/data/content.js` | Info pages (about/FAQ/shipping/returns/privacy/terms) + sample orders — original demo copy | Written for this project |

## Extracted products by source (factual name + price + badge)

- **https://www.muji.us/collections/new-arrivals** (48 shown of 169 on source):
  24 apparel products (e.g. Brushed Jersey Darted Wide Pants $69.90,
  Boa Fleece Jacket $59.90, Wool Mockneck Sweater $49.90, Andes Wool Zip
  Cardigan $99.90, Water Repellent Down Jacket $179.90, Padded Stand Collar
  Coat $139.90, Corduroy Easy Straight Pants $59.90, Flannel Shirt $59.90,
  Fleece Cardigan $39.90, Jersey Long Sleeve T-Shirt $19.90, Warm Cotton
  Cable Socks $12.90 — all badge "New") + 4 canvas tote bags
  ($12.90–$19.90).
- **https://www.muji.us/collections/stationery** (+ compact-stationery):
  8 products (Gel Ink Pen 0.5mm $2.40, A5 Recycled Paper Notebook Grid
  $1.90, Kraft Paper Planner A5 $2.90, Nylon Mesh Pen Case $4.90, etc.).
- **https://www.muji.us/collections/relaxation-self-care**
  (+ gifts-for-beauty-lovers): 6 aroma products (Ultrasonic Aroma Diffuser
  3 oz $79.00, Cordless 4.1 oz $89.90, 12 oz $129.00, Pure Essential Oil –
  Yuzu $19.90, Fragrance Candle – Sandalwood $7.90, Aroma Stone $12.90).
- **Generic placeholders (10)** for Home / Bedding / Tableware / Travel /
  Snacks, clearly named "(Generic)", because a verified source price was
  not available — rename/reprice these with your own catalogue. Their
  `sourceUrl` points at the matching reference collection
  (…/collections/home, …/bedding, …/tableware).

Ratings/reviews are `null`/`0` on purpose: the source data had none, so
none were invented. The Rating component hides itself until real values exist.

## Homepage structure extracted (order + labels)

1. Announcement bar — "30% OFF Apparel — Welcome Winter Special!" + Shop Women's / Shop Men's
2. Hero — Holiday Gift Guide, "Thoughtful gifts, made simple", Shop Gift Guides
3. Category tiles — Outerwear · Sweaters & Cardigans · Pajamas & Loungewear · Slippers · Aroma & Fragrances · Gift Wrapping
4. Seasonal promos — Wall Furniture · Winter Accessories · Travel Accessories · Bags
5. Home stories — Home Fabrics · Tableware · Bedding
6. "Discover What's New" product row (New-badge products)
7. Newsletter

## Logo (done — BWS)

The BWS logo is a reusable text/SVG component,
`components/layout/Logo.jsx` (lowercase teal "bws", gold smile under the
"w", BUY in gold + WHOLESALE in teal, buywholesale.com underneath). Header
uses `size="compact"`, footer `size="large" variant="light"`. Favicon is
`app/icon.svg`. Colours come from the tokens at the top of
`app/globals.css` (`--accent: #14524e`, `--gold: #dfa33c`, sage
`--bg`/`--surface`).

## Swap in YOUR product images (per product)

1. Put photos in `public/products/` — e.g. `public/products/boa-fleece-jacket.jpg`
   (square images look best; the grid is 1:1 like the reference).
2. In `lib/data/products.js` set that product's field:
   ```js
   image: "/products/boa-fleece-jacket.jpg",   // was: image: null
   ```
3. Done — `components/product/ProductVisual.jsx` shows the photo on the
   card, product page, cart and drawer automatically. Products still at
   `image: null` keep the muted placeholder panel, so you can migrate
   gradually as your images are ready.

## Convert to your own system / backend later

- **Catalogue:** replace the arrays in `lib/data/*` with `fetch()` calls to
  your API returning the same shape — pages/components do not change.
- **Prices/names:** edit `lib/data/products.js` only; every page updates.
- **Colours/fonts:** edit the CSS variables at the top of `app/globals.css`
  (sage `--bg`/`--surface`, deep teal `--accent: #14524e`, gold `--gold: #dfa33c`,
  square `--radius: 2px`).
- **Checkout/auth:** demo success states — connect your APIs at the
  `onSubmit` handlers in `app/checkout`, `components/forms/AuthForm.jsx`.
