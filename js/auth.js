// Sistema de autenticación
let currentUser = null;

document.addEventListener('DOMContentLoaded', function() {
    // Cargar usuario si está autenticado
    loadUser();
    setupAuthEventListeners();
});

function loadUser() {
    const user = localStorage.getItem('happyPetsUser');
    if (user) {
        currentUser = JSON.parse(user);
        updateAuthUI();
    }
}

function saveUser(user) {
    localStorage.setItem('happyPetsUser', JSON.stringify(user));
    currentUser = user;
    updateAuthUI();
}

function logout() {
    localStorage.removeItem('happyPetsUser');
    currentUser = null;
    updateAuthUI();
}

function updateAuthUI() {
    const authButtons = document.querySelector('.auth-buttons');
    
    if (currentUser) {
        authButtons.innerHTML = `
            <span>Hola, ${currentUser.name.split(' ')[0]}</span>
            <button id="logout-btn">Cerrar sesión</button>
        `;
        document.getElementById('logout-btn').addEventListener('click', logout);
    } else {
        authButtons.innerHTML = `
            <button id="login-btn"><i class="fas fa-user"></i> Iniciar sesión</button>
            <button id="register-btn">Registrarse</button>
        `;
        setupAuthEventListeners();
    }
}

function setupAuthEventListeners() {
    // Mostrar modal de autenticación
    document.getElementById('login-btn')?.addEventListener('click', showAuthModal);
    document.getElementById('register-btn')?.addEventListener('click', showAuthModal);
    
    // Cambiar entre login y registro
    document.getElementById('show-register')?.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('login-form').classList.remove('active');
        document.getElementById('register-form').classList.add('active');
    });
    
    document.getElementById('show-login')?.addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('register-form').classList.remove('active');
        document.getElementById('login-form').classList.add('active');
    });
    
    // Cerrar modal
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', hideAllModals);
    });
    
    // Enviar formularios
    document.getElementById('login-form')?.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        // Aquí iría la validación real con backend
        if (email && password) {
            // Simulamos un usuario
            saveUser({
                name: 'Usuario Demo',
                email: email,
                phone: '+56912345678'
            });
            hideAllModals();
            showFeedback('Sesión iniciada correctamente');
        }
    });
    
    document.getElementById('register-form')?.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const phone = document.getElementById('register-phone').value;
        
        if (name && email && password) {
            saveUser({
                name: name,
                email: email,
                phone: phone
            });
            hideAllModals();
            showFeedback('Cuenta creada correctamente');
        }
    });
}

function showAuthModal() {
    hideAllModals();
    document.getElementById('auth-modal').classList.add('show');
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