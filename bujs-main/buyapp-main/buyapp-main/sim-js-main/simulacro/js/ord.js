import { cambiarVista, renderVista }    from "./ordapi.js";

window.cambiarVista = cambiarVista;
window.renderVista = renderVista;
const apiUrl = "http://localhost:3000/productos"; // URL del JSON Server
const lista = document.getElementById("listaProductos");

const btnAgregar = document.getElementById("agregar");
const btnMostrar = document.getElementById("mostrar");

// this function is only get product and save in the json, for  after show in the html with option the delete and  update Asynchronous: Uses async and await to handle time-consuming operations (such as a network request) without blocking the execution of the rest of the code.
async function obtenerProductos() {
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error("Error al obtener productos");
        const productos = await response.json();
        return productos;
    } catch (error) {
        console.error(error);
        return [];
    }
}

// the function add product is for each product update is save in the json, for example the option get product is It's used to send data for a new product to an API (backend) via an HTTP POST request. It converts the product JavaScript object to JSON format, sends it to the server (apiUrl), verifies if the response is correct (response.ok), and handles errors, thus adding the product persistently.
async function agregarProducto(producto) {
    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" }, 
            body: JSON.stringify(producto)
        });
        if (!response.ok) throw new Error("Error al agregar producto");
        const nuevoProducto = await response.json();
        console.log("Producto agregado:", nuevoProducto);
        return nuevoProducto;
    } catch (error) {
        console.error(error);
    }
}

// this function is for update with  in find in the api 
async function actualizarProducto(id, productoActualizado) {
    try {
        const response = await fetch(`${apiUrl}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(productoActualizado)
        });
        if (!response.ok) throw new Error("Error al actualizar producto");
        const actualizado = await response.json();
        console.log("Producto actualizado:", actualizado);
        return actualizado;
    } catch (error) {
        console.error(error);
    }
}

// this function is delete archive of the apis
async function eliminarProducto(id) {
    try {
        const response = await fetch(`${apiUrl}/${id}`, {
            method: "DELETE"
        });
        if (!response.ok) throw new Error("Error al eliminar producto");
        console.log("Producto eliminado, id:", id);
    } catch (error) {
        console.error(error);
    }
}

async function mostrarLista() {
    const productos = await obtenerProductos();
    lista.innerHTML = "";

    productos.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("listado");
        div.innerHTML = `
            <ul>
                <li>Name of vacant: ${item.nombre}</li>
                <li>salary: $${item.precio}</li>
                <li>Descripción: ${item.descripcion}</li>
            </ul>
        `;

 //here the button delete is created with  elemnet of createlement   
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "delete";
        btnEliminar.style.background="red";
        div.style.background ="blue";
        div.style.color="white";
        
        btnEliminar.addEventListener("click", async () => {
            await eliminarProducto(item.id);
            mostrarLista();
        });

        const btnActualizar = document.createElement("button");
        btnActualizar.textContent = "update";
        btnActualizar.style.background="green";
        btnActualizar.addEventListener("click", async () => {
            const nuevoNombre = prompt("Nuevo nombre:", item.nombre);
            if (nuevoNombre) {
                await actualizarProducto(item.id, {
                    nombre: nuevoNombre,
                    precio: item.precio,
                    descripcion: item.descripcion
                });
                mostrarLista();
            }
        });

        div.appendChild(btnActualizar);
        div.appendChild(btnEliminar);
        lista.appendChild(div);
    });
}
//this part is can of the have the opction show the data with is in the json and api
btnAgregar.addEventListener("click", async () => {
    const nombre = document.getElementById("nombre").value;
    const precio = parseFloat(document.getElementById("precio").value);
    const descripcion = document.getElementById("descripcion").value;

    if (!nombre || !precio || !descripcion) {
        alert("Todos los campos son obligatorios");
        return;
    }

    await agregarProducto({ nombre, precio, descripcion });

    // clean  inputs
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("descripcion").value = "";

    mostrarLista(); // update list
});

btnMostrar.addEventListener("click", mostrarLista);
  
// 1️⃣ Variable de vista actual

