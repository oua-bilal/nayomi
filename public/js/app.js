// Menu Items Database - French Tacos Menu
const categoryLabels = {
    all: 'Tous',
    tacos: 'Tacos français',
    sides: 'Frites & accompagnements',
    desserts: 'Desserts',
    drinks: 'Boissons'
};

const menuItems = [
    {
        id: 1,
        name: "Classique Taco",
        category: "tacos",
        price: 6.99,
        description: "Poulet grillé, fromage, frites & sauce maison",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 2,
        name: "Beef & Bacon",
        category: "tacos",
        price: 7.99,
        description: "Bœuf tendre, bacon croustillant, frites & cheddar",
        image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 3,
        name: "Spicy Merguez",
        category: "tacos",
        price: 7.49,
        description: "Merguez épicée, frites, salade & sauce spéciale",
        image: "https://images.unsplash.com/photo-1604908832364-732acaa20db9?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 4,
        name: "Jambón Jamón",
        category: "tacos",
        price: 8.49,
        description: "Jambon ibérique, fromage, frites & mayo truffée",
        image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 5,
        name: "Cheese Lovers",
        category: "tacos",
        price: 7.99,
        description: "Fromage fondant, bacon, frites croustillantes",
        image: "https://images.unsplash.com/photo-1447078806655-40579c2520d6?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 6,
        name: "Grilled Chicken",
        category: "tacos",
        price: 6.99,
        description: "Poulet mariné grillé, frites, légumes et mayo maison",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 7,
        name: "Belgian Fries",
        category: "sides",
        price: 3.99,
        description: "Frites belges croustillantes à la fleur de sel",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 8,
        name: "Frites avec sauce",
        category: "sides",
        price: 4.99,
        description: "Frites belges servies avec deux sauces au choix",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 9,
        name: "Cheese Fries",
        category: "sides",
        price: 5.49,
        description: "Frites belges avec fromage fondu et herbes fraîches",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 10,
        name: "Waffle Dessert",
        category: "desserts",
        price: 5.99,
        description: "Gaufre belge maison nappée de chocolat",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 11,
        name: "Chocolate Tart",
        category: "desserts",
        price: 4.99,
        description: "Tarte au chocolat belge intense et gourmande",
        image: "https://images.unsplash.com/photo-1542826438-0c514d5af920?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 12,
        name: "Coca Cola",
        category: "drinks",
        price: 2.50,
        description: "Boisson gazeuse rafraîchissante",
        image: "https://images.unsplash.com/photo-1554866585-acbb2b841e34?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 13,
        name: "Tropical Juice",
        category: "drinks",
        price: 3.49,
        description: "Jus frais tropical pour une touche fruitée",
        image: "https://images.unsplash.com/photo-1547516508-94c3c47c4c7e?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 14,
        name: "Belgian Beer",
        category: "drinks",
        price: 4.99,
        description: "Bière belge bien fraîche",
        image: "https://images.unsplash.com/photo-1541542684-98beca64a5b3?auto=format&fit=crop&w=700&q=80"
    }
];

// Chef Specials - French Tacos Specials
const chefSpecials = [
    {
        id: 101,
        name: "Triple Cheese Taco",
        category: "special",
        price: 7.99,
        originalPrice: 10.99,
        description: "Tacos premium au triple fromage et bacon croustillant",
        icon: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 102,
        name: "Deluxe Merguez",
        category: "special",
        price: 8.49,
        originalPrice: 11.99,
        description: "Merguez épicée, mayo truffée et portion de frites",
        icon: "SPICY",
        image: "https://images.unsplash.com/photo-1594007650326-bd03c3e0f5f1?auto=format&fit=crop&w=700&q=80"
    },
    {
        id: 103,
        name: "Belgian Waffle Combo",
        category: "special",
        price: 6.99,
        originalPrice: 9.99,
        description: "Gaufre belge + frites + boisson pour une pause gourmande",
        icon: "COMBO",
        image: "https://images.unsplash.com/photo-1518241353330-70a0adb9778d?auto=format&fit=crop&w=700&q=80"
    }
];

