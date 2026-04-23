/* ### Ejercicio 3: Creador de Funciones de Filtrado

Escribe una función `crearFiltroPorPropiedad` que sea una factory function (utilice closures).
Esta función debe tomar un `nombrePropiedad` como argumento.
Debe devolver otra función. Esta función devuelta tomará un `valorEsperado` y un array de objetos.
Finalmente, filtrará el array de objetos, devolviendo solo aquellos objetos donde la propiedad 
(especificada por `nombrePropiedad` en la factory) sea igual al `valorEsperado`.

**Ejemplo de uso:**
`const filtrarPorCiudad = crearFiltroPorPropiedad("ciudad");`
`const residentesMadrid = filtrarPorCiudad("Madrid", [{nombre: "Ana", ciudad: "Madrid"}, 
{nombre: "Luis", ciudad: "Barcelona"}]);`
`// residentesMadrid debería ser [{nombre: "Ana", ciudad: "Madrid"}]`

**Pistas:**
*   La función externa "recordará" `nombrePropiedad` gracias al closure.
*   La función interna usará este `nombrePropiedad` para acceder dinámicamente a la propiedad 
del objeto.*/

function crearFiltroPropiedad(nombrePropiedad){
    return function(valorEsperado, arrayObjetos){
        return arrayObjetos.filter(obj => obj[nombrePropiedad]===valorEsperado);
    };
}
const filtrarPorCiudad = crearFiltroPropiedad("ciudad");
const datos = [
    {nombre: "Sofia", ciudad: "Buenos Aires"},
    {nombre: "Fabian", ciudad: "Buenos Aires"},
    {nombre: "Alana", ciudad: "Barcelona"},
    {nombre: "Alan", ciudad: "Paris"},
    {nombre: "Soledad", ciudad: "Madrid"},
    {nombre: "Marcos", ciudad: "Madrid"}
];

const residentesMadrid = filtrarPorCiudad("Madrid", datos);
console.log("Residentes de Madrid: ", residentesMadrid);
const residentesBuenosAires = filtrarPorCiudad("Buenos Aires", datos);
console.log("Residentes de Buenos Aires: ", residentesBuenosAires);