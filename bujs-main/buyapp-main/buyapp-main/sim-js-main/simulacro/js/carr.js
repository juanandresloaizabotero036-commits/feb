

const perfil = document.getElementById("perfil-usuario");
const usuarioActivo = localStorage.getItem("usuarioActivo");

console.log("Usuario recibido:", usuarioActivo);
localStorage.getItem(usuarioActivo);

if (!usuarioActivo) {
    window.location.href = "login.html";
} else {
    perfil.textContent = ` Usuario: ${usuarioActivo}`;
}


if (!usuarioActivo) {
    // If there is no login, return to the login page.
    window.location.href = "index.html";
} else {
    perfil.textContent = ` Usuario: ${usuarioActivo}`;
}

function cerrarSesion() {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "http://127.0.0.1:5500/buyapp-main/buyapp-main/sim-js-main/simulacro/index.html";
}
// It runs when the page loads.
window.onload = function() {
    const nombre = localStorage.getItem('usuarioNombre');
    const correo = localStorage.getItem('usuarioCorreo');
    const edad = localStorage.getItem('usuarioEdad');

    //watch the data in elemnt in HTML (ej: un <span> o <p>)
    if (nombre) {
        document.getElementById('displayNombre').innerText = nombre;
        document.getElementById('displayCorreo').innerText = correo;
        document.getElementById('displayEdad').innerText = edad;
    }
};
let items = []; // 👉 ARRAY DE OBJETOS
let id = 1;

const lista = document.getElementById("lista");

// Agregar elemento
function agregar() {
    const texto = document.getElementById("texto").value;

    if (texto === "") return;

    const item = {
        id: id++,
        texto,
        activo: true
    };

    items.push(item);
    document.getElementById("texto").value = "";
    renderizar();
}

// Renderizar lista
function renderizar() {
    lista.innerHTML = "";

    items.forEach(item => {
        const li = document.createElement("li");
        li.className = item.activo ? "activo" : "inactivo";
        
        

        li.innerHTML = `
            <span>${item.texto}</span>
            <div>
                <button onclick="toggle(${item.id})">
                    ${item.activo ? "Desactivar" : "Activar"}
                </button>
                <button onclick="eliminar(${item.id})">Eliminar</button>
            </div>
        `;

        lista.appendChild(li);
    });
}

// Activar / Desactivar
function toggle(id) {
    const item = items.find(i => i.id === id);
    if (item) {
        item.activo = !item.activo;
        renderizar();
    }
}

// Eliminar elemento
function eliminar(id) {
    items = items.filter(i => i.id !== id);
    renderizar();
}





