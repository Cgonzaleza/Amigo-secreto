// Elementos del DOM
const nombreInput = document.getElementById('nombre');
const agregarBtn = document.getElementById('agregar');
const sortearBtn = document.getElementById('sortear');
const listaNombres = document.getElementById('lista-nombres');
const resultadoDiv = document.getElementById('resultado');

let nombres = [];

// Agregar nombre a la lista
agregarBtn.addEventListener('click', () => {
    const nombre = nombreInput.value.trim();
    if (nombre && !nombres.includes(nombre)) {
        nombres.push(nombre);
        actualizarLista();
        nombreInput.value = '';
    }
});

// Actualizar la lista en el DOM
function actualizarLista() {
    listaNombres.innerHTML = '';
    nombres.forEach(n => {
        const li = document.createElement('li');
        li.textContent = n;
        listaNombres.appendChild(li);
    });
}

// Sorteo de amigos secretos
sortearBtn.addEventListener('click', () => {
    if (nombres.length < 2) {
        resultadoDiv.textContent = 'Agrega al menos dos participantes.';
        return;
    }
    const asignaciones = sortearAmigos(nombres);
    mostrarResultado(asignaciones);
});

// Lógica para asignar amigos secretos
function sortearAmigos(lista) {
    let asignados = [...lista];
    let resultado = {};
    // Mezclar la lista
    asignados = asignados.sort(() => Math.random() - 0.5);
    for (let i = 0; i < lista.length; i++) {
        // Evitar que alguien se asigne a sí mismo
        if (lista[i] === asignados[i]) {
            return sortearAmigos(lista); // Reintentar si hay coincidencia
        }
        resultado[lista[i]] = asignados[i];
    }
    return resultado;
}

// Mostrar resultado en el DOM
function mostrarResultado(asignaciones) {
    resultadoDiv.innerHTML = '<h3>Resultados:</h3>';
    const ul = document.createElement('ul');
    for (const [nombre, amigo] of Object.entries(asignaciones)) {
        const li = document.createElement('li');
        li.textContent = `${nombre} → ${amigo}`;
        ul.appendChild(li);
    }
    resultadoDiv.appendChild(ul);
}
