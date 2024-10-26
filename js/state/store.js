const CART_KEY = "subscribe_ebay_cart";
const WATCH_KEY = "subscribe_ebay_watch";

export const store = {
  getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  },
  addToCart(id) {
    const cart = this.getCart();
    if (!cart.includes(id)) {
      cart.push(id);
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      updateHeaderCounts();
      showToast("Added to Cart");
    } else {
      showToast("Already in Cart");
    }
  },
  removeFromCart(id) {
    const cart = this.getCart().filter((item) => item !== id);
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateHeaderCounts();
  },
  clearCart() {
    localStorage.setItem(CART_KEY, "[]");
    updateHeaderCounts();
  },
  getWatchlist() {
    return JSON.parse(localStorage.getItem(WATCH_KEY) || "[]");
  },
  toggleWatchlist(id) {
    const list = this.getWatchlist();
    const idx = list.indexOf(id);
    if (idx === -1) {
      list.push(id);
      showToast("Saved to Watchlist");
    } else {
      list.splice(idx, 1);
      showToast("Removed from Watchlist");
    }
    localStorage.setItem(WATCH_KEY, JSON.stringify(list));
    updateHeaderCounts();
  }
};

export function updateHeaderCounts() {
  const cartEl = document.getElementById("cartCount");
  const watchEl = document.getElementById("watchCount");
  if (cartEl) cartEl.innerText = store.getCart().length;
  if (watchEl) watchEl.innerText = store.getWatchlist().length;
}

let toastTimer = null;
export function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.innerText = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
}
