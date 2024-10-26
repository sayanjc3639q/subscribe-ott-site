import { LISTINGS } from "../data/listings.js";
import { store } from "../state/store.js";

export function renderDetailView(container, itemId) {
  const item = LISTINGS.find((x) => x.id === itemId);
  if (!item) {
    container.innerHTML = `<div class="panel-box"><h2>Listing not found</h2><p style="margin-top:8px;"><a href="#/browse">Back to Marketplace</a></p></div>`;
    return;
  }

  const watched = store.getWatchlist().includes(item.id);
  const featHtml = item.features.map((f) => `<li>${f}</li>`).join("");

  container.innerHTML = `
    <p style="margin-bottom:14px;font-size:13px;"><a href="#/browse">&larr; Back to listings</a></p>
    <div class="detail-card">
      <div class="detail-img-box">
        <img src="${item.logo}" alt="${item.title}">
      </div>
      <div class="detail-info">
        <h1>${item.title}</h1>
        <p style="font-size:13px;color:var(--muted);">Seller: <strong>${item.seller}</strong> &bull; ${item.sold} sold</p>
        <div class="detail-price">Rs. ${item.price} <span style="font-size:16px;color:var(--muted);text-decoration:line-through;font-weight:400;">Rs. ${item.oldPrice}</span></div>
        <p style="font-size:14px;">${item.description}</p>
        <ul class="detail-features">${featHtml}</ul>
        <div class="detail-actions">
          <button id="buyNowBtn" class="btn primary">Buy It Now</button>
          <button id="addCartBtn" class="btn outline">Add to Cart</button>
          <button id="watchBtn" class="btn outline">${watched ? "Remove Watchlist" : "Add to Watchlist"}</button>
        </div>
      </div>
    </div>
  `;

  container.querySelector("#buyNowBtn").addEventListener("click", () => {
    store.addToCart(item.id);
    window.location.hash = "#/cart";
  });

  container.querySelector("#addCartBtn").addEventListener("click", () => {
    store.addToCart(item.id);
  });

  const watchBtn = container.querySelector("#watchBtn");
  watchBtn.addEventListener("click", () => {
    store.toggleWatchlist(item.id);
    watchBtn.innerText = store.getWatchlist().includes(item.id) ? "Remove Watchlist" : "Add to Watchlist";
  });
}
