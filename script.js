const destinos = [
  { nombre: "Av. Ayacucho - Jordan", tiempo: "3 min", distancia: "200m" },
  { nombre: "Av. Heroínas - Colombia", tiempo: "6 min", distancia: "450m" },
  { nombre: "Av. Oquendo - Lanza", tiempo: "9 min", distancia: "800m" }
];

let indice = 0;

function actualizarDestino(destino) {
  document.getElementById("nombre").textContent = destino.nombre;
  document.getElementById("tiempo").textContent = destino.tiempo;
  document.getElementById("distancia").textContent = destino.distancia;
}

// Cada 5 segundos cambia al siguiente destino
setInterval(() => {
  indice = (indice + 1) % destinos.length;
  actualizarDestino(destinos[indice]);
}, 5000);