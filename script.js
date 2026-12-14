const botonesFaq = document.querySelectorAll(".faq-botton");

botonesFaq.forEach((boton) => {
  boton.addEventListener("click", () => {
    const itemActual = boton.parentElement;
    const estaActivo = itemActual.classList.contains("activo");

    // Cierra todos los demás items abiertos
    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("activo");
    });

    // Si no estaba abierto, lo despliega
    if (!estaActivo) {
      itemActual.classList.add("activo");
    }
  });
});
