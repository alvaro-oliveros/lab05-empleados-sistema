// Configuration
const API_BASE_URL = 'http://localhost:8080/api';

// State
let empleados = [];
let departamentos = [];
let empleadoIdToDelete = null;
let isEditing = false;

// DOM Elements
const empleadoForm = document.getElementById('empleadoForm');
const empleadosTableBody = document.getElementById('empleadosTableBody');
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const clearSearchButton = document.getElementById('clearSearchButton');
const loadingIndicator = document.getElementById('loadingIndicator');
const emptyMessage = document.getElementById('emptyMessage');
const tableContainer = document.getElementById('tableContainer');
const errorMessage = document.getElementById('errorMessage');
const submitButton = document.getElementById('submitButton');
const submitText = document.getElementById('submitText');
const submitLoader = document.getElementById('submitLoader');
const cancelButton = document.getElementById('cancelButton');
const formTitle = document.getElementById('formTitle');
const logoutButton = document.getElementById('logoutButton');
const userName = document.getElementById('userName');
const deleteModal = document.getElementById('deleteModal');
const confirmDeleteButton = document.getElementById('confirmDeleteButton');
const cancelDeleteButton = document.getElementById('cancelDeleteButton');

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();
    displayUserName();
    cargarDepartamentos();
    cargarEmpleados();
    setTodayAsMaxDate();
});

// Event Listeners
empleadoForm.addEventListener('submit', guardarEmpleado);
searchButton.addEventListener('click', buscarEmpleados);
clearSearchButton.addEventListener('click', limpiarBusqueda);
logoutButton.addEventListener('click', logout);
cancelButton.addEventListener('click', cancelarEdicion);
confirmDeleteButton.addEventListener('click', confirmarEliminar);
cancelDeleteButton.addEventListener('click', cerrarModal);

// Allow Enter key for search
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        buscarEmpleados();
    }
});

// Functions
function checkAuthentication() {
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'login.html';
    }
}

function displayUserName() {
    const name = localStorage.getItem('userName') || 'Usuario';
    userName.textContent = name;
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    localStorage.removeItem('userLogin');
    window.location.href = 'login.html';
}

function setTodayAsMaxDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('fechaContratacion').setAttribute('max', today);
}

async function cargarDepartamentos() {
    try {
        const response = await axios.get(`${API_BASE_URL}/departamentos`);
        departamentos = response.data;

        const departamentoSelect = document.getElementById('departamentoId');
        departamentoSelect.innerHTML = '<option value="">-- Seleccionar --</option>';

        departamentos.forEach(dept => {
            const option = document.createElement('option');
            option.value = dept.id;
            option.textContent = dept.nombre;
            departamentoSelect.appendChild(option);
        });
    } catch (error) {
        console.error('Error al cargar departamentos:', error);
        showError('Error al cargar departamentos');
    }
}

async function cargarEmpleados() {
    showLoading(true);
    hideError();

    try {
        const response = await axios.get(`${API_BASE_URL}/empleados`);
        empleados = response.data;
        // Sort by ID to maintain consistent order
        empleados.sort((a, b) => a.id - b.id);
        renderizarEmpleados(empleados);
    } catch (error) {
        console.error('Error al cargar empleados:', error);
        showError('Error al cargar empleados. Verifique que el servidor esté ejecutándose.');
    } finally {
        showLoading(false);
    }
}

