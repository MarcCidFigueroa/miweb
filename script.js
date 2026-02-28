const equipos = [
    { nombre: "Real Madrid", puntos: 78, partidos: 30 },
    { nombre: "FC Barcelona", puntos: 72, partidos: 30 },
    { nombre: "Manchester City", puntos: 80, partidos: 31 }
];

const tablaBody = document.getElementById("tablaBody");

equipos.forEach(equipo => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
        <td>${equipo.nombre}</td>
        <td>${equipo.puntos}</td>
        <td>${equipo.partidos}</td>
    `;
    tablaBody.appendChild(fila);
});

// FORMULARIO
document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("mensajeEnviado").textContent = "Mensaje enviado correctamente ✅";
});

// MODO OSCURO
document.getElementById("modoOscuroBtn").addEventListener("click", function(){
    document.body.classList.toggle("dark-mode");
});