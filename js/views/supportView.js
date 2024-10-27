import { showToast } from "../state/store.js";

const WA_OWNER = "919830099887";

export function renderSupportView(container) {
  container.innerHTML = `
    <div class="section-head">
      <h2>Customer Support</h2>
    </div>
    <div class="cart-layout">
      <div class="panel-box">
        <h3>Need Help With Your Subscription?</h3>
        <p style="color:var(--muted);margin:10px 0 16px;">
          Our support team is available daily from <strong>9:00 AM to 11:00 PM IST</strong> for instant replacements, login help, and order tracking.
        </p>
        <ul class="detail-features" style="margin-top:0;">
          <li><strong>Activation Time:</strong> 5–15 minutes after WhatsApp confirmation</li>
          <li><strong>Warranty Claims:</strong> Instant replacement on active plans</li>
          <li><strong>WhatsApp Helpline:</strong> +91 98300 99887</li>
        </ul>
        <a href="https://wa.me/${WA_OWNER}?text=${encodeURIComponent("Hi SUBsCRIBE Support, I need help with my order.")}" target="_blank" class="btn whatsapp">
          Chat with Support on WhatsApp
        </a>
      </div>

      <div class="panel-box">
        <h3>Send Support Message</h3>
        <form id="supportForm" class="checkout-form">
          <input type="text" id="supName" placeholder="Your Name" required>
          <input type="tel" id="supPhone" placeholder="Registered WhatsApp Number" required>
          <input type="text" id="supIssue" placeholder="Issue (e.g. Login PIN, Renewal)" required>
          <button type="submit" class="btn primary">Send via WhatsApp</button>
        </form>
      </div>
    </div>
  `;

  container.querySelector("#supportForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = container.querySelector("#supName").value.trim();
    const phone = container.querySelector("#supPhone").value.trim();
    const issue = container.querySelector("#supIssue").value.trim();
    const msg = `Support Request - Name: ${name}, Phone: ${phone}, Issue: ${issue}`;
    window.open(`https://wa.me/${WA_OWNER}?text=${encodeURIComponent(msg)}`, "_blank");
    showToast("Opening WhatsApp Support...");
  });
}
