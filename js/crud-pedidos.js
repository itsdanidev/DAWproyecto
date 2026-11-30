const formulario = document.getElementById("formulario");
const tabla = document.getElementById("tabla-datos");
const resumen = document.getElementById("resumen");
const btnGuardar = document.getElementById("btn-guardar");
const btnLimpiar = document.getElementById("btn-limpiar");

const campos = ["cliente", "telefono", "tipo", "fecha", "invitados", "estado", "observaciones"];


const preciosBase = { Social: 300, Corporativo: 450, Boda: 700, Infantil: 250 };
const preciosServicios = { "Decoración": 120, "Música": 180, "Animación": 150, "Mantelería": 80 };

let lista = JSON.parse(localStorage.getItem("pedidos")) || [];
let editando = -1;


function escapar(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function error(id, mensaje) {
  document.getElementById("error-" + id).textContent = mensaje;
  const campo = document.getElementById(id);
  if (campo) {
    campo.style.borderColor = "var(--color-error)";
  }
  return false;
}

function limpiarErrores() {
  const errores = document.querySelectorAll(".mensaje-error");
  for (let i = 0; i < errores.length; i++) {
    errores[i].textContent = "";
  }
  for (let i = 0; i < campos.length; i++) {
    document.getElementById(campos[i]).style.borderColor = "";
  }
}

function serviciosMarcados() {
  const marcados = [];
  const checks = document.querySelectorAll('input[name="servicios"]:checked');
  for (let i = 0; i < checks.length; i++) {
    marcados.push(checks[i].value);
  }
  return marcados;
}

function calcularTotal(tipo, invitados, horario, servicios) {
  let total = preciosBase[tipo] + invitados * 12;
  if (horario === "Noche") total += 50;
  for (let i = 0; i < servicios.length; i++) {
    total += preciosServicios[servicios[i]];
  }
  return total;
}


function validar() {
  let valido = true;
  const cliente = formulario.cliente.value.trim();
  const telefono = formulario.telefono.value.trim();
  const invitados = formulario.invitados.value.trim();
  const fecha = formulario.fecha.value;
  const observaciones = formulario.observaciones.value.trim();
  const hoy = new Date().toISOString().slice(0, 10);

  limpiarErrores();

  if (cliente === "") valido = error("cliente", "El nombre del cliente es obligatorio.");
  else if (!/^[a-zA-ZÁÉÍÓÚáéíóúÑñ\s]{3,}$/.test(cliente)) valido = error("cliente", "Usa solo letras (mínimo 3).");

  if (telefono === "") valido = error("telefono", "El teléfono es obligatorio.");
  else if (!/^09[0-9]{8}$/.test(telefono)) valido = error("telefono", "Debe empezar con 09 y tener 10 dígitos.");

  if (formulario.tipo.value === "") valido = error("tipo", "Selecciona el tipo de evento.");

  if (fecha === "") valido = error("fecha", "La fecha del evento es obligatoria.");
  else if (editando === -1 && fecha < hoy) valido = error("fecha", "La fecha no puede ser anterior a hoy.");

  if (invitados === "") valido = error("invitados", "La cantidad de invitados es obligatoria.");
  else if (!Number.isInteger(Number(invitados)) || Number(invitados) < 1 || Number(invitados) > 1000) {
    valido = error("invitados", "Ingresa un número entero entre 1 y 1000.");
  }

  if (formulario.estado.value === "") valido = error("estado", "Selecciona el estado del pedido.");

  if (!document.querySelector('input[name="horario"]:checked')) {
    document.getElementById("error-horario").textContent = "Selecciona un horario.";
    valido = false;
  }

  if (serviciosMarcados().length === 0) {
    document.getElementById("error-servicios").textContent = "Marca al menos un servicio.";
    valido = false;
  }

  if (observaciones.length < 10) valido = error("observaciones", "Escribe al menos 10 caracteres.");

  return valido;
}


function mostrarTabla() {
  let filas = "";
  let suma = 0;

  for (let i = 0; i < lista.length; i++) {
    const p = lista[i];
    if (p.estado !== "Cancelado") suma += p.total;

    filas += `<tr>
      <td>${i + 1}</td>
      <td>${escapar(p.cliente)}</td>
      <td>${escapar(p.telefono)}</td>
      <td>${escapar(p.tipo)}</td>
      <td>${escapar(p.fecha)}</td>
      <td>${p.invitados}</td>
      <td>${escapar(p.horario)}</td>
      <td>${escapar(p.servicios.join(", "))}</td>
      <td>$${p.total.toFixed(2)}</td>
      <td><span class="estado estado-${escapar(p.estado.toLowerCase())}">${escapar(p.estado)}</span></td>
      <td>
        <button class="boton boton-secundario" type="button" onclick="editar(${i})">Editar</button>
        <button class="boton boton-secundario" type="button" onclick="eliminar(${i})">Eliminar</button>
      </td>
    </tr>`;
  }

  if (lista.length === 0) {
    filas = `<tr><td colspan="11">No hay pedidos registrados.</td></tr>`;
    resumen.textContent = "";
  } else {
    resumen.textContent = "Pedidos: " + lista.length + " · Total vigente (sin cancelados): $" + suma.toFixed(2);
  }

  tabla.innerHTML = filas;
}

function limpiarFormulario() {
  formulario.reset();
  limpiarErrores();
  editando = -1;
  btnGuardar.textContent = "Guardar pedido";
}

function editar(i) {
  limpiarErrores();
  const p = lista[i];
  formulario.cliente.value = p.cliente;
  formulario.telefono.value = p.telefono;
  formulario.tipo.value = p.tipo;
  formulario.fecha.value = p.fecha;
  formulario.invitados.value = p.invitados;
  formulario.estado.value = p.estado;
  formulario.observaciones.value = p.observaciones;

  const radios = document.getElementsByName("horario");
  for (let r = 0; r < radios.length; r++) {
    radios[r].checked = radios[r].value === p.horario;
  }
  const checks = document.getElementsByName("servicios");
  for (let c = 0; c < checks.length; c++) {
    checks[c].checked = p.servicios.indexOf(checks[c].value) !== -1;
  }

  editando = i;
  btnGuardar.textContent = "Actualizar pedido";
  formulario.scrollIntoView();
}

function eliminar(i) {
  if (confirm("¿Seguro que quieres eliminar el pedido de " + lista[i].cliente + "?")) {
    lista.splice(i, 1);
    localStorage.setItem("pedidos", JSON.stringify(lista));
    limpiarFormulario();
    mostrarTabla();
  }
}

// ---------- Eventos ----------
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  if (!validar()) {
    return;
  }

  const horario = document.querySelector('input[name="horario"]:checked').value;
  const servicios = serviciosMarcados();
  const invitados = Number(formulario.invitados.value);

  const pedido = {
    cliente: formulario.cliente.value.trim(),
    telefono: formulario.telefono.value.trim(),
    tipo: formulario.tipo.value,
    fecha: formulario.fecha.value,
    invitados: invitados,
    horario: horario,
    servicios: servicios,
    estado: formulario.estado.value,
    observaciones: formulario.observaciones.value.trim(),
    total: calcularTotal(formulario.tipo.value, invitados, horario, servicios)
  };

  if (editando === -1) {
    lista.push(pedido);
  } else {
    lista[editando] = pedido;
  }
  localStorage.setItem("pedidos", JSON.stringify(lista));
  limpiarFormulario();
  mostrarTabla();
});

btnLimpiar.addEventListener("click", limpiarFormulario);


formulario.telefono.addEventListener("keydown", function (evento) {
  if (evento.key.length === 1 && !/[0-9]/.test(evento.key) && !evento.ctrlKey && !evento.metaKey) {
    evento.preventDefault();
  }
});

mostrarTabla();
