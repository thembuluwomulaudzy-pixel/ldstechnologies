import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
    getFirestore,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const fallbackProducts = [
    {
        id: "phone-1",
        name: "Nova X Pro",
        category: "Phones",
        description: "5G smartphone · 256GB · AMOLED",
        price: 799,
        badge: "New",
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: "laptop-1",
        name: "LDS AirBook 14",
        category: "Laptops",
        description: "Ultra-light laptop · 16GB · 512GB SSD",
        price: 999,
        badge: "Popular",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: "accessory-1",
        name: "Pulse ANC Headphones",
        category: "Accessories",
        description: "Wireless headphones · Active noise cancellation",
        price: 149,
        badge: "Hot",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: "phone-2",
        name: "Nova Lite",
        category: "Phones",
        description: "Long battery · 128GB · 48MP camera",
        price: 329,
        badge: "Value",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: "laptop-2",
        name: "LDS Studio 15",
        category: "Laptops",
        description: "Performance laptop · 32GB · RTX graphics",
        price: 1499,
        badge: "Pro",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: "accessory-2",
        name: "Charge Dock 3-in-1",
        category: "Accessories",
        description: "Fast wireless charging for phone, watch & buds",
        price: 89,
        badge: "New",
        image: "https://images.unsplash.com/photo-1587033411391-5d9e51cce126?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: "accessory-3",
        name: "Arc Bluetooth Speaker",
        category: "Accessories",
        description: "Portable speaker · 20-hour battery · IPX7",
        price: 119,
        badge: "Bestseller",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: "phone-3",
        name: "Nova Fold",
        category: "Phones",
        description: "Foldable display · 512GB · Pro camera",
        price: 1299,
        badge: "Flagship",
        image: "https://images.unsplash.com/photo-1610945412534-380f8f4c31fd?auto=format&fit=crop&w=700&q=85"
    }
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
    elements.cartTotal.textContent = formatPrice(total);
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
            <strong>${formatPrice(item.price * item.quantity)}</strong>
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

async function submitInquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const status = form.querySelector(".form-status");
    const submit = form.querySelector('[type="submit"]');
    const data = Object.fromEntries(new FormData(form).entries());

    submit.disabled = true;
    submit.textContent = "Sending...";
    status.textContent = "";

    try {
        const response = await fetch("https://formsubmit.co/ajax/info.ldstechnologies@gmail.com", {
            method: "POST",
            headers: {
                "Accept": "application/json"
            },
            body: new FormData(form)
        });
        const result = await response.json();

        if (!response.ok || result.success !== "success") {
            throw new Error(result.message || "The email service rejected the inquiry.");
        }

        status.textContent = "Thank you — your inquiry has been sent.";
        form.reset();
    } catch (error) {
        console.error("Inquiry submission failed:", error);
        status.textContent = "We could not send your inquiry. Opening your email app so you can send it directly.";
        const subject = encodeURIComponent(`LDS Technologies enquiry — ${data.service}`);
        const body = encodeURIComponent([
            `Name: ${data.name}`,
            `Phone: ${data.phone}`,
            `Email: ${data.email}`,
            `Service: ${data.service}`,
            "",
            data.message
        ].join("\n"));
        window.location.href = `mailto:info.ldstechnologies@gmail.com?subject=${subject}&body=${body}`;
    } finally {
        submit.disabled = false;
        submit.textContent = "Send inquiry";
    }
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

document.querySelector("#contact-form").addEventListener("submit", submitInquiry);

renderCart();
loadProducts();
