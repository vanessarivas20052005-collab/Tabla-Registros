const btnMatricular = document.getElementById('matricular');
const cuerpoTabla = document.getElementById('cuerpoTabla');

const inputNombre = document.getElementById('nombre');
const inputCuenta = document.getElementById('cuenta');
const inputCarrera = document.getElementById('carrera');
const inputAsignatura = document.getElementById('asignatura');

let estudiantes = [];
let idEditar = null;

function actualizarTabla() {

    cuerpoTabla.innerHTML = '';

    estudiantes.forEach((estudiante, index) => {

        const fila = document.createElement('tr');

        fila.innerHTML = `
            <td>${estudiante.nombre}</td>
            <td>${estudiante.cuenta}</td>
            <td>${estudiante.carrera}</td>
            <td>${estudiante.asignatura}</td>
            <td>
                <button onclick="cargarFormulario(${index})">
                    Editar
                </button>

                <button onclick="eliminarEstudiante(${index})" class="btnEliminar">
                    Eliminar
                </button>
            </td>
        `;

        cuerpoTabla.appendChild(fila);
    });
}

btnMatricular.addEventListener('click', () => {

    if (
        inputNombre.value.trim() === '' ||
        inputCuenta.value.trim() === '' ||
        inputCarrera.value.trim() === '' ||
        inputAsignatura.value.trim() === ''
    ) {
        alert('Por favor complete todos los campos');
        return;
    }

    const estudiante = {
        nombre: inputNombre.value,
        cuenta: inputCuenta.value,
        carrera: inputCarrera.value,
        asignatura: inputAsignatura.value
    };

    if (idEditar !== null) {

        estudiantes[idEditar] = estudiante;

        idEditar = null;

        btnMatricular.textContent = 'Matricular';

    } else {

        estudiantes.push(estudiante);

    }

    limpiarFormulario();
    actualizarTabla();
});

window.cargarFormulario = function(index) {

    const estudiante = estudiantes[index];

    inputNombre.value = estudiante.nombre;
    inputCuenta.value = estudiante.cuenta;
    inputCarrera.value = estudiante.carrera;
    inputAsignatura.value = estudiante.asignatura;

    idEditar = index;

    btnMatricular.textContent = 'Actualizar Registro';
};

window.eliminarEstudiante = function(index) {

    const confirmar = confirm(
        '¿Desea eliminar este registro?'
    );

    if (confirmar) {

        estudiantes.splice(index, 1);

        if (idEditar === index) {
            idEditar = null;
            limpiarFormulario();
            btnMatricular.textContent = 'Matricular';
        }

        actualizarTabla();
    }
};

function limpiarFormulario() {

    inputNombre.value = '';
    inputCuenta.value = '';
    inputCarrera.value = '';
    inputAsignatura.value = '';
}