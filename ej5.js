/* ### Ejercicio 5: Transformador de Datos de API

Imagina que recibes datos de usuarios de una API en un formato y necesitas transformarlos.
Los datos vienen como un array de objetos:
`[{ id: 1, nombre_completo: "Ana Pérez", email: "ana.perez@example.com", detalles: 
{ edad: 30, pais_residencia: "ES" } }, ...]`

Crea una función `transformarYAgruparUsuarios(usuariosApi, ...propiedadesAdicionales)`:
1.  `usuariosApi`: El array de objetos como el descrito.
2.  `...propiedadesAdicionales`: Un rest parameter que contendrá nombres de propiedades a 
extraer directamente del objeto `detalles` (ej. "edad", "pais_residencia").
3.  La función debe transformar cada objeto de usuario al siguiente formato:
    `{ userId: id, nombre: (solo el nombre, no el apellido), email, ... (las propiedades 
    adicionales extraídas de 'detalles') }`
4.  Además, la función debe agrupar a los usuarios por `pais_residencia` (si esta propiedad 
se solicitó y existe). El resultado de la agrupación debe ser un `Map` donde la clave es el 
código del país y el valor es un `Set` de `userId`s de los usuarios de ese país.
5.  La función debe devolver un objeto con:
    *   `usuariosTransformados`: Array de los objetos de usuario transformados.
    *   `usuariosPorPais`: El `Map` de la agrupación por país (o un `Map` vacío si 
    * "pais_residencia" no estaba en `propiedadesAdicionales`).

**Pistas:**
*   Usa desestructuración para acceder a las propiedades anidadas y para renombrar.
*   Usa el operador `spread` para construir los nuevos objetos de usuario de forma dinámica.
*   Itera sobre `propiedadesAdicionales` para construir el objeto transformado.
*   Usa `Map` y `Set` para la agrupación. */

function transformarYAgruparUsuarios (usuariosApi, ...propiedadesAdicionales){
    const usuariosPorPais = new Map();
    const usuariosTransformados = usuariosApi.map(usuario => {
        const { id: userId, nombre_completo, email, detalles } = usuario;
        const nombre = nombre_completo.split(" ")[0];
        const usuarioTransformado = {userId, nombre, email};
        propiedadesAdicionales.forEach(propi => {
            if(detalles[propi] !== undefined){
                usuarioTransformado[propi] = detalles[propi];
            }
        });
        if (propiedadesAdicionales.includes("pais_residencia") && detalles.pais_residencia){
            const pais = detalles.pais_residencia;
            if(!usuariosPorPais.has(pais)){
                usuariosPorPais.set(pais, new Set());
            }
            usuariosPorPais.get(pais).add(userId);
        }
        return usuarioTransformado;
    });
    return {usuariosTransformados, usuariosPorPais};
}

const usuariosApi = [
    {
        id: 1,
        nombre_completo:"Ana Perez",
        email:"ana.perez@example.com",
        detalles:{edad: 30, pais_residencia: "ES"}
    },
    {
        id: 2,
        nombre_completo: "Sofia Sol Barjau",
        email:"sofiabarjau@gmail.com",
        detalles:{edad: 25, pais_residencia: "AR"}
    },
    {
        id: 3,
        nombre_completo: "Esteban Lopez",
        email:"lopezesteban88@example.com",
        detalles:{edad: 56, pais_residencia: "UY"}
    },
    {
        id: 4,
        nombre_completo: "Elena Gomez",
        email:"elenagomez22@example.com",
        detalles:{edad: 29, pais_residencia: "ES"}
    }
];

const resultado = transformarYAgruparUsuarios(usuariosApi, "edad", "pais_residencia");

console.log("Usuarios transformaos :", resultado.usuariosTransformados);
console.log("Agrupados por pais: ");

resultado.usuariosPorPais.forEach((ids, pais)=>{
    console.log(`${pais}:`, [...ids]);
});