
// =================================
// LOOPBERRY CROCHET - PRODUCT STORE
// =================================

const products = [
  {
    id: 1,
    name: "Sunflower Keychain",
    category: "Keychains",
    price: 149,
    description: "A little sunshine for your everyday.",
    image: "https://dukaan.b-cdn.net/1000x1000/webp/media/c27a06fe-6eda-4f64-9967-c3b401c8debf.png"
  },
  {
    id: 2,
    name: "Pastel Heart Keychain",
    category: "Keychains",
    price: 129,
    description: "Cute handmade crochet hearts.",
    image: "https://i.etsystatic.com/66815874/r/il/0063ee/8302846053/il_fullxfull.8302846053_bgla.jpg"
  },
  {
    id: 3,
    name: "Forever Flower Bouquet",
    category: "Bouquets",
    price: 899,
    description: "Beautiful flowers that never fade.",
    image: "https://static-assets-prod.fnp.com/images/pr/m/v20251028173901/elegant-rose-and-daisy-crochet-bouquet.jpg"
  },
  {
    id: 4,
    name: "Pastel Garden Bouquet",
    category: "Bouquets",
    price: 1099,
    description: "A dreamy collection of crochet blooms.",
    image: "https://arttales.in/cdn/shop/articles/Why_Handmade_Personalized_Crochet_Flower_Bouquets_Are_the_Hottest_Gifting_Trend_in_India_751b7542-6f51-4b01-8b6a-c10068e7a594.jpg?v=1746810950&width=750"
  },
  {
    id: 5,
    name: "Little Love Gift Hamper",
    category: "Hampers",
    price: 799,
    description: "A basket full of handmade happiness.",
    image: "https://litlmeu.com/cdn/shop/articles/Handmade_crochet_gift_hampers_with_crochet_toys_771ade4a-24c2-482c-8bed-a972a0b491f0.png?v=1780401304"
  },
  {
    id: 6,
    name: "Sunshine Gift Basket",
    category: "Hampers",
    price: 999,
    description: "A thoughtful gift for someone special.",
    image: "https://cdn.shopaccino.com/guljaipur/products/dsc07839-588956113490962_m.jpg?v=706"
  }
];

// Change this to your own WhatsApp number.
// Include country code, without + or spaces.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("loopberryCart")) || [];
  if (!Array.isArray(cart)) cart = [];
} catch {
  cart = [];
}

// DISPLAY PRODUCTS

function displayProducts(category = "All") {
  const grid = document.getElementById("product-grid");

  const filtered = category === "All"
    ? products
    : products.filter(product => product.category === category);

  grid.innerHTML = filtered.map(product => `
    <div class="product-card">

      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
        onerror="this.src='https://placehold.co/500x500/f8e9e7/a65e70?text=Loopberry+Crochet'"
      >

      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>

        <div class="price">
          ₹${product.price.toLocaleString("en-IN")}
        </div>

        <button
          class="add-btn"
          onclick="addToCart(${product.id})">
          + Add to Cart
        </button>
      </div>

    </div>
  `).join("");
}

// FILTER PRODUCTS

function filterProducts(category, button) {
  document.querySelectorAll(".filter").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
  displayProducts(category);
}

// SAVE CART

function saveCart() {
  localStorage.setItem("loopberryCart", JSON.stringify(cart));
}

// ADD TO CART

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: id,
      quantity: 1
    });
  }

  saveCart();
  updateCart();

  // Automatically open cart
  document.getElementById("cart-panel").classList.add("open");
  document.getElementById("cart-overlay").classList.add("show");
}

// UPDATE CART

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cart-count").textContent = count;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p style="text-align:center;padding:40px 10px;color:#987e78">
        Your cart is waiting for some handmade love ♡
      </p>
    `;

    document.getElementById("cart-total").textContent = "₹0";
    return;
  }

  let total = 0;

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return "";

    total += product.price * item.quantity;

    return `
      <div class="cart-item">

        <img src="${product.image}" alt="${product.name}">

        <div class="cart-item-info">
          <h4>${product.name}</h4>
          <p>₹${product.price.toLocaleString("en-IN")}</p>

          <div class="qty-controls">

            <button onclick="changeQuantity(${product.id}, -1)">
              −
            </button>

            <span>${item.quantity}</span>

            <button onclick="changeQuantity(${product.id}, 1)">
              +
            </button>

            <button
              class="remove-btn"
              onclick="removeFromCart(${product.id})">
              Remove
            </button>

          </div>
        </div>

      </div>
    `;
  }).join("");

  document.getElementById("cart-total").textContent =
    "₹" + total.toLocaleString("en-IN");
}

// CHANGE QUANTITY

function changeQuantity(id, change) {
  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== id);
  }

  saveCart();
  updateCart();
}

// REMOVE PRODUCT

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);

  saveCart();
  updateCart();
}

// OPEN / CLOSE CART

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("open");
  document.getElementById("cart-overlay").classList.toggle("show");
}

// WHATSAPP CHECKOUT

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty! Add some cute products first ♡");
    return;
  }

  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER) ||
      WHATSAPP_NUMBER.includes("X")) {
    alert("Please add your real WhatsApp number in script.js first.");
    return;
  }

  let message = "🌷 Hello Loopberry Crochet!\n";
  message += "I would like to place an order:\n\n";

  let total = 0;

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return;

    const subtotal = product.price * item.quantity;
    total += subtotal;

    message += `🧶 ${product.name}\n`;
    message += `Quantity: ${item.quantity}\n`;
    message += `Price: ₹${subtotal}\n\n`;
  });

  message += `Total: ₹${total}\n\n`;
  message += "Please let me know the delivery details. Thank you! ♡";

  const url =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}

// INITIALISE WEBSITE

displayProducts();
updateCart();

