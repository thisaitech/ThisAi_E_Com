/**
 * ThisAI E-Commerce App
 * Main JavaScript File
 */

// =========================================
// App State
// =========================================
const AppState = {
    currentPage: 'home',
    currentModule: 'food',
    cart: [],
    favorites: {
        items: [],
        stores: []
    },
    user: null,
    theme: 'light',
    location: null
};

// =========================================
// Sample Data
// =========================================
const SampleData = {
    stores: [
        { id: 1, name: 'Burger Palace', category: 'Fast Food • Burgers', rating: 4.5, reviews: 200, time: '25-35', distance: '2.5', icon: 'fa-burger', promo: '20% OFF', featured: true },
        { id: 2, name: 'Pizza Heaven', category: 'Italian • Pizza', rating: 4.7, reviews: 350, time: '30-40', distance: '3.2', icon: 'fa-pizza-slice', promo: null, featured: true },
        { id: 3, name: 'Sushi Master', category: 'Japanese • Sushi', rating: 4.8, reviews: 180, time: '35-45', distance: '4.0', icon: 'fa-fish', promo: 'Free Delivery', featured: false },
        { id: 4, name: 'Taco Fiesta', category: 'Mexican • Tacos', rating: 4.3, reviews: 120, time: '20-30', distance: '1.8', icon: 'fa-pepper-hot', promo: null, featured: false },
        { id: 5, name: 'Green Bites', category: 'Healthy • Salads', rating: 4.6, reviews: 95, time: '15-25', distance: '2.0', icon: 'fa-seedling', promo: '15% OFF', featured: true },
        { id: 6, name: 'Chicken Corner', category: 'Fast Food • Chicken', rating: 4.4, reviews: 280, time: '20-30', distance: '1.5', icon: 'fa-drumstick-bite', promo: null, featured: false }
    ],
    products: [
        { id: 1, name: 'Classic Burger', store: 'Burger Palace', price: 199, originalPrice: 249, rating: 4.5, icon: 'fa-burger', discount: 20, veg: false },
        { id: 2, name: 'Margherita Pizza', store: 'Pizza Heaven', price: 299, originalPrice: 399, rating: 4.7, icon: 'fa-pizza-slice', discount: 25, veg: true },
        { id: 3, name: 'Crispy Fries', store: 'Burger Palace', price: 99, originalPrice: 129, rating: 4.3, icon: 'fa-french-fries', discount: 23, veg: true },
        { id: 4, name: 'Chocolate Shake', store: 'Burger Palace', price: 149, originalPrice: 179, rating: 4.6, icon: 'fa-glass-water', discount: 17, veg: true },
        { id: 5, name: 'Chicken Wings', store: 'Chicken Corner', price: 249, originalPrice: 299, rating: 4.4, icon: 'fa-drumstick-bite', discount: 17, veg: false },
        { id: 6, name: 'Caesar Salad', store: 'Green Bites', price: 179, originalPrice: 229, rating: 4.5, icon: 'fa-leaf', discount: 22, veg: true },
        { id: 7, name: 'Ice Cream Sundae', store: 'Sweet Treats', price: 129, originalPrice: 169, rating: 4.8, icon: 'fa-ice-cream', discount: 24, veg: true },
        { id: 8, name: 'Veggie Wrap', store: 'Green Bites', price: 159, originalPrice: 199, rating: 4.4, icon: 'fa-burrito', discount: 20, veg: true }
    ],
    orders: [
        { id: '12345', store: 'Burger Palace', items: 3, total: 547, status: 'preparing', date: 'Today, 10:30 AM', icon: 'fa-burger' },
        { id: '12344', store: 'Pizza Heaven', items: 2, total: 598, status: 'delivered', date: 'Yesterday, 8:15 PM', icon: 'fa-pizza-slice' },
        { id: '12343', store: 'Green Bites', items: 1, total: 179, status: 'delivered', date: '2 days ago', icon: 'fa-seedling' }
    ]
};

