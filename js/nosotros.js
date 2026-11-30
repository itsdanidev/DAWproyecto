const botonesAcordeon = document.querySelectorAll(".acordeon-boton");

for (let i = 0; i < botonesAcordeon.length; i++) {
  botonesAcordeon[i].addEventListener("click", function () {
    const contenido = this.nextElementSibling;
    if (contenido.style.display === "none") {
      contenido.style.display = "block";
    } else {
      contenido.style.display = "none";
    }
  });
}
