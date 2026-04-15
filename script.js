const inputNombre = document.querySelector("#inputNombre");
const btnGuardar = document.querySelector("#btnGuardar");
const saludo = document.querySelector("#saludo");

const nombreGuardado = localStorage.getItem("usuarioNombre");
if (nombreGuardado) {
    saludo.innerText = `Hola, ${nombreGuardado}`;
}

btnGuardar.addEventListener("click", () => {
    const nombre = inputNombre.value.trim();
    if (nombre) {
        localStorage.setItem("usuarioNombre", nombre);
        saludo.innerText = `Hola, ${nombre}`;
        inputNombre.value = "";
    }
});


let listaGastos = JSON.parse(localStorage.getItem("listaGastos")) || [];

const formGasto = document.querySelector("#formGasto");
const totalDisplay = document.querySelector("#totalDisplay");
const errorDisplay = document.querySelector("#error");

const mostrarTotal = () => {
    const total = listaGastos.reduce((acc, gasto) => acc + gasto.monto, 0);
    totalDisplay.innerText = total;
};

mostrarTotal();

formGasto.addEventListener("submit", (e) => {
    e.preventDefault();
    errorDisplay.innerText = "";

    const concepto = document.querySelector("#nombreGasto").value.trim();
    const monto = parseFloat(document.querySelector("#montoGasto").value);

    if (concepto.length >= 3 && monto > 0) {
        
        const nuevoGasto = {
            nombre: concepto,
            monto: monto
        };
        listaGastos.push(nuevoGasto);

        localStorage.setItem("listaGastos", JSON.stringify(listaGastos));

        mostrarTotal();
        formGasto.reset();
        
    } else {
        errorDisplay.innerText = "Error: Datos inválidos.";
    }
});
