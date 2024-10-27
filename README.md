# SUBsCRIBE — Digital OTT Marketplace (eBay-Style Clone)

A responsive, modular vanilla JavaScript eBay-style marketplace for digital OTT, music, and gaming subscriptions with hash-based page routing, hardcoded listings, real brand logos, Watchlist/Cart state, Customer Support, Terms & Conditions, and WhatsApp order placement.

## Modular Frontend Architecture
- `index.html` — Full-width sticky eBay-style utility bar, search header, category nav, and SPA mount (`#appView`)
- `css/base.css` & `css/styles.css` — Responsive marketplace layout, listing cards, detail view, cart, and terms styles
- `js/main.js` — App bootstrap and global search bar
- `js/router.js` — Client-side hash router (`#/`, `#/browse`, `#/item/:id`, `#/cart`, `#/watchlist`, `#/support`, `#/terms`)
- `js/data/listings.js` — Hardcoded `LISTINGS` catalog
- `js/state/store.js` — `localStorage` Cart & Watchlist store + toast helper
- `js/components/listingCard.js` — Reusable listing card component
- `js/views/` — `homeView.js`, `browseView.js`, `detailView.js`, `cartView.js`, `watchlistView.js`, `supportView.js`, `termsView.js`
- `assets/logos/` — Brand SVG logos (`netflix.svg`, `prime.svg`, `hotstar.svg`, `spotify.svg`, `youtube.svg`, `sonyliv.svg`, `zee5.svg`, `crunchyroll.svg`, `xbox.svg`, `bundle.svg`)
- `netlify.toml` & `.nojekyll` — Static hosting config
