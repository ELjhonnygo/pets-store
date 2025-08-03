// Sistema de checkout
document.addEventListener('DOMContentLoaded', function() {
    setupCheckoutEventListeners();
});

function setupCheckoutEventListeners() {
    // Abrir checkout desde el carrito
    document.querySelector('.cart-btn').addEventListener('click', function(e) {
        e.preventDefault();
        if (cartCount > 0) {
            openCheckout();
        } else {
            showFeedback('Tu carrito está vacío');
        }
    });
    
    // Navegación entre pasos
    document.querySelectorAll('.btn-next').forEach(btn => {
        btn.addEventListener('click', function() {
            const nextStep = this.dataset.next;
            goToStep(nextStep);
            
            // Actualizar resumen en paso 3
            if (nextStep === 'step-3') {
                updateOrderSummary();
            }
        });
    });
    
    document.querySelectorAll('.btn-prev').forEach(btn => {
        btn.addEventListener('click', function() {
            const prevStep = this.dataset.prev;
            goToStep(prevStep);
        });
    });
    
    // Cambiar método de pago
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener('change', function() {
            updatePaymentDetails();
        });
    });
    
    // Confirmar pedido
    document.getElementById('confirm-order')?.addEventListener('click', function() {
        confirmOrder();
    });
    
    // Cerrar checkout
    document.getElementById('close-checkout')?.addEventListener('click', function() {
        hideAllModals();
    });
}

function openCheckout() {
    hideAllModals();
    document.getElementById('checkout-modal').classList.add('show');
    goToStep('step-1');
    loadCheckoutData();
}

function goToStep(stepId) {
    document.querySelectorAll('.checkout-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById(stepId).classList.add('active');
}

function loadCheckoutData() {
    // Cargar productos en el resumen
    const orderItems = document.querySelector('.order-items');
    orderItems.innerHTML = '';
    
    let subtotal = 0;
    
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            const itemElement = document.createElement('div');
            itemElement.className = 'order-item';
            itemElement.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="order-item-info">
                    <div class="order-item-name">${product.name}</div>
                    <div>Cantidad: ${item.quantity}</div>
                </div>
                <div class="order-item-price">$${(product.price * item.quantity).toLocaleString()}</div>
            `;
            orderItems.appendChild(itemElement);
            
            subtotal += product.price * item.quantity;
        }
    });
    
    // Calcular totales
    const shippingCost = 5000; // Costo fijo de envío por ejemplo
    const total = subtotal + shippingCost;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toLocaleString()}`;
    document.getElementById('shipping-cost').textContent = `$${shippingCost.toLocaleString()}`;
    document.getElementById('order-total').textContent = `$${total.toLocaleString()}`;
    
    // Si hay usuario autenticado, completar datos
    if (currentUser) {
        document.getElementById('shipping-name').value = currentUser.name;
        document.getElementById('shipping-email').value = currentUser.email;
        document.getElementById('shipping-phone').value = currentUser.phone || '';
    }
}

function updatePaymentDetails() {
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    // Ocultar todos los detalles primero
    document.querySelectorAll('.payment-details').forEach(details => {
        details.style.display = 'none';
    });
    
    // Mostrar los detalles correspondientes
    if (paymentMethod === 'card') {
        document.getElementById('card-details').style.display = 'block';
    }
}

function updateOrderSummary() {
    const shippingName = document.getElementById('shipping-name').value;
    const shippingAddress = document.getElementById('shipping-address').value;
    const shippingCity = document.getElementById('shipping-city').value;
    
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    let paymentText = '';
    
    switch(paymentMethod) {
        case 'card':
            paymentText = 'Tarjeta de crédito/débito';
            break;
        case 'paypal':
            paymentText = 'PayPal';
            break;
        case 'transfer':
            paymentText = 'Transferencia bancaria';
            break;
    }
    
    document.getElementById('shipping-info-text').textContent = 
        `${shippingName}, ${shippingAddress}, ${shippingCity}`;
    
    document.getElementById('payment-info-text').textContent = paymentText;
}

function confirmOrder() {
    // Validar datos antes de confirmar
    const shippingForm = document.getElementById('shipping-form');
    const requiredInputs = shippingForm.querySelectorAll('[required]');
    let isValid = true;
    
    requiredInputs.forEach(input => {
        if (!input.value) {
            input.style.borderColor = 'red';
            isValid = false;
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    if (!isValid) {
        showFeedback('Por favor completa todos los campos requeridos');
        return;
    }
    
    // Generar número de pedido aleatorio
    const orderNumber = 'HP-' + Math.floor(1000 + Math.random() * 9000);
    document.getElementById('order-number').textContent = `Número de pedido: #${orderNumber}`;
    
    // Ir al paso de confirmación
    goToStep('step-4');
    
    // Limpiar carrito
    cart = [];
    cartCount = 0;
    updateCartCount();
    saveCart();
    
    // Aquí normalmente enviarías los datos a tu backend
    console.log('Pedido confirmado:', {
        orderNumber,
        customer: {
            name: document.getElementById('shipping-name').value,
            email: document.getElementById('shipping-email').value,
            address: document.getElementById('shipping-address').value,
            city: document.getElementById('shipping-city').value,
            phone: document.getElementById('shipping-phone').value
        },
        paymentMethod: document.querySelector('input[name="payment"]:checked').value,
        items: cart,
        total: document.getElementById('order-total').textContent
    });
}

function hideAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('show');
    });
}

function showFeedback(message) {
    const feedback = document.createElement('div');
    feedback.className = 'cart-feedback';
    feedback.innerHTML = `<i class="fas fa-check"></i> ${message}`;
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