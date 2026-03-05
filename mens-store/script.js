// Product Data
const products = [
    {
        id: 1,
        name: "Classic Navy Suit",
        category: "suits",
        price: 599,
        originalPrice: 799,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop",
        badge: "Sale",
        description: "A timeless navy suit crafted from premium wool blend. Perfect for business meetings and formal occasions.",
        popularity: 95
    },
    {
        id: 2,
        name: "Oxford Dress Shirt",
        category: "shirts",
        price: 89,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop",
        badge: "New",
        description: "Crisp white Oxford shirt made from 100% Egyptian cotton. Features a classic fit and mother-of-pearl buttons.",
        popularity: 88
    },
    {
        id: 3,
        name: "Casual Linen Blazer",
        category: "casual",
        price: 249,
        originalPrice: 299,
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=800&fit=crop",
        badge: null,
        description: "Lightweight linen blazer perfect for summer events. Breathable fabric with a relaxed, modern fit.",
        popularity: 72
    },
    {
        id: 4,
        name: "Silk Tie Collection",
        category: "accessories",
        price: 49,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1589756823695-278bc9231e9e?w=600&h=800&fit=crop",
        badge: "Best Seller",
        description: "Handcrafted silk ties in various patterns. Adds a touch of elegance to any formal outfit.",
        popularity: 91
    },
    {
        id: 5,
        name: "Charcoal Business Suit",
        category: "suits",
        price: 699,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1593032465175-d529cb1e790e?w=600&h=800&fit=crop",
        badge: "Premium",
        description: "Executive charcoal suit with modern slim fit. Italian wool fabric with exceptional drape and comfort.",
        popularity: 98
    },
    {
        id: 6,
        name: "Striped Cotton Shirt",
        category: "shirts",
        price: 79,
        originalPrice: 99,
        image: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&h=800&fit=crop",
        badge: "Sale",
        description: "Classic striped shirt in premium cotton. Versatile design suitable for both office and weekend wear.",
        popularity: 76
    },
    {
        id: 7,
        name: "Chino Pants",
        category: "casual",
        price: 89,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop",
        badge: null,
        description: "Slim-fit chino pants in versatile colors. Comfortable stretch cotton with a refined finish.",
        popularity: 83
    },
    {
        id: 8,
        name: "Leather Belt",
        category: "accessories",
        price: 69,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&h=800&fit=crop",
        badge: null,
        description: "Genuine leather belt with classic buckle. A wardrobe essential that complements any outfit.",
        popularity: 67
    },
    {
        id: 9,
        name: "Black Tuxedo",
        category: "suits",
        price: 899,
        originalPrice: 1099,
        image: "https://images.unsplash.com/photo-1555069519-127aadedf1ee?w=600&h=800&fit=crop",
        badge: "Sale",
        description: "Elegant black tuxedo for formal events. Satin lapels and premium wool construction.",
        popularity: 92
    },
    {
        id: 10,
        name: "Denim Jacket",
        category: "casual",
        price: 129,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&h=800&fit=crop",
        badge: "New",
        description: "Classic denim jacket with modern fit. Perfect layering piece for any casual outfit.",
        popularity: 85
    },
    {
        id: 11,
        name: "Polo Shirt",
        category: "casual",
        price: 59,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&h=800&fit=crop",
        badge: null,
        description: "Premium cotton polo shirt. Breathable pique fabric with classic three-button placket.",
        popularity: 78
    },
    {
        id: 12,
        name: "Cufflinks Set",
        category: "accessories",
        price: 79,
        originalPrice: 99,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=800&fit=crop",
        badge: "Sale",
        description: "Elegant cufflinks set in silver finish. Adds sophistication to your formal attire.",
        popularity: 71
    }
];

// Cart and Wishlist State
let cart = JSON.parse(localStorage.getItem('luxeCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('luxeWishlist')) || [];
let currentFilter = 'all';
let currentSort = 'default';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartSummary = document.getElementById('cartSummary');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal = document.getElementById('cartTotal');
const filterButtons = document.querySelectorAll('.btn-filter');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const productCount = document.getElementById('productCount');
const sortSelect = document.getElementById('sortSelect');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const wishlistIcon = document.getElementById('wishlistIcon');
const wishlistCount = document.getElementById('wishlistCount');
const wishlistItems = document.getElementById('wishlistItems');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    updateCartUI();
    updateWishlistUI();
    startCountdown();
    setupEventListeners();
    setupNavbarScroll();
});

