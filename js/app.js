// ====== PRODUCT DATA MANAGEMENT ====== 
let products = [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Categories data for homepage
const categories = [
    {
        id: 'medicines',
        name: 'Medicines',
        description: 'Prescription & OTC medicines for various health conditions',
        icon: 'fas fa-pills',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80',
        color: '#10b981'
    },
    {
        id: 'pain-relief',
        name: 'Pain Relief',
        description: 'Effective pain relief medications and analgesics',
        icon: 'fas fa-thermometer-half',
        image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80',
        color: '#ef4444'
    },
    {
        id: 'diabetes',
        name: 'Diabetes Care',
        description: 'Blood sugar monitoring and diabetes management products',
        icon: 'fas fa-syringe',
        image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80',
        color: '#3b82f6'
    },
    {
        id: 'vitamins',
        name: 'Vitamins & Supplements',
        description: 'Essential vitamins, minerals and nutritional supplements',
        icon: 'fas fa-apple-alt',
        image: 'https://images.unsplash.com/photo-1550572017-edd951aa8ca9?w=400&q=80',
        color: '#f59e0b'
    },
    {
        id: 'skin-care',
        name: 'Skin Care',
        description: 'Dermatological products and skincare solutions',
        icon: 'fas fa-spa',
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80',
        color: '#ec4899'
    },
    {
        id: 'personal-care',
        name: 'Personal Care',
        description: 'Hygiene and personal care products',
        icon: 'fas fa-shower',
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80',
        color: '#8b5cf6'
    }
];

// ====== PRODUCT DATA MANAGEMENT ====== 
function loadProducts() {
    // Placeholder function for loading products
    // In a real application, this would fetch from a CSV or API
    try {
        const data = window.productData || ''; // Placeholder for CSV data
        if (!data) {
            console.log('No product data loaded - using empty array');
            products = window.fallbackProducts || [];
            return Promise.resolve();
        }
        
        const lines = data.trim().split('\n');
        const headers = lines[0].split(',');
        
        products = lines.slice(1).map(line => {
            const values = line.split(',');
            const obj = {};
            headers.forEach((header, idx) => {
                obj[header.trim()] = values[idx]?.trim();
            });
            return obj;
        });
        return Promise.resolve();
    } catch (error) {
        console.error('Error loading products:', error);
        // Fallback products if CSV fails to load
        products = window.fallbackProducts || [];
        return Promise.resolve();
    }
}

// ====== CART MANAGEMENT ====== 
function addToCart(productId) {
    const product = products.find(p => p.id == productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id == productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showAlert('Product added to cart!', 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id != productId);
    saveCart();
    updateCartCount();
    displayCart();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id == productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            updateCartCount();
            displayCart();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = total > 0 ? total : '';
        cartCount.style.display = total > 0 ? 'flex' : 'none';
    }
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function displayCart() {
    // This function will be overridden on cart page
}

// ====== USER MANAGEMENT ====== 
function registerUser(user) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(u => u.email === user.email)) {
        return { success: false, message: 'Email already registered' };
    }
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    return { success: true, message: 'Registration successful' };
}

function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true, message: 'Login successful', user };
    }
    return { success: false, message: 'Invalid email or password' };
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
}

function isLoggedIn() {
    return currentUser !== null;
}

// ====== UI UTILITIES ====== 
function showAlert(message, type = 'info') {
    const alertContainer = document.querySelector('.alert-container') || createAlertContainer();
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alertContainer.appendChild(alert);
    
    setTimeout(() => alert.remove(), 4000);
}

function createAlertContainer() {
    const container = document.createElement('div');
    container.className = 'alert-container';
    container.style.cssText = 'position: fixed; top: 80px; right: 20px; z-index: 1000; max-width: 400px;';
    document.body.appendChild(container);
    return container;
}

function closePopup() {
    const popupOverlay = document.getElementById('popupOverlay');
    if (popupOverlay) {
        popupOverlay.classList.remove('show');
    }
}