function renderizarEmpleados(empleadosData) {
    empleadosTableBody.innerHTML = '';

    if (empleadosData.length === 0) {
        emptyMessage.style.display = 'block';
        tableContainer.style.display = 'none';
        return;
    }

    emptyMessage.style.display = 'none';
    tableContainer.style.display = 'block';

    empleadosData.forEach(empleado => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${empleado.id}</td>
            <td>${escapeHtml(empleado.nombre)} ${escapeHtml(empleado.apellido)}</td>
            <td>${escapeHtml(empleado.email)}</td>
            <td>${empleado.telefono ? escapeHtml(empleado.telefono) : '-'}</td>
            <td>${formatDate(empleado.fechaContratacion)}</td>
            <td>S/ ${formatNumber(empleado.salario)}</td>
            <td>${empleado.cargo ? escapeHtml(empleado.cargo) : '-'}</td>
            <td>${empleado.departamentoNombre ? escapeHtml(empleado.departamentoNombre) : '-'}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-edit" onclick="editarEmpleado(${empleado.id})">
                        Editar
                    </button>
                    <button class="btn btn-delete" onclick="eliminarEmpleado(${empleado.id})">
                        Eliminar
                    </button>
                </div>
            </td>
        `;
        empleadosTableBody.appendChild(row);
    });
}

async function guardarEmpleado(event) {
    event.preventDefault();
    hideError();

    const empleadoId = document.getElementById('empleadoId').value;
    const empleadoData = {
        nombre: document.getElementById('nombre').value.trim(),
        apellido: document.getElementById('apellido').value.trim(),
        email: document.getElementById('email').value.trim(),
        telefono: document.getElementById('telefono').value.trim() || null,
        fechaContratacion: document.getElementById('fechaContratacion').value,
        salario: parseFloat(document.getElementById('salario').value),
        cargo: document.getElementById('cargo').value.trim() || null,
        departamentoId: document.getElementById('departamentoId').value || null
    };

    setSubmitLoading(true);

    try {
        if (isEditing && empleadoId) {
            // Update
            await axios.put(`${API_BASE_URL}/empleados/${empleadoId}`, empleadoData);
            showSuccessMessage('Empleado actualizado correctamente');
        } else {
            // Create
            await axios.post(`${API_BASE_URL}/empleados`, empleadoData);
            showSuccessMessage('Empleado creado correctamente');
        }

        empleadoForm.reset();
        cancelarEdicion();
        await cargarEmpleados();
    } catch (error) {
        console.error('Error al guardar empleado:', error);
        if (error.response && error.response.data) {
            const errorMsg = error.response.data.message || 'Error al guardar el empleado';
            showError(errorMsg);
        } else {
            showError('Error al guardar el empleado. Verifique los datos ingresados.');
        }
    } finally {
        setSubmitLoading(false);
    }
}

window.editarEmpleado = async function(id) {
    try {
        const response = await axios.get(`${API_BASE_URL}/empleados/${id}`);
        const empleado = response.data;

        document.getElementById('empleadoId').value = empleado.id;
        document.getElementById('nombre').value = empleado.nombre;
        document.getElementById('apellido').value = empleado.apellido;
        document.getElementById('email').value = empleado.email;
        document.getElementById('telefono').value = empleado.telefono || '';
        document.getElementById('fechaContratacion').value = empleado.fechaContratacion;
        document.getElementById('salario').value = empleado.salario;
        document.getElementById('cargo').value = empleado.cargo || '';
        document.getElementById('departamentoId').value = empleado.departamentoId || '';

        isEditing = true;
        formTitle.textContent = 'Editar Empleado';
        submitText.textContent = 'Actualizar';
        cancelButton.style.display = 'block';

        // Scroll to form
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        console.error('Error al cargar empleado:', error);
        showError('Error al cargar los datos del empleado');
    }
};

function cancelarEdicion() {
    isEditing = false;
    document.getElementById('empleadoId').value = '';
    empleadoForm.reset();
    formTitle.textContent = 'Agregar Nuevo Empleado';
    submitText.textContent = 'Guardar';
    cancelButton.style.display = 'none';
    hideError();
}

window.eliminarEmpleado = function(id) {
    empleadoIdToDelete = id;
    deleteModal.classList.add('show');
};

async function confirmarEliminar() {
    if (!empleadoIdToDelete) return;

    try {
        await axios.delete(`${API_BASE_URL}/empleados/${empleadoIdToDelete}`);
        showSuccessMessage('Empleado eliminado correctamente');
        await cargarEmpleados();
        cerrarModal();
    } catch (error) {
        console.error('Error al eliminar empleado:', error);
        showError('Error al eliminar el empleado');
        cerrarModal();
    }
}

function cerrarModal() {
    deleteModal.classList.remove('show');
    empleadoIdToDelete = null;
}

// Close modal on click outside
deleteModal.addEventListener('click', (e) => {
    if (e.target === deleteModal) {
        cerrarModal();
    }
});

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && deleteModal.classList.contains('show')) {
        cerrarModal();
    }
});

async function buscarEmpleados() {
    const termino = searchInput.value.trim();

    if (!termino) {
        showError('Ingrese un término de búsqueda');
        return;
    }

    showLoading(true);
    hideError();

    try {
        const response = await axios.get(`${API_BASE_URL}/empleados/buscar`, {
            params: { termino }
        });
        // Sort search results by ID
        const sortedData = response.data.sort((a, b) => a.id - b.id);
        renderizarEmpleados(sortedData);

        if (response.data.length === 0) {
            showError('No se encontraron empleados con ese término');
        }
    } catch (error) {
        console.error('Error al buscar empleados:', error);
        showError('Error al realizar la búsqueda');
    } finally {
        showLoading(false);
    }
}

function limpiarBusqueda() {
    searchInput.value = '';
    hideError();
    cargarEmpleados();
}

// Utility Functions
function showLoading(show) {
    if (show) {
        loadingIndicator.style.display = 'block';
        tableContainer.style.display = 'none';
        emptyMessage.style.display = 'none';
    } else {
        loadingIndicator.style.display = 'none';
    }
}

function setSubmitLoading(loading) {
    submitButton.disabled = loading;
    if (loading) {
        submitText.style.display = 'none';
        submitLoader.style.display = 'block';
    } else {
        submitText.style.display = 'block';
        submitLoader.style.display = 'none';
    }
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    errorMessage.style.backgroundColor = '#fee';
    errorMessage.style.color = '#c33';
    errorMessage.style.borderLeftColor = '#c33';

    setTimeout(() => {
        hideError();
    }, 5000);
}

function hideError() {
    errorMessage.style.display = 'none';
}

function showSuccessMessage(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    errorMessage.style.backgroundColor = '#d4edda';
    errorMessage.style.color = '#155724';
    errorMessage.style.borderLeftColor = '#28a745';

    setTimeout(() => {
        hideError();
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('es-PE', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
}

function formatNumber(number) {
    return parseFloat(number).toLocaleString('es-PE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
