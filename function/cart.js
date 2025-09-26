let cart = JSON.parse(localStorage.getItem("cart")) || [];

////load cart when page loads
document.addEventListener("DOMContentLoaded", function () {
  loadCart();
});

////cart items
function loadCart() {
  const cartItems = document.getElementById("cartItems");
  const cartSummary = document.getElementById("cartSummary");
  const emptyCart = document.getElementById("emptyCart");
  const cartContent = document.getElementById("cartContent");

  if (cart.length === 0) {
    cartContent.style.display = "none";
    emptyCart.style.display = "block";
    return;
  }

  cartContent.style.display = "block";
  emptyCart.style.display = "none";

  let html = "";

  cart.forEach((item) => {
    html += `
            <div class="cart-item" id="item-${item.id}">
                <img src="${item.image}" alt="${item.name}" class="item-image">
                <div class="item-details">
                    <div class="item-name">${item.name}</div>
                    <div class="item-price">${item.price}</div>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">
                        <i class="fas fa-minus"> - </i>
                    </button>
                    <span class="quantity-display" id="quantity-${item.id}">${item.quantity}</span>
                    <button class="quantity-btn" onclick="increaseQuantity(${item.id})">
                        <i class="fas fa-plus"> + </i>
                    </button>
                </div>
                <button class="remove-btn" onclick="removeItem(${item.id})">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        `;
  });

  cartItems.innerHTML = html;
  updateCartSummary();
}

////increase quantity
function increaseQuantity(itemId) {
  const item = cart.find((item) => item.id === itemId);
  if (item) {
    item.quantity += 1;
    document.getElementById(`quantity-${itemId}`).textContent = item.quantity;
    updateCartSummary();
    saveCart();
  }
}

////decrease quantity
function decreaseQuantity(itemId) {
  const item = cart.find((item) => item.id === itemId);
  if (item && item.quantity > 1) {
    item.quantity -= 1;
    document.getElementById(`quantity-${itemId}`).textContent = item.quantity;
    updateCartSummary();
    saveCart();
  }
}

////remove item
function removeItem(itemId) {
  cart = cart.filter((item) => item.id !== itemId);
  saveCart();
  loadCart(); // Reload the cart
}

//// Function to update cart summary
function updateCartSummary() {
  let subtotal = 0;

  cart.forEach((item) => {
    const price = parseFloat(item.price.replace("$", ""));
    subtotal += price * item.quantity;
  });

  document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("total").textContent = `$${subtotal.toFixed(2)}`;
}

////save cart
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

////confirm order
function confirmOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  ////hide cart content and show success message
  document.getElementById("cartContent").style.display = "none";
  document.getElementById("orderSuccess").style.display = "block";

  ////Clear cart
  cart = [];
  saveCart();
}
