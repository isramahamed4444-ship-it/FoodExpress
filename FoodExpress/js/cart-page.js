document.addEventListener("DOMContentLoaded", renderCartPage);
function renderCartPage() {
  const container = document.getElementById("cartContent");
  const cart = getCart();
  if (!cart.length) {
    container.innerHTML = `<div class="empty-state cart-empty"><div>🛍️</div><h2>Your cart is empty</h2><p>Looks like you haven't added anything yet.</p><a class="btn btn-primary" href="restaurants.html">Explore restaurants</a></div>`;
    return;
  }
  const rows = cart.map(entry => {
    const product = products.find(item => item.id === entry.id);
    if (!product) return "";
    const restaurant = restaurants.find(item => item.id === product.restaurantId);
    return `<article class="cart-item"><img src="${product.image}" alt="${product.name}"><div class="cart-item-info"><h3>${product.name}</h3><p>${restaurant ? restaurant.name : ""}</p><strong>$${product.price.toFixed(2)}</strong></div>
      <div class="quantity-control"><button aria-label="Decrease quantity" onclick="changeQuantity(${product.id}, -1)">−</button><span>${entry.quantity}</span><button aria-label="Increase quantity" onclick="changeQuantity(${product.id}, 1)">+</button></div>
      <button class="remove-btn" onclick="removeFromCart(${product.id})">Remove</button></article>`;
  }).join("");
  const subtotal = cart.reduce((sum, entry) => { const p = products.find(item => item.id === entry.id); return sum + (p ? p.price * entry.quantity : 0); }, 0);
  container.innerHTML = `<div class="cart-layout"><div class="cart-list">${rows}</div><aside class="order-summary"><h2>Order summary</h2><div><span>Subtotal</span><strong>$${subtotal.toFixed(2)}</strong></div><div><span>Delivery</span><strong>Calculated by restaurant</strong></div><div class="summary-total"><span>Total</span><strong>$${subtotal.toFixed(2)}</strong></div><button class="btn btn-primary checkout-btn" onclick="alert('This is a portfolio demo. Online checkout is not connected yet.')">Continue to checkout</button><a class="continue-link" href="restaurants.html">← Continue shopping</a></aside></div>`;
}