// Sample Reviews
const reviews = [
    {
        name: "Marie Laurent",
        rating: 5,
        text: "Absolutely delicious! Best French tacos in Brussels! Will come back again.",
        date: "2024-05-15"
    },
    {
        name: "Johan De Cock",
        rating: 5,
        text: "Fantastic tacos! Belgian quality ingredients and authentic French taste!",
        date: "2024-05-10"
    },
    {
        name: "Sophie Dupont",
        rating: 5,
        text: "Great service and amazing tacos! The fries are perfectly crispy!",
        date: "2024-05-05"
    },
    {
        name: "Pierre Beaumont",
        rating: 4,
        text: "Very good! Love the Merguez taco. Will recommend to friends!",
        date: "2024-04-28"
    }
];

// Shopping Cart
let cart = [];

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    displayMenuItems('all');
    displaySpecials();
    displayReviews();
    setupEventListeners();
    loadCartFromStorage();
    setTimeout(() => {
        showNotification('Hey ! Bienvenue sur Nayomi. Découvrez nos meilleures spécialités.');
    }, 500);
});

// Display Menu Items
function displayMenuItems(category) {
    const foodGrid = document.getElementById('foodGrid');
    foodGrid.innerHTML = '';

    let filtered = menuItems;
    if (category !== 'all') {
        filtered = menuItems.filter(item => item.category === category);
    }

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'food-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="food-image">
            <div class="food-info">
                <h3 class="food-name">${item.name}</h3>
                <span class="food-category">${categoryLabels[item.category] || item.category}</span>
                <p class="food-description">${item.description}</p>
                <div class="food-footer">
                    <span class="food-price">DH ${item.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${item.id})">Ajouter</button>
                </div>
            </div>
        `;
        foodGrid.appendChild(card);
    });
}

// Display Chef Specials
function displaySpecials() {
    const specialsGrid = document.getElementById('specialsGrid');
    specialsGrid.innerHTML = '';

    chefSpecials.forEach(special => {
        const card = document.createElement('div');
        card.className = 'special-card';
        const discount = Math.round(((special.originalPrice - special.price) / special.originalPrice) * 100);
        card.innerHTML = `
            <img src="${special.image}" alt="${special.name}" class="special-image">
            <div class="special-icon">${special.icon}</div>
            <h3>${special.name}</h3>
            <p>${special.description}</p>
            <div class="special-pricing">
                <span class="original-price">DH ${special.originalPrice.toFixed(2)}</span>
                <span class="sale-price">DH ${special.price.toFixed(2)}</span>
            </div>
            <div class="special-savings">Économisez ${discount}%</div>
            <button class="special-btn" onclick="addSpecialToCart(${special.id})">Ajouter</button>
        `;
        specialsGrid.appendChild(card);
    });
}

// Display Reviews
function displayReviews() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    reviewsGrid.innerHTML = '';

    reviews.forEach(review => {
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div class="review-header">
                <span class="reviewer-name">${review.name}</span>
                <span class="stars">${stars}</span>
            </div>
            <p class="review-text">"${review.text}"</p>
            <p class="review-date">${new Date(review.date).toLocaleDateString()}</p>
        `;
        reviewsGrid.appendChild(card);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Category tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.getAttribute('data-category');
            displayMenuItems(category);
        });
    });

    // Cart button
    document.getElementById('cartBtn').addEventListener('click', openCart);

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            menuToggle.classList.toggle('active');
        });
    }

    // Contact form
    document.getElementById('contactForm').addEventListener('submit', handleContactForm);
}

// Add to Cart
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    if (!item) return;

    const existingItem = cart.find(c => c.id === itemId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    updateCartCount();
    saveCartToStorage();
    showNotification(`${item.name} ajouté au panier !`);
}

// Add Special to Cart
function addSpecialToCart(specialId) {
    const special = chefSpecials.find(s => s.id === specialId);
    if (!special) return;

    const cartItem = {
        id: special.id,
        name: special.name,
        price: special.price,
        quantity: 1,
        isSpecial: true
    };

    const existingItem = cart.find(c => c.id === specialId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(cartItem);
    }

    updateCartCount();
    saveCartToStorage();
    showNotification(`${special.name} ajouté au panier !`);
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

// Open Cart
function openCart() {
    displayCartItems();
    document.getElementById('cartModal').classList.add('active');
}

// Close Cart
function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
}

