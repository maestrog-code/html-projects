// ===========================
// LUXE — Fashion E-Commerce JS
// ===========================

// ---------- PRODUCT DATA ----------
const PRODUCTS = [
    { id: 1, name: "Air Jordan 1 Retro High OG", brand: "Nike", category: "Sneakers", price: 189, oldPrice: 230, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", badge: "hot", rating: "4.9 (1.2k)", sizes: ["7", "8", "9", "10", "11", "12"], desc: "The iconic Air Jordan 1 in its most celebrated colorway. Premium leather upper, Nike Air cushioning." },
    { id: 2, name: "GG Marmont Matelassé Bag", brand: "Gucci", category: "Bags", price: 1850, oldPrice: 2200, img: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=500&q=80", badge: "new", rating: "5.0 (340)", sizes: ["One Size"], desc: "Chevron-quilted leather with antique gold-toned hardware. The Double G closure is a Gucci signature detail." },
    { id: 3, name: "Triple S Sneakers", brand: "Balenciaga", category: "Sneakers", price: 895, img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80", badge: "hot", rating: "4.7 (890)", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"], desc: "The Triple S is Balenciaga's iconic oversized sneaker featuring a multi-layer sole and vintage track profile." },
    { id: 4, name: "Re-Nylon Bomber Jacket", brand: "Prada", category: "Men", price: 2100, img: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=500&q=80", badge: "new", rating: "4.8 (215)", sizes: ["XS", "S", "M", "L", "XL"], desc: "Crafted from ECONYL® regenerated nylon, this Prada bomber combines sustainability with iconic luxury design." },
    { id: 5, name: "Dri-FIT ADV TechKnit Ultra Tee", brand: "Nike", category: "Men", price: 85, oldPrice: 110, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80", badge: "sale", rating: "4.6 (2.3k)", sizes: ["XS", "S", "M", "L", "XL", "XXL"], desc: "Engineered for elite athletes. Sweat-wicking fabric with strategic ventilation panels for peak performance." },
    { id: 6, name: "Arrows Leather Belt Bag", brand: "Off-White", category: "Bags", price: 560, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80", badge: "new", rating: "4.8 (445)", sizes: ["One Size"], desc: "Off-White's signature Arrows motif on a compact leather belt bag. Adjustable webbing strap with signature zip tie." },
    { id: 7, name: "Cashmere Turtleneck Sweater", brand: "Burberry", category: "Women", price: 750, oldPrice: 920, img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&q=80", badge: "sale", rating: "4.9 (180)", sizes: ["XS", "S", "M", "L"], desc: "Luxuriously soft cashmere turtleneck with ribbed cuffs and hem. The ultimate cold-weather essential." },
    { id: 8, name: "Monogram Silk Shirt", brand: "Gucci", category: "Men", price: 980, img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&q=80", badge: "new", rating: "4.7 (305)", sizes: ["S", "M", "L", "XL"], desc: "Fluid silk shirt featuring Gucci's heritage GG monogram print. Relaxed fit with a camp collar." },
    { id: 9, name: "Runner Active Sneakers", brand: "Balenciaga", category: "Sneakers", price: 695, img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=500&q=80", badge: "hot", rating: "4.6 (720)", sizes: ["36", "37", "38", "39", "40", "41", "42"], desc: "Ultra-lightweight running silhouette with Balenciaga's signature exaggerated sole and technical mesh upper." },
    { id: 10, name: "Floral Printed Midi Dress", brand: "Prada", category: "Women", price: 1650, img: "https://images.unsplash.com/photo-1496217590455-aa63a8350eea?w=500&q=80", badge: "new", rating: "5.0 (92)", sizes: ["34", "36", "38", "40", "42"], desc: "Vibrant floral motif on a fluid, A-line midi silhouette in Prada's signature lightweight cady fabric." },
    { id: 11, name: "Air Max 90 OG", brand: "Nike", category: "Sneakers", price: 130, oldPrice: 160, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80", badge: "sale", rating: "4.8 (5.4k)", sizes: ["6", "7", "8", "9", "10", "11", "12"], desc: "Retro running inspiration meets modern comfort. The iconic Max Air heel unit in its original form." },
    { id: 12, name: "Waist Bag With Logo", brand: "Off-White", category: "Bags", price: 420, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80", badge: null, rating: "4.5 (310)", sizes: ["One Size"], desc: "Off-White logo tape waist bag in durable nylon. Features multiple compartments and the brand's signature zip tie tag." },
];

const TRENDING = [
    { rank: 1, name: "Air Jordan 1 Retro", brand: "Nike", price: "$189", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80" },
    { rank: 2, name: "GG Marmont Bag", brand: "Gucci", price: "$1,850", img: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=200&q=80" },
    { rank: 3, name: "Triple S Sneakers", brand: "Balenciaga", price: "$895", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=200&q=80" },
    { rank: 4, name: "Cashmere Turtleneck", brand: "Burberry", price: "$750", img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=200&q=80" },
    { rank: 5, name: "Re-Nylon Bomber", brand: "Prada", price: "$2,100", img: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=200&q=80" },
    { rank: 6, name: "Air Max 90 OG", brand: "Nike", price: "$130", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&q=80" },
];

// ---------- STATE ----------
let cart = [];
let activeFilter = "all";
let currentModal = null;
let selectedSize = "";
let displayCount = 8;

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", () => {
    renderProducts(activeFilter);
    renderTrending();
    setupFilterBtns();
    setupScrollNav();
    setupIntersectionObserver();
});

// ---------- RENDER PRODUCTS ----------
function renderProducts(filter, brandFilter) {
    const grid = document.getElementById("productsGrid");
    let items = PRODUCTS;
    if (filter && filter !== "all") items = items.filter(p => p.category === filter);
    if (brandFilter) items = items.filter(p => p.brand === brandFilter);
    items = items.slice(0, displayCount);

    grid.innerHTML = items.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge === 'new' ? 'NEW' : p.badge === 'sale' ? 'SALE' : '🔥 HOT'}</span>` : ''}
        <button class="wishlist-btn" onclick="event.stopPropagation();wishlistToggle(this)">♡</button>
        <div class="quick-view" onclick="openModal(${p.id})">Quick View</div>
      </div>
      <div class="product-info">
        <p class="product-brand">${p.brand}</p>
        <p class="product-name">${p.name}</p>
        <div class="product-meta">
          <div class="product-price">
            <strong>$${p.price.toLocaleString()}</strong>
            ${p.oldPrice ? `<del>$${p.oldPrice.toLocaleString()}</del>` : ""}
          </div>
          <span class="product-rating">⭐ ${p.rating}</span>
        </div>
        <button class="add-to-cart" onclick="event.stopPropagation();addToCart(${p.id})">Add to Bag</button>
      </div>
    </div>
  `).join("");

    // Fade-in animation
    grid.querySelectorAll(".product-card").forEach((card, i) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        setTimeout(() => {
            card.style.transition = "opacity .4s ease, transform .4s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, i * 60);
    });
}

// ---------- RENDER TRENDING ----------
function renderTrending() {
    const grid = document.getElementById("trendingGrid");
    grid.innerHTML = TRENDING.map(t => `
    <div class="trending-card">
      <div class="trending-rank">${String(t.rank).padStart(2, "0")}</div>
      <img class="trending-img" src="${t.img}" alt="${t.name}" loading="lazy"/>
      <div class="trending-info">
        <p class="brand">${t.brand}</p>
        <h4>${t.name}</h4>
        <p>${t.price}</p>
      </div>
    </div>
  `).join("");
}

// ---------- FILTER ----------
function setupFilterBtns() {
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeFilter = btn.dataset.filter;
            displayCount = 8;
            renderProducts(activeFilter);
        });
    });
}

function filterByCategory(cat) {
    document.querySelector("#new")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
        document.querySelectorAll(".filter-btn").forEach(b => {
            b.classList.toggle("active", b.dataset.filter === cat);
        });
        activeFilter = cat;
        renderProducts(cat);
    }, 500);
}

function filterByBrand(brand) {
    document.querySelector("#new")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        document.querySelector("[data-filter='all']")?.classList.add("active");
        activeFilter = "all";
        renderProducts("all", brand);
        showToast(`Showing all ${brand} products`);
    }, 500);
}

function loadMore() {
    displayCount += 4;
    renderProducts(activeFilter);
}

// ---------- CART ----------
function addToCart(id, sizeOverride) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const size = sizeOverride || (p.sizes.length === 1 ? p.sizes[0] : "");
    const existing = cart.find(c => c.id === id && c.size === size);
    if (existing) { existing.qty++; }
    else { cart.push({ ...p, qty: 1, size }); }
    updateCartUI();
    showToast(`${p.name} added to bag!`);
}

function removeFromCart(id, size) {
    cart = cart.filter(c => !(c.id === id && c.size === size));
    updateCartUI();
}

function updateCartUI() {
    const count = cart.reduce((s, c) => s + c.qty, 0);
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    document.getElementById("cartBadge").textContent = count;
    document.getElementById("cartCount").textContent = count;
    document.getElementById("cartTotal").textContent = `$${total.toLocaleString()}`;

    const itemsEl = document.getElementById("cartItems");
    const footerEl = document.getElementById("cartFooter");

    if (cart.length === 0) {
        itemsEl.innerHTML = '<p class="cart-empty">Your bag is empty.</p>';
        footerEl.style.display = "none";
    } else {
        footerEl.style.display = "block";
        itemsEl.innerHTML = cart.map(c => `
      <div class="cart-item">
        <img src="${c.img}" alt="${c.name}"/>
        <div class="cart-item-info">
          <p class="cart-item-brand">${c.brand}</p>
          <p class="cart-item-name">${c.name}${c.size && c.size !== 'One Size' ? ` · ${c.size}` : ''}</p>
          <p class="cart-item-price">$${(c.price * c.qty).toLocaleString()} ${c.qty > 1 ? `×${c.qty}` : ''}</p>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${c.id},'${c.size}')">✕</button>
      </div>
    `).join("");
    }
}

// ---------- CART TOGGLE ----------
function toggleCart() {
    const sidebar = document.getElementById("cartSidebar");
    const bg = document.getElementById("overlayBg");
    sidebar.classList.toggle("open");
    bg.classList.toggle("show");
}

function closeAll() {
    document.getElementById("cartSidebar").classList.remove("open");
    document.getElementById("overlayBg").classList.remove("show");
}

// ---------- SEARCH ----------
function toggleSearch() {
    const overlay = document.getElementById("searchOverlay");
    overlay.classList.toggle("open");
    if (overlay.classList.contains("open")) {
        setTimeout(() => document.getElementById("searchInput").focus(), 300);
    }
}

function liveSearch(q) {
    const el = document.getElementById("searchResults");
    if (!q.trim()) { el.innerHTML = ""; return; }
    const results = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.brand.toLowerCase().includes(q.toLowerCase()) ||
        p.category.toLowerCase().includes(q.toLowerCase())
    ).slice(0, 5);

    if (!results.length) {
        el.innerHTML = `<div style="padding:1rem;color:var(--muted);text-align:center">No results for "${q}"</div>`;
        return;
    }
    el.innerHTML = results.map(p => `
    <div class="search-result-item" onclick="toggleSearch();openModal(${p.id})">
      <img src="${p.img}" alt="${p.name}"/>
      <div class="srl-info">
        <div class="brand">${p.brand}</div>
        <div class="name">${p.name}</div>
        <div class="price">$${p.price.toLocaleString()}</div>
      </div>
    </div>
  `).join("");
}

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        document.getElementById("searchOverlay").classList.remove("open");
        closeModal();
    }
});

