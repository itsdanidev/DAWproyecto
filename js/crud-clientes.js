const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const cedula = document.getElementById("cedula");
const correo = document.getElementById("correo");
const telefono = document.getElementById("telefono");
const tipo = document.getElementById("tipo");
const fecha = document.getElementById("fecha");
const promociones = document.getElementById("promociones");
const btnGuardar = document.getElementById("btn-guardar");
const btnLimpiar = document.getElementById("btn-limpiar");
const tabla = document.getElementById("tabla-datos");

let lista = JSON.parse(localStorage.getItem("clientes")) || [];
let editando = -1;

function error(campo, id, mensaje) {
  document.getElementById("error-" + id).innerText = mensaje;
  if (campo) campo.style.borderColor = "var(--color-error)";
}

function limpiarErrores() {
  const errores = document.querySelectorAll(".mensaje-error");
  for (let i = 0; i < errores.length; i++) {
    errores[i].innerText = "";
  }
  const campos = [nombre, cedula, correo, telefono, tipo, fecha];
  for (let i = 0; i < campos.length; i++) {
    campos[i].style.borderColor = "";
  }
}

function validar() {
  limpiarErrores();
  let valido = true;
  const hoy = new Date().toISOString().split("T")[0];

  if (nombre.value.trim() === "") {
    error(nombre, "nombre", "El nombre es obligatorio.");
    valido = false;
  } else if (!/^[a-zA-ZÁÉÍÓÚáéíóúÑñ\s]{3,}$/.test(nombre.value.trim())) {
    error(nombre, "nombre", "Usa solo letras (mínimo 3).");
    valido = false;
  }
  if (!/^[0-9]{10}$/.test(cedula.value.trim())) {
    error(cedula, "cedula", "La cédula debe tener 10 dígitos.");
    valido = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value.trim())) {
    error(correo, "correo", "Ingresa un correo válido (ej. nombre@correo.com).");
    valido = false;
  }
  if (!/^09[0-9]{8}$/.test(telefono.value.trim())) {
    error(telefono, "telefono", "El teléfono debe empezar con 09 y tener 10 dígitos.");
    valido = false;
  }
  if (tipo.value === "") {
    error(tipo, "tipo", "Selecciona el tipo de cliente.");
    valido = false;
  }
  if (fecha.value === "") {
    error(fecha, "fecha", "Selecciona la fecha de registro.");
    valido = false;
  } else if (fecha.value > hoy) {
    error(fecha, "fecha", "La fecha no puede ser futura.");
    valido = false;
  }
  if (!document.querySelector('input[name="contacto"]:checked')) {
    error(null, "contacto", "Selecciona el contacto preferido.");
    valido = false;
  }
  return valido;
}

function mostrarTabla() {
  let filas = "";
  for (let i = 0; i < lista.length; i++) {
    filas += `<tr>
      <td>${lista[i].nombre}</td>
      <td>${lista[i].cedula}</td>
      <td>${lista[i].correo}</td>
      <td>${lista[i].telefono}</td>
      <td>${lista[i].tipo}</td>
      <td>${lista[i].contacto}</td>
      <td>${lista[i].fecha}</td>
      <td>${lista[i].promociones ? "Sí" : "No"}</td>
      <td>
        <button class="boton boton-secundario" type="button" onclick="editar(${i})">Editar</button>
        <button class="boton boton-secundario" type="button" onclick="eliminar(${i})">Eliminar</button>
      </td>
    </tr>`;
  }
  if (lista.length === 0) {
    filas = `<tr><td colspan="9">No hay clientes registrados.</td></tr>`;
  }
  tabla.innerHTML = filas;
}

function limpiarFormulario() {
  formulario.reset();
  limpiarErrores();
  editando = -1;
  btnGuardar.innerText = "Guardar cliente";
}

function editar(i) {
  const c = lista[i];
  nombre.value = c.nombre;
  cedula.value = c.cedula;
  correo.value = c.correo;
  telefono.value = c.telefono;
  tipo.value = c.tipo;
  fecha.value = c.fecha;
  promociones.checked = c.promociones;
  const radios = document.getElementsByName("contacto");
  for (let r = 0; r < radios.length; r++) {
    radios[r].checked = radios[r].value === c.contacto;
  }
  limpiarErrores();
  editando = i;
  btnGuardar.innerText = "Actualizar";
}

function eliminar(i) {
  if (confirm("¿Seguro que deseas eliminar este cliente?")) {
    lista.splice(i, 1);
    localStorage.setItem("clientes", JSON.stringify(lista));
    mostrarTabla();
    limpiarFormulario();
  }
}

formulario.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!validar()) return;

  const cliente = {
    nombre: nombre.value.trim(),
    cedula: cedula.value.trim(),
    correo: correo.value.trim(),
    telefono: telefono.value.trim(),
    tipo: tipo.value,
    contacto: document.querySelector('input[name="contacto"]:checked').value,
    fecha: fecha.value,
    promociones: promociones.checked
  };
  if (editando === -1) {
    lista.push(cliente);
  } else {
    lista[editando] = cliente;
  }
  localStorage.setItem("clientes", JSON.stringify(lista));
  mostrarTabla();
  limpiarFormulario();
});

btnLimpiar.addEventListener("click", limpiarFormulario);

mostrarTabla();
