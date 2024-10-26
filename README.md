# SUBsCRIBE — Digital OTT Marketplace (eBay-Style Clone)

A modular vanilla JavaScript eBay-style marketplace for digital OTT, music, and gaming subscriptions with hash-based page routing, hardcoded listings, real brand logos, Watchlist/Cart state, Netlify Forms, and WhatsApp checkout.

## Modular Frontend Architecture
- `index.html` — eBay-style utility bar, search header, category nav, and SPA mount (`#appView`)
- `css/base.css` & `css/styles.css` — Marketplace layout, listing cards, detail view, and cart styles
- `js/main.js` — App bootstrap and global search bar
- `js/router.js` — Client-side hash router (`#/`, `#/browse`, `#/item/:id`, `#/cart`, `#/watchlist`)
- `js/data/listings.js` — Hardcoded `LISTINGS` catalog
- `js/state/store.js` — `localStorage` Cart & Watchlist store + toast helper
- `js/components/listingCard.js` — Reusable listing card component
- `js/views/` — `homeView.js`, `browseView.js`, `detailView.js`, `cartView.js`, `watchlistView.js`
- `assets/logos/` — Brand SVG logos (`netflix.svg`, `prime.svg`, `hotstar.svg`, `spotify.svg`, `youtube.svg`, `sonyliv.svg`, `zee5.svg`, `crunchyroll.svg`, `xbox.svg`, `bundle.svg`)
- `netlify.toml` & `.nojekyll` — Static hosting config