// =========================================
// DOM Elements
// =========================================
const DOM = {
    splashScreen: document.getElementById('splash-screen'),
    app: document.getElementById('app'),
    pages: document.querySelectorAll('.page'),
    navItems: document.querySelectorAll('.nav-item'),
    moduleItems: document.querySelectorAll('.module-item'),
    cartBtn: document.getElementById('cart-btn'),
    cartDrawer: document.getElementById('cart-drawer'),
    cartOverlay: document.getElementById('cart-overlay'),
    closeCart: document.getElementById('close-cart'),
    cartItems: document.getElementById('cart-items'),
    cartSummary: document.getElementById('cart-summary'),
    cartCount: document.querySelector('.cart-count'),
    notificationBtn: document.getElementById('notification-btn'),
    filterBtn: document.getElementById('filter-btn'),
    locationBtn: document.getElementById('location-btn'),
    searchInput: document.getElementById('search-input'),
    themeSwitch: document.getElementById('theme-switch'),
    bannerCarousel: document.getElementById('banner-carousel'),
    carouselDots: document.getElementById('carousel-dots'),
    storesGrid: document.getElementById('stores-grid'),
    productsGrid: document.getElementById('products-grid'),
    ordersList: document.getElementById('orders-list'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message')
};

// =========================================
// Initialize App
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    initSplashScreen();
    initNavigation();
    initModuleSelector();
    initCarousel();
    initCart();
    initModals();
    initTheme();
    renderStores();
    renderProducts();
    renderOrders();
    initCountdown();
    initSearch();
});

// =========================================
// Splash Screen
// =========================================
function initSplashScreen() {
    setTimeout(() => {
        DOM.splashScreen.classList.add('hidden');
    }, 2500);
}

// =========================================
// Navigation
// =========================================
function initNavigation() {
    DOM.navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            navigateTo(page);
        });
    });
}

function navigateTo(page) {
    // Update state
    AppState.currentPage = page;
    
    // Update nav items
    DOM.navItems.forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });
    
    // Update pages
    DOM.pages.forEach(p => {
        p.classList.toggle('active', p.id === `page-${page}`);
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================
// Module Selector
// =========================================
function initModuleSelector() {
    DOM.moduleItems.forEach(item => {
        item.addEventListener('click', () => {
            const module = item.dataset.module;
            selectModule(module);
        });
    });
}

function selectModule(module) {
    AppState.currentModule = module;
    
    DOM.moduleItems.forEach(item => {
        item.classList.toggle('active', item.dataset.module === module);
    });
    
    showToast(`Switched to ${module.charAt(0).toUpperCase() + module.slice(1)} module`);
}

// =========================================
// Banner Carousel
// =========================================
let currentSlide = 0;
let carouselInterval;

function initCarousel() {
    const slides = DOM.bannerCarousel.querySelectorAll('.carousel-slide');
    const totalSlides = slides.length;
    
    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        DOM.carouselDots.appendChild(dot);
    }
    
    // Auto-rotate
    startCarouselInterval();
    
    // Touch support
    let touchStartX = 0;
    let touchEndX = 0;
    
    DOM.bannerCarousel.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    DOM.bannerCarousel.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide();
        } else if (touchEndX > touchStartX + 50) {
            prevSlide();
        }
    }
}

function startCarouselInterval() {
    carouselInterval = setInterval(nextSlide, 4000);
}

function stopCarouselInterval() {
    clearInterval(carouselInterval);
}

function nextSlide() {
    const slides = DOM.bannerCarousel.querySelectorAll('.carousel-slide');
    goToSlide((currentSlide + 1) % slides.length);
}

function prevSlide() {
    const slides = DOM.bannerCarousel.querySelectorAll('.carousel-slide');
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
}

function goToSlide(index) {
    const slides = DOM.bannerCarousel.querySelectorAll('.carousel-slide');
    const dots = DOM.carouselDots.querySelectorAll('.dot');
    
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    
    // Reset interval
    stopCarouselInterval();
    startCarouselInterval();
}

// =========================================
// Cart Functions
// =========================================
function initCart() {
    DOM.cartBtn.addEventListener('click', openCart);
    DOM.closeCart.addEventListener('click', closeCart);
    DOM.cartOverlay.addEventListener('click', closeCart);
    
    updateCartUI();
}