function openPopup() {
    const popupOverlay = document.getElementById('popupOverlay');
    if (popupOverlay) {
        popupOverlay.classList.add('show');
    }
}

// ====== PRODUCT FILTERING ====== 
function filterProducts(searchText, category = 'All', maxPrice = 10000) {
    return products.filter(product => {
        const matchSearch = product.name.toLowerCase().includes(searchText.toLowerCase());
        const matchCategory = category === 'All' || product.category === category;
        const matchPrice = product.price <= maxPrice;
        return matchSearch && matchCategory && matchPrice;
    });
}

function displayProducts(filteredProducts, container) {
    if (!container) return;
    
    container.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        container.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--text-light); padding: 40px;">No products found</p>';
        return;
    }
    
    filteredProducts.forEach((product, index) => {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = (index * 0.1) + 's';
        card.innerHTML = `
            <a href="product-detail.html?id=${product.id}" style="text-decoration: none; color: inherit;">
                <div class="product-image">
                    ${discount > 0 ? `<div class="product-badge">${discount}% OFF</div>` : ''}
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=Product'">
                </div>
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-description">${product.description || product.dosage || 'Quality product'}</div>
                    <div class="product-rating">
                        <div class="stars">${'★'.repeat(Math.floor(product.rating))}</div>
                        <div class="reviews">(${product.rating} rating)</div>
                    </div>
                </div>
            </a>
            <div class="product-footer">
                <div class="product-price">
                    <div class="current">₹${product.price}</div>
                    <div class="original">₹${product.originalPrice}</div>
                </div>
                <button class="product-btn" onclick="handleAddToCart(event, ${product.id})">Add</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function handleAddToCart(event, productId) {
    event.stopPropagation();
    addToCart(productId);
    // Add button animation
    event.target.textContent = '✓ Added!';
    event.target.style.background = 'var(--success)';
    setTimeout(() => {
        event.target.textContent = 'Add';
        event.target.style.background = '';
    }, 2000);
}

// ====== HOMEPAGE PRODUCTS DISPLAY ======
function displayHomepageProducts() {
    const container = document.getElementById('homepage-products');
    if (!container || !products.length) return;

    container.innerHTML = '';

    products.forEach((product, index) => {
        const card = document.createElement('article');
        card.className = 'homepage-product-card';
        card.innerHTML = `
            <div class="homepage-product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=Product'">
            </div>
            <div class="homepage-product-info">
                <h4>${product.name}</h4>
                <div class="homepage-product-footer">
                    <span class="homepage-price">₹${product.price}</span>
                    <button class="homepage-add-btn" onclick="handleHomepageAddToCart(event, ${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// ====== HOMEPAGE CATEGORIES DISPLAY ======
function displayHomepageCategories() {
    const container = document.getElementById('categories-grid');
    if (!container) {
        console.log('Categories grid not found');
        return;
    }

    console.log('Displaying categories:', categories.length);
    container.innerHTML = '';

    categories.forEach((category, index) => {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.onclick = () => navigateToCategory(category.id);
        card.innerHTML = `
            <div class="category-image">
                <img src="${category.image}" alt="${category.name}" onerror="this.src='https://via.placeholder.com/600x400?text=${encodeURIComponent(category.name)}'">
            </div>
            <div class="category-info">
                <h3 class="category-title">${category.name}</h3>
                <p class="category-description">${category.description}</p>
                <a href="#" class="category-link" onclick="event.stopPropagation(); navigateToCategory('${category.id}')">
                    Shop Now <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        `;
        container.appendChild(card);
    });
}

function navigateToCategory(categoryId) {
    // Navigate to products page with category filter
    window.location.href = `pages/products.html?category=${categoryId}`;
}

function handleHomepageAddToCart(event, productId) {
    event.stopPropagation();
    addToCart(productId);
    // Add button animation
    const btn = event.target.closest('.homepage-add-btn');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Added!';
    btn.style.background = 'var(--success)';
    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
    }, 2000);
}

