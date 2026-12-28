# Mock Data & Store Architecture

All data resides under `data/` and is hydrated into `store/storeDataStore.js` (persisted to `localStorage` under `aurelia-store-data-v1`):

- `data/products.js` — 30 curated products across all 15 categories with variants, dimensions, materials, care instructions, collections, and rooms
- `data/categories.js` — 15 categories with subcategories, banners, and SEO metadata
- `data/collections.js` — 5 editorial campaigns & 6 rooms
- `data/customers.js` — Sample Indian customer records
- `data/orders.js` — Sample order history spanning lifecycle states
- `data/reviews.js` — Sample customer reviews (clearly marked as sample data)
- `data/coupons.js` — Demo coupon rules (`WELCOME10`, `AURELIA15`, `FREESHIP`, `FESTIVE1000`)
- `data/dashboard.js` — Revenue chart series, category sales, Instagram gallery, messages, returns, subscribers
- `data/settings.js` — Homepage CMS content & store settings
