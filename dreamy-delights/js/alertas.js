/* =====================================================
   PLUGIN 2: SweetAlert2
   Para qué sirve: ventana emergente bonita al agregar un producto
   Se usa en: index.html y catalogo.html (botones "Agregar al carrito")
   Requiere: sweetalert2.all.min.js cargado antes
   ===================================================== */

$(document).ready(function () {

  /* 1. Al hacer clic en cualquier botón con la clase .btn-comprar... */
  $('.btn-comprar').on('click', function () {

    /* 2. Leemos el nombre del producto guardado en data-producto del botón */
    var producto = $(this).data('producto');

    /* 3. Mostramos la alerta de confirmación */
    Swal.fire({
      icon: 'success',                          // ícono de éxito (check verde)
      title: '¡Agregado!',                      // título de la ventana
      text: producto + ' está en tu carrito.',  // mensaje con el nombre del postre
      confirmButtonColor: '#e8668b'             // botón con el rosa de la marca
    });
  });
});
