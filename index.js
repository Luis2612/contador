
let contador = 0;


const txtContador = document.getElementById("counter");
const btnIncrementar = document.getElementById("btn-increment");
const btnDecrementar = document.getElementById("btn-decrement");

function actualizarPantalla() {
    txtContador.textContent = contador;


    if (contador >= 10) {
        txtContador.classList.add("active-color");
    } else {
        txtContador.classList.remove("active-color");
    }
}


btnIncrementar.addEventListener("click", () => {
    contador++;
    actualizarPantalla();
});


btnDecrementar.addEventListener("click", () => {
    contador--;
    actualizarPantalla();
});
