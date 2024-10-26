import { LISTINGS } from "../data/listings.js";
import { createListingCard } from "../components/listingCard.js";

export function renderBrowseView(container, queryParams) {
  const cat = queryParams.get("cat") || "all";
  const q = (queryParams.get("q") || "").trim().toLowerCase();
  const sort = queryParams.get("sort") || "featured";

  let filtered = LISTINGS.filter((item) => {
    if (cat !== "all" && item.category !== cat) return false;
    if (q && !item.title.toLowerCase().includes(q) && !item.description.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);
  if (sort === "sold") filtered.sort((a, b) => b.sold - a.sold);

  const label = q ? `Results for "${queryParams.get("q")}"` : cat === "all" ? "All Listings" : `Category: ${cat.toUpperCase()}`;

  container.innerHTML = `
    <div class="section-head">
      <h2>${label} (${filtered.length})</h2>
      <div class="browse-controls">
        <label for="sortSelect" style="font-size:13px;color:var(--muted);">Sort:</label>
        <select id="sortSelect">
          <option value="featured" ${sort === "featured" ? "selected" : ""}>Best Match</option>
          <option value="low" ${sort === "low" ? "selected" : ""}>Price: Low to High</option>
          <option value="high" ${sort === "high" ? "selected" : ""}>Price: High to Low</option>
          <option value="sold" ${sort === "sold" ? "selected" : ""}>Most Sold</option>
        </select>
      </div>
    </div>
    <div id="browseGrid" class="listings-grid"></div>
  `;

  const grid = container.querySelector("#browseGrid");
  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color:var(--muted);">No subscriptions matched your search. <a href="#/browse">Reset filters</a></p>`;
  } else {
    filtered.forEach((item) => grid.appendChild(createListingCard(item)));
  }

  container.querySelector("#sortSelect").addEventListener("change", (e) => {
    const params = new URLSearchParams(queryParams);
    params.set("sort", e.target.value);
    window.location.hash = `#/browse?${params.toString()}`;
  });
}
