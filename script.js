// State of the shopping app
let cart = [];
const FREE_SHIPPING_THRESHOLD = 500;

function toggleCart() {
  document.body.classList.toggle('cart-open');
}

function addToCart(name, price) {
  // Check if item already exists
  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCartUI();
  
  // Instantly pop open the cart to give sensory satisfaction
  if(!document.body.classList.contains('cart-open')) {
    toggleCart();
  }
}

function updateCartUI() {
  const itemsContainer = document.getElementById('cartItemsList');
  const cartCountElement = document.getElementById('cartCount');
  const subtotalElement = document.getElementById('cartSubtotal');
  const progressFill = document.getElementById('progressBar');
  const shippingText = document.getElementById('shipping-text');

  // Count total units
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCountElement.innerText = totalItems;

  if (cart.length === 0) {
    itemsContainer.innerHTML = '<p class="empty-msg">Your cart is currently empty.</p>';
    subtotalElement.innerText = "$0.00";
    progressFill.style.width = "0%";
    shippingText.innerHTML = "Add premium outerwear to unlock **Free Shipping**.";
    return;
  }

  // Generate dynamic item HTML layout
  itemsContainer.innerHTML = cart.map(item => `
    <div class="added-item">
      <div>
        <h4>${item.name}</h4>
        <small style="color: #c5a880;">$${item.price} x ${item.qty}</small>
      </div>
      <strong style="color: #fff">$${item.price * item.qty}</strong>
    </div>
  `).join('');

  // Calculate global totals
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  subtotalElement.innerText = `$${subtotal.toFixed(2)}`;

  // Handle Free Shipping Progress Bar Animations
  const progressPercentage = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  progressFill.style.width = `${progressPercentage}%`;

  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    shippingText.innerHTML = "✨ High-profile status unlocked: **You get Free Premium Shipping!**";
  } else {
    const missingAmount = FREE_SHIPPING_THRESHOLD - subtotal;
    shippingText.innerHTML = `You are only <strong>$${missingAmount.toFixed(2)}</strong> away from Free Premium Shipping.`;
  }
}