function openCart() {
    DOM.cartDrawer.classList.add('active');
    DOM.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    DOM.cartDrawer.classList.remove('active');
    DOM.cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function addToCart(product, quantity = 1) {
    const existingItem = AppState.cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        AppState.cart.push({
            ...product,
            quantity
        });
    }
    
    updateCartUI();
    showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
    AppState.cart = AppState.cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartQuantity(productId, delta) {
    const item = AppState.cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const totalItems = AppState.cart.reduce((sum, item) => sum + item.quantity, 0);
    DOM.cartCount.textContent = totalItems;
    
    if (AppState.cart.length === 0) {
        DOM.cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h4>Your cart is empty</h4>
                <p>Add items to get started</p>
            </div>
        `;
        DOM.cartSummary.style.display = 'none';
    } else {
        renderCartItems();
        updateCartSummary();
        DOM.cartSummary.style.display = 'block';
    }
    
    document.querySelector('.cart-item-count').textContent = `(${totalItems} items)`;
}

function renderCartItems() {
    DOM.cartItems.innerHTML = AppState.cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">
                <i class="fas ${item.icon || 'fa-box'}"></i>
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>${item.store || 'Store'}</p>
                <div class="cart-item-controls">
                    <span class="cart-item-price">₹${item.price * item.quantity}</span>
                    <div class="qty-controls">
                        <button onclick="updateCartQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function updateCartSummary() {
    const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal > 500 ? 0 : 40;
    const discount = Math.round(subtotal * 0.1); // 10% discount
    const total = subtotal + deliveryFee - discount;
    
    document.getElementById('cart-subtotal').textContent = `₹${subtotal}`;
    document.getElementById('cart-delivery').textContent = deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`;
    document.getElementById('cart-discount').textContent = `-₹${discount}`;
    document.getElementById('cart-total').textContent = `₹${total}`;
}

// =========================================
// Modals
// =========================================
function initModals() {
    // Notification modal
    DOM.notificationBtn.addEventListener('click', () => openModal('notification'));
    
    // Filter modal
    DOM.filterBtn.addEventListener('click', () => openModal('filter'));
    
    // Location modal
    DOM.locationBtn.addEventListener('click', () => openModal('location'));
    
    // Auth tabs
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const authType = tab.dataset.auth;
            authTabs.forEach(t => t.classList.toggle('active', t.dataset.auth === authType));
            document.getElementById('login-form').style.display = authType === 'login' ? 'block' : 'none';
            document.getElementById('signup-form').style.display = authType === 'signup' ? 'block' : 'none';
        });
    });
    
    // Close modals on overlay click
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeAllModals();
            }
        });
    });
    
    // Price slider
    const priceSlider = document.getElementById('price-slider');
    const priceValue = document.getElementById('price-value');
    if (priceSlider && priceValue) {
        priceSlider.addEventListener('input', () => {
            priceValue.textContent = `₹${priceSlider.value}`;
        });
    }
    
    // Apply filters button
    const applyFiltersBtn = document.querySelector('.btn-apply-filters');
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', () => {
            closeModal('filter');
            showToast('Filters applied');
        });
    }
}

function openModal(modalType) {
    const modal = document.getElementById(`${modalType}-modal`);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalType) {
    const modal = document.getElementById(`${modalType}-modal`);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = '';
}

