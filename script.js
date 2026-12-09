/* =========================================================
   EULER Academia Requena - Lógica común multipágina
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  marcarPaginaActivaEnSidebar();
  inicializarAcordeonPreguntas();
  inicializarFormularioContacto();
});

/**
 * Detecta la página HTML actual y resalta automáticamente
 * el enlace correspondiente en la barra lateral izquierda.
 */
function marcarPaginaActivaEnSidebar() {
  var rutaActual = window.location.pathname;
  var nombreArchivo = rutaActual.substring(rutaActual.lastIndexOf("/") + 1);

  if (nombreArchivo === "" || nombreArchivo === "/") {
    nombreArchivo = "index.html";
  }

  var enlacesSidebar = document.querySelectorAll(".sidebar-nav a");

  for (var i = 0; i < enlacesSidebar.length; i++) {
    var enlace = enlacesSidebar[i];
    var destino = enlace.getAttribute("href");

    if (destino === nombreArchivo) {
      enlace.classList.add("active");
      enlace.setAttribute("aria-current", "page");
    } else {
      enlace.classList.remove("active");
      enlace.removeAttribute("aria-current");
    }
  }
}

/**
 * Permite abrir y cerrar preguntas frecuentes en metodologia.html
 */
function inicializarAcordeonPreguntas() {
  var botonesFaq = document.querySelectorAll(".faq-question");

  for (var i = 0; i < botonesFaq.length; i++) {
    botonesFaq[i].addEventListener("click", function () {
      var itemActual = this.parentElement;
      var estaAbierto = itemActual.classList.contains("open");

      if (estaAbierto) {
        itemActual.classList.remove("open");
      } else {
        itemActual.classList.add("open");
      }
    });
  }
}

/**
 * Valida y muestra confirmación en el formulario de contacto.html
 */
function inicializarFormularioContacto() {
  var formulario = document.getElementById("euler-contact-form");

  if (!formulario) {
    return;
  }

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var nombre = document.getElementById("nombre").value.trim();
    var telefono = document.getElementById("telefono").value.trim();
    var nivel = document.getElementById("nivel").value;
    var mensaje = document.getElementById("mensaje").value.trim();
    var cajaFeedback = document.getElementById("form-feedback");

    if (nombre === "" || telefono === "" || mensaje === "") {
      cajaFeedback.className = "form-feedback error";
      cajaFeedback.textContent = "Por favor, completa tu nombre, teléfono y consulta antes de enviar.";
      return;
    }

    cajaFeedback.className = "form-feedback success";
    cajaFeedback.textContent =
      "¡Gracias, " +
      nombre +
      "! Hemos recibido tu consulta para " +
      nivel +
      ". Nos pondremos en contacto contigo en el " +
      telefono +
      " o puedes llamarnos al 651 47 34 05.";

    formulario.reset();
  });
}