/* =====================================================
   PLUGIN 1: bxSlider
   Para qué sirve: slider automático de la portada (index.html)
   Requiere: jQuery y jquery.bxslider.min.js cargados antes
   ===================================================== */

/* $(document).ready: espera a que el HTML termine de cargar antes de ejecutar */
$(document).ready(function () {

  /* 1. Solo se activa si la página tiene el slider (evita errores en otras páginas) */
  if ($('.bxslider').length) {

    /* 2. Activamos el plugin con sus opciones */
    $('.bxslider').bxSlider({
      auto: true,        // avanza solo, sin hacer clic
      pause: 3500,       // espera 3.5 segundos entre diapositivas
      mode: 'fade',      // transición con desvanecimiento
      captions: false    // no usa el texto "title" de las imágenes
    });
  }
});
