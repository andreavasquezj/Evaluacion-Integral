/* =====================================================
   PLUGIN 3: jQuery Validation
   Para qué sirve: validar el formulario de contacto antes de enviarlo
   Se usa en: contacto.html (formulario #formContacto)
   Requiere: jquery.validate.min.js cargado antes
   ===================================================== */

$(document).ready(function () {

  $('#formContacto').validate({

    /* 1. REGLAS: qué debe cumplir cada campo (la clave es el atributo name) */
    rules: {
      nombre:  { required: true, minlength: 3 },    // obligatorio, mínimo 3 letras
      email:   { required: true, email: true },     // obligatorio y con formato de correo
      mensaje: { required: true, minlength: 10 }    // obligatorio, mínimo 10 caracteres
    },

    /* 2. MENSAJES: textos de error en español para cada regla */
    messages: {
      nombre:  { required: 'Escribe tu nombre.', minlength: 'Mínimo 3 letras.' },
      email:   { required: 'Escribe tu correo.', email: 'Correo no válido.' },
      mensaje: { required: 'Escribe un mensaje.', minlength: 'Mínimo 10 caracteres.' }
    },

    /* 3. ENVÍO: se ejecuta SOLO si todos los campos son válidos */
    submitHandler: function (form) {
      Swal.fire({ icon: 'success', title: 'Mensaje enviado', confirmButtonColor: '#e8668b' });
      form.reset();   // limpia el formulario
    }
  });
});
