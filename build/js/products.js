
let allProducts = [];
let currentCategory = 'all';

// Load products when page loads
window.onload = function() {
    loadProducts();
    checkUserSession();
};

// Check if user is logged in
function checkUserSession() {
    // This is a simple check - in a real application, you'd verify the session on the server
    const username = sessionStorage.getItem('username');
    
    if (username) {
        document.getElementById('userInfo').textContent = 'Welcome, ' + username;
        document.getElementById('logoutBtn').style.display = 'block';
    }
}

// Load products from server
function loadProducts(category) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '<p class="loading">Loading products...</p>';
    
    let url = 'products';
    if (category && category !== 'all') {
        url += '?category=' + category;
    }
    
    fetch(url)
        .then(response => response.json())
        .then(products => {
            allProducts = products;
            displayProducts(products);
        })
        .catch(error => {
            console.error('Error loading products:', error);
            productsGrid.innerHTML = '<p class="loading">Error loading products. Please try again later.</p>';
        });
}

// Display products on the page
function displayProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<p class="loading">No products found.</p>';
        return;
    }
    
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        // Create product image placeholder with emoji based on category
        let emoji = '📦';
        if (product.category === 'Electronics') {
            if (product.productName.includes('Laptop')) emoji = '💻';
            else if (product.productName.includes('Phone')) emoji = '📱';
            else if (product.productName.includes('Headphone')) emoji = '🎧';
        } else if (product.category === 'Clothing') {
            if (product.productName.includes('Shirt')) emoji = '👕';
            else if (product.productName.includes('Jeans')) emoji = '👖';
        }
        
        productCard.innerHTML = `
            <div class="product-image">${emoji}</div>
            <div class="product-info">
                <h3 class="product-name">${product.productName}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-category">${product.category}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-stock">In Stock: ${product.stockQuantity}</div>
                <button class="btn btn-primary btn-full" onclick="addToCart(${product.productId})">Add to Cart</button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Filter products by category
function filterProducts(category) {
    currentCategory = category;
    
    // Update active button
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Load products with filter
    loadProducts(category);
}

// Add to cart function (placeholder)
function addToCart(productId) {
    // In a real application, this would add the product to the cart in the database
    alert('Product added to cart! (Product ID: ' + productId + ')\n\nCart functionality will be implemented in the full version.');
}


