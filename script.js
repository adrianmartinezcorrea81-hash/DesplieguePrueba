/* =========================================================
   EULER Academia Requena - Lógica común multipágina
   ========================================================= */

var ESTADO_GRUPOS = {
  primaria: {
    nombre: "Educación Primaria (1.º a 6.º)",
    maximo: 6,
    ocupadas: 4,
    lleno: false
  },
  eso12: {
    nombre: "1.º y 2.º de ESO",
    maximo: 6,
    ocupadas: 6,
    lleno: true
  },
  eso34: {
    nombre: "3.º y 4.º de ESO",
    maximo: 6,
    ocupadas: 5,
    lleno: false
  },
  idiomas: {
    nombre: "Idiomas y Ciclos Formativos",
    maximo: 6,
    ocupadas: 3,
    lleno: false
  },
  bach1: {
    nombre: "1.º de Bachillerato",
    maximo: 5,
    ocupadas: 4,
    lleno: false
  },
  bach2: {
    nombre: "2.º de Bachillerato y PAU / EBAU",
    maximo: 5,
    ocupadas: 5,
    lleno: true
  }
};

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
 * Actualiza el aviso preventivo cuando el usuario selecciona un grupo lleno
 */
function actualizarAvisoGrupoSeleccionado(selectNivel, cajaAvisoPrevio) {
  var claveCurso = selectNivel.value;
  var infoGrupo = ESTADO_GRUPOS[claveCurso];

  if (infoGrupo && infoGrupo.lleno) {
    cajaAvisoPrevio.className = "form-feedback warning";
    cajaAvisoPrevio.textContent =
      "Aviso: El grupo de " +
      infoGrupo.nombre +
      " tiene el aforo completo (" +
      infoGrupo.ocupadas +
      "/" +
      infoGrupo.maximo +
      " alumnos). Si envías la solicitud, quedarás en lista de espera.";
  } else {
    cajaAvisoPrevio.className = "form-feedback";
    cajaAvisoPrevio.textContent = "";
  }
}

/**
 * Valida y muestra confirmación o aviso de grupo lleno en contacto.html
 */
function inicializarFormularioContacto() {
  var formulario = document.getElementById("euler-contact-form");

  if (!formulario) {
    return;
  }

  var selectNivel = document.getElementById("nivel");
  var cajaAvisoPrevio = document.getElementById("group-status-alert");
  var cajaFeedback = document.getElementById("form-feedback");

  // Si venimos desde horarios.html con ?curso=..., seleccionamos el curso automáticamente
  var parametrosUrl = new URLSearchParams(window.location.search);
  var cursoParam = parametrosUrl.get("curso");

  if (cursoParam && ESTADO_GRUPOS[cursoParam]) {
    selectNivel.value = cursoParam;
  }

  actualizarAvisoGrupoSeleccionado(selectNivel, cajaAvisoPrevio);

  selectNivel.addEventListener("change", function () {
    actualizarAvisoGrupoSeleccionado(selectNivel, cajaAvisoPrevio);
  });

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var nombre = document.getElementById("nombre").value.trim();
    var telefono = document.getElementById("telefono").value.trim();
    var claveCurso = selectNivel.value;
    var mensaje = document.getElementById("mensaje").value.trim();
    var infoGrupo = ESTADO_GRUPOS[claveCurso];

    if (nombre === "" || telefono === "" || mensaje === "") {
      cajaFeedback.className = "form-feedback error";
      cajaFeedback.textContent = "Por favor, completa tu nombre, teléfono y consulta antes de enviar.";
      return;
    }

    if (infoGrupo && infoGrupo.lleno) {
      cajaFeedback.className = "form-feedback warning";
      cajaFeedback.textContent =
        "AVISO DE GRUPO COMPLETO: El grupo de " +
        infoGrupo.nombre +
        " ya ha alcanzado el máximo de " +
        infoGrupo.maximo +
        " alumnos por clase. Hemos registrado tu solicitud (" +
        nombre +
        ", tel. " +
        telefono +
        ") en lista de espera y te avisaremos en cuanto quede una plaza libre.";
    } else {
      cajaFeedback.className = "form-feedback success";
      cajaFeedback.textContent =
        "¡Gracias, " +
        nombre +
        "! Hemos recibido tu solicitud para " +
        infoGrupo.nombre +
        " (plazas disponibles). Nos pondremos en contacto contigo en el " +
        telefono +
        " o puedes llamarnos al 651 47 34 05.";
    }

    formulario.reset();
    actualizarAvisoGrupoSeleccionado(selectNivel, cajaAvisoPrevio);
  });
}