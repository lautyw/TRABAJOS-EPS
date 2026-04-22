document.addEventListener('DOMContentLoaded', () => {
    
    // Función para detectar el scroll y activar animaciones
    const handleScroll = () => {
        const reveals = document.querySelectorAll('.reveal');
        const triggerBottom = window.innerHeight * 0.85;

        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;

            if (revealTop < triggerBottom) {
                reveal.classList.add('active');
            }
        });
    };

    // Escuchar el evento de scroll
    window.addEventListener('scroll', handleScroll);

    // Activar una vez al cargar para las secciones que ya son visibles
    handleScroll();

    // Pequeño efecto visual en el logo al pasar el mouse
    const logo = document.querySelector('.logo');
    logo.addEventListener('mouseover', () => {
        logo.style.textShadow = '0 0 15px #6cc24a';
    });
    logo.addEventListener('mouseout', () => {
        logo.style.textShadow = 'none';
    });
});