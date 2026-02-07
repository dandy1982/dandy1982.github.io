// ===================================
// CONFIGURACIÓN SUPABASE
// ===================================

// IMPORTANTE: Reemplazá con tus credenciales de Supabase
const SUPABASE_URL = 'TU_SUPABASE_URL'; // Ej: https://xxxxx.supabase.co
const SUPABASE_ANON_KEY = 'TU_SUPABASE_ANON_KEY';

// Inicializar Supabase (solo si las credenciales están configuradas)
let supabase = null;
if (SUPABASE_URL && SUPABASE_ANON_KEY && SUPABASE_URL !== 'TU_SUPABASE_URL') {
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// ===================================
// CONFIGURACIÓN WHATSAPP Y EMAIL
// ===================================

const WHATSAPP_NUMBER = '5493511234567'; // Reemplazá con tu número (código de país + número sin espacios ni guiones)
const EMAIL_DESTINO = 'info@kvaingenieria.com'; // Email de destino

// ===================================
// DARK MODE
// ===================================

const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Cargar tema guardado
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ===================================
// MENU HAMBURGUESA
// ===================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===================================
// HEADER SCROLL
// ===================================

const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = 'var(--shadow-lg)';
        header.style.background = 'var(--bg-primary)';
    } else {
        header.style.boxShadow = 'var(--shadow-md)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// MODAL LOGIN
// ===================================

const loginBtn = document.getElementById('login-btn');
const loginFooter = document.getElementById('login-footer');
const loginModal = document.getElementById('login-modal');
const closeModal = document.querySelector('.close');
const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');

// Abrir modal
loginBtn.addEventListener('click', () => {
    loginModal.style.display = 'block';
});

loginFooter.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.style.display = 'block';
});

// Cerrar modal
closeModal.addEventListener('click', () => {
    loginModal.style.display = 'none';
    loginForm.reset();
    loginMessage.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
        loginForm.reset();
        loginMessage.style.display = 'none';
    }
});

// ===================================
// LOGIN CON SUPABASE
// ===================================

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Verificar si Supabase está configurado
    if (!supabase) {
        showLoginMessage('Por favor configurá las credenciales de Supabase en main.js', 'error');
        return;
    }
    
    try {
        // Autenticar con Supabase
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        });
        
        if (error) throw error;
        
        // Login exitoso
        showLoginMessage('¡Login exitoso! Redirigiendo al dashboard...', 'success');
        
        // Guardar sesión
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // Redirigir al dashboard después de 2 segundos
        setTimeout(() => {
            window.location.href = '/dashboard.html'; // Creá esta página para el dashboard
        }, 2000);
        
    } catch (error) {
        console.error('Error de login:', error);
        showLoginMessage('Email o contraseña incorrectos', 'error');
    }
});

function showLoginMessage(message, type) {
    loginMessage.textContent = message;
    loginMessage.className = `login-message ${type}`;
    loginMessage.style.display = 'block';
    
    if (type === 'success') {
        setTimeout(() => {
            loginMessage.style.display = 'none';
        }, 3000);
    }
}

// ===================================
// FORMULARIO DE CONTACTO
// ===================================

const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const whatsappBtn = document.getElementById('whatsapp-btn');

// Enviar por email (simulado - mailto)
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        nombre: document.getElementById('nombre').value,
        telefono: document.getElementById('telefono').value,
        email: document.getElementById('email-contact').value,
        servicio: document.getElementById('servicio').value,
        mensaje: document.getElementById('mensaje').value
    };
    
    // Crear mailto link
    const subject = `Consulta de ${formData.nombre} - ${formData.servicio}`;
    const body = `
Nombre: ${formData.nombre}
Teléfono: ${formData.telefono}
Email: ${formData.email}
Servicio: ${formData.servicio}

Mensaje:
${formData.mensaje}
    `.trim();
    
    const mailtoLink = `mailto:${EMAIL_DESTINO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Abrir cliente de email
    window.location.href = mailtoLink;
    
    // Mostrar mensaje de éxito
    showFormMessage('Se abrirá tu cliente de email. Si no se abre automáticamente, contactanos directamente.', 'success');
    
    // Limpiar formulario después de 3 segundos
    setTimeout(() => {
        contactForm.reset();
    }, 3000);
});

// Enviar por WhatsApp
whatsappBtn.addEventListener('click', () => {
    const formData = {
        nombre: document.getElementById('nombre').value,
        telefono: document.getElementById('telefono').value,
        email: document.getElementById('email-contact').value,
        servicio: document.getElementById('servicio').value,
        mensaje: document.getElementById('mensaje').value
    };
    
    // Validar campos requeridos
    if (!formData.nombre || !formData.telefono || !formData.email || !formData.servicio || !formData.mensaje) {
        showFormMessage('Por favor completá todos los campos antes de enviar por WhatsApp', 'error');
        return;
    }
    
    // Crear mensaje de WhatsApp
    const whatsappMessage = `
*Consulta desde KVA Ingeniería*

*Nombre:* ${formData.nombre}
*Teléfono:* ${formData.telefono}
*Email:* ${formData.email}
*Servicio:* ${formData.servicio}

*Mensaje:*
${formData.mensaje}
    `.trim();
    
    // Abrir WhatsApp
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappLink, '_blank');
    
    // Mostrar mensaje de éxito
    showFormMessage('Redirigiendo a WhatsApp...', 'success');
    
    // Limpiar formulario después de 2 segundos
    setTimeout(() => {
        contactForm.reset();
    }, 2000);
});

function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
    
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}

// ===================================
// BACK TO TOP BUTTON
// ===================================

const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// SMOOTH SCROLL PARA NAVEGACIÓN
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// ANIMACIONES DE SCROLL
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animaciones
document.querySelectorAll('.service-card, .feature-box, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// VERIFICAR SESIÓN AL CARGAR
// ===================================

window.addEventListener('load', () => {
    // Si hay un usuario logueado y estamos en la página principal, 
    // podríamos mostrar un mensaje o cambiar el botón
    const user = localStorage.getItem('user');
    if (user) {
        loginBtn.innerHTML = '<i class="fas fa-user-check"></i> Mi Dashboard';
        loginBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            window.location.href = '/dashboard.html';
        });
    }
});

console.log('KVA Ingeniería - Sitio cargado correctamente ✓');
