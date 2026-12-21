document.addEventListener("DOMContentLoaded", () => {
  const restaurantGrid = document.getElementById("restaurantGrid");
  const searchInput = document.getElementById("restaurantSearch");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const restaurantCount = document.getElementById("restaurantCount");
  const noResults = document.getElementById("noResults");
  let selectedCategory = "All";

  function displayRestaurants() {
    const searchText = searchInput.value.trim().toLowerCase();
    const filtered = restaurants.filter(restaurant => {
      const matchesSearch = [restaurant.name, restaurant.category, restaurant.location, restaurant.description].some(value => value.toLowerCase().includes(searchText));
      const matchesCategory = selectedCategory === "All" || restaurant.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
    restaurantCount.textContent = `${filtered.length} restaurant${filtered.length === 1 ? "" : "s"} found`;
    noResults.style.display = filtered.length ? "none" : "block";
    restaurantGrid.innerHTML = filtered.map(createRestaurantCard).join("");
  }
  searchInput.addEventListener("input", displayRestaurants);
  filterButtons.forEach(button => button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    filterButtons.forEach(btn => btn.classList.toggle("active", btn === button));
    displayRestaurants();
  }));
  displayRestaurants();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
