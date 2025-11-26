// Asegura que el DOM esté completamente cargado antes de ejecutar el script
$(document).ready(function() {
    
    // Función para animar el banner
    function slideBanner() {
        // Obtiene la imagen actualmente activa
        var $active = $('.banner-img.active');
        
        // Determina la siguiente imagen. Si es la última, vuelve a la primera.
        var $next = ($active.next().length > 0) ? $active.next() : $('.banner-img:first');
        
        // 1. Oculta la imagen activa
        $active.removeClass('active');
        
        // 2. Muestra la siguiente imagen
        $next.addClass('active');
    }

    // Intervalo de 3 segundos (3000 ms) para la animación cíclica
    // Se ejecuta la función slideBanner cada 3 segundos indefinidamente
    setInterval(slideBanner, 3000); 

});