// Render Products with Sorting
function renderProducts(filter, searchTerm = '') {
    let filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    // Apply search filter
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    // Apply sorting
    filteredProducts = sortProducts(filteredProducts, currentSort);
    
    // Update product count
    productCount.textContent = `${filteredProducts.length} Products`;
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="col-lg-3 col-md-4 col-sm-6">
            <div class="product-card" data-category="${product.category}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    <div class="product-actions">
                        <button class="action-btn" onclick="quickView(${product.id})" title="Quick View">
                            <i class="bi bi-eye"></i>
                        </button>
                        <button class="action-btn ${wishlist.some(item => item.id === product.id) ? 'active' : ''}" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                            <i class="bi bi-heart${wishlist.some(item => item.id === product.id) ? '-fill' : ''}"></i>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <p class="product-category">${product.category}</p>
                    <h5 class="product-name">${product.name}</h5>
                    <div class="product-price">
                        <span class="current-price">$${product.price}</span>
                        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="bi bi-bag-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Sort Products
function sortProducts(products, sortType) {
    const sorted = [...products];
    
    switch(sortType) {
        case 'name-asc':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc':
            return sorted.sort((a, b) => b.name.localeCompare(a.name));
        case 'price-asc':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return sorted.sort((a, b) => b.price - a.price);
        case 'popularity':
            return sorted.sort((a, b) => b.popularity - a.popularity);
        default:
            return sorted;
    }
}

// Filter Products
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        currentFilter = button.dataset.filter;
        renderProducts(currentFilter, searchInput.value);
    });
});

function filterProducts(category) {
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        }
    });
    currentFilter = category;
    renderProducts(currentFilter, searchInput.value);
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCartToStorage();
    updateCartUI();
    showToast(`${product.name} added to cart!`);
}

// Update Cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-muted text-center py-5">Your cart is empty</p>';
        cartSummary.style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h6 class="cart-item-name">${item.name}</h6>
                    <p class="cart-item-price">$${item.price}</p>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <input type="number" class="qty-input" value="${item.quantity}" min="1" max="99" onchange="setQuantity(${item.id}, this.value)">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <i class="bi bi-x-circle remove-item" onclick="removeFromCart(${item.id})"></i>
            </div>
        `).join('');
        
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        cartTotal.textContent = `$${subtotal.toFixed(2)}`;
        cartSummary.style.display = 'block';
    }
}

// Save Cart to LocalStorage
function saveCartToStorage() {
    localStorage.setItem('luxeCart', JSON.stringify(cart));
}

// Set Quantity Directly
function setQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    const qty = parseInt(quantity);
    
    if (item && qty > 0 && qty < 100) {
        item.quantity = qty;
        saveCartToStorage();
        updateCartUI();
    }
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
            updateCartUI();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
    showToast('Item removed from cart');
}

// Wishlist Functions
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showToast(`${product.name} removed from wishlist`);
    } else {
        wishlist.push(product);
        showToast(`${product.name} added to wishlist!`);
    }
    
    saveWishlistToStorage();
    updateWishlistUI();
    renderProducts(currentFilter, searchInput.value);
}

function updateWishlistUI() {
    wishlistCount.textContent = wishlist.length;
    
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p class="text-muted text-center py-5">Your wishlist is empty</p>';
    } else {
        wishlistItems.innerHTML = wishlist.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h6 class="cart-item-name">${item.name}</h6>
                    <p class="cart-item-price">$${item.price}</p>
                    <button class="btn btn-sm btn-primary" onclick="addToCart(${item.id}); bootstrap.Offcanvas.getInstance(document.getElementById('wishlistOffcanvas')).hide();">
                        Add to Cart
                    </button>
                </div>
                <i class="bi bi-x-circle remove-item" onclick="toggleWishlist(${item.id})"></i>
            </div>
        `).join('');
    }
}

function saveWishlistToStorage() {
    localStorage.setItem('luxeWishlist', JSON.stringify(wishlist));
}

