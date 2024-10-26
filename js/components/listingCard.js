import { store } from "../state/store.js";

export function createListingCard(item) {
  const card = document.createElement("article");
  card.className = "item-card";

  const watched = store.getWatchlist().includes(item.id);

  card.innerHTML = `
    <div class="item-thumb-wrap" data-link="#/item/${item.id}">
      <img src="${item.logo}" alt="${item.title}">
    </div>
    <div>
      <a href="#/item/${item.id}" class="item-title">${item.title}</a>
      <div class="item-condition">${item.condition}</div>
      <div class="item-price">Rs. ${item.price} <span style="font-size:13px;color:#707070;text-decoration:line-through;font-weight:400;">Rs. ${item.oldPrice}</span></div>
      <div class="item-meta">Free Instant Delivery &bull; ${item.sold} sold</div>
    </div>
    <div class="item-actions">
      <button class="btn primary add-cart-btn">Add to Cart</button>
      <button class="btn outline watch-btn">${watched ? "Watching" : "Watch"}</button>
    </div>
  `;

  card.querySelector(".item-thumb-wrap").addEventListener("click", () => {
    window.location.hash = `#/item/${item.id}`;
  });

  card.querySelector(".add-cart-btn").addEventListener("click", () => {
    store.addToCart(item.id);
  });

  const watchBtn = card.querySelector(".watch-btn");
  watchBtn.addEventListener("click", () => {
    store.toggleWatchlist(item.id);
    watchBtn.innerText = store.getWatchlist().includes(item.id) ? "Watching" : "Watch";
  });

  return card;
}
