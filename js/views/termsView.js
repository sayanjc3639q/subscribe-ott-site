export function renderTermsView(container) {
  container.innerHTML = `
    <div class="section-head">
      <h2>Terms &amp; Conditions</h2>
    </div>
    <div class="panel-box terms-box">
      <h3>1. Digital Delivery via WhatsApp</h3>
      <p>All OTT, music, and gaming subscriptions are delivered digitally to your WhatsApp number within 5 to 15 minutes of order confirmation.</p>

      <h3>2. Profile &amp; Device Usage</h3>
      <p>Private profile plans are strictly for single-user usage as listed on the product page. Sharing credentials or changing account passwords on shared plans voids warranty.</p>

      <h3>3. Replacement Warranty</h3>
      <p>Every active plan includes full-term replacement support. If you face any access issue during the valid period, contact Customer Support on WhatsApp for a free replacement.</p>

      <h3>4. Refund Policy</h3>
      <p>Because digital credentials are issued immediately upon order confirmation, refunds are not available once activated; eligible issues are resolved via instant replacement.</p>

      <h3>5. Support &amp; Inquiries</h3>
      <p>For any questions before placing an order, reach out via our <a href="#/support">Customer Support</a> page.</p>
    </div>
  `;
}
