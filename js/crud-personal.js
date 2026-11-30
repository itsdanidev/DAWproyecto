const formulario = document.getElementById("formulario");
const tabla = document.getElementById("tabla-datos");
const botonGuardar = document.getElementById("boton-guardar");
const campos = ["nombre", "cedula", "cargo", "correo", "telefono", "tarifa", "fecha"];
let lista = JSON.parse(localStorage.getItem("personal")) || [];
let editando = -1;

function error(id, mensaje) {
  document.getElementById("error-" + id).textContent = mensaje;
  if (id !== "turno") {
    document.getElementById(id).style.borderColor = "var(--color-error)";
  }
  return false;
}

function limpiarErrores() {
  for (let i = 0; i < campos.length; i++) {
    document.getElementById("error-" + campos[i]).textContent = "";
    document.getElementById(campos[i]).style.borderColor = "";
  }
  document.getElementById("error-turno").textContent = "";
}

function soloDigitos(texto) {
  for (let i = 0; i < texto.length; i++) {
    if (texto[i] < "0" || texto[i] > "9") {
      return false;
    }
  }
  return true;
}

function validar() {
  let valido = true;
  const nombre = formulario.nombre.value.trim();
  const cedula = formulario.cedula.value.trim();
  const correo = formulario.correo.value.trim();
  const telefono = formulario.telefono.value.trim();
  const tarifa = formulario.tarifa.value;
  const fecha = formulario.fecha.value;
  const hoy = new Date().toISOString().slice(0, 10);

  limpiarErrores();

  if (nombre === "") valido = error("nombre", "El nombre es obligatorio.");
  else if (nombre.length < 3) valido = error("nombre", "El nombre debe tener al menos 3 letras.");

  if (cedula === "") valido = error("cedula", "La cédula es obligatoria.");
  else if (cedula.length !== 10 || !soloDigitos(cedula)) valido = error("cedula", "La cédula debe tener 10 dígitos.");

  if (formulario.cargo.value === "") valido = error("cargo", "Selecciona un cargo.");

  const arroba = correo.indexOf("@");
  const punto = correo.indexOf(".", arroba);
  if (correo === "") valido = error("correo", "El correo es obligatorio.");
  else if (arroba < 1 || punto < arroba + 2 || punto === correo.length - 1 || correo.indexOf(" ") !== -1) {
    valido = error("correo", "Escribe un correo válido, por ejemplo nombre@correo.com.");
  }

  if (telefono === "") valido = error("telefono", "El teléfono es obligatorio.");
  else if (telefono.length !== 10 || telefono.slice(0, 2) !== "09" || !soloDigitos(telefono)) {
    valido = error("telefono", "El teléfono debe empezar con 09 y tener 10 dígitos.");
  }

  if (tarifa === "") valido = error("tarifa", "La tarifa es obligatoria.");
  else if (Number(tarifa) < 10 || Number(tarifa) > 500) valido = error("tarifa", "La tarifa debe estar entre 10 y 500.");

  if (fecha === "") valido = error("fecha", "La fecha de ingreso es obligatoria.");
  else if (fecha > hoy) valido = error("fecha", "La fecha de ingreso no puede ser futura.");

  if (formulario.turno.value === "") valido = error("turno", "Selecciona un turno.");

  return valido;
}

function mostrarTabla() {
  let filas = "";
  for (let i = 0; i < lista.length; i++) {
    filas += `<tr>
      <td>${lista[i].nombre}</td>
      <td>${lista[i].cedula}</td>
      <td>${lista[i].cargo}</td>
      <td>${lista[i].correo}</td>
      <td>${lista[i].telefono}</td>
      <td>$${lista[i].tarifa}</td>
      <td>${lista[i].fecha}</td>
      <td>${lista[i].turno}</td>
      <td>${lista[i].fines ? "Sí" : "No"}</td>
      <td>
        <button class="boton boton-secundario" onclick="editar(${i})">Editar</button>
        <button class="boton boton-secundario" onclick="eliminar(${i})">Eliminar</button>
      </td>
    </tr>`;
  }
  if (lista.length === 0) {
    filas = `<tr><td colspan="10">No hay personal registrado.</td></tr>`;
  }
  tabla.innerHTML = filas;
}

function limpiarFormulario() {
  formulario.reset();
  limpiarErrores();
  editando = -1;
  botonGuardar.textContent = "Guardar";
}

function editar(i) {
  limpiarErrores();
  formulario.nombre.value = lista[i].nombre;
  formulario.cedula.value = lista[i].cedula;
  formulario.cargo.value = lista[i].cargo;
  formulario.correo.value = lista[i].correo;
  formulario.telefono.value = lista[i].telefono;
  formulario.tarifa.value = lista[i].tarifa;
  formulario.fecha.value = lista[i].fecha;
  formulario.turno.value = lista[i].turno;
  formulario.fines.checked = lista[i].fines;
  editando = i;
  botonGuardar.textContent = "Actualizar";
  formulario.scrollIntoView();
}

function eliminar(i) {
  if (confirm("¿Seguro que quieres eliminar a " + lista[i].nombre + "?")) {
    lista.splice(i, 1);
    localStorage.setItem("personal", JSON.stringify(lista));
    limpiarFormulario();
    mostrarTabla();
  }
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  if (!validar()) {
    return;
  }
  const persona = {
    nombre: formulario.nombre.value.trim(),
    cedula: formulario.cedula.value.trim(),
    cargo: formulario.cargo.value,
    correo: formulario.correo.value.trim(),
    telefono: formulario.telefono.value.trim(),
    tarifa: Number(formulario.tarifa.value),
    fecha: formulario.fecha.value,
    turno: formulario.turno.value,
    fines: formulario.fines.checked
  };
  if (editando === -1) {
    lista.push(persona);
  } else {
    lista[editando] = persona;
  }
  localStorage.setItem("personal", JSON.stringify(lista));
  limpiarFormulario();
  mostrarTabla();
});

mostrarTabla();