// Quick View
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    const modalContent = document.getElementById('productModalContent');
    
    modalContent.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <div class="modal-product-image">
                    <img src="${product.image}" alt="${product.name}" id="modalMainImage">
                    <div class="modal-image-gallery mt-3">
                        <div class="row g-2">
                            <div class="col-3">
                                <img src="${product.image}" alt="${product.name}" class="img-fluid rounded cursor-pointer gallery-thumb active" onclick="changeModalImage('${product.image}')">
                            </div>
                            <div class="col-3">
                                <img src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=300&fit=crop" alt="${product.name} - View 2" class="img-fluid rounded cursor-pointer gallery-thumb" onclick="changeModalImage('https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop')">
                            </div>
                            <div class="col-3">
                                <img src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300&h=300&fit=crop" alt="${product.name} - View 3" class="img-fluid rounded cursor-pointer gallery-thumb" onclick="changeModalImage('https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop')">
                            </div>
                            <div class="col-3">
                                <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300&h=300&fit=crop" alt="${product.name} - View 4" class="img-fluid rounded cursor-pointer gallery-thumb" onclick="changeModalImage('https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&h=800&fit=crop')">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="modal-product-info">
                    <p class="product-category">${product.category}</p>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-price mb-3">
                        <span class="current-price">$${product.price}</span>
                        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                    </div>
                    <p class="product-description">${product.description}</p>
                    
                    <div class="size-selector mb-3">
                        <label>Select Size:</label>
                        <div class="size-options">
                            <button class="size-option" data-size="S">S</button>
                            <button class="size-option active" data-size="M">M</button>
                            <button class="size-option" data-size="L">L</button>
                            <button class="size-option" data-size="XL">XL</button>
                        </div>
                    </div>
                    
                    <div class="quantity-selector mb-3">
                        <label>Quantity:</label>
                        <div class="d-flex align-items-center gap-2">
                            <button class="btn btn-outline-secondary btn-sm" onclick="decrementModalQty()">-</button>
                            <input type="number" id="modalQuantity" class="form-control form-control-sm" value="1" min="1" max="99" style="width: 60px;">
                            <button class="btn btn-outline-secondary btn-sm" onclick="incrementModalQty()">+</button>
                        </div>
                    </div>
                    
                    <div class="modal-actions d-flex gap-2">
                        <button class="btn btn-primary flex-grow-1" onclick="addToCartFromModal(${product.id})">
                            <i class="bi bi-bag-plus"></i> Add to Cart
                        </button>
                        <button class="btn btn-outline-secondary" onclick="toggleWishlist(${product.id}); updateModalWishlist(${product.id});">
                            <i class="bi bi-heart${wishlist.some(item => item.id === product.id) ? '-fill' : ''}" id="modalWishlistIcon"></i>
                        </button>
                    </div>
                    
                    <div class="product-features mt-4">
                        <div class="d-flex align-items-center mb-2">
                            <i class="bi bi-truck me-2 text-primary"></i>
                            <span>Free shipping on orders over $100</span>
                        </div>
                        <div class="d-flex align-items-center mb-2">
                            <i class="bi bi-arrow-return-left me-2 text-primary"></i>
                            <span>30-day return policy</span>
                        </div>
                        <div class="d-flex align-items-center">
                            <i class="bi bi-shield-check me-2 text-primary"></i>
                            <span>Secure checkout</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add click handlers for size options
    modalContent.querySelectorAll('.size-option').forEach(btn => {
        btn.addEventListener('click', function() {
            modalContent.querySelectorAll('.size-option').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

// Modal Image Gallery
function changeModalImage(imageSrc) {
    document.getElementById('modalMainImage').src = imageSrc;
    document.querySelectorAll('.gallery-thumb').forEach(thumb => {
        thumb.classList.remove('active');
        if (thumb.src.includes(imageSrc.split('?')[0])) {
            thumb.classList.add('active');
        }
    });
}

// Modal Quantity Controls
function incrementModalQty() {
    const input = document.getElementById('modalQuantity');
    if (parseInt(input.value) < 99) {
        input.value = parseInt(input.value) + 1;
    }
}

function decrementModalQty() {
    const input = document.getElementById('modalQuantity');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

// Add to Cart from Modal
function addToCartFromModal(productId) {
    const quantity = parseInt(document.getElementById('modalQuantity').value);
    const product = products.find(p => p.id === productId);
    
    for (let i = 0; i < quantity; i++) {
        addToCart(productId);
    }
    
    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    showToast(`${quantity} × ${product.name} added to cart!`);
}

// Update Modal Wishlist Icon
function updateModalWishlist(productId) {
    const icon = document.getElementById('modalWishlistIcon');
    if (wishlist.some(item => item.id === productId)) {
        icon.className = 'bi bi-heart-fill';
    } else {
        icon.className = 'bi bi-heart';
    }
}

// Add to Wishlist (legacy function)
function addToWishlist(productId) {
    toggleWishlist(productId);
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your order!\n\nTotal: $${total.toFixed(2)}\n\nThis is a demo checkout.`);
    cart = [];
    saveCartToStorage();
    updateCartUI();
    bootstrap.Offcanvas.getInstance(document.getElementById('cartOffcanvas')).hide();
}

// Show Toast
function showToast(message) {
    toastMessage.textContent = message;
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
}

// Countdown Timer
function startCountdown() {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 3);
    
    function updateCountdown() {
        const now = new Date();
        const diff = endDate - now;
        
        if (diff <= 0) {
            endDate.setDate(endDate.getDate() + 3);
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Navbar Scroll Effect
function setupNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Event Listeners
function setupEventListeners() {
    // Newsletter Form
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thank you for subscribing!');
        e.target.reset();
    });
    
    // Contact Form
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thank you for your message! We will get back to you soon.');
        e.target.reset();
    });
    
    // Load More Button
    document.getElementById('loadMore').addEventListener('click', () => {
        showToast('More products coming soon!');
    });
    
    // Sort Select
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts(currentFilter, searchInput.value);
    });
    
    // Search Functionality
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Real-time search
    searchInput.addEventListener('input', (e) => {
        if (e.target.value.length >= 2 || e.target.value.length === 0) {
            renderProducts(currentFilter, e.target.value);
        }
    });
    
    // Wishlist Icon Click
    wishlistIcon.addEventListener('click', (e) => {
        e.preventDefault();
        const offcanvas = new bootstrap.Offcanvas(document.getElementById('wishlistOffcanvas'));
        offcanvas.show();
    });
    
    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// Search Function
function performSearch() {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        renderProducts('all', searchTerm);
        document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
    }
}

