
const formulario = document.getElementById("formulario");
const notificacion = document.getElementById("notificacion");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const telefono = document.getElementById("tel");
const tipoEvento = document.getElementById("tipo-evento");
const ciudad = document.getElementById("ciudad");
const mensaje = document.getElementById("mensaje");

function marcar(id, texto) {
  document.getElementById("error-" + id).textContent = texto;
  const campo = document.getElementById(id);
  if (campo) {
    campo.style.borderColor = "var(--color-error)";
  }
  return false;
}

function limpiar() {
  const errores = document.getElementsByClassName("mensaje-error");
  for (let i = 0; i < errores.length; i++) {
    errores[i].textContent = "";
  }
  const campos = formulario.querySelectorAll("input, select, textarea");
  for (let i = 0; i < campos.length; i++) {
    campos[i].style.borderColor = "";
  }
}

function validar() {
  let ok = true;
  limpiar();
  if (nombre.value.trim().length < 3) ok = marcar("nombre", "Escribe tu nombre (mínimo 3 letras).");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo.value.trim())) ok = marcar("correo", "Escribe un correo válido.");
  if (!/^09[0-9]{8}$/.test(telefono.value)) ok = marcar("tel", "Debe empezar con 09 y tener 10 dígitos.");
  if (tipoEvento.value === "") ok = marcar("tipo-evento", "Selecciona el tipo de evento.");
  if (ciudad.value === "") ok = marcar("ciudad", "Selecciona tu ciudad.");
  if (!document.querySelector('input[name="medio"]:checked')) ok = marcar("medio", "Selecciona un medio de contacto.");
  if (mensaje.value.trim().length < 10) ok = marcar("mensaje", "Escribe al menos 10 caracteres.");
  return ok;
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  if (validar()) {
    notificacion.style.display = "block";
    formulario.reset();
  }
});

telefono.addEventListener("keydown", function (evento) {
  if (evento.key.length === 1 && !/[0-9]/.test(evento.key) && !evento.ctrlKey && !evento.metaKey) {
    evento.preventDefault();
  }
});

const preguntas = document.querySelectorAll(".pregunta");
for (let i = 0; i < preguntas.length; i++) {
  const respuesta = preguntas[i].nextElementSibling;
  respuesta.style.display = "none";
  preguntas[i].addEventListener("click", function () {
    respuesta.style.display = respuesta.style.display === "none" ? "block" : "none";
  });
}