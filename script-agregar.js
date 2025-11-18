let tareas = JSON.parse(localStorage.getItem("tareas")) || [
  {
    id: 1,
    titulo: "Estudiar JavaScript",
    descripcion: "Repasar funciones y arrays",
  },
  { id: 2, titulo: "Hacer ejercicio", descripcion: "30 minutos de cardio" },
  { id: 3, titulo: "Comprar víveres", descripcion: "Leche, pan y frutas" },
  { id: 4, titulo: "Reunión de trabajo", descripcion: "Preparar presentación" },
];

const formTarea = document.getElementById("formTarea");
const mensajeExito = document.getElementById("mensajeExito");

function validarFormulario() {
  const titulo = document.getElementById("titulo");
  const descripcion = document.getElementById("descripcion");
  let esValido = true;

  if (titulo.value.trim() === "") {
    titulo.classList.add("is-invalid");
    esValido = false;
  } else {
    titulo.classList.remove("is-invalid");
    titulo.classList.add("is-valid");
  }

  if (descripcion.value.trim() === "") {
    descripcion.classList.add("is-invalid");
    esValido = false;
  } else {
    descripcion.classList.remove("is-invalid");
    descripcion.classList.add("is-valid");
  }

  return esValido;
}

function limpiarFormulario() {
  formTarea.reset();
  // Remover clases de validación
  document.getElementById("titulo").classList.remove("is-valid", "is-invalid");
  document
    .getElementById("descripcion")
    .classList.remove("is-valid", "is-invalid");
  // Ocultar mensaje de éxito
  mensajeExito.classList.add("d-none");
}

// Función para agregar tarea
function agregarTarea(event) {
  event.preventDefault();
  console.log(validarFormulario());
  if (!validarFormulario()) {
    return;
  }

  const titulo = document.getElementById("titulo").value.trim();
  const descripcion = document.getElementById("descripcion").value.trim();

  const nuevaTarea = {
    id: Date.now(),
    titulo: titulo,
    descripcion: descripcion,
  };

  tareas.push(nuevaTarea);

  localStorage.setItem("tareas", JSON.stringify(tareas));

  // Mostrar mensaje de éxito
  mensajeExito.classList.remove("d-none");

  setTimeout(() => {
    limpiarFormulario();
  }, 2000);

  setTimeout(() => {
    window.location.href = "tareas.html";
  }, 1500);
}

// Event Listeners
formTarea.addEventListener("submit", agregarTarea);

// Validación en tiempo real
document.getElementById("titulo").addEventListener("input", function () {
  if (this.value.trim() !== "") {
    this.classList.remove("is-invalid");
    this.classList.add("is-valid");
  } else {
    this.classList.remove("is-valid");
  }
});

document.getElementById("descripcion").addEventListener("input", function () {
  if (this.value.trim() !== "") {
    this.classList.remove("is-invalid");
    this.classList.add("is-valid");
  } else {
    this.classList.remove("is-valid");
  }
});