// ====== COMMON PAGE SETUP ====== 
function setupCommonFeatures() {
    // Hide preloader immediately when DOM is ready
    const loading = document.getElementById('loading');
    if (loading) {
        loading.classList.add('hidden');
        // Remove from DOM after transition completes
        setTimeout(() => {
            loading.style.display = 'none';
        }, 600);
    }

    // Show popup offer after 2 seconds
    setTimeout(() => {
        const popup = document.getElementById('popupOverlay');
        if (popup && !popup.classList.contains('show')) {
            openPopup();
        }
    }, 2000);
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
    
    // Close popup when clicking outside
    const popupOverlay = document.getElementById('popupOverlay');
    if (popupOverlay) {
        popupOverlay.addEventListener('click', function(event) {
            if (event.target === this) {
                closePopup();
            }
        });
        
        const closeBtn = document.querySelector('.popup-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', closePopup);
        }
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    // Update cart count
    updateCartCount();
    
    // Display homepage categories immediately
    if (document.getElementById('categories-grid')) {
        displayHomepageCategories();
    }
}

// ====== FORM VALIDATION ====== 
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validateForm(formData, rules) {
    const errors = {};
    
    for (const field in rules) {
        const rule = rules[field];
        const value = formData[field];
        
        if (rule.required && !value) {
            errors[field] = `${field} is required`;
        } else if (rule.email && !validateEmail(value)) {
            errors[field] = 'Invalid email address';
        } else if (rule.minLength && value.length < rule.minLength) {
            errors[field] = `${field} must be at least ${rule.minLength} characters`;
        }
    }
    
    return errors;
}

// ====== PAGINATION ====== 
function paginate(array, pageSize = 12) {
    const pages = [];
    for (let i = 0; i < array.length; i += pageSize) {
        pages.push(array.slice(i, i + pageSize));
    }
    return pages;
}

// ====== AUTHENTICATION SYSTEM ======

// Admin Authentication
function handleAdminLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simple admin credentials (in production, this would be server-side)
    const adminCredentials = {
        email: 'admin@quickpharma.com',
        password: 'admin123'
    };
    
    if (email === adminCredentials.email && password === adminCredentials.password) {
        // Store admin session
        localStorage.setItem('adminLoggedIn', 'true');
        localStorage.setItem('adminEmail', email);
        
        showAlert('Login successful! Redirecting to dashboard...', 'success');
        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1500);
    } else {
        showAlert('Invalid admin credentials', 'error');
    }
}

// Customer Authentication
function handleCustomerLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Get stored users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Store user session
        localStorage.setItem('customerLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        showAlert('Login successful! Welcome back!', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        showAlert('Invalid email or password', 'error');
    }
}

function handleCustomerRegister(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    // Validation
    if (password !== confirmPassword) {
        showAlert('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showAlert('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showAlert('Email already registered', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showAlert('Registration successful! Please login.', 'success');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

// Admin Dashboard Functions
function initializeAdminDashboard() {
    // Check if admin is logged in
    if (!localStorage.getItem('adminLoggedIn')) {
        window.location.href = 'admin-login.html';
        return;
    }
    
    // Navigation
    document.querySelectorAll('.admin-nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            switchSection(section);
        });
    });
    
    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }
    
    // Logout
    const logoutBtn = document.getElementById('adminLogout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleAdminLogout);
    }
    
    // Initialize modals
    initializeAdminModals();
    
    // Load initial data
    loadDashboardData();
}

function switchSection(sectionName) {
    // Update navigation
    document.querySelectorAll('.admin-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
    
    // Update page title
    const pageTitle = document.getElementById('pageTitle');
    pageTitle.textContent = sectionName.charAt(0).toUpperCase() + sectionName.slice(1);
    
    // Show section
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`${sectionName}-section`).classList.add('active');
}

function toggleSidebar() {
    const sidebar = document.querySelector('.admin-sidebar');
    const main = document.querySelector('.admin-main');
    
    sidebar.classList.toggle('collapsed');
    main.classList.toggle('sidebar-collapsed');
}

