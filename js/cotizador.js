const formulario = document.querySelector("#formulario-cotizador");
const tipoEvento = document.querySelector("#tipo-evento");
const cantidadInvitados = document.querySelector("#cantidad-invitados");
const fechaEvento = document.querySelector("#fecha-evento");
const ciudadEvento = document.querySelector("#ciudad-evento");
const totalResaltado = document.querySelector("#total-resaltado");
const detallePresupuesto = document.querySelector("#detalle-presupuesto");
const mensajeFormulario = document.querySelector("#mensaje-formulario");

mensajeFormulario.style.display = "none";

const preciosBase = {
  social: 300,
  corporativo: 450,
  boda: 700,
  infantil: 250
};

function mostrarError(campo, mensaje) {
  const mensajeError = document.querySelector(`#error-${campo.id}`);
  campo.setAttribute("aria-invalid", "true");
  if (mensajeError) {
    mensajeError.textContent = mensaje;
  }
}

function limpiarTodo() {
  document.querySelectorAll("[aria-invalid]").forEach((campo) => campo.removeAttribute("aria-invalid"));
  document.querySelectorAll(".mensaje-error").forEach((error) => (error.textContent = ""));
  mensajeFormulario.textContent = "";
  mensajeFormulario.style.color = "";
  mensajeFormulario.style.display = "none";
}

function validarFormulario() {
  let formularioValido = true;
  const invitados = Number(cantidadInvitados.value);
  const hoyISO = new Date().toISOString().split("T")[0];

  limpiarTodo();

  if (!tipoEvento.value) {
    mostrarError(tipoEvento, "Selecciona el tipo de evento.");
    formularioValido = false;
  }

  if (!Number.isInteger(invitados) || invitados < 1 || invitados > 1000) {
    mostrarError(cantidadInvitados, "Ingresa una cantidad entre 1 y 1000 invitados.");
    formularioValido = false;
  }

  if (!fechaEvento.value || fechaEvento.value < hoyISO) {
    mostrarError(fechaEvento, "Selecciona una fecha de hoy en adelante.");
    formularioValido = false;
  }

  if (!document.querySelector('input[name="horario"]:checked')) {
    document.querySelector("#error-horario").textContent = "Selecciona un horario.";
    formularioValido = false;
  }

  if (!formularioValido) {
    mensajeFormulario.textContent = "Revisa los campos marcados antes de continuar.";
    mensajeFormulario.style.display = "block";
    const primerError = document.querySelector('[aria-invalid="true"]');
    if (primerError) {
      primerError.focus();
    }
  }

  return formularioValido;
}

function calcularPresupuesto() {
  const invitados = Number(cantidadInvitados.value);
  const precioBase = preciosBase[tipoEvento.value];
  const costoInvitados = invitados * 12;
  const horario = document.querySelector('input[name="horario"]:checked').value;
  const recargoHorario = horario === "noche" ? 50 : 0;
  const modalidad = document.querySelector('input[name="modalidad"]:checked').value;
  const ciudad = ciudadEvento.value.trim() || "Guayaquil / Samborondón";

  let costoServicios = 0;
  document.querySelectorAll('input[name="servicios"]:checked').forEach((servicio) => {
    costoServicios += Number(servicio.dataset.precio);
  });

  const total = precioBase + costoInvitados + recargoHorario + costoServicios;

  totalResaltado.textContent = `$${total.toFixed(2)}`;
  detallePresupuesto.innerHTML = `
    <p>Salón base: <strong>$${precioBase.toFixed(2)}</strong></p>
    <p>Ciudad: <strong>${ciudad}</strong></p>
    <p>Locación: <strong>${modalidad === "exterior" ? "Exterior / Campestre" : "Interior climatizado"}</strong></p>
    <p>Invitados (${invitados}): <strong>$${costoInvitados.toFixed(2)}</strong></p>
    <p>Horario: <strong>${horario === "noche" ? "Noche (+$50.00)" : "Día"}</strong></p>
    <p>Servicios adicionales: <strong>$${costoServicios.toFixed(2)}</strong></p>
  `;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (validarFormulario()) {
    calcularPresupuesto();
    mensajeFormulario.textContent = "Presupuesto calculado correctamente.";
    mensajeFormulario.style.color = "var(--color-exito)";
    mensajeFormulario.style.display = "block";
  }
});

formulario.addEventListener("input", (evento) => {
  const campo = evento.target;
  campo.removeAttribute("aria-invalid");
  const mensajeError = document.querySelector(`#error-${campo.id || campo.name}`);
  if (mensajeError) {
    mensajeError.textContent = "";
  }
  mensajeFormulario.textContent = "";
  mensajeFormulario.style.display = "none";
});

formulario.addEventListener("reset", () => {
  limpiarTodo();
  totalResaltado.textContent = "$0.00";
  detallePresupuesto.innerHTML = `<p>Selecciona las opciones y presiona "Calcular presupuesto" para ver el desglose.</p>`;
});
