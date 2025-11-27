// Base de datos simulada de usuarios
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si el usuario ya está logueado
    const usuarioLogueado = JSON.parse(localStorage.getItem('usuarioLogueado'));
    if (usuarioLogueado) {
        mostrarDashboard(usuarioLogueado);
        return;
    }
    
    // Crear partículas decorativas
    createParticles();
    
    // Alternar visibilidad de contraseña
    inicializarTogglePassword();
    
    // Manejar envío del formulario de login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', manejarLogin);
    }
    
    // Manejar envío del formulario de registro
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', manejarRegistro);
    }
    
    // Alternar entre login y registro
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');
    
    if (showRegister) {
        showRegister.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('loginForm').style.display = 'none';
            document.getElementById('registerForm').style.display = 'block';
            document.getElementById('errorMessage').style.display = 'none';
            document.getElementById('successMessage').style.display = 'none';
        });
    }
    
    if (showLogin) {
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('registerForm').style.display = 'none';
            document.getElementById('loginForm').style.display = 'block';
            document.getElementById('errorMessage').style.display = 'none';
            document.getElementById('successMessage').style.display = 'none';
        });
    }
});

// Función para inicializar el toggle de visibilidad de contraseña
function inicializarTogglePassword() {
    const passwordToggle = document.getElementById('passwordToggle');
    const passwordInput = document.getElementById('password');
    
    if (passwordToggle && passwordInput) {
        passwordToggle.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    }
    
    // Para el formulario de registro
    const regPasswordToggle = document.getElementById('reg-password-toggle');
    const regPasswordInput = document.getElementById('reg-password');
    
    if (regPasswordToggle && regPasswordInput) {
        regPasswordToggle.addEventListener('click', function() {
            const type = regPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            regPasswordInput.setAttribute('type', type);
            
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    }
    
    const regConfirmPasswordToggle = document.getElementById('reg-confirm-password-toggle');
    const regConfirmPasswordInput = document.getElementById('reg-confirm-password');
    
    if (regConfirmPasswordToggle && regConfirmPasswordInput) {
        regConfirmPasswordToggle.addEventListener('click', function() {
            const type = regConfirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            regConfirmPasswordInput.setAttribute('type', type);
            
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    }
}

// Función para manejar el login
function manejarLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    
    // Validar credenciales
    const usuario = usuarios.find(u => u.email === email && u.password === password);
    
    if (usuario) {
        // Login exitoso
        errorMessage.style.display = 'none';
        
        // Guardar usuario en localStorage
        localStorage.setItem('usuarioLogueado', JSON.stringify(usuario));
        
        // Mostrar dashboard
        mostrarDashboard(usuario);
    } else {
        // Mostrar error
        errorMessage.style.display = 'block';
        
        // Agregar animación de shake al formulario
        const loginForm = document.getElementById('loginForm');
        loginForm.classList.add('shake');
        setTimeout(() => {
            loginForm.classList.remove('shake');
        }, 500);
    }
}

// Función para manejar el registro
function manejarRegistro(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const telefono = document.getElementById('reg-phone').value;
    const password = document.getElementById('reg-password').value;
    const confirmPassword = document.getElementById('reg-confirm-password').value;
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    
    // Validaciones
    if (password !== confirmPassword) {
        errorMessage.textContent = 'Las contraseñas no coinciden';
        errorMessage.style.display = 'block';
        successMessage.style.display = 'none';
        return;
    }
    
    if (usuarios.find(u => u.email === email)) {
        errorMessage.textContent = 'Este correo electrónico ya está registrado';
        errorMessage.style.display = 'block';
        successMessage.style.display = 'none';
        return;
    }
    
    // Crear nuevo usuario
    const nuevoUsuario = {
        id: Date.now().toString(),
        nombre: nombre,
        email: email,
        telefono: telefono,
        password: password,
        fechaRegistro: new Date().toISOString()
    };
    
    // Agregar a la base de datos
    usuarios.push(nuevoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    
    // Mostrar mensaje de éxito
    errorMessage.style.display = 'none';
    successMessage.style.display = 'block';
    
    // Limpiar formulario
    document.getElementById('registerForm').reset();
    
    // Volver al formulario de login después de 2 segundos
    setTimeout(() => {
        document.getElementById('registerForm').style.display = 'none';
        document.getElementById('loginForm').style.display = 'block';
        successMessage.style.display = 'none';
    }, 2000);
}

// Función para mostrar el dashboard después del login
function mostrarDashboard(usuario) {
    document.querySelector('.login-container').style.display = 'none';
    document.getElementById('user-dashboard').style.display = 'block';
    document.getElementById('user-name').textContent = usuario.nombre;
    
    // Cargar y mostrar el carrito
    cargarCarrito();
    mostrarCarrito();
}

// Función para cerrar sesión
function cerrarSesion() {
    localStorage.removeItem('usuarioLogueado');
    location.reload();
}

// Función para crear partículas decorativas
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Tamaño aleatorio
        const size = Math.random() * 20 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Posición aleatoria
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Retraso de animación aleatorio
        particle.style.animationDelay = `${Math.random() * 15}s`;
        
        particlesContainer.appendChild(particle);
    }
}