// Datos de productos
const products = {
    sensei: {
        id: 'sensei',
        name: "SENSEI BIOESTIMULANTE 3en1",
        price: 45.00,
        image: "img 5.jpeg.jpeg",
        description: "Este producto aumenta la cosecha, fortalece raíces y mejora absorción de nutrientes.",
        features: ["Aumenta rendimiento", "Resistencia climática", "Fortalece raíces", "Compatible con fertilizantes", "Apto orgánico"],
        application: "Aplicar 2-3 ml por litro cada 15 días.",
        benefits: "Mejora calidad del fruto y reduce estrés."
    },
    aminoterra: {
        id: 'aminoterra',
        name: "Aminoterra",
        price: 52.00,
        image: "descarga.jpg",
        description: "Fertilizante líquido a base de proteínas hidrolizadas.",
        features: ["Proteínas hidrolizadas", "Alta concentración aminoácidos", "Favorece raíces", "Mejora floración"],
        application: "3-5 ml por litro cada 10-15 días.",
        benefits: "Estimula crecimiento vegetativo."
    },
    ergovit: {
        id: 'ergovit',
        name: "Ergovit",
        price: 48.00,
        image: "ergovit.jpg",
        description: "Bioestimulante orgánico que induce hormonas vegetales.",
        features: ["Induce hormonas", "Mejora resistencia", "Eficiencia fotosintética"],
        application: "2-4 ml por litro cada 15-20 días.",
        benefits: "Incrementa tolerancia al estrés."
    },
    bayfolan: {
        id: 'bayfolan',
        name: "Algas Bayfolan",
        price: 55.00,
        image: "ima4.jpg",
        description: "Extracto de algas marinas en formulación gel.",
        features: ["Ascophyllum nodosum", "Rico en polisacáridos", "Mejora uso del agua"],
        application: "3-4 ml por litro cada 10-12 días.",
        benefits: "Mejora vigor y producción."
    },
    aminotop: {
        id: 'aminotop',
        name: "Aminotop Plus",
        price: 60.00,
        image: "imgplus.jpg",
        description: "Polvo soluble con alta concentración de aminoácidos.",
        features: ["Alta concentración", "Enriquecido con algas", "Recuperación post-trasplante"],
        application: "1-2 g por litro cada 10-15 días.",
        benefits: "Ayuda en etapas críticas."
    },
    fercrisa: {
        id: 'fercrisa',
        name: "Fercrisa Premium",
        price: 65.00,
        image: "organ.jpg",
        description: "Formulado de origen animal con liberación controlada.",
        features: ["Liberación controlada", "Ideal para floración", "Mejora cuajado"],
        application: "50-100 kg/ha según cultivo.",
        benefits: "Mejora tamaño y calidad del fruto."
    }
};

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    inicializarMenuMovil();
    inicializarProductos();
    inicializarModalOfertas();
    actualizarContadorCarrito();
});

// Función para inicializar el menú móvil
function inicializarMenuMovil() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('show');
            const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
        });
        
        document.querySelectorAll('#nav-menu a').forEach(a => {
            a.addEventListener('click', function() {
                if (navMenu.classList.contains('show')) {
                    navMenu.classList.remove('show');
                }
            });
        });
    }
}

// Función para inicializar los productos en la página
function inicializarProductos() {
    const productsGrid = document.getElementById('productsGrid');
    
    if (productsGrid) {
        // Limpiar el grid
        productsGrid.innerHTML = '';
        
        // Crear tarjetas de productos
        Object.values(products).forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.setAttribute('data-product', product.id);
            
            productCard.innerHTML = `
                <div class="product-img" onmouseover="imgHover(this)" onmouseout="imgOut(this)">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="product-content">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="product-footer">
                        <span class="price">S/ ${product.price.toFixed(2)}</span>
                        <button class="btn view-detail" data-product="${product.id}" onclick="openProductModal(event)">Ver Detalles</button>
                        <button class="btn add-to-cart" data-product="${product.id}" onclick="agregarAlCarrito('${product.id}')">Agregar al Carrito</button>
                    </div>
                </div>
            `;
            
            productsGrid.appendChild(productCard);
        });
    }
}

// Función para inicializar el modal de ofertas
function inicializarModalOfertas() {
    const popup = document.getElementById("popup-overlay");
    const closeBtn = document.getElementById("close-popup");
    const btnOffer = document.getElementById("btn-offer");

    if (btnOffer && popup && closeBtn) {
        // Abrir el modal
        btnOffer.addEventListener("click", () => {
            popup.style.display = "flex";
        });

        // Cerrar con X
        closeBtn.addEventListener("click", () => {
            popup.style.display = "none";
        });

        // Cerrar al hacer clic afuera
        popup.addEventListener("click", e => {
            if (e.target === popup) popup.style.display = "none";
        });

        // Manejar envío del formulario
        const submitBtn = document.getElementById("popup-submit");
        if (submitBtn) {
            submitBtn.addEventListener("click", function() {
                const email = document.getElementById("popup-email").value;
                if (email && validateEmail(email)) {
                    mostrarNotificacion("¡Gracias por suscribirte! Te enviaremos ofertas pronto.");
                    popup.style.display = "none";
                    document.getElementById("popup-email").value = "";
                } else {
                    alert("Por favor ingresa un correo válido.");
                }
            });
        }
    }
}

