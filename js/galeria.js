
const fotos = [
  { titulo: "Boda en jardín", tipo: "Boda", emoji: "💍", color: "#fde8df", descripcion: "Ceremonia al aire libre con decoración floral y mantelería blanca." },
  { titulo: "Boda en salón imperial", tipo: "Boda", emoji: "🥂", color: "#f5ebd7", descripcion: "Recepción para 150 invitados con música en vivo y brindis." },
  { titulo: "Conferencia anual", tipo: "Corporativo", emoji: "🎤", color: "#e6f2ec", descripcion: "Evento empresarial con sonido profesional y escenario principal." },
  { titulo: "Cena de gala", tipo: "Corporativo", emoji: "🍽️", color: "#ebe8f5", descripcion: "Cena de fin de año para una empresa con servicio de meseros." },
  { titulo: "Fiesta de quince años", tipo: "Social", emoji: "🎂", color: "#fce4ef", descripcion: "Celebración con DJ, pista de baile y decoración temática." },
  { titulo: "Aniversario familiar", tipo: "Social", emoji: "🎶", color: "#e3eefb", descripcion: "Reunión familiar con música y decoración en tonos dorados." },
  { titulo: "Cumpleaños infantil", tipo: "Infantil", emoji: "🎈", color: "#fff3cf", descripcion: "Fiesta con globos, animador y mesa de dulces." },
  { titulo: "Fiesta de superhéroes", tipo: "Infantil", emoji: "🦸", color: "#e0f3f3", descripcion: "Animación temática, juegos y show de payasos." },
  { titulo: "Baby shower", tipo: "Social", emoji: "🧸", color: "#f1e7f8", descripcion: "Decoración suave en tonos pastel y mantelería especial." }
];

// Elementos del DOM
const grid = document.getElementById("galeria-grid");
const mensajeVacio = document.getElementById("galeria-vacia");
const filtros = document.getElementById("filtros");

const carruselSlide = document.getElementById("carrusel-slide");
const carruselEmoji = document.getElementById("carrusel-emoji");
const carruselTitulo = document.getElementById("carrusel-titulo");
const carruselDescripcion = document.getElementById("carrusel-descripcion");
const carruselContador = document.getElementById("carrusel-contador");
const carruselPuntos = document.getElementById("carrusel-puntos");
const carrusel = document.getElementById("carrusel");

const visor = document.getElementById("visor");
const visorImagen = document.getElementById("visor-imagen");
const visorTitulo = document.getElementById("visor-titulo");
const visorDescripcion = document.getElementById("visor-descripcion");
const visorContador = document.getElementById("visor-contador");

let filtroActual = "todos";
let visibles = fotos.slice(); 
let indiceCarrusel = 0;
let indiceVisor = 0;
let temporizador = null;

// ---------- Carrusel ----------
function mostrarSlide(i) {
  if (i < 0) i = fotos.length - 1;
  if (i >= fotos.length) i = 0;
  indiceCarrusel = i;

  const foto = fotos[i];
  carruselSlide.style.backgroundColor = foto.color;
  carruselEmoji.textContent = foto.emoji;
  carruselTitulo.textContent = foto.titulo;
  carruselDescripcion.textContent = foto.descripcion;
  carruselContador.textContent = foto.tipo + " · " + (i + 1) + " de " + fotos.length;

  const puntos = carruselPuntos.children;
  for (let p = 0; p < puntos.length; p++) {
    puntos[p].classList.toggle("activo", p === i);
  }
}

function crearPuntos() {
  for (let i = 0; i < fotos.length; i++) {
    const punto = document.createElement("button");
    punto.type = "button";
    punto.className = "punto";
    punto.setAttribute("aria-label", "Ir a la foto " + (i + 1));
    punto.addEventListener("click", function () {
      mostrarSlide(i);
    });
    carruselPuntos.appendChild(punto);
  }
}

function iniciarAutoplay() {
  detenerAutoplay();
  temporizador = setInterval(function () {
    mostrarSlide(indiceCarrusel + 1);
  }, 4000);
}

function detenerAutoplay() {
  if (temporizador !== null) {
    clearInterval(temporizador);
    temporizador = null;
  }
}

document.getElementById("carrusel-anterior").addEventListener("click", function () {
  mostrarSlide(indiceCarrusel - 1);
});

document.getElementById("carrusel-siguiente").addEventListener("click", function () {
  mostrarSlide(indiceCarrusel + 1);
});

carrusel.addEventListener("mouseenter", detenerAutoplay);
carrusel.addEventListener("mouseleave", iniciarAutoplay);


function mostrarGaleria() {
  visibles = [];
  for (let i = 0; i < fotos.length; i++) {
    if (filtroActual === "todos" || fotos[i].tipo === filtroActual) {
      visibles.push(fotos[i]);
    }
  }

  grid.innerHTML = "";
  for (let i = 0; i < visibles.length; i++) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "foto-item";
    item.innerHTML = `
      <span class="foto-emoji" style="background-color: ${visibles[i].color};">${visibles[i].emoji}</span>
      <span class="foto-texto">
        <strong>${visibles[i].titulo}</strong>
        <small>${visibles[i].tipo}</small>
      </span>`;
    item.addEventListener("click", function () {
      abrirVisor(i);
    });
    grid.appendChild(item);
  }

  mensajeVacio.style.display = visibles.length === 0 ? "block" : "none";
}

filtros.addEventListener("click", function (evento) {
  const boton = evento.target.closest("button");
  if (!boton) return;

  filtroActual = boton.dataset.filtro;
  const botones = filtros.querySelectorAll("button");
  for (let i = 0; i < botones.length; i++) {
    const activo = botones[i] === boton;
    botones[i].className = activo ? "boton boton-principal" : "boton boton-secundario";
  }
  mostrarGaleria();
});


function mostrarEnVisor(i) {
  if (visibles.length === 0) return;
  if (i < 0) i = visibles.length - 1;
  if (i >= visibles.length) i = 0;
  indiceVisor = i;

  const foto = visibles[i];
  visorImagen.style.backgroundColor = foto.color;
  visorImagen.textContent = foto.emoji;
  visorTitulo.textContent = foto.titulo;
  visorDescripcion.textContent = foto.descripcion;
  visorContador.textContent = foto.tipo + " · " + (i + 1) + " de " + visibles.length;
}

function abrirVisor(i) {
  mostrarEnVisor(i);
  visor.style.display = "flex";
  detenerAutoplay();
  document.getElementById("visor-cerrar").focus();
}

function cerrarVisor() {
  visor.style.display = "none";
  iniciarAutoplay();
}

document.getElementById("visor-cerrar").addEventListener("click", cerrarVisor);
document.getElementById("visor-anterior").addEventListener("click", function () {
  mostrarEnVisor(indiceVisor - 1);
});
document.getElementById("visor-siguiente").addEventListener("click", function () {
  mostrarEnVisor(indiceVisor + 1);
});


visor.addEventListener("click", function (evento) {
  if (evento.target === visor) cerrarVisor();
});


document.addEventListener("keydown", function (evento) {
  if (visor.style.display === "none") return;
  if (evento.key === "Escape") cerrarVisor();
  if (evento.key === "ArrowLeft") mostrarEnVisor(indiceVisor - 1);
  if (evento.key === "ArrowRight") mostrarEnVisor(indiceVisor + 1);
});


crearPuntos();
mostrarSlide(0);
iniciarAutoplay();
mostrarGaleria();
