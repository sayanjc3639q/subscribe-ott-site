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
      '<div class="plan-price">Rs. ' + price + (activeCycle === "yearly" ? ' <span style="font-size:12px;color:#4ade80;">Save 20%</span>' : "") + "</div>" +
      '<ul class="plan-features">' + featHtml + "</ul>" +
      "</div>" +
      '<button class="btn primary" onclick="choosePlan(\x27' + plan.id + '\x27)">Subscribe</button>';

    plansGrid.appendChild(card);
  });
  if (plansGrid.children.length === 0) {
    plansGrid.innerHTML = '<p style="color:var(--muted);">No matching plans found.</p>';
  }
}

renderPlans();

billBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    billBtns.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    activeCycle = btn.getAttribute("data-cycle");
    renderPlans();
    updatePricePreview();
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
  showToast("Plan selected!");
  updatePricePreview();
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

populateSelect();

const promoInput = document.getElementById("promoInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const pricePreview = document.getElementById("pricePreview");

let discountPct = 0;

function getSelectedPlan() {
  return OTT_PLANS.find(function (p) { return p.id === planSelect.value; }) || OTT_PLANS[0];
}

function getFinalPrice() {
  const plan = getSelectedPlan();
  const base = plan.prices[activeCycle];
  return Math.round(base * (1 - discountPct / 100));
}

function updatePricePreview() {
  const plan = getSelectedPlan();
  const finalPrice = getFinalPrice();
  pricePreview.innerText =
    "Selected: " + plan.name + " (" + activeCycle + ") — Rs. " + finalPrice +
    (discountPct > 0 ? " (" + discountPct + "% OFF applied)" : "");
}

applyPromoBtn.addEventListener("click", function () {
  const code = promoInput.value.trim().toUpperCase();
  if (code === "WELCOME10") {
    discountPct = 10;
    showToast("WELCOME10 applied (10% OFF)");
  } else {
    discountPct = 0;
    showToast("Invalid promo code");
  }
  updatePricePreview();
});

planSelect.addEventListener("change", updatePricePreview);
updatePricePreview();

const waOrderBtn = document.getElementById("waOrderBtn");
const WA_OWNER = "919830099887";

waOrderBtn.addEventListener("click", function () {
  const name = document.getElementById("custName").value.trim() || "Customer";
  const plan = getSelectedPlan();
  const finalPrice = getFinalPrice();
  const msg =
    "Hi, I am " + name + ". I want to subscribe to " + plan.name +
    " (" + activeCycle + ") for Rs. " + finalPrice + ".";
  window.open("https://wa.me/" + WA_OWNER + "?text=" + encodeURIComponent(msg), "_blank");
});

const orderForm = document.getElementById("orderForm");
const orderStatus = document.getElementById("orderStatus");

orderForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const formData = new FormData(orderForm);
  fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(formData).toString()
  })
    .then(function () {
      orderStatus.innerText = "Order saved! Click Order on WhatsApp for instant activation.";
      orderForm.reset();
    })
    .catch(function () {
      orderStatus.innerText = "Local preview: use Order on WhatsApp to complete.";
    });
});

const faqList = document.getElementById("faqList");

OTT_FAQS.forEach(function (item) {
  const div = document.createElement("div");
  div.className = "faq-item";
  div.innerHTML =
    '<div class="faq-q"><span>' + item.q + "</span><span>+</span></div>" +
    '<div class="faq-a">' + item.a + "</div>";
  div.addEventListener("click", function () {
    div.classList.toggle("open");
  });
  faqList.appendChild(div);
});

const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  toastEl.innerText = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toastEl.classList.add("hidden");
  }, 2600);
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    toastEl.classList.add("hidden");
  }
});

const savedCycle = localStorage.getItem("subscribe_cycle");
if (savedCycle && ["monthly", "quarterly", "yearly"].indexOf(savedCycle) !== -1) {
  activeCycle = savedCycle;
  billBtns.forEach(function (b) {
    b.classList.toggle("active", b.getAttribute("data-cycle") === activeCycle);
  });
  renderPlans();
  updatePricePreview();
}

billBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    localStorage.setItem("subscribe_cycle", activeCycle);
  });
});

// Hamburger menu toggle
const menuToggleBtn = document.getElementById("menuToggleBtn");
const navLinks = document.getElementById("navLinks");

if (menuToggleBtn && navLinks) {
  menuToggleBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    navLinks.classList.toggle("open");
  });

  document.addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
}

// Existing plan phone lookup
const lookupBtn = document.getElementById("lookupBtn");
const lookupPhone = document.getElementById("lookupPhone");
const lookupStatus = document.getElementById("lookupStatus");

if (lookupBtn) {
  lookupBtn.addEventListener("click", function () {
    const phone = lookupPhone.value.trim();
    if (!phone || phone.length < 10) {
      lookupStatus.style.color = "#f87171";
      lookupStatus.innerText = "Please enter a valid 10-digit mobile number.";
      return;
    }
    lookupStatus.style.color = "#4ade80";
    lookupStatus.innerText =
      "Checking order for " + phone + "... Need instant help? Message us on WhatsApp!";
    showToast("Order lookup checked for " + phone);
  });
}
