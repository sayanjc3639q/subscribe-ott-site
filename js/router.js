import { renderHomeView } from "./views/homeView.js";
import { renderBrowseView } from "./views/browseView.js";
import { renderDetailView } from "./views/detailView.js";
import { renderCartView } from "./views/cartView.js";
import { renderWatchlistView } from "./views/watchlistView.js";
import { renderSupportView } from "./views/supportView.js";
import { renderTermsView } from "./views/termsView.js";

export function handleRoute() {
  const appView = document.getElementById("appView");
  const rawHash = window.location.hash || "#/";
  const [pathPart, queryPart] = rawHash.slice(1).split("?");
  const path = pathPart || "/";
  const params = new URLSearchParams(queryPart || "");

  updateActiveNav(path, params);

  if (path === "/" || path === "") {
    renderHomeView(appView);
  } else if (path === "/browse") {
    renderBrowseView(appView, params);
  } else if (path.startsWith("/item/")) {
    const id = path.replace("/item/", "");
    renderDetailView(appView, id);
  } else if (path === "/cart") {
    renderCartView(appView);
  } else if (path === "/watchlist") {
    renderWatchlistView(appView);
  } else if (path === "/support") {
    renderSupportView(appView);
  } else if (path === "/terms") {
    renderTermsView(appView);
  } else {
    renderHomeView(appView);
  }

  window.scrollTo(0, 0);
}

function updateActiveNav(path, params) {
  const links = document.querySelectorAll(".cat-nav a");
  const cat = params.get("cat");
  links.forEach((link) => {
    const route = link.getAttribute("data-route");
    const isActive =
      (path === "/" && route === "/") ||
      (path === "/browse" && cat && route === cat) ||
      (path === route);
    link.classList.toggle("active", Boolean(isActive));
  });
}
