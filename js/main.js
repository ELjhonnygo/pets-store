// Base de datos de productos
const products = [
    {
        id: 1,
        name: "Alimento Premium para Gato Adulto",
        price: 25990,
        category: "gatos",
        subcategory: "alimento",
        image: "https://images.unsplash.com/photo-1574235664854-92e1da7d8a2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        badge: "Más vendido"
    },
    {
        id: 2,
        name: "Juguete Interactivo para Gato",
        price: 15990,
        category: "gatos",
        subcategory: "juguete",
        image: "https://images.unsplash.com/photo-1591769225440-811ad7d6eab2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        badge: "Nuevo"
    },
    {
        id: 3,
        name: "Alimento para Perro Adulto Raza Pequeña",
        price: 22990,
        category: "perros",
        subcategory: "alimento",
        image: "https://images.unsplash.com/photo-1589927986089-35812388d1f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
    },
    {
        id: 4,
        name: "Cama Ortopédica para Perro",
        price: 39990,
        category: "perros",
        subcategory: "accesorio",
        image: "https://images.unsplash.com/photo-1594149929911-78975a43d4f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
    },
    {
        id: 5,
        name: "Pechera para Gato",
        price: 12990,
        category: "gatos",
        subcategory: "accesorio",
        image: "https://images.unsplash.com/photo-1592194996308-7b43878e84b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
    },
    {
        id: 6,
        name: "Acuario 50 Litros",
        price: 89990,
        category: "peces",
        subcategory: "accesorio",
        image: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
    },
    {
        id: 7,
        name: "Alimento para Aves",
        price: 8990,
        category: "aves",
        subcategory: "alimento",
        image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
    },
    {
        id: 8,
        name: "Shampoo para Perros",
        price: 7990,
        category: "perros",
        subcategory: "cuidado",
        image: "https://images.unsplash.com/photo-1601758003122-53c40e686a19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
    }
];

// Categorías
const categories = [
    {
        name: "Perros",
        id: "perros",
        image: "https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1498&q=80"
    },
    {
        name: "Gatos",
        id: "gatos",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1443&q=80"
    },
    {
        name: "Peces",
        id: "peces",
        image: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
    },
    {
        name: "Aves",
        id: "aves",
        image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
    }
];

// Variables globales
let currentCategory = 'all';
let currentSubcategory = 'all';

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    createConfetti();
    renderCategories();
    renderProducts();
    setupEventListeners();
    setupTestimonialSlider();
});

// Renderizar categorías
function renderCategories() {
    const container = document.querySelector('.category-grid');
    container.innerHTML = '';
    
    categories.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.innerHTML = `
            <div class="category-img">
                <img src="${category.image}" alt="${category.name}">
            </div>
            <div class="category-info">
                <h3>${category.name}</h3>
                <a href="#" class="btn-small nav-link" data-category="${category.id}">Explorar</a>
            </div>
        `;
        container.appendChild(categoryCard);
    });
}

// Renderizar productos
function renderProducts() {
    const container = document.querySelector('.product-grid');
    const title = document.getElementById('products-title');
    container.innerHTML = '';
    
    // Filtrar productos
    let filteredProducts = products;
    
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === currentCategory);
        const categoryName = categories.find(c => c.id === currentCategory)?.name || '';
        title.textContent = `Productos para ${categoryName}`;
    } else {
        title.textContent = 'Todos los productos';
    }
    
    if (currentSubcategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.subcategory === currentSubcategory);
    }
    
    // Mostrar productos
    if (filteredProducts.length === 0) {
        container.innerHTML = '<p class="no-products">No hay productos en esta categoría</p>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        let badge = '';
        if (product.badge) {
            badge = `<div class="product-badge">${product.badge}</div>`;
        }
        
        productCard.innerHTML = `
            ${badge}
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <span class="price">$${product.price.toLocaleString()}</span>
                <button class="btn-add-to-cart" data-id="${product.id}">
                    <i class="fas fa-cart-plus"></i> Añadir al carrito
                </button>
            </div>
        `;
        container.appendChild(productCard);
    });
}

// Configurar event listeners
function setupEventListeners() {
    // Navegación por categorías
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            currentCategory = this.dataset.category;
            currentSubcategory = 'all';
            document.getElementById('subcategory-filter').value = 'all';
            renderProducts();
            
            // Scroll a productos
            document.querySelector('.products').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Filtro de subcategorías
    document.getElementById('subcategory-filter').addEventListener('change', function() {
        currentSubcategory = this.value;
        renderProducts();
    });
    
    // Botón "Ver productos"
    document.getElementById('view-products').addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector('.products').scrollIntoView({
            behavior: 'smooth'
        });
    });
    
    // Efecto scroll en navegación
    window.addEventListener('scroll', function() {
        const nav = document.getElementById('main-nav');
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

// Testimonial slider
function setupTestimonialSlider() {
    let currentTestimonial = 0;
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.testimonial-nav span');
    
    function showTestimonial(index) {
        testimonials.forEach(testimonial => testimonial.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        testimonials[index].classList.add('active');
        dots[index].classList.add('active');
        currentTestimonial = index;
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showTestimonial(index));
    });
    
    // Auto-rotate testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }, 5000);
}

// Animación de confeti
function createConfetti() {
    const container = document.getElementById('confetti-container');
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
        confetti.style.animationDelay = Math.random() * 5 + 's';
        confetti.style.backgroundColor = ['#FF6B6B', '#4ECDC4', '#FFE66D'][Math.floor(Math.random() * 3)];
        container.appendChild(confetti);
    }
}