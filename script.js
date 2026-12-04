function actualizarDestino(nombre, tiempo, distancia) {
    document.getElementById("destination-name").textContent = nombre;

    document.getElementById("destination-time").textContent = tiempo;

    document.getElementById("destination-distance").textContent = distancia;
}

// Ejemplo de actualización:
actualizarDestino("Av. Heroínas - Cochabamba", "5 min", "350 m");