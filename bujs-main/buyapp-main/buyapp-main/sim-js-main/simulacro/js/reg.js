import { getDatos, postUser } from "./api.js";   

const usuario1 = document.querySelector('input[name="usuario"]');
const email1 = document.querySelector('input[name="email"]');
const clave1 = document.querySelector('input[name="clave"]');
const form = document.querySelector('.login');

async function handleRegister(e) {
    e.preventDefault();

    const nuevoUsuario = {
        usuario: usuario1.value,
        email: email1.value,
        clave:clave1.value
    };


const usuarios = await getDatos();
const existe = usuarios.some(u => u.email === nuevoUsuario.email);

if (existe) {
    alert("este email ya esta registrado");
    return;
}
await postUser(nuevoUsuario);
alert("usuario registrado correctamente");
form.reset()
}

form.addEventListener("submit",  handleRegister);

getDatos();