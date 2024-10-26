import { handleRoute } from "./router.js";
import { updateHeaderCounts } from "./state/store.js";

const searchForm = document.getElementById("globalSearchForm");
const searchInput = document.getElementById("globalSearchInput");
const catSelect = document.getElementById("globalCatSelect");

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const params = new URLSearchParams();
  const q = searchInput.value.trim();
  const cat = catSelect.value;
  if (q) params.set("q", q);
  if (cat && cat !== "all") params.set("cat", cat);
  window.location.hash = `#/browse?${params.toString()}`;
});

window.addEventListener("hashchange", handleRoute);
window.addEventListener("DOMContentLoaded", () => {
  updateHeaderCounts();
  handleRoute();
});
