// Carrito de compras
let cart = [];
let cartCount = 0;

// Inicialización del carrito
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    setupCartEventListeners();
});

// Cargar carrito desde localStorage
function loadCart() {
    const savedCart = localStorage.getItem('happyPetsCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        cartCount = cart.reduce((total, item) => total + item.quantity, 0);
        updateCartCount();
    }
}

// Guardar carrito en localStorage
function saveCart() {
    localStorage.setItem('happyPetsCart', JSON.stringify(cart));
}

// Actualizar contador del carrito
function updateCartCount() {
    const countElement = document.querySelector('.cart-count');
    countElement.textContent = cartCount;
    
    // Animación
    const cartBtn = document.querySelector('.cart-btn');
    cartBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        cartBtn.style.transform = 'scale(1)';
    }, 300);
}

// Configurar event listeners del carrito
function setupCartEventListeners() {
    // Delegación de eventos para botones "Añadir al carrito"
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-add-to-cart') || e.target.closest('.btn-add-to-cart')) {
            const button = e.target.classList.contains('btn-add-to-cart') ? e.target : e.target.closest('.btn-add-to-cart');
            const productId = parseInt(button.dataset.id);
            addToCart(productId);
        }
    });
}

// Añadir producto al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    cartCount++;
    updateCartCount();
    saveCart();
    
    // Mostrar feedback
    showAddedToCartFeedback(product.name);
}

// Mostrar feedback de producto añadido
function showAddedToCartFeedback(productName) {
    const feedback = document.createElement('div');
    feedback.className = 'cart-feedback';
    feedback.innerHTML = `
        <i class="fas fa-check"></i> ${productName} añadido al carrito
    `;
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        feedback.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(feedback);
        }, 500);
    }, 3000);
}