// Product modal
function openProductModal(product) {
    const modal = document.getElementById('product-modal');
    document.getElementById('product-detail-name').textContent = product.name;
    document.getElementById('product-detail-desc').textContent = product.description || 'Delicious and freshly prepared item';
    document.getElementById('product-detail-price').textContent = `₹${product.price}`;
    document.getElementById('product-detail-original').textContent = product.originalPrice ? `₹${product.originalPrice}` : '';
    
    modal.querySelector('.product-detail-image i').className = `fas ${product.icon || 'fa-box'}`;
    modal.querySelector('.btn-price').textContent = `₹${product.price}`;
    
    // Reset quantity
    modal.querySelector('.qty-value').textContent = '1';
    
    // Setup quantity controls
    const minusBtn = modal.querySelector('.qty-btn.minus');
    const plusBtn = modal.querySelector('.qty-btn.plus');
    const qtyValue = modal.querySelector('.qty-value');
    const addCartBtn = modal.querySelector('.btn-add-cart');
    const btnPrice = modal.querySelector('.btn-price');
    
    let quantity = 1;
    
    minusBtn.onclick = () => {
        if (quantity > 1) {
            quantity--;
            qtyValue.textContent = quantity;
            btnPrice.textContent = `₹${product.price * quantity}`;
        }
    };
    
    plusBtn.onclick = () => {
        quantity++;
        qtyValue.textContent = quantity;
        btnPrice.textContent = `₹${product.price * quantity}`;
    };
    
    addCartBtn.onclick = () => {
        addToCart(product, quantity);
        closeProductModal();
    };
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('product-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Store modal
function openStoreModal(store) {
    const modal = document.getElementById('store-modal');
    document.getElementById('store-detail-name').textContent = store.name;
    document.getElementById('store-detail-category').textContent = store.category;
    
    modal.querySelector('.store-logo i').className = `fas ${store.icon || 'fa-store'}`;
    modal.querySelector('.store-cover-img i').className = `fas ${store.icon || 'fa-store'}`;
    
    // Render store products
    const storeProducts = SampleData.products.filter(p => p.store === store.name || Math.random() > 0.5).slice(0, 6);
    const productsContainer = document.getElementById('store-products');
    productsContainer.innerHTML = storeProducts.map(product => `
        <div class="product-card" onclick="openProductModal(${JSON.stringify(product).replace(/"/g, '&quot;')})">
            <div class="product-image">
                <i class="fas ${product.icon || 'fa-box'}"></i>
                <button class="fav-btn" onclick="event.stopPropagation(); toggleFavorite(${product.id}, 'item')">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <h4>${product.name}</h4>
                <p class="product-store">${product.veg ? '<i class="fas fa-leaf" style="color: var(--success)"></i> Veg' : 'Non-Veg'}</p>
                <div class="product-footer">
                    <span class="price">₹${product.price}</span>
                    <button class="add-btn" onclick="event.stopPropagation(); addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// =========================================
// Theme Toggle
// =========================================
function initTheme() {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    
    DOM.themeSwitch.checked = savedTheme === 'dark';
    
    DOM.themeSwitch.addEventListener('change', () => {
        const newTheme = DOM.themeSwitch.checked ? 'dark' : 'light';
        setTheme(newTheme);
    });
}

function setTheme(theme) {
    AppState.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

// =========================================
// Render Functions
// =========================================
function renderStores() {
    DOM.storesGrid.innerHTML = SampleData.stores.slice(0, 4).map(store => `
        <div class="store-card" onclick='openStoreModal(${JSON.stringify(store).replace(/'/g, "\\'")})'>
            <div class="store-image">
                <i class="fas ${store.icon}"></i>
                ${store.promo ? `<span class="badge-promo">${store.promo}</span>` : ''}
                ${store.featured ? '<span class="badge-featured">Featured</span>' : ''}
            </div>
            <div class="store-info">
                <h4>${store.name}</h4>
                <p>${store.category}</p>
                <div class="store-meta">
                    <span><i class="fas fa-star"></i> ${store.rating}</span>
                    <span><i class="fas fa-clock"></i> ${store.time} min</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderProducts() {
    DOM.productsGrid.innerHTML = SampleData.products.slice(0, 6).map(product => `
        <div class="product-card" onclick='openProductModal(${JSON.stringify(product).replace(/'/g, "\\'")})'>
            <div class="product-image">
                <i class="fas ${product.icon}"></i>
                <button class="fav-btn" onclick="event.stopPropagation(); toggleFavorite(${product.id}, 'item')">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <h4>${product.name}</h4>
                <p class="product-store">${product.store}</p>
                <div class="product-footer">
                    <span class="price">₹${product.price}</span>
                    <button class="add-btn" onclick="event.stopPropagation(); addToCart(${JSON.stringify(product).replace(/'/g, "\\'")})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderOrders() {
    const runningOrders = SampleData.orders.filter(o => o.status === 'preparing');
    const historyOrders = SampleData.orders.filter(o => o.status !== 'preparing');
    
    if (runningOrders.length === 0 && historyOrders.length === 0) {
        DOM.ordersList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-receipt"></i>
                <h3>No orders yet</h3>
                <p>Your order history will appear here</p>
                <button class="btn-primary" onclick="navigateTo('home')">Start Shopping</button>
            </div>
        `;
        return;
    }
    
    DOM.ordersList.innerHTML = SampleData.orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <h4>Order #${order.id}</h4>
                <span class="order-status ${order.status}">${capitalizeFirst(order.status)}</span>
            </div>
            <div class="order-items">
                <div class="order-item-thumb">
                    <i class="fas ${order.icon}"></i>
                </div>
                <div class="order-item-thumb">
                    <span>+${order.items - 1}</span>
                </div>
            </div>
            <div class="order-footer">
                <div>
                    <span class="order-total">₹${order.total}</span>
                    <p style="font-size: 0.75rem; color: var(--text-secondary);">${order.date}</p>
                </div>
                <div class="order-actions">
                    ${order.status === 'preparing' ? `
                        <button class="order-btn track" onclick="openModal('tracking')">Track</button>
                    ` : `
                        <button class="order-btn reorder" onclick="reorder(${order.id})">Re-order</button>
                    `}
                </div>
            </div>
        </div>
    `).join('');
}

// =========================================
// Countdown Timer
// =========================================
function initCountdown() {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    let totalSeconds = 2 * 3600 + 45 * 60 + 30; // 2h 45m 30s
    
    function updateCountdown() {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
        
        if (totalSeconds > 0) {
            totalSeconds--;
        } else {
            totalSeconds = 2 * 3600 + 45 * 60 + 30; // Reset
        }
    }
    
    setInterval(updateCountdown, 1000);
}

// =========================================
// Search
// =========================================
function initSearch() {
    DOM.searchInput.addEventListener('focus', () => {
        // Could open search modal or suggestions
    });
    
    DOM.searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        // Filter products/stores based on query
        if (query.length > 2) {
            const filteredProducts = SampleData.products.filter(p => 
                p.name.toLowerCase().includes(query) ||
                p.store.toLowerCase().includes(query)
            );
            // Update UI with filtered results
        }
    });
}

// =========================================
// Favorites
// =========================================
function toggleFavorite(id, type) {
    const favList = type === 'item' ? AppState.favorites.items : AppState.favorites.stores;
    const index = favList.indexOf(id);
    
    if (index === -1) {
        favList.push(id);
        showToast('Added to favorites');
    } else {
        favList.splice(index, 1);
        showToast('Removed from favorites');
    }
    
    // Update UI
    const favBtn = event.target.closest('.fav-btn');
    if (favBtn) {
        favBtn.classList.toggle('active');
        favBtn.classList.add('heart-beat');
        setTimeout(() => favBtn.classList.remove('heart-beat'), 1000);
    }
}

// =========================================
// Re-order
// =========================================
function reorder(orderId) {
    showToast('Adding items to cart...');
    // Add order items to cart
    setTimeout(() => {
        openCart();
    }, 500);
}

// =========================================
// Toast Notifications
// =========================================
function showToast(message) {
    DOM.toastMessage.textContent = message;
    DOM.toast.classList.add('show');
    
    setTimeout(() => {
        DOM.toast.classList.remove('show');
    }, 3000);
}

// =========================================
// Utility Functions
// =========================================
function capitalizeFirst(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// =========================================
// Tab Functionality
// =========================================
document.querySelectorAll('.tabs-container').forEach(tabContainer => {
    const tabs = tabContainer.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
});

// =========================================
// Pull to Refresh (Touch)
// =========================================
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', e => {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', e => {
    touchEndY = e.changedTouches[0].screenY;
    if (touchEndY - touchStartY > 100 && window.scrollY === 0) {
        // Pull to refresh
        showToast('Refreshing...');
        setTimeout(() => {
            renderStores();
            renderProducts();
            showToast('Content updated');
        }, 1000);
    }
});

// =========================================
// Service Worker Registration (PWA)
// =========================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            // Service worker registration failed
        });
    });
}

// =========================================
// Keyboard Shortcuts
// =========================================
document.addEventListener('keydown', e => {
    // Escape to close modals
    if (e.key === 'Escape') {
        closeAllModals();
        closeCart();
    }
    
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        DOM.searchInput.focus();
    }
});

// =========================================
// Online/Offline Detection
// =========================================
window.addEventListener('online', () => {
    showToast('You\'re back online');
});

window.addEventListener('offline', () => {
    showToast('You\'re offline. Some features may not work.');
});

// Make functions globally available
window.navigateTo = navigateTo;
window.openModal = openModal;
window.closeModal = closeModal;
window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;
window.openStoreModal = openStoreModal;
window.addToCart = addToCart;
window.updateCartQuantity = updateCartQuantity;
window.toggleFavorite = toggleFavorite;
window.reorder = reorder;

