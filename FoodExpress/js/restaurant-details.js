document.addEventListener("DOMContentLoaded", () => {
  const restaurantId = Number(new URLSearchParams(window.location.search).get("id"));
  const restaurant = restaurants.find(item => item.id === restaurantId);
  const detailsContainer = document.getElementById("restaurantDetails");
  const menuContainer = document.getElementById("restaurantMenu");
  const filtersContainer = document.getElementById("menuFilters");

  if (!restaurant) {
    detailsContainer.innerHTML = `<div class="empty-state"><h2>Restaurant not found</h2><p>Please return to the restaurant list.</p><a class="btn btn-primary" href="restaurants.html">Browse restaurants</a></div>`;
    menuContainer.innerHTML = "";
    return;
  }
  document.title = `${restaurant.name} | FoodExpress`;
  const heroImage = restaurant.image
    ? `<img src="${restaurant.image}" alt="${restaurant.name}" loading="lazy">`
    : `<div class="detail-photo-pending"><span>📷</span><strong>${restaurant.name}</strong><p>We haven't found a verified public photo for this restaurant yet.</p></div>`;
  detailsContainer.innerHTML = `<div class="detail-hero">
    ${heroImage}
    <div class="detail-copy"><span class="eyebrow">${restaurant.category} · ${restaurant.tag}</span><h1>${restaurant.name}</h1>
    <p>${restaurant.description}</p>${restaurant.photoSource ? `<p class="photo-source"><a href="${restaurant.photoSource}" target="_blank" rel="noopener">View photo source ↗</a></p>` : ""}<div class="detail-meta"><span>📍 ${restaurant.location}</span><span>★ ${restaurant.rating}</span><span>◷ ${restaurant.deliveryTime}</span></div>
    <p class="delivery-fee">Demo delivery fee: <strong>$${restaurant.deliveryFee.toFixed(2)}</strong></p></div></div>`;
  const menuItems = products.filter(product => product.restaurantId === restaurant.id);
  const categories = ["All", ...new Set(menuItems.map(item => item.category))];
  let activeCategory = "All";
  filtersContainer.innerHTML = categories.map(category => `<button class="filter-btn ${category === "All" ? "active" : ""}" data-menu-category="${category}">${category}</button>`).join("");
  function renderMenu() {
    const visible = activeCategory === "All" ? menuItems : menuItems.filter(item => item.category === activeCategory);
    menuContainer.innerHTML = visible.map(product => `<article class="food-card">
      <img src="${product.image}" alt="${product.name}" loading="lazy"><div class="food-info"><span class="food-category">${product.category}</span><h3>${product.name}</h3><p>${product.description}</p>
      <div class="food-bottom"><strong>$${product.price.toFixed(2)}</strong><button class="btn btn-primary btn-small" onclick="addToCart(${product.id})">Add to cart +</button></div></div></article>`).join("");
  }
  filtersContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-menu-category]");
    if (!button) return;
    activeCategory = button.dataset.menuCategory;
    filtersContainer.querySelectorAll("button").forEach(btn => btn.classList.toggle("active", btn === button));
    renderMenu();
  });
  renderMenu();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
