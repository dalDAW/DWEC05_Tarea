// EJERCICIO 3 - MODIFICACIÓN DEL DOM Y EVENTOS
// Tarea 5 - RA6 - DAVID AMATE LÓPEZ

// Creo la estructura principal de la aplicación
let contenedor = document.createElement('div');
contenedor.classList.add('contenedor-principal');

// Configuro el título con mi nombre
let titulo = document.createElement('h1');
titulo.textContent = 'GESTIÓN DE PERSONAS - DAVID AMATE LÓPEZ';
titulo.classList.add('titulo');
contenedor.append(titulo);

// Construyo el formulario con campos de entrada
let formulario = document.createElement('div');
formulario.classList.add('formulario');

let labelNombre = document.createElement('label');
labelNombre.textContent = 'Nombre:';

let inputNombre = document.createElement('input');
inputNombre.type = 'text';
inputNombre.id = 'inputNombre';
inputNombre.placeholder = 'Introduce el nombre';
inputNombre.classList.add('input-campo');

let labelApellido = document.createElement('label');
labelApellido.textContent = 'Apellido:';

let inputApellido = document.createElement('input');
inputApellido.type = 'text';
inputApellido.id = 'inputApellido';
inputApellido.placeholder = 'Introduce el apellido';
inputApellido.classList.add('input-campo');

// Creo los botones de acción
let contenedorBotones = document.createElement('div');
contenedorBotones.classList.add('contenedor-botones');

let btnAnadir = document.createElement('button');
btnAnadir.textContent = 'Añadir';
btnAnadir.classList.add('btn', 'btn-anadir');

let btnEliminar = document.createElement('button');
btnEliminar.textContent = 'Eliminar';
btnEliminar.classList.add('btn', 'btn-eliminar');

contenedorBotones.append(btnAnadir);
contenedorBotones.append(btnEliminar);

// Ensamblo el formulario completo
formulario.append(labelNombre);
formulario.append(inputNombre);
formulario.append(labelApellido);
formulario.append(inputApellido);
formulario.append(contenedorBotones);
contenedor.append(formulario);

// Preparo el área para mostrar mensajes
let mensajeError = document.createElement('div');
mensajeError.classList.add('mensaje-error');
mensajeError.style.display = 'none';
contenedor.append(mensajeError);

// Construyo la tabla para listar las personas
let tabla = document.createElement('table');
tabla.classList.add('tabla-personas');

let thead = document.createElement('thead');
let headerRow = document.createElement('tr');

let thNumero = document.createElement('th');
thNumero.textContent = '#';
let thNombre = document.createElement('th');
thNombre.textContent = 'Nombre';
let thApellido = document.createElement('th');
thApellido.textContent = 'Apellido';

headerRow.append(thNumero);
headerRow.append(thNombre);
headerRow.append(thApellido);
thead.append(headerRow);
tabla.append(thead);

let tbody = document.createElement('tbody');
tbody.id = 'tbody-personas';
tabla.append(tbody);
contenedor.append(tabla);

document.body.append(contenedor);

// Defino las funciones que gestionan la lógica de la aplicación
function mostrarError(mensaje) {
    mensajeError.textContent = mensaje;
    mensajeError.style.display = 'block';
    mensajeError.classList.add('mostrar');
    
    setTimeout(function() {
        mensajeError.style.display = 'none';
        mensajeError.classList.remove('mostrar');
    }, 4000);
}

function limpiarCampos() {
    inputNombre.value = '';
    inputApellido.value = '';
    inputNombre.focus();
}

function validarCampos() {
    let nombre = inputNombre.value.trim();
    let apellido = inputApellido.value.trim();
    
    if (nombre === '' || apellido === '') {
        mostrarError('⚠️ Error: Ambos campos deben estar rellenos.');
        return false;
    }
    
    return true;
}

function existePersona(nombre, apellido) {
    let filas = tbody.querySelectorAll('tr');
    
    for (let i = 0; i < filas.length; i++) {
        let celdas = filas[i].querySelectorAll('td');
        let nombreTabla = celdas[1].textContent.toLowerCase();
        let apellidoTabla = celdas[2].textContent.toLowerCase();
        
        if (nombreTabla === nombre.toLowerCase() && apellidoTabla === apellido.toLowerCase()) {
            return true;
        }
    }
    
    return false;
}

