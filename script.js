const products = [
  {
    id: 1,
    name: "ProBook Air 15",
    category: "laptop",
    categoryLabel: "Noutbuk",
    price: 980,
    desc: "16GB RAM, 512GB NVMe SSD, yengil alyuminiy korpus — kod yozish va ofis uchun."
  },
  {
    id: 2,
    name: "KeyChron Mech TKL",
    category: "peripheral",
    categoryLabel: "Aksessuar",
    price: 115,
    desc: "Hot-swap mexanik klaviatura, simsiz va kabel orqali ulanish, yumshoq switchlar."
  },
  {
    id: 3,
    name: "NVMe Gen4 1TB SSD",
    category: "storage",
    categoryLabel: "Xotira",
    price: 89,
    desc: "7000 MB/s gacha o‘qish tezligi — tizim va katta loyihalar uchun."
  },
  {
    id: 4,
    name: "Precision Wireless Mouse",
    category: "peripheral",
    categoryLabel: "Aksessuar",
    price: 65,
    desc: "Ergonomik shakl, 4000 DPI sensor va uzoq muddat ishlaydigan akkumulyator."
  },
  {
    id: 5,
    name: "CreatorStation 16 Pro",
    category: "laptop",
    categoryLabel: "Noutbuk",
    price: 1650,
    desc: "32GB RAM, 1TB SSD, yuqori aniqlikdagi ekran — dizayn va og‘ir yuklamalar uchun."
  },
  {
    id: 6,
    name: "DDR5 32GB Kit (2x16GB)",
    category: "storage",
    categoryLabel: "Xotira",
    price: 125,
    desc: "6000MHz tezkor operativ xotira — ko‘p vazifali ishlash uchun."
  }
];

let activeCategory = "all";
let searchQuery = "";
const cart = new Map();

const productsGrid = document.getElementById("productsGrid");
const categoryFilters = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartModal = document.getElementById("cartModal");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const orderMessage = document.getElementById("orderMessage");

function renderProducts() {
  const filtered = products.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productsGrid.innerHTML = `<p style="color:#94a3b8;">Mos mahsulot topilmadi.</p>`;
    return;
  }

  productsGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card">
        <div>
          <span class="product-tag">${product.categoryLabel}</span>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.desc}</p>
        </div>
        <div class="product-bottom">
          <span class="product-price">$${product.price}</span>
          <button type="button" class="add-btn" onclick="addToCart(${product.id})">
            Savatga
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.get(productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.set(productId, { ...product, qty: 1 });
  }
  orderMessage.textContent = "";
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.get(productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart.delete(productId);
  }
  updateCartUI();
}

function updateCartUI() {
  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach((item) => {
    totalItems += item.qty;
    totalPrice += item.price * item.qty;
  });

  cartCount.textContent = totalItems;
  cartTotal.textContent = `$${totalPrice}`;

  if (cart.size === 0) {
    cartItemsContainer.innerHTML = `<p style="color:#94a3b8;">Savat hozircha bo‘sh.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = Array.from(cart.values())
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-sub">$${item.price} × ${item.qty}</div>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

categoryFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;

  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.category;
  renderProducts();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderProducts();
});

openCartBtn.addEventListener("click", () => {
  cartModal.classList.add("open");
  cartModal.setAttribute("aria-hidden", "false");
});

closeCartBtn.addEventListener("click", () => {
  cartModal.classList.remove("open");
  cartModal.setAttribute("aria-hidden", "true");
});

cartModal.addEventListener("click", (e) => {
  if (e.target === cartModal) {
    cartModal.classList.remove("open");
    cartModal.setAttribute("aria-hidden", "true");
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.size === 0) {
    orderMessage.style.color = "#f87171";
    orderMessage.textContent = "Avval savatga mahsulot qo‘shing.";
    return;
  }

  cart.clear();
  updateCartUI();
  orderMessage.style.color = "#22c55e";
  orderMessage.textContent = "Buyurtmangiz qabul qilindi! Tez orada bog‘lanamiz.";
});

renderProducts();
updateCartUI();