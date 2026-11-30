const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const categoria = document.getElementById("categoria");
const precio = document.getElementById("precio");
const fecha = document.getElementById("fecha");
const descripcion = document.getElementById("descripcion");
const btnGuardar = document.getElementById("btn-guardar");
const btnLimpiar = document.getElementById("btn-limpiar");
const tabla = document.getElementById("tabla-datos");


let lista = JSON.parse(localStorage.getItem("servicios")) || [];
let editando = -1;


function limpiarErrores() {

  const errores = document.querySelectorAll(".mensaje-error");
  
  for (let i = 0; i < errores.length; i++) {
    
    errores[i].innerText = "";
  }
 
  nombre.style.borderColor = "";
  categoria.style.borderColor = "";
  precio.style.borderColor = "";
  fecha.style.borderColor = "";
  descripcion.style.borderColor = "";
}

function validar() {
  limpiarErrores();
  let valido = true;
  const regexNombre = /^[a-zA-ZÁÉÍÓÚáéíóúÑñ\s]{3,}$/;
  const hoy = new Date().toISOString().split("T")[0];

  
  if (!regexNombre.test(nombre.value.trim())) {
    document.getElementById("error-nombre").innerText = "Ingresa al menos 3 letras (solo texto).";
    nombre.style.borderColor = "var(--color-error)";
    valido = false;
  }
  if (categoria.value === "") {
    document.getElementById("error-categoria").innerText = "Selecciona una categoría.";
    categoria.style.borderColor = "var(--color-error)";
    valido = false;
  }
  const numPrecio = Number(precio.value);
  if (precio.value.trim() === "" || numPrecio < 1 || numPrecio > 10000) {
    document.getElementById("error-precio").innerText = "Ingresa un precio entre 1 y 10000.";
    precio.style.borderColor = "var(--color-error)";
    valido = false;
  }
  if (fecha.value === "" || fecha.value > hoy) {
    document.getElementById("error-fecha").innerText = "La fecha no puede estar vacía ni ser futura.";
    fecha.style.borderColor = "var(--color-error)";
    valido = false;
  }

  if (!document.querySelector('input[name="disponibilidad"]:checked')) {
    document.getElementById("error-disponibilidad").innerText = "Selecciona la disponibilidad.";
    valido = false;
  }
  if (document.querySelectorAll('input[name="incluye"]:checked').length === 0) {
    document.getElementById("error-incluye").innerText = "Marca al menos una opción.";
    valido = false;
  }
  if (descripcion.value.trim().length < 10) {
    document.getElementById("error-descripcion").innerText = "Ingresa al menos 10 caracteres.";
    descripcion.style.borderColor = "var(--color-error)";
    valido = false;
  }
  return valido;
}

function mostrarTabla() {
  let filas = "";
  for (let i = 0; i < lista.length; i++) {
    
    filas += `<tr>
      <td>${lista[i].nombre}</td>
      <td>${lista[i].categoria}</td>
      <td>$${Number(lista[i].precio).toFixed(2)}</td>
      <td>${lista[i].disponibilidad}</td>
      <td>${lista[i].incluye}</td>
      <td>${lista[i].fecha}</td>
      <td>
        <button class="boton boton-secundario" type="button" onclick="editar(${i})">Editar</button>
        <button class="boton boton-secundario" type="button" onclick="eliminar(${i})">Eliminar</button>
      </td>
    </tr>`;
  }

  if (lista.length === 0) {
    filas = `<tr><td colspan="7">No hay servicios registrados.</td></tr>`;
  }

  tabla.innerHTML = filas;
}

function limpiarFormulario() {
  formulario.reset();
  limpiarErrores();
  editando = -1;
  btnGuardar.innerText = "Guardar servicio";
}

function editar(i) {
  const item = lista[i];
  nombre.value = item.nombre;
  categoria.value = item.categoria;
  precio.value = item.precio;
  fecha.value = item.fecha;
  descripcion.value = item.descripcion;

  const radios = document.getElementsByName("disponibilidad");
  for (let r = 0; r < radios.length; r++) {
    radios[r].checked = radios[r].value === item.disponibilidad;
  }
  const checks = document.getElementsByName("incluye");
  for (let c = 0; c < checks.length; c++) {
    checks[c].checked = item.incluye.indexOf(checks[c].value) !== -1;
  }
  editando = i;
  btnGuardar.innerText = "Actualizar";
}

function eliminar(i) {
  if (confirm("¿Seguro que deseas eliminar este servicio?")) {
    lista.splice(i, 1);
    localStorage.setItem("servicios", JSON.stringify(lista));
    mostrarTabla();
    limpiarFormulario();
  }
}


formulario.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!validar()) return;

 
  const marcados = [];
  const checks = document.querySelectorAll('input[name="incluye"]:checked');
  for (let i = 0; i < checks.length; i++) {
    marcados.push(checks[i].value);
  }

  const servicio = {
    nombre: nombre.value.trim(),
    categoria: categoria.value,
    precio: precio.value,
    fecha: fecha.value,
    disponibilidad: document.querySelector('input[name="disponibilidad"]:checked').value,
    incluye: marcados.join(", "),
    descripcion: descripcion.value.trim()
  };
  if (editando === -1) {
    lista.push(servicio);
  } else {
    lista[editando] = servicio;
  }
  localStorage.setItem("servicios", JSON.stringify(lista));
  mostrarTabla();
  limpiarFormulario();
});


btnLimpiar.addEventListener("click", limpiarFormulario);

mostrarTabla();