function handleAdminLogout() {
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('adminEmail');
    window.location.href = 'admin-login.html';
}

function loadDashboardData() {
    // Load products for products table
    if (products.length > 0) {
        loadAdminProducts();
    }
    
    // Load offers for offers table
    loadAdminOffers();
    
    // Load dashboard statistics
    loadDashboardStats();
}

function loadDashboardStats() {
    // Update dashboard statistics
    const totalProducts = document.getElementById('totalProducts');
    const totalUsers = document.getElementById('totalUsers');
    const totalOrders = document.getElementById('totalOrders');
    
    if (totalProducts) {
        totalProducts.textContent = products.length;
    }
    
    if (totalUsers) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        totalUsers.textContent = users.length;
    }
    
    if (totalOrders) {
        // For now, show cart items as orders (in a real app, this would be actual orders)
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        totalOrders.textContent = orders.length;
    }
}

// ====== ADMIN PANEL MANAGEMENT ======

// Product Management
function loadAdminProducts() {
    const productsTableBody = document.getElementById('productsTableBody');
    if (!productsTableBody) return;

    productsTableBody.innerHTML = products.map(product => `
        <tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>₹${product.price}</td>
            <td>₹${product.originalPrice || product.price}</td>
            <td>${product.stock || 'N/A'}</td>
            <td>
                <button class="admin-btn-primary" onclick="editProduct(${product.id})" style="padding: 6px 12px; font-size: 0.8rem;">Edit</button>
                <button class="admin-logout-btn" onclick="deleteProduct(${product.id})" style="padding: 6px 12px; font-size: 0.8rem; margin-left: 8px;">Delete</button>
            </td>
        </tr>
    `).join('');
}

function addProduct() {
    document.getElementById('productModalTitle').textContent = 'Add Product';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    document.getElementById('productModal').classList.add('show');
}

function editProduct(productId) {
    const product = products.find(p => p.id == productId);
    if (!product) return;

    document.getElementById('productModalTitle').textContent = 'Edit Product';
    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productMrp').value = product.originalPrice || product.price;
    document.getElementById('productStock').value = product.stock || '';
    document.getElementById('productImage').value = product.image || '';
    document.getElementById('productDescription').value = product.description || '';
    document.getElementById('productDosage').value = product.dosage || '';
    document.getElementById('productManufacturer').value = product.manufacturer || '';

    document.getElementById('productModal').classList.add('show');
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        // Remove from products array
        products = products.filter(p => p.id != productId);

        // Save to localStorage
        saveProductsToStorage();

        // Reload admin products table
        loadAdminProducts();

        // Update main website
        updateMainWebsiteProducts();

        showAlert('Product deleted successfully!', 'success');
    }
}

function handleProductFormSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const productData = {
        id: formData.get('id') || Date.now(),
        name: formData.get('name'),
        category: formData.get('category'),
        price: parseFloat(formData.get('price')),
        originalPrice: parseFloat(formData.get('originalPrice')),
        stock: parseInt(formData.get('stock')) || 0,
        image: formData.get('image') || 'https://via.placeholder.com/300x200?text=Product',
        description: formData.get('description') || '',
        dosage: formData.get('dosage') || '',
        manufacturer: formData.get('manufacturer') || '',
        rating: 4.5
    };

    const existingIndex = products.findIndex(p => p.id == productData.id);

    if (existingIndex >= 0) {
        // Update existing product
        products[existingIndex] = productData;
        showAlert('Product updated successfully!', 'success');
    } else {
        // Add new product
        products.push(productData);
        showAlert('Product added successfully!', 'success');
    }

    // Save to localStorage
    saveProductsToStorage();

    // Close modal
    document.getElementById('productModal').classList.remove('show');

    // Reload admin products table
    loadAdminProducts();

    // Update main website
    updateMainWebsiteProducts();
}