function agregarPersona(nombre, apellido) {
    let nuevaFila = document.createElement('tr');
    nuevaFila.classList.add('fila-persona');
    
    let tdNumero = document.createElement('td');
    tdNumero.textContent = tbody.children.length + 1;
    
    let tdNombre = document.createElement('td');
    tdNombre.textContent = nombre;
    
    let tdApellido = document.createElement('td');
    tdApellido.textContent = apellido;
    
    nuevaFila.append(tdNumero);
    nuevaFila.append(tdNombre);
    nuevaFila.append(tdApellido);
    tbody.append(nuevaFila);
    
    actualizarNumeracion();
}

function eliminarPersona(nombre, apellido) {
    let filas = tbody.querySelectorAll('tr');
    let personaEliminada = false;
    
    for (let i = 0; i < filas.length; i++) {
        let celdas = filas[i].querySelectorAll('td');
        let nombreTabla = celdas[1].textContent.toLowerCase();
        let apellidoTabla = celdas[2].textContent.toLowerCase();
        
        if (nombreTabla === nombre.toLowerCase() && apellidoTabla === apellido.toLowerCase()) {
            filas[i].remove();
            personaEliminada = true;
            break;
        }
    }
    
    if (personaEliminada) {
        actualizarNumeracion();
    }
    
    return personaEliminada;
}

function actualizarNumeracion() {
    let filas = tbody.querySelectorAll('tr');
    for (let i = 0; i < filas.length; i++) {
        let primeraCelda = filas[i].querySelector('td');
        primeraCelda.textContent = i + 1;
    }
}

// Configuro los eventos para los botones
btnAnadir.addEventListener('click', function() {
    if (!validarCampos()) {
        return;
    }
    
    let nombre = inputNombre.value.trim();
    let apellido = inputApellido.value.trim();
    
    if (existePersona(nombre, apellido)) {
        mostrarError('⚠️ Error: ' + nombre + ' ' + apellido + ' ya está en la tabla.');
        return;
    }
    
    agregarPersona(nombre, apellido);
    mostrarError('✅ ' + nombre + ' ' + apellido + ' añadido correctamente.');
    mensajeError.style.backgroundColor = '#d4edda';
    mensajeError.style.color = '#155724';
    mensajeError.style.borderLeft = '4px solid #28a745';
    limpiarCampos();
});

btnEliminar.addEventListener('click', function() {
    if (!validarCampos()) {
        return;
    }
    
    let nombre = inputNombre.value.trim();
    let apellido = inputApellido.value.trim();
    
    let eliminado = eliminarPersona(nombre, apellido);
    
    if (!eliminado) {
        mostrarError('⚠️ Error: ' + nombre + ' ' + apellido + ' no existe en la tabla.');
    } else {
        mostrarError('✅ ' + nombre + ' ' + apellido + ' eliminado correctamente.');
        mensajeError.style.backgroundColor = '#d4edda';
        mensajeError.style.color = '#155724';
        mensajeError.style.borderLeft = '4px solid #28a745';
    }
    
    limpiarCampos();
});

// Añado mejoras de usabilidad
inputNombre.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        btnAnadir.click();
    }
});

inputApellido.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        btnAnadir.click();
    }
});

inputNombre.addEventListener('input', resetearEstiloMensaje);
inputApellido.addEventListener('input', resetearEstiloMensaje);

function resetearEstiloMensaje() {
    mensajeError.style.backgroundColor = '#f8d7da';
    mensajeError.style.color = '#721c24';
    mensajeError.style.borderLeft = '4px solid #f5c6cb';
}

console.log('Ejercicio 3 completado correctamente');
console.log('Funcionalidades implementadas:');
console.log('✅ Validación de campos vacíos');
console.log('✅ Añadir personas a la tabla');
console.log('✅ Detectar duplicados');
console.log('✅ Eliminar personas de la tabla');
console.log('✅ Mensajes de error en la página');