import { LISTINGS } from "../data/listings.js";
import { createListingCard } from "../components/listingCard.js";

export function renderHomeView(container) {
  container.innerHTML = `
    <section class="hero-banner">
      <div>
        <h1>Digital OTT Deals, Instant Delivery</h1>
        <p>Browse verified streaming, music, and gaming subscriptions at marketplace prices with 30-day warranty and WhatsApp support.</p>
        <a href="#/browse" class="btn white">Shop All Deals</a>
      </div>
      <div class="hero-logos">
        <img src="assets/logos/netflix.svg" alt="Netflix">
        <img src="assets/logos/prime.svg" alt="Prime Video">
        <img src="assets/logos/hotstar.svg" alt="Hotstar">
        <img src="assets/logos/spotify.svg" alt="Spotify">
        <img src="assets/logos/bundle.svg" alt="Bundles">
      </div>
    </section>

    <section style="margin-bottom:28px;">
      <div class="section-head">
        <h2>Today's Top Deals</h2>
        <a href="#/browse">See all &rarr;</a>
      </div>
      <div id="topDealsGrid" class="listings-grid"></div>
    </section>

    <section>
      <div class="section-head">
        <h2>Music &amp; Gaming Picks</h2>
        <a href="#/browse?cat=music">Explore Music &rarr;</a>
      </div>
      <div id="musicGamingGrid" class="listings-grid"></div>
    </section>
  `;

  const topDealsGrid = container.querySelector("#topDealsGrid");
  LISTINGS.slice(0, 4).forEach((item) => topDealsGrid.appendChild(createListingCard(item)));

  const mgGrid = container.querySelector("#musicGamingGrid");
  LISTINGS.filter((i) => i.category === "music" || i.category === "gaming" || i.category === "bundle")
    .slice(0, 4)
    .forEach((item) => mgGrid.appendChild(createListingCard(item)));
}
