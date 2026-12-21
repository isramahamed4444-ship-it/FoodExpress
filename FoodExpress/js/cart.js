// Shared cart functions used by all pages.
function getCart() {
  try { return JSON.parse(localStorage.getItem("foodExpressCart")) || []; }
  catch (error) { return []; }
}
function saveCart(cart) {
  localStorage.setItem("foodExpressCart", JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const count = getCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll("#cartCount").forEach(el => el.textContent = count);
}
function addToCart(productId) {
  const product = products.find(item => item.id === Number(productId));
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({ id: product.id, quantity: 1 });
  saveCart(cart);
  showToast(`${product.name} added to your cart`);
}
function changeQuantity(productId, amount) {
  const cart = getCart();
  const item = cart.find(entry => entry.id === Number(productId));
  if (!item) return;
  item.quantity += amount;
  saveCart(cart.filter(entry => entry.quantity > 0));
  if (typeof renderCartPage === "function") renderCartPage();
}
function removeFromCart(productId) {
  saveCart(getCart().filter(item => item.id !== Number(productId)));
  if (typeof renderCartPage === "function") renderCartPage();
}
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.foodExpressToastTimer);
  window.foodExpressToastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
document.addEventListener("DOMContentLoaded", updateCartCount);
