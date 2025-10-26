/**
 * Sistema de Gestión de Apiarios - JavaScript Principal
 * Funcionalidades: navegación móvil, scroll reveal, FAQ accordion, año dinámico
 */

// ============================================
// CONFIGURACIÓN DE API BASE (para futura integración)
// ============================================
window.__API_BASE__ = 'https://api.apimarket.com/v1';

// ============================================
// UTILIDADES
// ============================================
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// ============================================
// NAVEGACIÓN MÓVIL
// ============================================
const initMobileMenu = () => {
    const menuToggle = $('#menuToggle');
    const nav = $('#nav');
    
    if (!menuToggle || !nav) return;
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        nav.classList.toggle('active');
        
        // Actualizar aria-expanded
        const isExpanded = menuToggle.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isExpanded);
        
        // Prevenir scroll del body cuando el menú está abierto
        document.body.style.overflow = isExpanded ? 'hidden' : '';
    });
    
    // Cerrar menú al hacer click en un enlace
    $$('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            nav.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
};

// ============================================
// HEADER SCROLL - Ocultar/mostrar al hacer scroll
// ============================================
const initHeaderScroll = () => {
    const header = $('#header');
    if (!header) return;
    
    let lastScroll = 0;
    const scrollThreshold = 100;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= scrollThreshold) {
            header.style.transform = 'translateY(0)';
            return;
        }
        
        if (currentScroll > lastScroll && currentScroll > scrollThreshold) {
            // Scroll down - ocultar header
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scroll up - mostrar header
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
};

// ============================================
// SCROLL REVEAL - Animación al hacer scroll
// ============================================
const initScrollReveal = () => {
    const revealElements = $$('.feature-card, .pricing-card, .faq-item, .demo-content');
    
    if (!revealElements.length) return;
    
    // Agregar clase reveal a los elementos
    revealElements.forEach(el => el.classList.add('reveal'));
    
    // Configurar IntersectionObserver
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Opcional: dejar de observar después de revelar
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => observer.observe(el));
};

// ============================================
// FAQ ACCORDION
// ============================================
const initFAQ = () => {
    const faqQuestions = $$('.faq-question');
    
    if (!faqQuestions.length) return;
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const isExpanded = question.getAttribute('aria-expanded') === 'true';
            const answer = question.nextElementSibling;
            
            // Cerrar todas las demás preguntas (opcional - comentar para permitir múltiples abiertas)
            faqQuestions.forEach(q => {
                if (q !== question) {
                    q.setAttribute('aria-expanded', 'false');
                    q.nextElementSibling.style.maxHeight = '0';
                }
            });
            
            // Toggle la pregunta actual
            question.setAttribute('aria-expanded', !isExpanded);
            
            if (!isExpanded) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0';
            }
        });
    });
};

// ============================================
// SMOOTH SCROLL para navegación
// ============================================
const initSmoothScroll = () => {
    $$('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignorar # solo
            if (href === '#') return;
            
            const target = $(href);
            if (!target) return;
            
            e.preventDefault();
            
            const headerHeight = $('#header')?.offsetHeight || 70;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });
};

// ============================================
// AÑO ACTUAL EN FOOTER
// ============================================
const updateCurrentYear = () => {
    const yearElement = $('#currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
};

// ============================================
// FORMULARIO DE CONTACTO - Validación básica
// ============================================
const initContactForm = () => {
    const form = $('.contact-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        const name = $('#name').value.trim();
        const email = $('#email').value.trim();
        const message = $('#message').value.trim();
        
        // Validación básica
        if (!name || !email || !message) {
            e.preventDefault();
            alert('Por favor, completa todos los campos.');
            return;
        }
        
        // Validación de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            e.preventDefault();
            alert('Por favor, ingresa un correo electrónico válido.');
            return;
        }
        
        // Si todo está bien, el formulario se enviará a Formspree
        // Nota: Reemplazar YOUR_FORM_ID en index.html con el ID real de Formspree
    });
};

// ============================================
// NAVEGACIÓN ACTIVA - Resaltar sección actual
// ============================================
const initActiveNavigation = () => {
    const sections = $$('section[id]');
    const navLinks = $$('.nav-link');
    
    if (!sections.length || !navLinks.length) return;
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -66% 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
};

// ============================================
// LAZY LOADING DE IMÁGENES (si se agregan)
// ============================================
const initLazyLoading = () => {
    const images = $$('img[data-src]');
    
    if (!images.length) return;
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
};

// ============================================
// PERFORMANCE - Preload de recursos críticos
// ============================================
const preloadCriticalResources = () => {
    // Precargar fuentes o recursos críticos si es necesario
    // Ejemplo: preload de imágenes hero
    const heroImages = $$('.hero img, .demo-placeholder img');
    heroImages.forEach(img => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = img.src;
        document.head.appendChild(link);
    });
};

// ============================================
// DETECCIÓN DE MODO OSCURO (opcional para futuro)
// ============================================
const detectDarkMode = () => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Guardar preferencia en localStorage
    const updateTheme = (e) => {
        const isDark = e.matches;
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    };
    
    prefersDark.addEventListener('change', updateTheme);
    updateTheme(prefersDark);
};

// ============================================
// ANALYTICS - Preparado para Google Analytics
// ============================================
const initAnalytics = () => {
    // Tracking de clicks en CTAs
    $$('.btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const btnText = btn.textContent.trim();
            console.log(`CTA clicked: ${btnText}`);
            
            // Aquí se puede integrar Google Analytics
            // gtag('event', 'cta_click', { button_text: btnText });
        });
    });
};

// ============================================
// INICIALIZACIÓN AL CARGAR EL DOM
// ============================================
const init = () => {
    // Funcionalidades core
    updateCurrentYear();
    initMobileMenu();
    initSmoothScroll();
    initScrollReveal();
    initFAQ();
    initContactForm();
    initActiveNavigation();
    initHeaderScroll();
    
    // Funcionalidades opcionales
    initLazyLoading();
    initAnalytics();
    
    // Log de inicialización
    console.log('✅ SGA Website initialized');
    console.log('🔗 API Base:', window.__API_BASE__);
};

// ============================================
// EJECUTAR AL CARGAR
// ============================================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ============================================
// SERVICE WORKER (opcional para PWA futuro)
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

// ============================================
// EXPORTAR PARA USO EXTERNO
// ============================================
window.SGA = {
    version: '1.0.0',
    apiBase: window.__API_BASE__,
    init
};
