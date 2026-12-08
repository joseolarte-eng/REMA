// Pequeña animación: el título aparece suavemente al cargar la página
const titulo = document.querySelector(".banner h1");

titulo.style.opacity = 0;
titulo.style.transition = "opacity 1.5s";

window.addEventListener("load", () => {
  titulo.style.opacity = 1;
});