// Funciones de utilidad
function imgHover(el) {
    const img = el.querySelector('img');
    if (img) img.style.transform = 'scale(1.05)';
}

function imgOut(el) {
    const img = el.querySelector('img');
    if (img) img.style.transform = 'scale(1)';
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function mostrarNotificacion(mensaje) {
    const notificacion = document.getElementById('notificacion');
    if (notificacion) {
        notificacion.textContent = mensaje;
        notificacion.classList.remove('notificacion-oculta');
        notificacion.classList.add('notificacion-mostrar');
        
        setTimeout(() => {
            notificacion.classList.remove('notificacion-mostrar');
            notificacion.classList.add('notificacion-oculta');
        }, 3000);
    }
}

// Función para buscar productos
function buscarProducto() {
    const productos = Object.values(products).map(p => p.name);
    const buscar = prompt("Ingrese el nombre del producto que desea buscar:");

    if (buscar === null) {
        return;
    }

    let encontrado = false;
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].toLowerCase().includes(buscar.toLowerCase())) {
            alert("¡Producto encontrado!: " + productos[i]);
            encontrado = true;
            break;
        }
    }

    if (!encontrado) {
        alert("No se encontró el producto");
    }
}

// Funciones para el modal de productos
function openProductModal(event) {
    const productId = event.currentTarget.getAttribute('data-product');
    const product = products[productId];
    
    if (!product) {
        console.warn('Producto no encontrado:', productId);
        return;
    }

    const container = document.getElementById('productDetailContent');
    container.innerHTML = '';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'product-detail-img';
    const imgEl = document.createElement('img');
    imgEl.src = product.image;
    imgEl.alt = product.name;
    imgEl.style.width = '100%';
    imgEl.loading = 'lazy';
    imgWrap.appendChild(imgEl);

    const info = document.createElement('div');
    info.className = 'product-detail-info';
    
    info.innerHTML = `
        <h2>${product.name}</h2>
        <div class="product-detail-price">S/ ${product.price.toFixed(2)}</div>
        <p>${product.description}</p>
        
        <div class="product-features">
            <h3>Características principales:</h3>
            <ul>
                ${product.features.map(f => `<li><i class="fas fa-check"></i> ${f}</li>`).join('')}
            </ul>
        </div>
        
        <div class="product-features">
            <h3>Modo de aplicación:</h3>
            <p>${product.application}</p>
        </div>
        
        <div class="product-features">
            <h3>Beneficios:</h3>
            <p>${product.benefits}</p>
        </div>
        
        <div class="product-actions">
            <button class="btn add-to-cart" onclick="agregarAlCarrito('${product.id}'); closeProductModal();">Agregar al Carrito</button>
            <a class="btn btn-whatsapp" target="_blank" rel="noopener" 
               href="https://wa.me/51970788331?text=${encodeURIComponent('Hola, estoy interesado en el producto ' + product.name)}">
                <i class="fab fa-whatsapp"></i> Consultar por WhatsApp
            </a>
            <button class="btn" onclick="closeProductModal()">Cerrar</button>
        </div>
    `;

    container.appendChild(imgWrap);
    container.appendChild(info);

    const modal = document.getElementById('productModal');
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
}

// Funciones para el formulario de contacto
function saludarUsuario() {
    const nombre = document.getElementById("inputNombre").value;
    if (nombre.trim() !== "") {
        alert("Hola " + nombre + ", gracias por escribirnos");
    }
}

function guardarMensaje() {
    const nombre = document.getElementById("inputNombre").value.trim();
    const mensaje = document.getElementById("inputMensaje").value.trim();

    if (nombre === "" || mensaje === "") {
        alert("Debes completar tu nombre y mensaje.");
        return;
    }

    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta-mensaje");

    tarjeta.innerHTML = `
        <strong>${nombre} dijo:</strong><br>
        <span class="texto-mensaje">${mensaje}</span><br><br>
        <button class="btn-modificar">Modificar</button>
        <button class="btn-eliminar">Eliminar</button>
    `;

    document.getElementById("mensajes-enviados").appendChild(tarjeta);

    const btnModificar = tarjeta.querySelector(".btn-modificar");
    const btnEliminar = tarjeta.querySelector(".btn-eliminar");

    btnEliminar.onclick = function () {
        tarjeta.remove();
    };

    btnModificar.onclick = function () {
        const nuevoMensaje = prompt("Escribe el nuevo mensaje:");
        if (nuevoMensaje !== null && nuevoMensaje.trim() !== "") {
            tarjeta.querySelector(".texto-mensaje").innerText = nuevoMensaje;
        }
    };

    document.getElementById("inputMensaje").value = "";
}
