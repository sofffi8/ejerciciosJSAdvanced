/*### Ejercicio 1: Gestor de Tareas Mejorado

Crea un gestor de tareas que utilice `Map` para almacenar las tareas, donde la clave sea un ID único y
el valor sea un objeto de tarea. Cada tarea tendrá `id`, `descripcion`, `completada` (booleano) y un 
`Set` de `etiquetas`.

Implementa las siguientes funciones:
1.  `agregarTarea({ id, descripcion, etiquetas = [] })`:
    *   Debe usar desestructuración para los parámetros.
    *   Si el `id` ya existe, no debe sobrescribir la tarea existente y podría devolver un mensaje 
    * de error o `false`.
    *   Las `etiquetas` deben almacenarse en un `Set` dentro del objeto de la tarea.
    *   La tarea se guarda en un `Map` global o encapsulado.
2.  `marcarCompletada(id)`: Cambia el estado `completada` de la tarea a `true`.
3.  `obtenerTareasPorEtiqueta(etiqueta)`: Devuelve un array con las descripciones de las tareas que 
contengan la `etiqueta` especificada.
4.  `obtenerResumenTareas()`: Devuelve un objeto con `{ total, completadas, pendientes }`.

**Pistas:**
*   Puedes usar un closure para encapsular el `Map` de tareas si lo deseas.
*   Para `obtenerTareasPorEtiqueta`, necesitarás iterar el `Map` y luego verificar el `Set` de 
etiquetas de cada tarea.*/

const gestorTareas = (() => {
    const tareas = new Map();
    return {
        agregarTarea: ({id,descripcion,etiquetas = []}) => {
            if (tareas.has(id)) return "Error, el ID ya existe";
            const nuevaTarea = {
                id,
                descripcion,
                completada: false,
                etiquetas: new Set(etiquetas)
            };

            tareas.set(id, nuevaTarea);
            return true;
        },
        marcarCompletada: (id) => {
            if(tareas.has(id)){
                tareas.get(id).completada = true;
            }
        },
        obtenerTareasPorEtiqueta: (etiqueta) => {
            return [...tareas.values()]
                .filter(t => t.etiquetas.has(etiqueta))
                .map(t => t.descripcion);
        },
        obtenerResumenTareas: () => {
            const lista = [...tareas.values()];
            return {
                total: lista.length,
                completadas: lista.filter(t=> t.completada).length,
                pendientes: lista.filter( t=> !t.completada).length
            };
        }
    }
})();

console.log("--- TEST TAREAS ---");
gestorTareas.agregarTarea({ id: 1, descripcion: "Martes", etiquetas: ["Estudiar"] });
gestorTareas.agregarTarea({ id: 2, descripcion: "Lunes", etiquetas: ["Trabajo"] });
gestorTareas.agregarTarea({ id: 1, descripcion: "Repetida" }); 
console.log(gestorTareas.obtenerResumenTareas());
gestorTareas.marcarCompletada(1);
console.log(gestorTareas.obtenerResumenTareas());
const trabajo = gestorTareas.obtenerTareasPorEtiqueta("Trabajo");
console.log("Tareas con etiqueta 'Trabajo':", trabajo);