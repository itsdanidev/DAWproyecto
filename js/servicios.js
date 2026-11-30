const botones = document.querySelectorAll("#filtros button");
const tarjetas = document.querySelectorAll(".catalogo .tarjeta");

function filtrar(categoria) {
  for (let i = 0; i < tarjetas.length; i++) {
    const etiqueta = tarjetas[i].querySelector(".etiqueta").textContent;
    tarjetas[i].style.display = categoria === "Todos" || etiqueta === categoria ? "block" : "none";
  }
}

for (let i = 0; i < botones.length; i++) {
  botones[i].addEventListener("click", function () {
    for (let j = 0; j < botones.length; j++) {
      botones[j].className = "boton boton-secundario";
    }
    botones[i].className = "boton boton-principal";
    filtrar(botones[i].value);
  });
}
