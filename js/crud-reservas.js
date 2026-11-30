const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const telefono = document.getElementById("telefono");
const evento = document.getElementById("evento");
const salon = document.getElementById("salon");
const fecha = document.getElementById("fecha");
const invitados = document.getElementById("invitados");
const btnGuardar = document.getElementById("btn-guardar");
const btnLimpiar = document.getElementById("btn-limpiar");
const tabla = document.getElementById("tabla-datos");

let lista = JSON.parse(localStorage.getItem("reservas")) || [];
let editando = -1;

function mostrarError(campo, id, mensaje) {
  document.getElementById("error-" + id).textContent = mensaje;
  if (campo) {
    campo.setAttribute("aria-invalid", "true");
  }
}

function limpiarErrores() {
  document.querySelectorAll(".mensaje-error").forEach((el) => {
    el.textContent = "";
  });
  document.querySelectorAll("[aria-invalid]").forEach((el) => {
    el.removeAttribute("aria-invalid");
  });
}

function obtenerServicios() {
  const marcados = [];
  const checks = document.querySelectorAll('input[name="servicios"]:checked');
  for (let i = 0; i < checks.length; i++) {
    marcados.push(checks[i].value);
  }
  return marcados;
}

function validar() {
  limpiarErrores();
  let valido = true;
  const hoy = new Date().toISOString().split("T")[0];
  const numInvitados = Number(invitados.value);

  if (cliente.value.trim().length < 3) {
    mostrarError(cliente, "cliente", "Ingresa el nombre (mínimo 3 caracteres).");
    valido = false;
  }

  if (!/^09[0-9]{8}$/.test(telefono.value.trim())) {
    mostrarError(telefono, "telefono", "Debe empezar con 09 y tener 10 dígitos.");
    valido = false;
  }

  if (evento.value === "") {
    mostrarError(evento, "evento", "Selecciona el tipo de evento.");
    valido = false;
  }

  if (salon.value === "") {
    mostrarError(salon, "salon", "Selecciona un salón.");
    valido = false;
  }

  if (fecha.value === "" || (editando === -1 && fecha.value < hoy)) {
    mostrarError(fecha, "fecha", "Selecciona una fecha válida de hoy en adelante.");
    valido = false;
  }

  if (invitados.value.trim() === "" || !Number.isInteger(numInvitados) || numInvitados < 1 || numInvitados > 1000) {
    mostrarError(invitados, "invitados", "Ingresa un número entero entre 1 y 1000.");
    valido = false;
  }

  if (!document.querySelector('input[name="horario"]:checked')) {
    mostrarError(null, "horario", "Selecciona un horario.");
    valido = false;
  }

  return valido;
}

function mostrarTabla() {
  if (lista.length === 0) {
    tabla.innerHTML = `<tr><td colspan="9">No hay reservas registradas.</td></tr>`;
    return;
  }

  let filas = "";
  for (let i = 0; i < lista.length; i++) {
    const r = lista[i];
    filas += `<tr>
      <td>${r.cliente}</td>
      <td>${r.telefono}</td>
      <td>${r.evento}</td>
      <td>${r.salon}</td>
      <td>${r.fecha}</td>
      <td>${r.invitados}</td>
      <td>${r.horario}</td>
      <td>${r.servicios.length ? r.servicios.join(", ") : "Ninguno"}</td>
      <td>
        <button class="boton boton-secundario" type="button" onclick="editar(${i})">Editar</button>
        <button class="boton boton-secundario" type="button" onclick="eliminar(${i})">Eliminar</button>
      </td>
    </tr>`;
  }
  tabla.innerHTML = filas;
}

function limpiarFormulario() {
  formulario.reset();
  limpiarErrores();
  editando = -1;
  btnGuardar.textContent = "Guardar reserva";
}

function editar(i) {
  limpiarErrores();
  const r = lista[i];
  cliente.value = r.cliente;
  telefono.value = r.telefono;
  evento.value = r.evento;
  salon.value = r.salon;
  fecha.value = r.fecha;
  invitados.value = r.invitados;

  const radios = document.getElementsByName("horario");
  for (let j = 0; j < radios.length; j++) {
    radios[j].checked = radios[j].value === r.horario;
  }

  const checks = document.getElementsByName("servicios");
  for (let j = 0; j < checks.length; j++) {
    checks[j].checked = r.servicios.indexOf(checks[j].value) !== -1;
  }

  editando = i;
  btnGuardar.textContent = "Actualizar reserva";
}

function eliminar(i) {
  if (confirm("¿Seguro que deseas eliminar la reserva de " + lista[i].cliente + "?")) {
    lista.splice(i, 1);
    localStorage.setItem("reservas", JSON.stringify(lista));
    mostrarTabla();
    limpiarFormulario();
  }
}

formulario.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!validar()) return;

  const reserva = {
    cliente: cliente.value.trim(),
    telefono: telefono.value.trim(),
    evento: evento.value,
    salon: salon.value,
    fecha: fecha.value,
    invitados: Number(invitados.value),
    horario: document.querySelector('input[name="horario"]:checked').value,
    servicios: obtenerServicios()
  };

  if (editando === -1) {
    lista.push(reserva);
  } else {
    lista[editando] = reserva;
  }

  localStorage.setItem("reservas", JSON.stringify(lista));
  mostrarTabla();
  limpiarFormulario();
});

btnLimpiar.addEventListener("click", limpiarFormulario);

mostrarTabla();
