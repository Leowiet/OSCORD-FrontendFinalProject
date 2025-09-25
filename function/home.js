const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "$79.99",
    image: "../images/headphone.jpeg",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "$199.99",
    image: "../images/watch.jpeg",
  },
  {
    id: 3,
    name: "Laptop Bag",
    price: "$49.99",
    image: "../images/bag.jpeg",
  },
  {
    id: 4,
    name: "Coffee Mug",
    price: "$15.99",
    image: "../images/mug.jpg",
  },
  {
    id: 5,
    name: "Desk Lamp",
    price: "$35.99",
    image: "../images/lamp.jpeg",
  },
  {
    id: 6,
    name: "Phone Case",
    price: "$24.99",
    image: "../images/phonecase.jpeg",
  },
];

// Cart array to store items
let cart = [];

// Load products when page loads
document.addEventListener("DOMContentLoaded", function () {
  loadProducts();
  updateCartCount();
});

// Function to load products
function loadProducts() {
  const container = document.getElementById("productContainer");
  let html = "";

  products.forEach((product) => {
    html += `
                    <div class="col-lg-4 col-md-6 col-sm-12">
                        <div class="product-card">
                            <img src="${product.image}" alt="${product.name}" class="product-image">
                            <div class="product-info">
                                <div class="product-title">${product.name}</div>
                                <div class="product-price">${product.price}</div>
                                <button class="btn-add-cart" onclick="addToCart(${product.id})">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                `;
  });

  container.innerHTML = html;
}

// Function to add item to cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (product) {
    // Check if item already exists in cart
    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    updateCartCount();
    showPopup();

    // Save cart
    localStorage.setItem("cart", JSON.stringify(cart));
  }
}

// update cart count
function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
}

// show popup
function showPopup() {
  document.getElementById("popupOverlay").classList.add("show");
  document.getElementById("alertPopup").classList.add("show");
}

// close popup
function closePopup() {
  document.getElementById("popupOverlay").classList.remove("show");
  document.getElementById("alertPopup").classList.remove("show");
}

// go to cart page
function goToCart() {
  window.location.href = "cart.html";
}

// scroll to products
function scrollToProducts() {
  document.getElementById("products").scrollIntoView({
    behavior: "smooth",
  });
}

// close popup when clicking overlay
document.getElementById("popupOverlay").addEventListener("click", closePopup);