// Display Cart Items
function displayCartItems() {
    const cartItems = document.getElementById('cartItems');
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999; padding: 2rem;">Votre panier est vide</p>';
    } else {
        cart.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p>DH ${item.price.toFixed(2)} each</p>
                </div>
                <div class="item-quantity">
                    <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
                <span class="item-price">DH ${(item.price * item.quantity).toFixed(2)}</span>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            `;
            cartItems.appendChild(itemDiv);
        });
    }

    updateCartSummary();
}

// Change Quantity
function changeQuantity(itemId, change) {
    const item = cart.find(c => c.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            displayCartItems();
            saveCartToStorage();
        }
    }
}

// Remove from Cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartCount();
    displayCartItems();
    saveCartToStorage();
}

// Update Cart Summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `DH ${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `DH ${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `DH ${total.toFixed(2)}`;
}

// Proceed to Checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Votre panier est vide !');
        return;
    }

    displayCheckoutSummary();
    document.getElementById('checkoutModal').classList.add('active');
    closeCart();
}

// Display Checkout Summary
function displayCheckoutSummary() {
    const checkoutSummary = document.getElementById('checkoutSummary');
    let html = '';

    cart.forEach(item => {
        html += `
            <div class="summary-item">
                <span>${item.name} x${item.quantity}</span>
                <span>DH ${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    });

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    html += `
        <div style="border-top: 1px solid #ddd; margin-top: 0.5rem; padding-top: 0.5rem;">
            <div class="summary-item">
                <span>Subtotal</span>
                <span>DH ${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-item">
                <span>Tax (10%)</span>
                <span>DH ${tax.toFixed(2)}</span>
            </div>
            <div class="summary-item" style="font-weight: bold; font-size: 1.1rem; color: var(--primary-orange);">
                <span>Total</span>
                <span>DH ${total.toFixed(2)}</span>
            </div>
        </div>
    `;

    checkoutSummary.innerHTML = html;
}

// Send to WhatsApp
function sendToWhatsApp() {
    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const address = document.getElementById('customerAddress').value.trim();
    const notes = document.getElementById('customerNotes').value.trim();

    if (!name || !phone || !address) {
        alert('Please fill in all required fields');
        return;
    }

    // Build order message
    let message = `*Nayomi - Commande en ligne*\n\n`;
    message += `*Détails client:*\n`;
    message += `Nom: ${name}\n`;
    message += `Adresse: ${address}\n`;
    message += `Téléphone: ${phone}\n\n`;
    message += `*Articles commandés:*\n`;

    cart.forEach(item => {
        message += `• ${item.name} x${item.quantity} = DH ${ (item.price * item.quantity).toFixed(2) }\n`;
    });

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    message += `\n*Résumé de la commande:*\n`;
    message += `Subtotal: DH ${subtotal.toFixed(2)}\n`;
    message += `Tax: DH ${tax.toFixed(2)}\n`;
    message += `Total: DH ${total.toFixed(2)}\n\n`;

    if (notes) {
        message += `*Special Instructions:*\n${notes}\n\n`;
    }

    message += `_Commande passée depuis le site Nayomi_`;

    // Encode message for WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = phone.replace(/\D/g, ''); // Remove non-digit characters

    // Open WhatsApp
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');

    // Clear cart after sending
    setTimeout(() => {
        clearCart();
        closeCheckout();
        showNotification('Order sent to WhatsApp! Our team will confirm shortly.');
    }, 500);
}

// Clear Cart
function clearCart() {
    cart = [];
    updateCartCount();
    displayCartItems();
    saveCartToStorage();
}

// Close Checkout
function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
}

// Handle Contact Form
function handleContactForm(e) {
    e.preventDefault();
    // Simulate form submission
    showNotification('Message sent successfully! We will contact you soon.');
    document.getElementById('contactForm').reset();
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #25d366;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Save Cart to Local Storage
function saveCartToStorage() {
    localStorage.setItem('restaurantCart', JSON.stringify(cart));
}

// Load Cart from Local Storage
function loadCartFromStorage() {
    const saved = localStorage.getItem('restaurantCart');
    if (saved) {
        try {
            cart = JSON.parse(saved);
            if (!Array.isArray(cart)) {
                cart = [];
            }
        } catch (error) {
            console.warn('Invalid cart data in localStorage, resetting cart.');
            cart = [];
            localStorage.removeItem('restaurantCart');
        }
        updateCartCount();
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
