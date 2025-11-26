// EJERCICIO 1 - SELECCIÓN Y MODIFICACIÓN DE ELEMENTOS DEL DOM
// Tarea 5 - RA6 - DAVID AMATE LÓPEZ

// Cambio el título para poner mi nombre
let titulo = document.getElementById('titulo');
titulo.textContent = 'EJERCICIO DAVID AMATE LÓPEZ';

// Modifico la imagen del segundo artículo
let articulos = document.querySelectorAll('article');
let segundoArticulo = articulos[1];
let imagenSegundoArticulo = segundoArticulo.querySelector('img');
imagenSegundoArticulo.src = 'noticia1.jpg';
imagenSegundoArticulo.alt = 'Imagen modificada del segundo artículo';

// Oculto el último artículo
let ultimoArticulo = articulos[articulos.length - 1];
ultimoArticulo.style.display = 'none';

// Añado números a las cabeceras de cada noticia
for (let i = 0; i < articulos.length; i++) {
    let cabecera = articulos[i].querySelector('div');
    let textoActual = cabecera.textContent;
    cabecera.textContent = (i + 1) + '- ' + textoActual;
}

// Agrego la clase "cabecera" al primer div de cada artículo
for (let i = 0; i < articulos.length; i++) {
    let primerDiv = articulos[i].querySelector('div');
    primerDiv.classList.add('cabecera');
}

// Reemplazo "Servicio Murciano de Salud" por "S.M.S" en todos los artículos
for (let i = 0; i < articulos.length; i++) {
    let cuerpo = articulos[i].querySelector('.cuerpo');
    if (cuerpo) {
        let textoActual = cuerpo.textContent;
        let textoModificado = textoActual.replace('Servicio Murciano de Salud', 'S.M.S');
        cuerpo.textContent = textoModificado;
    }
}

console.log('Ejercicio 1 completado correctamente');
console.log('Total de artículos procesados: ' + articulos.length);
console.log('Artículos visibles: ' + (articulos.length - 1) + ' (último oculto)');