// ---------- MODAL ----------
function openModal(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    currentModal = p;
    selectedSize = p.sizes[0];

    document.getElementById("modalImg").src = p.img;
    document.getElementById("modalImg").alt = p.name;
    document.getElementById("modalBrand").textContent = p.brand;
    document.getElementById("modalName").textContent = p.name;
    document.getElementById("modalRating").textContent = `⭐ ${p.rating}`;
    document.getElementById("modalPrice").textContent = `$${p.price.toLocaleString()}${p.oldPrice ? ` (was $${p.oldPrice.toLocaleString()})` : ""}`;
    document.getElementById("modalDesc").textContent = p.desc;
    document.getElementById("modalSizes").innerHTML = p.sizes.map(s =>
        `<button class="size-btn${s === selectedSize ? " selected" : ""}" onclick="selectSize('${s}',this)">${s}</button>`
    ).join("");

    document.getElementById("modalOverlay").classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    document.getElementById("modalOverlay").classList.remove("open");
    document.body.style.overflow = "";
    currentModal = null;
}

function selectSize(size, el) {
    selectedSize = size;
    document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("selected"));
    el.classList.add("selected");
}

function addFromModal() {
    if (!currentModal) return;
    addToCart(currentModal.id, selectedSize);
    closeModal();
    setTimeout(() => toggleCart(), 300);
}

