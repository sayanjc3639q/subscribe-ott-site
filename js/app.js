const plansGrid = document.getElementById("plansGrid");
const planSelect = document.getElementById("planSelect");
const billBtns = document.querySelectorAll(".bill-btn");
const catBtns = document.querySelectorAll(".cat-btn");
const planSearch = document.getElementById("planSearch");

let activeCycle = "monthly";
let activeCat = "all";

function renderPlans() {
  const query = planSearch.value.trim().toLowerCase();
  plansGrid.innerHTML = "";

  OTT_PLANS.forEach(function (plan) {
    if (activeCat !== "all" && plan.category !== activeCat) return;
    if (query && !plan.name.toLowerCase().includes(query)) return;

    const price = plan.prices[activeCycle];
    const card = document.createElement("div");
    card.className = "plan-card" + (plan.popular ? " popular" : "");

    let featHtml = "";
    plan.features.forEach(function (f) {
      featHtml += "<li>&#10003; " + f + "</li>";
    });

    card.innerHTML =
      "<div>" +
      '<div class="plan-tag">' + (plan.popular ? "Most Popular" : plan.category) + "</div>" +
      "<h3>" + plan.name + "</h3>" +
      '<div class="plan-price">Rs. ' + price + "</div>" +
      '<ul class="plan-features">' + featHtml + "</ul>" +
      "</div>" +
      '<button class="btn primary" onclick="choosePlan(\x27' + plan.id + '\x27)">Subscribe</button>';

    plansGrid.appendChild(card);
  });
}

renderPlans();

billBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    billBtns.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    activeCycle = btn.getAttribute("data-cycle");
    renderPlans();
  });
});

catBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    catBtns.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    activeCat = btn.getAttribute("data-cat");
    renderPlans();
  });
});

planSearch.addEventListener("input", renderPlans);

function populateSelect() {
  planSelect.innerHTML = "";
  OTT_PLANS.forEach(function (p) {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.innerText = p.name;
    planSelect.appendChild(opt);
  });
}

function choosePlan(planId) {
  planSelect.value = planId;
  updatePricePreview();
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

populateSelect();