function saveProductsToStorage() {
    localStorage.setItem('adminProducts', JSON.stringify(products));
}

// Offers Management
let offers = JSON.parse(localStorage.getItem('adminOffers')) || [
    {
        id: 1,
        title: 'Welcome Discount',
        discount: 15,
        code: 'WELCOME15',
        description: 'Get 15% off on your first order',
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        active: true
    },
    {
        id: 2,
        title: 'Flash Sale',
        discount: 25,
        code: 'FLASH25',
        description: 'Limited time offer - 25% off on all medicines',
        startDate: '2024-01-01',
        endDate: '2024-12-31',
        active: true
    }
];

function loadAdminOffers() {
    const offersTableBody = document.getElementById('offersTableBody');
    if (!offersTableBody) return;

    offersTableBody.innerHTML = offers.map(offer => `
        <tr>
            <td>${offer.id}</td>
            <td>${offer.title}</td>
            <td>${offer.discount}%</td>
            <td><code>${offer.code}</code></td>
            <td>${offer.description}</td>
            <td>
                <span class="status-badge ${offer.active ? 'active' : 'inactive'}">
                    ${offer.active ? 'Active' : 'Inactive'}
                </span>
            </td>
            <td>
                <button class="admin-btn-primary" onclick="editOffer(${offer.id})" style="padding: 6px 12px; font-size: 0.8rem;">Edit</button>
                <button class="admin-logout-btn" onclick="deleteOffer(${offer.id})" style="padding: 6px 12px; font-size: 0.8rem; margin-left: 8px;">Delete</button>
            </td>
        </tr>
    `).join('');
}

function addOffer() {
    document.getElementById('offerModalTitle').textContent = 'Add Offer';
    document.getElementById('offerForm').reset();
    document.getElementById('offerId').value = '';
    document.getElementById('offerActive').checked = true;
    document.getElementById('offerModal').classList.add('show');
}

function editOffer(offerId) {
    const offer = offers.find(o => o.id == offerId);
    if (!offer) return;

    document.getElementById('offerModalTitle').textContent = 'Edit Offer';
    document.getElementById('offerId').value = offer.id;
    document.getElementById('offerTitle').value = offer.title;
    document.getElementById('offerDiscount').value = offer.discount;
    document.getElementById('offerCode').value = offer.code;
    document.getElementById('offerDescription').value = offer.description;
    document.getElementById('offerStartDate').value = offer.startDate || '';
    document.getElementById('offerEndDate').value = offer.endDate || '';
    document.getElementById('offerActive').checked = offer.active;

    document.getElementById('offerModal').classList.add('show');
}

function deleteOffer(offerId) {
    if (confirm('Are you sure you want to delete this offer?')) {
        offers = offers.filter(o => o.id != offerId);
        saveOffersToStorage();
        loadAdminOffers();
        updateMainWebsiteOffers();
        showAlert('Offer deleted successfully!', 'success');
    }
}

function handleOfferFormSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const offerData = {
        id: formData.get('id') || Date.now(),
        title: formData.get('title'),
        discount: parseInt(formData.get('discount')),
        code: formData.get('code').toUpperCase(),
        description: formData.get('description'),
        startDate: formData.get('startDate') || '',
        endDate: formData.get('endDate') || '',
        active: formData.get('active') === 'on'
    };

    const existingIndex = offers.findIndex(o => o.id == offerData.id);

    if (existingIndex >= 0) {
        offers[existingIndex] = offerData;
        showAlert('Offer updated successfully!', 'success');
    } else {
        offers.push(offerData);
        showAlert('Offer added successfully!', 'success');
    }

    saveOffersToStorage();
    document.getElementById('offerModal').classList.remove('show');
    loadAdminOffers();
    updateMainWebsiteOffers();
}

function saveOffersToStorage() {
    localStorage.setItem('adminOffers', JSON.stringify(offers));
}