// ---------- WISHLIST ----------
function wishlistToggle(btn) {
    const isWished = btn.textContent === "♥";
    btn.textContent = isWished ? "♡" : "♥";
    btn.style.color = isWished ? "" : "var(--accent)";
    showToast(isWished ? "Removed from wishlist" : "Added to wishlist ♥");
}

// ---------- NEWSLETTER ----------
function subscribeNewsletter() {
    const email = document.getElementById("nlEmail").value;
    if (!email || !email.includes("@")) { showToast("Please enter a valid email ✕"); return; }
    document.getElementById("nlEmail").value = "";
    showToast("Welcome to the Inner Circle! 🎉");
}

// ---------- TOAST ----------
function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 3000);
}

// ---------- SCROLL NAV ----------
function setupScrollNav() {
    window.addEventListener("scroll", () => {
        const nav = document.getElementById("navbar");
        nav.classList.toggle("scrolled", window.scrollY > 80);
    });
}

// ---------- HAMBURGER ----------
function toggleMenu() {
    const links = document.querySelector(".nav-links");
    if (!links) return;
    if (links.style.display === "flex") {
        links.style.display = "";
        links.style.position = "";
    } else {
        links.style.display = "flex";
        links.style.flexDirection = "column";
        links.style.position = "fixed";
        links.style.top = "70px";
        links.style.left = "0";
        links.style.right = "0";
        links.style.background = "var(--bg2)";
        links.style.padding = "2rem";
        links.style.borderBottom = "1px solid var(--border)";
        links.style.zIndex = "999";
        links.style.gap = "1.5rem";
    }
}

// ---------- INTERSECTION OBSERVER (fade-in sections) ----------
function setupIntersectionObserver() {
    const targets = document.querySelectorAll(".brand-card, .cat-card, .trending-card, .newsletter-box");
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.style.opacity = "1";
                e.target.style.transform = "translateY(0)";
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });

    targets.forEach(t => {
        t.style.opacity = "0";
        t.style.transform = "translateY(24px)";
        t.style.transition = "opacity .5s ease, transform .5s ease";
        observer.observe(t);
    });
}
