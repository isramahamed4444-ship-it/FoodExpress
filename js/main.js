document.addEventListener("DOMContentLoaded", () => {
  const target = document.getElementById("featuredRestaurants");
  if (target) target.innerHTML = restaurants.slice(0, 7).map(createRestaurantCard).join("");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
function createRestaurantCard(restaurant) {
  const imageMarkup = restaurant.image
    ? `<img src="${restaurant.image}" alt="${restaurant.name}" loading="lazy"><span class="image-tag">${restaurant.tag}</span>`
    : `<div class="photo-pending"><span>📷</span><strong>${restaurant.name}</strong><small>Real photo not yet verified</small></div>`;
  return `<article class="restaurant-card">
    <a class="card-image" href="restaurant-details.html?id=${restaurant.id}">${imageMarkup}</a>
    <div class="restaurant-card-body"><div class="card-title-row"><h3>${restaurant.name}</h3><span class="rating">★ ${restaurant.rating}</span></div>
    <p>${restaurant.description}</p><div class="card-meta"><span>📍 ${restaurant.location}</span><span>◷ ${restaurant.deliveryTime}</span></div>
    <a class="card-link" href="restaurant-details.html?id=${restaurant.id}">View restaurant <span>→</span></a></div>
  </article>`;
}
