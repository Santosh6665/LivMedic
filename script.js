let activeFilter = "All";
const grid = document.querySelector("#product-grid");
const search = document.querySelector("#product-search");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#no-results");
const tickerTrack = document.querySelector("#product-ticker-track");

function renderProductTicker() {
  const items = productCatalog.map(product =>
    `<a class="ticker-item" href="product.html?id=${product.id}">${product.name}</a>`
  ).join("");
  tickerTrack.innerHTML = `<div class="ticker-group">${items}</div><div class="ticker-group" aria-hidden="true">${productCatalog.map(product =>
    `<a class="ticker-item" href="product.html?id=${product.id}" tabindex="-1">${product.name}</a>`
  ).join("")}</div>`;
}

function renderProducts() {
  const query = search.value.trim().toLowerCase();
  const filtered = productCatalog.filter(product =>
    (activeFilter === "All" || product.category === activeFilter) &&
    (!query || product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query))
  );
  grid.innerHTML = filtered.map(product => {
    const subject = encodeURIComponent(`Product enquiry: ${product.name}`);
    return `<article class="product-card"><a class="product-card-link" href="product.html?id=${product.id}" aria-label="View ${product.name} details"><div class="product-picture">${productImage(product)}</div><div class="product-top"><span class="product-category">${product.category}</span><span class="product-symbol" aria-hidden="true">${product.symbol}</span></div><h3>${product.name}</h3><div class="product-bottom"><span class="product-label">View product details</span><span class="product-enquire">Explore &#8599;</span></div></a><a class="quick-enquire" href="mailto:Services@livmedic.in?subject=${subject}" aria-label="Enquire about ${product.name}">Quick enquiry</a></article>`;
  }).join("");
  count.textContent = `${filtered.length} ${filtered.length === 1 ? "essential" : "essentials"}`;
  empty.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

document.querySelectorAll(".filter-chip").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
    renderProducts();
  });
});
document.querySelectorAll("[data-category]").forEach(link => {
  link.addEventListener("click", () => {
    search.value = "";
    document.querySelector(`.filter-chip[data-filter="${link.dataset.category}"]`)?.click();
  });
});
search.addEventListener("input", renderProducts);
document.querySelector(".reset-filter").addEventListener("click", () => {
  activeFilter = "All";
  search.value = "";
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "All"));
  renderProducts();
});
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
renderProductTicker();

const viewLinks = [...document.querySelectorAll(".main-nav [data-view-target]")];
const validViews = new Set(["home", "products", "services", "coverage"]);
function syncSectionView() {
  const requested = location.hash.slice(1);
  const view = validViews.has(requested) ? requested : "home";
  document.body.dataset.view = view;
  viewLinks.forEach(link => {
    const active = link.dataset.viewTarget === view;
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}
viewLinks.forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  syncSectionView();
}));
window.addEventListener("hashchange", syncSectionView);
syncSectionView();