// Update Main Website Functions
function updateMainWebsiteProducts() {
    // Update homepage products if on homepage
    if (document.getElementById('homepage-products')) {
        displayHomepageProducts();
    }

    // Update products page if exists
    if (window.location.pathname.includes('products.html')) {
        // This would be handled by the products page's loadProducts function
        console.log('Products updated - refresh products page to see changes');
    }
}

function updateMainWebsiteOffers() {
    // Update offers page if exists
    if (window.location.pathname.includes('offers.html')) {
        // This would be handled by the offers page's loadOffers function
        console.log('Offers updated - refresh offers page to see changes');
    }
}

// Modal Event Handlers
function initializeAdminModals() {
    // Product Modal
    const addProductBtn = document.getElementById('addProductBtn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', addProduct);
    }

    const closeProductModal = document.getElementById('closeProductModal');
    if (closeProductModal) {
        closeProductModal.addEventListener('click', () => {
            document.getElementById('productModal').classList.remove('show');
        });
    }

    const cancelProductBtn = document.getElementById('cancelProductBtn');
    if (cancelProductBtn) {
        cancelProductBtn.addEventListener('click', () => {
            document.getElementById('productModal').classList.remove('show');
        });
    }

    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', handleProductFormSubmit);
    }

    // Offer Modal
    const addOfferBtn = document.getElementById('addOfferBtn');
    if (addOfferBtn) {
        addOfferBtn.addEventListener('click', addOffer);
    }

    const closeOfferModal = document.getElementById('closeOfferModal');
    if (closeOfferModal) {
        closeOfferModal.addEventListener('click', () => {
            document.getElementById('offerModal').classList.remove('show');
        });
    }

    const cancelOfferBtn = document.getElementById('cancelOfferBtn');
    if (cancelOfferBtn) {
        cancelOfferBtn.addEventListener('click', () => {
            document.getElementById('offerModal').classList.remove('show');
        });
    }

    const offerForm = document.getElementById('offerForm');
    if (offerForm) {
        offerForm.addEventListener('submit', handleOfferFormSubmit);
    }

    // Close modals when clicking outside
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('admin-modal')) {
            event.target.classList.remove('show');
        }
    });
}

// Customer Auth Page Functions
function initializeAuthPage() {
    // Tab switching for login/register page
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update tabs
            authTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Update forms
            document.querySelectorAll('.auth-form').forEach(form => {
                form.classList.remove('active');
            });
            document.getElementById(`${tabName}Form`).classList.add('active');
        });
    });
    
    // Form submissions
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', handleAdminLogin);
    }
    
    const customerLoginForm = document.getElementById('customerLoginForm');
    if (customerLoginForm) {
        customerLoginForm.addEventListener('submit', handleCustomerLogin);
    }
    
    const customerRegisterForm = document.getElementById('customerRegisterForm');
    if (customerRegisterForm) {
        customerRegisterForm.addEventListener('submit', handleCustomerRegister);
    }
}

// Check authentication status on page load
function checkAuthStatus() {
    // Admin dashboard check
    if (window.location.pathname.includes('admin-dashboard.html')) {
        initializeAdminDashboard();
    }
    
    // Auth pages check
    if (window.location.pathname.includes('login.html') || 
        window.location.pathname.includes('register.html') ||
        window.location.pathname.includes('admin-login.html')) {
        initializeAuthPage();
    }
}

function openPrescriptionModal() {
    const modal = document.getElementById('prescriptionModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closePrescriptionModal() {
    const modal = document.getElementById('prescriptionModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    // Initialize common features (preloader, popup, etc.)
    setupCommonFeatures();

    const modal = document.getElementById('prescriptionModal');
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === this) {
                closePrescriptionModal();
            }
        });
    }
});

// Fallback: Ensure preloader hides on window load
window.addEventListener('load', function() {
    const loading = document.getElementById('loading');
    if (loading && !loading.classList.contains('hidden')) {
        loading.classList.add('hidden');
        setTimeout(() => {
            loading.style.display = 'none';
        }, 600);
    }
});
