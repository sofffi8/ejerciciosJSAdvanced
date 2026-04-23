/* ### Ejercicio 2: Procesador de Listas de Invitados

Debes crear una función `procesarListas` que acepte un número variable de listas de invitados (arrays 
de strings con nombres).
La función debe:
1.  Combinar todas las listas en una sola.
2.  Eliminar nombres duplicados (cada invitado debe aparecer solo una vez).
3.  Devolver un objeto con dos propiedades:
    *   `invitadosUnicos`: Un `Set` con los nombres únicos de los invitados.
    *   `conteoTotalInvitados`: El número total de nombres recibidos antes de la deduplicación.
    *   `conteoInvitadosUnicos`: El número de invitados únicos.

**Pistas:**
*   Usa el operador `rest` para aceptar múltiples listas.
*   Usa el operador `spread` para combinar los arrays.
*   Usa `Set` para obtener los nombres únicos.*/

function procesarListas (...listas) {
    const todosLosNombres = [].concat(...listas);
    const invitadosUnicos = new Set(todosLosNombres);
    return {
        invitadosUnicos: invitadosUnicos,
        conteoTotalInvitados: todosLosNombres.length,
        conteoInvitadosUnicos: invitadosUnicos.size
    };
}

const listaTrabajo = ["Ana", "Laura", "Micaela", "Antonela", "Sofia"];
const listaAmigos = ["Luis", "Elena", "Pedro"];
const listaFamilia = ["Solana", "Fernanda", "Hernan", "Matias", "Sofia"];

const resultadoInvitados = procesarListas(listaAmigos,listaTrabajo, listaFamilia);

console.log("Invitados únicos:", resultadoInvitados.invitadosUnicos);
console.log("Total procesados, con repetidos:", resultadoInvitados.conteoTotalInvitados);
console.log("Total invitados:", resultadoInvitados.conteoInvitadosUnicos);