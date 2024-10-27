import { LISTINGS } from "../data/listings.js";
import { store, showToast } from "../state/store.js";

const WA_OWNER = "919830099887";

export function renderCartView(container) {
  const cartIds = store.getCart();
  const items = LISTINGS.filter((item) => cartIds.includes(item.id));

  if (items.length === 0) {
    container.innerHTML = `
      <div class="panel-box">
        <h2>Your Cart is Empty</h2>
        <p style="color:var(--muted);margin:10px 0 16px;">Add an OTT subscription from the marketplace to place your order via WhatsApp.</p>
        <a href="#/browse" class="btn primary">Browse Subscriptions</a>
      </div>
    `;
    return;
  }

  let subtotal = items.reduce((sum, i) => sum + i.price, 0);
  let discount = 0;

  const rowsHtml = items
    .map(
      (i) => `
      <div class="cart-row">
        <div class="cart-row-left">
          <img src="${i.logo}" alt="${i.title}">
          <div>
            <a href="#/item/${i.id}" style="font-weight:700;color:var(--text);text-decoration:none;">${i.title}</a>
            <div style="font-size:12px;color:var(--muted);">Rs. ${i.price}</div>
          </div>
        </div>
        <button class="btn outline remove-btn" data-id="${i.id}" style="padding:5px 12px;font-size:12px;">Remove</button>
      </div>`
    )
    .join("");

  container.innerHTML = `
    <div class="section-head">
      <h2>Shopping Cart (${items.length})</h2>
    </div>
    <div class="cart-layout">
      <div class="panel-box">${rowsHtml}</div>
      <div class="panel-box">
        <h3>Order via WhatsApp</h3>
        <div style="display:flex;gap:8px;margin:12px 0;">
          <input type="text" id="promoInput" placeholder="Promo (WELCOME10)" style="flex:1;padding:8px 10px;border:1px solid var(--border);border-radius:6px;">
          <button id="applyPromoBtn" class="btn outline" style="padding:8px 14px;">Apply</button>
        </div>
        <p id="totalLine" style="font-size:20px;font-weight:800;margin-bottom:12px;">Total: Rs. ${subtotal}</p>
        <form id="checkoutForm" class="checkout-form">
          <input type="text" id="custName" name="name" placeholder="Your Full Name" required>
          <input type="tel" id="custPhone" name="phone" placeholder="Your WhatsApp Number" required>
          <label style="font-size:12px;color:var(--muted);display:flex;gap:6px;align-items:center;">
            <input type="checkbox" id="agreeTerms" required>
            I agree to the <a href="#/terms">Terms &amp; Conditions</a>
          </label>
          <button type="submit" class="btn whatsapp">Place Order via WhatsApp</button>
        </form>
        <p id="checkoutStatus" style="margin-top:10px;font-size:13px;color:#16a34a;font-weight:600;"></p>
      </div>
    </div>
  `;

  container.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.removeFromCart(btn.getAttribute("data-id"));
      renderCartView(container);
    });
  });

  const totalLine = container.querySelector("#totalLine");
  container.querySelector("#applyPromoBtn").addEventListener("click", () => {
    const code = container.querySelector("#promoInput").value.trim().toUpperCase();
    if (code === "WELCOME10") {
      discount = Math.round(subtotal * 0.1);
      showToast("WELCOME10 applied (10% OFF)");
    } else {
      discount = 0;
      showToast("Invalid promo code");
    }
    totalLine.innerText = `Total: Rs. ${subtotal - discount}`;
  });

  container.querySelector("#checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = container.querySelector("#custName").value.trim();
    const phone = container.querySelector("#custPhone").value.trim();
    const names = items.map((i) => `- ${i.title} (Rs. ${i.price})`).join("\n");
    const finalTotal = subtotal - discount;

    const msg =
      `Hello SUBsCRIBE! I want to place an order:\n` +
      `Name: ${name}\n` +
      `WhatsApp: ${phone}\n` +
      `Items:\n${names}\n` +
      `Total: Rs. ${finalTotal}`;

    window.open(`https://wa.me/${WA_OWNER}?text=${encodeURIComponent(msg)}`, "_blank");
    container.querySelector("#checkoutStatus").innerText =
      "WhatsApp opened with your order details!";
    showToast("Opening WhatsApp to place order...");
  });
}
