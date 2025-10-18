// --- Menú Lateral (Sidebar) ---
function openNav() {
    const sidebar = document.getElementById("sidebar");
    const mainContent = document.getElementById("main-content");
    
    // Para móvil, el ancho del sidebar es completo, para desktop es fijo
    // Usamos '768px' para ser consistente con la media query de CSS
    const sidebarWidth = window.innerWidth <= 767 ? "100%" : "250px";
    
    sidebar.style.width = sidebarWidth;
    
    // Solo desplaza el contenido (Push effect) si es desktop
    // Usamos '767' para la misma consistencia que arriba
    if (window.innerWidth > 767) {
        mainContent.style.marginLeft = "250px";
    }
    
    // Añade el detector de clics para cerrar al hacer clic fuera
    document.addEventListener('click', closeNavOnClickOutside);
}

function closeNav() {
    const sidebar = document.getElementById("sidebar");
    const mainContent = document.getElementById("main-content");
    
    sidebar.style.width = "0";
    mainContent.style.marginLeft = "0";
    
    // Remueve el detector de clics cuando el menú está cerrado
    document.removeEventListener('click', closeNavOnClickOutside);
}

// Función para cerrar el menú si se hace clic fuera de él o del botón de menú
function closeNavOnClickOutside(event) {
    const sidebar = document.getElementById("sidebar");
    const openBtn = document.querySelector('.openbtn-menu');
    
    // Cierra si está abierto y el clic no está dentro del sidebar ni en el botón de abrir
    // Nota: '0px' es un valor más seguro para verificar que el menú está abierto
    if (sidebar.style.width !== '0px' && !sidebar.contains(event.target) && !openBtn.contains(event.target)) {
        closeNav();
    }
}

// --- Carrusel de Portafolio ---
// Usaremos 'let' para la inicialización y mantener el ámbito global del script.
let currentSlideIndex = 0; // Renombrado para evitar ambigüedades
let totalImages = 0;
let carouselSlide;

document.addEventListener('DOMContentLoaded', () => {
    carouselSlide = document.querySelector('.carousel-slide');
    
    if (carouselSlide) {
        const images = document.querySelectorAll('.carousel-slide img');
        totalImages = images.length;
        moveToSlide(0);
    }
    
    // Asegura que el menú esté cerrado al cargar
    closeNav(); 
});

/**
 * Mueve el carrusel a la imagen especificada.
 * @param {number} index - El índice de la imagen a mostrar (0, 1, 2...).
 */
function moveToSlide(index) {
    if (!carouselSlide || totalImages === 0) return;

    // Lógica para avanzar/retroceder en bucle (infinito)
    if (index < 0) {
        currentSlideIndex = totalImages - 1; // Vuelve al final
    } else if (index >= totalImages) {
        currentSlideIndex = 0; // Vuelve al inicio
    } else {
        currentSlideIndex = index;
    }

    // Calcula el desplazamiento horizontal para mostrar la imagen correcta
    const offset = -currentSlideIndex * 100; 
    carouselSlide.style.transform = `translateX(${offset}%)`;
}