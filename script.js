document.addEventListener('DOMContentLoaded', () => {
    // 1. Año dinámico en el footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Menú hamburguesa para móviles
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // 3. Mini galería interactiva dentro de cada tarjeta de maquinaria
    const machineCards = document.querySelectorAll('.machine-card');

    machineCards.forEach(card => {
        const mainImg = card.querySelector('.main-machine-img');
        const thumbs = card.querySelectorAll('.mini-gallery .thumb');
        const header = card.querySelector('.machine-header');

        // Cambiar la imagen principal al hacer clic o pasar el mouse por las miniaturas
        thumbs.forEach(thumb => {
            const switchImage = () => {
                mainImg.src = thumb.src;
                mainImg.alt = thumb.alt;
                thumbs.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            };

            thumb.addEventListener('click', (e) => {
                e.stopPropagation();
                switchImage();
            });

            thumb.addEventListener('mouseenter', switchImage);
        });

        // Soporte táctil/clic en móviles para abrir o cerrar la descripción
        if (header) {
            header.addEventListener('click', () => {
                card.classList.toggle('is-open');
            });
        }
    });

    // 4. Manejo del formulario de contacto
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value.trim();
            const asunto = document.getElementById('asunto');
            const asuntoTexto = asunto.options[asunto.selectedIndex].text;

            formFeedback.textContent = `¡Gracias, ${nombre}! Recibimos tu consulta sobre "${asuntoTexto}". Nuestro departamento técnico se comunicará a la brevedad.`;
            contactForm.reset();
        });
    }
});