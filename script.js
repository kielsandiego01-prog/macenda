// Badminton Product Catalog with Real Photography
const products = [
  {
    id: 1,
    name: "Astrox 99 Pro Carbon Racket",
    category: "Rackets",
    price: 6850,
    desc: "Head-heavy graphite frame engineered for steep, explosive smashes.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL8WwnxICF--TP3UG_h8LLIUYA19NtUBqNibsliHNPJA&s=10auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Nanoflare Speed Light Racket",
    category: "Rackets",
    price: 5400,
    desc: "Ultra-lightweight aerodynamic frame for rapid net drives and defense.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU2l-z5E44OkGejnXCBn0BMNMvMmdahlYeISIXb-aK4Q&sauto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Aerosensa 50 Goose Feather Shuttles (12 pcs)",
    category: "Shuttlecocks",
    price: 1650,
    desc: "Tournament-grade natural goose feather shuttlecocks with solid cork base.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIHE9uYEFU9ABWJmk9WGaECaRUMeQ-SG2aDnO4umk8Qw&sauto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Mavis 350 Nylon Shuttlecock Tube (6 pcs)",
    category: "Shuttlecocks",
    price: 680,
    desc: "High-durability nylon skirt with consistent flight trajectory for training.",
    image:
      "https://images.unsplash.com/photo-1599474924187-334a4ae5bd3c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Power Cushion Pro Court Shoes",
    category: "Footwear",
    price: 4200,
    desc: "Non-marking gum rubber sole with lateral stability and shock absorption.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Pro Tournament 6-Racket Thermo Bag",
    category: "Bags & Grips",
    price: 2350,
    desc: "Thermal-lined compartment protects string tension with dedicated shoe pocket.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
  },
];

// State
let cart = []; // Array of { id, name, price, image, qty }
let selectedQuantities = {}; // Tracks +/- selection on product cards before adding

// Initialize default selector quantities to 1
products.forEach((p) => (selectedQuantities[p.id] = 1));

// DOM Elements
const welcomeScreen = document.getElementById("welcome-screen");
const mainSite = document.getElementById("main-site");
const enterBtn = document.getElementById("enter-btn");
const productGrid = document.getElementById("product-grid");
const shopView = document.getElementById("shop-view");
const cartView = document.getElementById("cart-view");
const navShop = document.getElementById("nav-shop");
const navCart = document.getElementById("nav-cart");

// Welcome Screen Transition
enterBtn.addEventListener("click", () => {
  welcomeScreen.classList.add("hidden");
  mainSite.classList.remove("hidden");
  renderProducts();
});

// Switch Between Shop View and Separate Cart Area View
function switchView(view) {
  if (view === "cart") {
    shopView.classList.add("hidden");
    cartView.classList.remove("hidden");
    navShop.classList.remove("active");
    navCart.classList.add("active");
    renderCartArea();
  } else {
    cartView.classList.add("hidden");
    shopView.classList.remove("hidden");
    navCart.classList.remove("active");
    navShop.classList.add("active");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Render Catalog Cards
function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product) => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-price">₱${product.price.toLocaleString()}</div>
                <div class="card-actions">
                    <div class="qty-control">
                        <button class="qty-btn" onclick="changeCardQty(${product.id}, -1)">−</button>
                        <span id="card-qty-${product.id}" class="qty-value">${selectedQuantities[product.id]}</span>
                        <button class="qty-btn" onclick="changeCardQty(${product.id}, 1)">+</button>
                    </div>
                    <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

// Adjust Quantity on Product Card (+ / -)
function changeCardQty(productId, delta) {
  const current = selectedQuantities[productId] || 1;
  const updated = Math.max(1, current + delta);
  selectedQuantities[productId] = updated;
  document.getElementById(`card-qty-${productId}`).textContent = updated;
}

// Add Item to Cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const qtyToAdd = selectedQuantities[productId] || 1;

  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.qty += qtyToAdd;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: qtyToAdd,
    });
  }

  // Reset card selector back to 1
  selectedQuantities[productId] = 1;
  document.getElementById(`card-qty-${productId}`).textContent = 1;

  updateCartBadge();
  showToast(`Added ${qtyToAdd} × ${product.name} to cart!`);
}

// Update Cart Badge Count in Navbar
function updateCartBadge() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = totalCount;
}

// Render Separate Add to Cart Area
function renderCartArea() {
  const container = document.getElementById("cart-items-container");
  const summaryItemsEl = document.getElementById("summary-total-items");
  const summaryPriceEl = document.getElementById("summary-total-price");

  if (cart.length === 0) {
    container.innerHTML = `
            <div class="empty-cart-box">
                <h3>Your Add to Cart Area is Empty</h3>
                <p style="color: #64748b; margin: 10px 0 20px;">Browse our badminton rackets, shuttlecocks, and shoes to start your order.</p>
                <button class="primary-btn" onclick="switchView('shop')">Browse Badminton Gear</button>
            </div>
        `;
    summaryItemsEl.textContent = "0";
    summaryPriceEl.textContent = "₱0.00";
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item-row">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>₱${item.price.toLocaleString()} each</p>
            </div>
            <div class="qty-control">
                <button class="qty-btn" onclick="updateCartItemQty(${item.id}, -1)">−</button>
                <span class="qty-value">${item.qty}</span>
                <button class="qty-btn" onclick="updateCartItemQty(${item.id}, 1)">+</button>
            </div>
            <div style="font-weight: 800; min-width: 90px; text-align: right;">
                ₱${(item.price * item.qty).toLocaleString()}
            </div>
            <button class="remove-btn" onclick="removeCartItem(${item.id})">Remove</button>
        </div>
    `,
    )
    .join("");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = 120;

  summaryItemsEl.textContent = totalQty;
  summaryPriceEl.textContent = `₱${(subtotal + shipping).toLocaleString()}.00`;
}

// Add or Subtract Quantity Inside Cart Area
function updateCartItemQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }

  updateCartBadge();
  renderCartArea();
}

// Remove Item Completely
function removeCartItem(productId) {
  cart = cart.filter((i) => i.id !== productId);
  updateCartBadge();
  renderCartArea();
}

// Handle Order Checkout
document.getElementById("checkout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    alert(
      "Please add at least one badminton item to your cart before placing an order.",
    );
    return;
  }

  const name = document.getElementById("cust-name").value;
  alert(
    `Thank you, ${name}! Your order at Ezie's Smash Hub has been placed.\n\nFor inquiries, reach us at EZIsmash@gmail.com or 09223346767.`,
  );

  cart = [];
  updateCartBadge();
  e.target.reset();
  renderCartArea();
});

// Toast Notification Helper
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2500);
}
