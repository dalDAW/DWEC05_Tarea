/// EJERCICIO 2 - CREACIÓN DE ELEMENTOS DEL DOM
// Tarea 5 - RA6 - DAVID AMATE LÓPEZ

// Creo el título principal con mi nombre
let titulo = document.createElement('h1');
titulo.textContent = 'TIENDA DE BICICLETAS - DAVID AMATE LÓPEZ';
titulo.classList.add('titulo-principal');
document.body.append(titulo);

// Creo el contenedor para los artículos
let contenedor = document.createElement('div');
contenedor.classList.add('contenedor-articulos');
document.body.append(contenedor);

// Genero los artículos dinámicamente desde el array de datos
for (let i = 0; i < datos.length; i++) {
    let producto = datos[i];
    
    let articulo = document.createElement('article');
    articulo.classList.add('articulo');

    let imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    imagen.classList.add('articulo-imagen');

    let nombre = document.createElement('h2');
    nombre.textContent = producto.nombre;
    nombre.classList.add('articulo-nombre');

    let descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
    descripcion.classList.add('articulo-descripcion');

    let precio = document.createElement('p');
    precio.textContent = producto.precio + ' €';
    precio.classList.add('articulo-precio');

    articulo.append(imagen);
    articulo.append(nombre);
    articulo.append(descripcion);
    articulo.append(precio);

    contenedor.append(articulo);
}

console.log('Ejercicio 2 completado correctamente');
console.log('Total de productos cargados: ' + datos.length);