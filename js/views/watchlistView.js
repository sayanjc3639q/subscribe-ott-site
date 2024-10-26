import { LISTINGS } from "../data/listings.js";
import { store } from "../state/store.js";
import { createListingCard } from "../components/listingCard.js";

export function renderWatchlistView(container) {
  const watchIds = store.getWatchlist();
  const items = LISTINGS.filter((i) => watchIds.includes(i.id));

  container.innerHTML = `
    <div class="section-head">
      <h2>Your Watchlist (${items.length})</h2>
    </div>
    <div id="watchGrid" class="listings-grid"></div>
  `;

  const grid = container.querySelector("#watchGrid");
  if (items.length === 0) {
    grid.innerHTML = `<p style="color:var(--muted);">No items in your watchlist yet. <a href="#/browse">Browse deals</a></p>`;
  } else {
    items.forEach((item) => grid.appendChild(createListingCard(item)));
  }
}
