// Carrito de compras
let carrito = [];

// Función para agregar productos al carrito
function agregarAlCarrito(productId) {
    const producto = products[productId];
    
    if (!producto) {
        console.error('Producto no encontrado:', productId);
        return;
    }
    
    // Verificar si el producto ya está en el carrito
    const itemExistente = carrito.find(item => item.id === productId);
    
    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        carrito.push({
            id: productId,
            nombre: producto.name,
            precio: producto.price,
            imagen: producto.image,
            cantidad: 1
        });
    }
    
    // Actualizar el contador del carrito
    actualizarContadorCarrito();
    
    // Mostrar notificación
    mostrarNotificacion(`¡${producto.name} agregado al carrito!`);
    
    // Guardar en localStorage
    guardarCarrito();
}

// Función para actualizar el contador del carrito
function actualizarContadorCarrito() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
        cartCount.textContent = totalItems;
    }
}

// Función para guardar el carrito en localStorage
function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Función para cargar el carrito desde localStorage
function cargarCarrito() {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        actualizarContadorCarrito();
    }
}

// Función para mostrar el carrito (se usará en login.html)
function mostrarCarrito() {
    const carritoContainer = document.getElementById('carrito-container');
    
    if (!carritoContainer) return;
    
    if (carrito.length === 0) {
        carritoContainer.innerHTML = '<p>Tu carrito está vacío</p>';
        return;
    }
    
    let html = `
        <h2>Tu Carrito de Compras</h2>
        <div class="cart-items">
    `;
    
    let total = 0;
    
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        
        html += `
            <div class="cart-item">
                <img src="${item.imagen}" alt="${item.nombre}">
                <div class="cart-item-info">
                    <h4>${item.nombre}</h4>
                    <p>S/ ${item.precio.toFixed(2)}</p>
                </div>
                <div class="cart-quantity">
                    <button onclick="cambiarCantidad('${item.id}', -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button onclick="cambiarCantidad('${item.id}', 1)">+</button>
                </div>
                <div class="cart-subtotal">
                    S/ ${subtotal.toFixed(2)}
                </div>
                <button class="btn-eliminar" onclick="eliminarDelCarrito('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    html += `
        </div>
        <div class="cart-total">
            Total: S/ ${total.toFixed(2)}
        </div>
        <button class="btn" onclick="realizarPedido()">Realizar Pedido</button>
        <button class="btn" onclick="vaciarCarrito()">Vaciar Carrito</button>
    `;
    
    carritoContainer.innerHTML = html;
}

// Función para cambiar la cantidad de un producto en el carrito
function cambiarCantidad(productId, cambio) {
    const item = carrito.find(item => item.id === productId);
    
    if (item) {
        item.cantidad += cambio;
        
        if (item.cantidad <= 0) {
            eliminarDelCarrito(productId);
        } else {
            guardarCarrito();
            actualizarContadorCarrito();
            mostrarCarrito(); // Actualizar la vista si estamos en la página del carrito
        }
    }
}

// Función para eliminar un producto del carrito
function eliminarDelCarrito(productId) {
    carrito = carrito.filter(item => item.id !== productId);
    guardarCarrito();
    actualizarContadorCarrito();
    mostrarCarrito(); // Actualizar la vista si estamos en la página del carrito
}

// Función para vaciar el carrito
function vaciarCarrito() {
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        carrito = [];
        guardarCarrito();
        actualizarContadorCarrito();
        mostrarCarrito(); // Actualizar la vista si estamos en la página del carrito
        mostrarNotificacion('Carrito vaciado');
    }
}

/// Función para enviar pedido por WhatsApp
function enviarPedidoWhatsApp() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    // Obtener información del usuario logueado
    const usuarioLogueado = JSON.parse(localStorage.getItem('usuarioLogueado'));
    
    // Construir mensaje para WhatsApp
    let mensaje = "¡Hola! Quiero realizar el siguiente pedido:%0A%0A";
    
    // Agregar productos al mensaje
    carrito.forEach((item, index) => {
        mensaje += `*${index + 1}. ${item.nombre}*%0A`;
        mensaje += `Cantidad: ${item.cantidad}%0A`;
        mensaje += `Precio unitario: S/ ${item.precio.toFixed(2)}%0A`;
        mensaje += `Subtotal: S/ ${(item.precio * item.cantidad).toFixed(2)}%0A%0A`;
    });
    
    // Calcular total
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    mensaje += `*TOTAL: S/ ${total.toFixed(2)}*%0A%0A`;
    
    // Agregar información del cliente si está logueado
    if (usuarioLogueado) {
        mensaje += `*Información del cliente:*%0A`;
        mensaje += `Nombre: ${usuarioLogueado.nombre}%0A`;
        mensaje += `Email: ${usuarioLogueado.email}%0A`;
        mensaje += `Teléfono: ${usuarioLogueado.telefono}%0A%0A`;
    }
    
    mensaje += "Por favor, confirmen mi pedido y me indican las opciones de entrega. ¡Gracias!";
    
    // Número de WhatsApp de la empresa (reemplaza con el número real)
    const numeroWhatsApp = "51970788331";
    
    // Crear URL de WhatsApp
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;
    
    // Abrir WhatsApp en una nueva pestaña
    window.open(urlWhatsApp, '_blank');
    
    // Opcional: Mostrar confirmación
    mostrarNotificacion('Redirigiendo a WhatsApp para completar tu pedido');
}

// Función para realizar pedido (versión mejorada)
function realizarPedido() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    // Mostrar opciones de pedido
    const opcion = confirm(
        '¿Cómo deseas realizar tu pedido?\n\n' +
        'Click en "Aceptar" para enviar por WhatsApp\n' +
        'Click en "Cancelar" para solo confirmar en el sistema'
    );
    
    if (opcion) {
        // Enviar por WhatsApp
        enviarPedidoWhatsApp();
    } else {
        // Solo confirmar en el sistema
        const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        
        // Guardar pedido en localStorage
        guardarPedidoEnHistorial(total);
        
        alert(`¡Pedido confirmado en el sistema!\nTotal: S/ ${total.toFixed(2)}\n\nTe contactaremos pronto para coordinar la entrega.`);
    }
    
    // Vaciar carrito después del pedido (independientemente de la opción elegida)
    carrito = [];
    guardarCarrito();
    actualizarContadorCarrito();
    
    // Actualizar la vista si estamos en la página del carrito
    if (document.getElementById('carrito-container')) {
        mostrarCarrito();
    }
}

// Función para guardar pedido en el historial
function guardarPedidoEnHistorial(total) {
    const usuarioLogueado = JSON.parse(localStorage.getItem('usuarioLogueado'));
    const historialPedidos = JSON.parse(localStorage.getItem('historialPedidos')) || [];
    
    const nuevoPedido = {
        id: Date.now().toString(),
        fecha: new Date().toISOString(),
        productos: [...carrito],
        total: total,
        estado: 'pendiente',
        cliente: usuarioLogueado ? {
            nombre: usuarioLogueado.nombre,
            email: usuarioLogueado.email,
            telefono: usuarioLogueado.telefono
        } : null
    };
    
    historialPedidos.push(nuevoPedido);
    localStorage.setItem('historialPedidos', JSON.stringify(historialPedidos));
}

// Cargar el carrito al iniciar
document.addEventListener('DOMContentLoaded', function() {
    cargarCarrito();
    
    // Si estamos en la página de login, mostrar el carrito
    if (document.getElementById('carrito-container')) {
        mostrarCarrito();
    }
});