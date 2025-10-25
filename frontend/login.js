// Configuration
const API_BASE_URL = 'http://localhost:8080/api';

// DOM Elements
const loginForm = document.getElementById('loginForm');
const loginButton = document.getElementById('loginButton');
const buttonText = document.getElementById('buttonText');
const buttonLoader = document.getElementById('buttonLoader');
const errorMessage = document.getElementById('errorMessage');

// Event Listeners
loginForm.addEventListener('submit', handleLogin);

// Functions
async function handleLogin(event) {
    event.preventDefault();

    const loginInput = document.getElementById('login').value.trim();
    const claveInput = document.getElementById('clave').value;

    // Validation
    if (!loginInput || !claveInput) {
        showError('Por favor, complete todos los campos');
        return;
    }

    // Show loading state
    setLoading(true);
    hideError();

    try {
        const response = await axios.post(`${API_BASE_URL}/auth/login`, {
            login: loginInput,
            clave: claveInput
        });

        if (response.data.success) {
            // Save user info in localStorage
            localStorage.setItem('userName', response.data.nombre);
            localStorage.setItem('userLogin', loginInput);
            localStorage.setItem('isLoggedIn', 'true');

            // Show success message briefly
            showSuccess('Login exitoso. Redirigiendo...');

            // Redirect to empleados page
            setTimeout(() => {
                window.location.href = 'empleados.html';
            }, 500);
        } else {
            showError(response.data.message || 'Usuario o contraseña incorrectos');
            setLoading(false);
        }
    } catch (error) {
        console.error('Error en login:', error);
        showError('Error al conectar con el servidor. Verifique que esté ejecutándose.');
        setLoading(false);
    }
}

function setLoading(loading) {
    loginButton.disabled = loading;
    if (loading) {
        buttonText.style.display = 'none';
        buttonLoader.style.display = 'block';
    } else {
        buttonText.style.display = 'block';
        buttonLoader.style.display = 'none';
    }
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}

function hideError() {
    errorMessage.style.display = 'none';
}

function showSuccess(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    errorMessage.style.backgroundColor = '#d4edda';
    errorMessage.style.color = '#155724';
    errorMessage.style.borderLeftColor = '#28a745';
}

// Check if already logged in
window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('isLoggedIn') === 'true') {
        window.location.href = 'empleados.html';
    }
});
