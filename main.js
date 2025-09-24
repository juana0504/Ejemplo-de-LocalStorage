const form = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const saludo = document.getElementById("saludo");
const borrar = document.getElementById("borrar");




form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nombre.value.trim();

    if (name == "") {
        alert("No se puede guardar un nombre vacio");

        return;
    }

    localStorage.setItem("usuario", name);

    saludo.textContent = "Bienvenido " + name;

    nombre.value = "";
});

document.addEventListener("DOMContentLoaded", () => {
    const usuarioGuardado = localStorage.getItem("usuario");

    if (usuarioGuardado) {
        saludo.textContent = "Bienvenido de nuevo " + usuarioGuardado;
    }
});

borrar.addEventListener("click", () => {
    localStorage.removeItem("usuario");

    saludo.textContent = "Bienvenido usuario indefinido";
});

