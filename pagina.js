"use strict";

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));

const cabecera = $("#cabecera");
const desplegar = $(".hamburguesa");
const enlaces = $$("#navegacion a");
const secciones = enlaces.map(enlace => $(enlace.hash));

function menuAbierto(abierto) {
  cabecera.classList.toggle("desplegada", abierto);
  desplegar.setAttribute("aria-expanded", String(abierto));
  desplegar.setAttribute("aria-label", abierto ? "Cerrar navegación" : "Abrir navegación");
}

desplegar.addEventListener("click", () => menuAbierto(!cabecera.classList.contains("desplegada")));
document.addEventListener("click", evento => {
  if (!desplegar.contains(evento.target)) menuAbierto(false);
});
document.addEventListener("keydown", evento => {
  if (evento.key === "Escape") menuAbierto(false);
});

function resaltarSeccion() {
  cabecera.classList.toggle("fija", window.scrollY > 10);
  const final = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
  let activa = 0;
  secciones.forEach((seccion, i) => {
    if (final || seccion.getBoundingClientRect().top <= cabecera.offsetHeight + 40) activa = i;
  });
  enlaces.forEach((enlace, i) => {
    if (i === activa) enlace.setAttribute("aria-current", "location");
    else enlace.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", resaltarSeccion, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 860) menuAbierto(false);
  resaltarSeccion();
});
resaltarSeccion();

const lista = $("#platos");
const consulta = $("#consulta");
const buscar = $(".buscar");
const euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });
const normalizar = texto => texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
let categoria = 0;

function nodo(tipo, texto, clase) {
  const elemento = document.createElement(tipo);
  elemento.textContent = texto;
  if (clase) elemento.className = clase;
  return elemento;
}

function grupoDePlatos(titulo, platos, doble = false) {
  const bloque = document.createElement("div");
  const filas = document.createElement("ul");
  if (doble) filas.className = "doble";
  platos.forEach(([nombre, precio]) => {
    const fila = document.createElement("li");
    fila.append(nodo("span", nombre), nodo("span", euros.format(precio), "precio"));
    filas.append(fila);
  });
  bloque.append(nodo("h3", titulo), filas);
  return bloque;
}

function mostrarCarta() {
  const filtro = normalizar(consulta.value.trim());
  const grupos = filtro ? carta.flatMap(seccion => seccion.grupos) : carta[categoria].grupos;
  let total = 0;
  lista.replaceChildren();
  $$(".categorias button").forEach((boton, i) => {
    boton.setAttribute("aria-pressed", String(!filtro && i === categoria));
  });
  grupos.forEach(grupo => {
    const coincidencias = grupo.platos.filter(([plato]) =>
      normalizar(plato).includes(filtro) || normalizar(grupo.titulo).includes(filtro)
    );
    if (!coincidencias.length) return;
    total += coincidencias.length;
    lista.append(grupoDePlatos(grupo.titulo, coincidencias, coincidencias.length >= 6));
  });
  if (!total) lista.append(nodo("p", "No encontramos ese plato o bebida. Prueba con otro nombre.", "sin-resultados"));
  $("#estado-carta").textContent =
    (filtro ? "Toda la carta" : carta[categoria].nombre) +
    " · " + total + (total === 1 ? " resultado" : " resultados");
}

function cambiarBusqueda(abierta) {
  $("#busqueda").hidden = !abierta;
  buscar.setAttribute("aria-expanded", String(abierta));
  buscar.setAttribute("aria-label", abierta ? "Ocultar búsqueda" : "Buscar en toda la carta");
  if (abierta) consulta.focus();
  else {
    consulta.value = "";
    mostrarCarta();
  }
}

carta.forEach((seccion, i) => {
  const boton = nodo("button", seccion.nombre);
  boton.type = "button";
  boton.setAttribute("aria-controls", "platos");
  boton.addEventListener("click", () => {
    categoria = i;
    cambiarBusqueda(false);
  });
  $(".categorias").append(boton);
});

buscar.addEventListener("click", () => cambiarBusqueda($("#busqueda").hidden));
consulta.addEventListener("input", mostrarCarta);
$(".cerrar-busqueda").addEventListener("click", () => {
  cambiarBusqueda(false);
  buscar.focus();
});
consulta.addEventListener("keydown", evento => {
  if (evento.key === "Escape") {
    cambiarBusqueda(false);
    buscar.focus();
  }
});
mostrarCarta();

const reservas = $("#reservas");
const solicitud = $("#solicitud");
const fecha = $("#fecha");
const hora = $("#hora");
const personas = $("#personas");
const respuesta = $("#confirmacion");
const mensaje = $("#texto");

function ahoraEnMadrid() {
  const reloj = new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  });
  const partes = Object.fromEntries(reloj.formatToParts(new Date()).map(p => [p.type, p.value]));
  return { dia: [partes.year, partes.month, partes.day].join("-"), hora: partes.hour + ":" + partes.minute };
}

function activarEdicion(edicion) {
  solicitud.hidden = !edicion;
  $("#borrador").hidden = edicion;
  respuesta.textContent = "";
  reservas.scrollTop = 0;
}

function validarHorario() {
  const ahora = ahoraEnMadrid();
  fecha.min = ahora.dia;
  hora.setCustomValidity(
    fecha.value === ahora.dia && hora.value && hora.value <= ahora.hora
      ? "Elige una hora posterior a la actual en Madrid."
      : ""
  );
}

$$(".abrir-reserva").forEach(boton => boton.addEventListener("click", () => {
  menuAbierto(false);
  solicitud.reset();
  activarEdicion(true);
  validarHorario();
  reservas.showModal();
}));

reservas.querySelector(".cerrar").addEventListener("click", () => reservas.close());
reservas.addEventListener("click", evento => {
  if (evento.target !== reservas) return;
  const zona = reservas.getBoundingClientRect();
  if (evento.clientX < zona.left || evento.clientX > zona.right ||
      evento.clientY < zona.top || evento.clientY > zona.bottom) reservas.close();
});

fecha.addEventListener("input", validarHorario);
hora.addEventListener("input", validarHorario);
solicitud.addEventListener("submit", evento => {
  evento.preventDefault();
  validarHorario();
  if (!solicitud.reportValidity()) return;
  const dia = new Intl.DateTimeFormat("es-ES", { dateStyle: "full", timeZone: "UTC" })
    .format(new Date(fecha.value + "T12:00:00Z"));
  const nombre = $("#cliente").value.trim();
  mensaje.value = "Hola, New Castle. ¿Tenéis mesa para " + personas.value +
    (Number(personas.value) === 1 ? " persona" : " personas") + " el " + dia +
    " a las " + hora.value + "?" + (nombre ? " Sería a nombre de " + nombre + "." : "") + " ¡Gracias!";
  activarEdicion(false);
  $("#copiar-mensaje").focus({ preventScroll: true });
});

$("#editar").addEventListener("click", () => {
  activarEdicion(true);
  personas.focus({ preventScroll: true });
});

$("#copiar-mensaje").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(mensaje.value);
    respuesta.textContent = "Mensaje copiado. Aún no se ha enviado.";
  } catch {
    mensaje.focus();
    mensaje.select();
    respuesta.textContent = "Mensaje seleccionado. Usa la opción Copiar de tu dispositivo.";
  }
});
