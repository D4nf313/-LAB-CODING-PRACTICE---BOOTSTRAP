       const tareas = [
            { id: 1, titulo: "Estudiar JavaScript", descripcion: "Repasar funciones y arrays" },
            { id: 2, titulo: "Hacer ejercicio", descripcion: "30 minutos de cardio" },
            { id: 3, titulo: "Comprar víveres", descripcion: "Leche, pan y frutas" },
            { id: 4, titulo: "Reunión de trabajo", descripcion: "Preparar presentación" }
        ];

        // Función para renderizar las tareas
        function renderizarTareas() {
            const listaTareas = document.getElementById('listaTareas');
            listaTareas.innerHTML = '';

            tareas.forEach(tarea => {
                const elemento = document.createElement('div');
                elemento.className = 'list-group-item d-flex justify-content-between align-items-center';
                elemento.innerHTML = `
                    <div>
                        <h5 class="mb-1">${tarea.titulo}</h5>
                        <p class="mb-1 text-muted">${tarea.descripcion}</p>
                    </div>
                    <button class="btn text-white bg-dark  btn-sm" onclick="eliminarTarea(${tarea.id})">
                        Eliminar
                    </button>
                `;
                listaTareas.appendChild(elemento);
            });
        }

        // Función para eliminar tarea
        function eliminarTarea(id) {
            const index = tareas.findIndex(tarea => tarea.id === id);
            if (index !== -1) {
                alert("Tarea eliminada")
                tareas.splice(index, 1);
                renderizarTareas();
            }
        }

        // Renderizar tareas al cargar la página
        document.addEventListener('DOMContentLoaded', renderizarTareas);