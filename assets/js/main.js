import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
    getFirestore,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const fallbackProducts = [
    { id: "samsung-a06-4-64", name: "Samsung Galaxy A06 4/64GB", category: "Phones", description: "Samsung · 4GB RAM · 64GB storage", price: 126, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a06-4-128", name: "Samsung Galaxy A06 4/128GB", category: "Phones", description: "Samsung · 4GB RAM · 128GB storage", price: 137, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a07s-4-64", name: "Samsung Galaxy A07s 4/64GB", category: "Phones", description: "Samsung · 4GB RAM · 64GB storage", price: 128, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a07-4-64", name: "Samsung Galaxy A07 4/64GB", category: "Phones", description: "Samsung · 4GB RAM · 64GB storage", price: 128, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a07-4-128", name: "Samsung Galaxy A07 4/128GB", category: "Phones", description: "Samsung · 4GB RAM · 128GB storage", price: 147, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a16-4-128", name: "Samsung Galaxy A16 4/128GB", category: "Phones", description: "Samsung · 4GB RAM · 128GB storage", price: 178, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a17-4-128", name: "Samsung Galaxy A17 4/128GB", category: "Phones", description: "Samsung · 4GB RAM · 128GB storage", price: 183, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a18-4-128", name: "Samsung Galaxy A18 4/128GB", category: "Phones", description: "Samsung · 4GB RAM · 128GB storage", price: 210, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a26-6-128", name: "Samsung Galaxy A26 6/128GB", category: "Phones", description: "Samsung · 6GB RAM · 128GB storage", price: 235, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a27-6-128", name: "Samsung Galaxy A27 6/128GB", category: "Phones", description: "Samsung · 6GB RAM · 128GB storage", price: 265, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a36-8-128", name: "Samsung Galaxy A36 8/128GB", category: "Phones", description: "Samsung · 8GB RAM · 128GB storage", price: 270, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a37-8-128", name: "Samsung Galaxy A37 8/128GB", category: "Phones", description: "Samsung · 8GB RAM · 128GB storage", price: 320, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a56-8-128", name: "Samsung Galaxy A56 8/128GB", category: "Phones", description: "Samsung · 8GB RAM · 128GB storage", price: 360, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a56-8-256", name: "Samsung Galaxy A56 8/256GB", category: "Phones", description: "Samsung · 8GB RAM · 256GB storage", price: 385, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a57-8-256", name: "Samsung Galaxy A57 8/256GB", category: "Phones", description: "Samsung · 8GB RAM · 256GB storage", price: 480, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-a57-8-128", name: "Samsung Galaxy A57 8/128GB", category: "Phones", description: "Samsung · 8GB RAM · 128GB storage", price: 400, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-m07-4-64", name: "Samsung Galaxy M07 4/64GB", category: "Phones", description: "Samsung · 4GB RAM · 64GB storage", price: 124, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-m17-4-128", name: "Samsung Galaxy M17 4/128GB", category: "Phones", description: "Samsung · 4GB RAM · 128GB storage", price: 190, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-m17e-4-128", name: "Samsung Galaxy M17e 4/128GB", category: "Phones", description: "Samsung · 4GB RAM · 128GB storage", price: 177, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-m36-6-128", name: "Samsung Galaxy M36 6/128GB", category: "Phones", description: "Samsung · 6GB RAM · 128GB storage", price: 250, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-m47-6-128", name: "Samsung Galaxy M47 6/128GB", category: "Phones", description: "Samsung · 6GB RAM · 128GB storage", price: 285, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-f07-4-64", name: "Samsung Galaxy F07 4/64GB", category: "Phones", description: "Samsung · 4GB RAM · 64GB storage", price: 123, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-f70e-4-128", name: "Samsung Galaxy F70e 4/128GB", category: "Phones", description: "Samsung · 4GB RAM · 128GB storage", price: 165, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-f36-6-128", name: "Samsung Galaxy F36 6/128GB", category: "Phones", description: "Samsung · 6GB RAM · 128GB storage", price: 225, badge: "Samsung", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-tab-a11-4-64", name: "Samsung Galaxy Tab A11 4/64GB", category: "Tablets", description: "Samsung tablet · 4GB RAM · 64GB storage", price: 155, badge: "Samsung", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-tab-a11-8-128", name: "Samsung Galaxy Tab A11 8/128GB", category: "Tablets", description: "Samsung tablet · 8GB RAM · 128GB storage", price: 220, badge: "Samsung", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-tab-a11-plus-6-128", name: "Samsung Galaxy Tab A11 Plus 6/128GB", category: "Tablets", description: "Samsung tablet · 6GB RAM · 128GB storage", price: 250, badge: "Samsung", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-tab-a11-plus-8-256", name: "Samsung Galaxy Tab A11 Plus 8/256GB", category: "Tablets", description: "Samsung tablet · 8GB RAM · 256GB storage", price: 340, badge: "Samsung", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=85" },
    { id: "samsung-zfold8-ultra-12-512", name: "Samsung ZFold8 Ultra 12/512GB", category: "Tablets", description: "Samsung foldable · 12GB RAM · 512GB storage", price: 1900, badge: "Samsung", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=85" },
    { id: "redmi-a5-3-64", name: "Redmi A5 3/64GB", category: "Phones", description: "Redmi · 3GB RAM · 64GB storage", price: 125, badge: "Redmi", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "redmi-a5-4-128", name: "Redmi A5 4/128GB", category: "Phones", description: "Redmi · 4GB RAM · 128GB storage", price: 138, badge: "Redmi", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "redmi-a7-3-64", name: "Redmi A7 3/64GB", category: "Phones", description: "Redmi · 3GB RAM · 64GB storage", price: 115, badge: "Redmi", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "redmi-a7pro-3-64", name: "Redmi A7 Pro 3/64GB", category: "Phones", description: "Redmi · 3GB RAM · 64GB storage", price: 125, badge: "Redmi", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "redmi-a7pro-4-128", name: "Redmi A7 Pro 4/128GB", category: "Phones", description: "Redmi · 4GB RAM · 128GB storage", price: 135, badge: "Redmi", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "redmi-15c-4-128", name: "Redmi 15C 4/128GB", category: "Phones", description: "Redmi · 4GB RAM · 128GB storage", price: 145, badge: "Redmi", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "redmi-15c-8-256", name: "Redmi 15C 8/256GB", category: "Phones", description: "Redmi · 8GB RAM · 256GB storage", price: 180, badge: "Redmi", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "redmi-note-15-8-256", name: "Redmi Note 15 8/256GB", category: "Phones", description: "Redmi · 8GB RAM · 256GB storage", price: 240, badge: "Redmi", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "redmi-note-17-pro-256", name: "Redmi Note 17 Pro 256GB", category: "Phones", description: "Redmi · 256GB storage", price: 340, badge: "Redmi", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "redmi-note-17-pro-max-256", name: "Redmi Note 17 Pro Max 256GB", category: "Phones", description: "Redmi · 256GB storage", price: 445, badge: "Redmi", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "itel-s26-ultra-8-256", name: "Itel S26 Ultra 8/256GB", category: "Phones", description: "Itel · 8GB RAM · 256GB storage", price: 185, badge: "Itel", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "itel-power80-4-128", name: "Itel Power80 4/128GB", category: "Phones", description: "Itel · 4GB RAM · 128GB storage", price: 152, badge: "Itel", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "itel-city200-4-128", name: "Itel City200 4/128GB", category: "Phones", description: "Itel · 4GB RAM · 128GB storage", price: 123, badge: "Itel", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "itel-vista-tab-30-4-128", name: "Itel Vista Tab 30 4/128GB", category: "Tablets", description: "Itel tablet · 4GB RAM · 128GB storage", price: 135, badge: "Itel", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=85" },
    { id: "villaon-v25-2-32", name: "Villaon V25 2/32GB", category: "Phones", description: "Villaon · 2GB RAM · 32GB storage", price: 59, badge: "Villaon", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85" },
    { id: "lenovo-thinkpad-t470s-i5", name: "Lenovo ThinkPad T470s", category: "Laptops", description: "Intel 7th Gen Core i5 · Intel HD Graphics 620 · 8GB RAM · 256GB SSD · 14-inch FHD · Black carbon-fiber body · Windows 11 Pro", price: 260, badge: "Lenovo", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85" },
    { id: "dell-latitude-5400-i5", name: "Dell Latitude 5400", category: "Laptops", description: "Intel 8th Gen Core i5 · Intel UHD Graphics 620 · 8GB RAM · 256GB SSD · 14-inch FHD · Matte black body · Windows 11 Pro", price: 270, badge: "Dell", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85" },
    { id: "hp-elitebook-840-g6-i5", name: "HP EliteBook 840 G6", category: "Laptops", description: "Intel 8th Gen Core i5 · Intel UHD Graphics 620 · 8GB RAM · 256GB SSD · 14-inch FHD · Silver aluminum body · Windows 11 Pro", price: 320, badge: "HP", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85" },
    { id: "hp-elitebook-830-g7-touch-i5", name: "HP EliteBook 830 G7 Touch", category: "Laptops", description: "Intel 10th Gen Core i5 · Intel UHD Graphics · 8GB RAM · 256GB SSD · 13.3-inch touchscreen FHD · Silver aluminum body · Windows 11 Pro", price: 370, badge: "HP", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85" },
    { id: "tempered-glass", name: "Tempered Glass", category: "Accessories", description: "Contact us for availability and pricing.", price: null, image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=700&q=85" },
    { id: "back-lids", name: "Back Lids", category: "Accessories", description: "Contact us for availability and pricing.", price: null, image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=700&q=85" },
    { id: "pouches", name: "Pouches", category: "Accessories", description: "Contact us for availability and pricing.", price: null, image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=700&q=85" },
    { id: "fast-charging-heads", name: "Fast Charging Heads", category: "Accessories", description: "Contact us for availability and pricing.", price: null, image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=700&q=85" },
    { id: "complete-c-type-chargers", name: "Complete C-Type Chargers", category: "Accessories", description: "Contact us for availability and pricing.", price: null, image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=700&q=85" },
    { id: "buku-headphones-earpods", name: "Buku Headphones / Earpods", category: "Accessories", description: "Contact us for availability and pricing.", price: null, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85" },
    { id: "wireless-headphones", name: "Wireless Headphones", category: "Accessories", description: "Contact us for availability and pricing.", price: null, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85" },
    { id: "c-type-earphones", name: "C-Type Earphones", category: "Accessories", description: "Contact us for availability and pricing.", price: null, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85" },
    { id: "s4-bonne-voix-earphones", name: "S4 Bonne Voix Earphones", category: "Accessories", description: "Contact us for availability and pricing.", price: null, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85" },
    { id: "power-bank", name: "Power Bank", category: "Accessories", description: "Contact us for availability and pricing.", price: null, image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=700&q=85" },
    { id: "charging-panel", name: "Charging Panel", category: "Accessories", description: "Contact us for availability and pricing.", price: null, image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=700&q=85" }
];

const state = {
    products: [],
    filter: "All",
    query: "",
    cart: JSON.parse(localStorage.getItem("lds-cart") || "[]"),
    db: null
};

const elements = {
    grid: document.querySelector("#product-grid"),
    count: document.querySelector(".product-count"),
    empty: document.querySelector("#empty-state"),
    cartDrawer: document.querySelector(".cart-drawer"),
    cartItems: document.querySelector(".cart-items"),
    cartCount: document.querySelector(".cart-count"),
    cartTotal: document.querySelector(".cart-total"),
    overlay: document.querySelector(".page-overlay"),
    toast: document.querySelector(".toast")
};

function isFirebaseConfigured() {
    return firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("YOUR_");
}

function initializeFirebase() {
    if (!isFirebaseConfigured()) return null;
    try {
        const app = initializeApp(firebaseConfig);
        return getFirestore(app);
    } catch (error) {
        console.error("Firebase initialization failed:", error);
        return null;
    }
}

async function loadProducts() {
    state.db = initializeFirebase();
    if (state.db) {
        try {
            const snapshot = await getDocs(collection(state.db, "products"));
            const firebaseProducts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            if (firebaseProducts.length) {
                state.products = firebaseProducts;
                renderProducts();
                return;
            }
        } catch (error) {
            console.error("Could not load Firestore products:", error);
            showToast("Using the sample catalog while Firebase is unavailable.");
        }
    }
    state.products = fallbackProducts;
    renderProducts();
}

function formatPrice(value) {
    if (value === null || value === undefined || value === "") return "Price on request";
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(value || 0));
}

function renderProducts() {
    const filtered = state.products.filter(product => {
        const categoryMatches = state.filter === "All" || product.category === state.filter;
        const searchMatches = `${product.name} ${product.description} ${product.category}`
            .toLowerCase()
            .includes(state.query.toLowerCase());
        return categoryMatches && searchMatches;
    });

    elements.count.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
    elements.empty.hidden = filtered.length > 0;
    elements.grid.innerHTML = filtered.map(product => `
        <article class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <p>${product.description || ""}</p>
                <div class="product-bottom">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button class="add-button" data-add="${product.id}" aria-label="Add ${product.name} to cart">+</button>
                </div>
            </div>
        </article>
    `).join("");
}

function saveCart() {
    localStorage.setItem("lds-cart", JSON.stringify(state.cart));
    renderCart();
}

function addToCart(id) {
    const product = state.products.find(item => item.id === id);
    if (!product) return;
    const existing = state.cart.find(item => item.id === id);
    if (existing) existing.quantity += 1;
    else state.cart.push({ ...product, quantity: 1 });
    saveCart();
    showToast(`${product.name} added to cart`);
}

function changeQuantity(id, delta) {
    const item = state.cart.find(product => product.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) state.cart = state.cart.filter(product => product.id !== id);
    saveCart();
}

function renderCart() {
    const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = state.cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    elements.cartCount.textContent = count;
    elements.cartTotal.textContent = state.cart.some(item => item.price === null || item.price === undefined || item.price === "")
        ? "Price on request"
        : formatPrice(total);
    elements.cartItems.innerHTML = state.cart.length ? state.cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="">
            <div>
                <h4>${item.name}</h4>
                <p>${formatPrice(item.price)}</p>
                <div class="quantity">
                    <button data-quantity="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button>
                    <span>${item.quantity}</span>
                    <button data-quantity="${item.id}" data-change="1" aria-label="Increase quantity">+</button>
                </div>
            </div>
            <strong>${item.price === null || item.price === undefined || item.price === "" ? "Price on request" : formatPrice(item.price * item.quantity)}</strong>
        </div>
    `).join("") : '<div class="cart-empty">Your cart is empty.</div>';
}

function toggleCart(open) {
    elements.cartDrawer.classList.toggle("open", open);
    elements.cartDrawer.setAttribute("aria-hidden", String(!open));
    elements.overlay.classList.toggle("open", open);
    document.body.classList.toggle("locked", open);
}

function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => elements.toast.classList.remove("show"), 2600);
}

document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        state.filter = button.dataset.filter;
        document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
        renderProducts();
    });
});

document.querySelectorAll("[data-category-link]").forEach(link => {
    link.addEventListener("click", () => {
        const category = link.dataset.categoryLink;
        if (category === "Services") return;
        state.filter = category;
        document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item.dataset.filter === category));
        renderProducts();
    });
});

elements.grid.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
});

elements.cartItems.addEventListener("click", event => {
    const button = event.target.closest("[data-quantity]");
    if (button) changeQuantity(button.dataset.quantity, Number(button.dataset.change));
});

document.querySelector(".cart-button").addEventListener("click", () => toggleCart(true));
document.querySelector(".cart-close").addEventListener("click", () => toggleCart(false));
elements.overlay.addEventListener("click", () => toggleCart(false));

document.querySelector(".checkout-button").addEventListener("click", () => {
    if (!state.cart.length) {
        showToast("Your cart is empty.");
        return;
    }
    document.querySelector("#service-select").value = "Product inquiry";
    document.querySelector("#contact-form textarea").value = `Order request:\n${state.cart.map(item => `${item.quantity} × ${item.name}`).join("\n")}`;
    toggleCart(false);
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".search-toggle").addEventListener("click", () => {
    const panel = document.querySelector(".search-panel");
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) document.querySelector("#product-search").focus();
});
document.querySelector(".search-close").addEventListener("click", () => document.querySelector(".search-panel").classList.remove("open"));
document.querySelector("#product-search").addEventListener("input", event => {
    state.query = event.target.value;
    state.filter = "All";
    document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item.dataset.filter === "All"));
    renderProducts();
    document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
});

document.querySelector(".menu-toggle").addEventListener("click", event => {
    const links = document.querySelector(".nav-links");
    const open = links.classList.toggle("open");
    event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", () => {
    document.querySelector(".nav-links").classList.remove("open");
}));

document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector("#service-select").value = link.dataset.service;
    });
});

if (new URLSearchParams(window.location.search).get("sent") === "true") {
    document.querySelector("#contact-form .form-status").textContent =
        "Thank you — your inquiry has been sent.";
}

renderCart();
loadProducts();
