// 1️⃣ Variable de vista actual
let vistaActual = "inicio";

// 2️⃣ Función para cambiar de vista
export function cambiarVista(nuevaVista) {
    vistaActual = nuevaVista;
    renderVista();
}

// 3️⃣ Renderizar según la vista actual
export function renderVista() {
    const vistas = document.querySelectorAll(".vista");

    // ocultar todas
    vistas.forEach(vista => {
        vista.style.display = "none";
    });

    // mostrar solo la vista actual
    document.getElementById(vistaActual).style.display = "block";
}

// 4️⃣ Mostrar la vista inicial al cargar
renderVista();