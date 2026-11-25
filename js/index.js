//usando el metodo getElementById
const btnAdmin = document.getElementById("btn-admin");
const listaCrud = document.getElementById("lista-crud");


btnAdmin.addEventListener("click", function () {
 
  if (listaCrud.style.display === "none") {
    listaCrud.style.display = "flex";
  } else {
    listaCrud.style.display = "none";
  }
});
