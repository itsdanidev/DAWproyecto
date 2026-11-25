//usando el metodo querySelectorAll
const botonesAcordeon = document.querySelectorAll(".acordeon-boton");

//usando un ciclo for
for (let i = 0; i < botonesAcordeon.length; i++) {
  //usando el evento click con addEventListener
  botonesAcordeon[i].addEventListener("click", function () {
    //usando nextElementSibling
    const contenido = this.nextElementSibling;
    //usando condicional if
    //usando el objeto style
    if (contenido.style.display === "none") {
      contenido.style.display = "block";
    } else {
      contenido.style.display = "none";
    }
  });
}
