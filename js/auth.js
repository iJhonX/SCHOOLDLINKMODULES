// Configuración de la API
const API_URL = 'http://localhost:3000/api/auth';

// Función para mostrar alertas
function showAlert(message, type = 'danger') {
    const alertContainer = document.getElementById('alertContainer');
    if (!alertContainer) return;

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    alertContainer.innerHTML = '';
    alertContainer.appendChild(alertDiv);
    
    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

// Función para guardar token en localStorage
function saveToken(token) {
    localStorage.setItem('schooldlink_token', token);
}

// Función para obtener token
function getToken() {
    return localStorage.getItem('schooldlink_token');
}

// Función para eliminar token
function removeToken() {
    localStorage.removeItem('schooldlink_token');
}

// Función para verificar si está autenticado
function isAuthenticated() {
    return !!getToken();
}

// Función para redirigir si está autenticado
function redirectIfAuthenticated() {
    if (isAuthenticated()) {
        window.location.href = 'index1.html';
    }
}

// Función para cerrar sesión
function logout() {
    removeToken();
    window.location.href = 'index.html';
}

// Función para hacer peticiones autenticadas
async function authenticatedFetch(url, options = {}) {
    const token = getToken();
    
    if (!token) {
        window.location.href = 'index.html';
        return;
    }

    const headers = {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    };

    const response = await fetch(url, {
        ...options,
        headers
    });

    if (response.status === 401) {
        removeToken();
        window.location.href = 'index.html';
        return;
    }

    return response;
}

// Manejo del formulario de login
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    const loginSpinner = document.getElementById('loginSpinner');

    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const identifier = document.getElementById('usuario').value.trim();
            const password = document.getElementById('contrasena').value;
            
            if (!identifier || !password) {
                showAlert('Por favor completa todos los campos', 'warning');
                return;
            }

            // Deshabilitar botón y mostrar spinner
            loginBtn.disabled = true;
            loginSpinner.classList.remove('d-none');

            try {
                const response = await fetch(`${API_URL}/login`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ identifier, password })
                });

                const data = await response.json();

                if (response.ok) {
                    showAlert('Inicio de sesión exitoso', 'success');
                    saveToken(data.data.token);
                    
                    // Redirigir después de 1 segundo
                    setTimeout(() => {
                        window.location.href = 'index1.html';
                    }, 1000);
                } else {
                    showAlert(data.message || 'Error al iniciar sesión', 'danger');
                }
            } catch (error) {
                console.error('Error:', error);
                showAlert('Error de conexión al servidor', 'danger');
            } finally {
                // Rehabilitar botón y ocultar spinner
                loginBtn.disabled = false;
                loginSpinner.classList.add('d-none');
            }
        });
    }

    // Verificar si ya está autenticado
    redirectIfAuthenticated();
});

// Verificar sesión al cargar páginas protegidas
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('index1.html')) {
        if (!isAuthenticated()) {
            window.location.href = 'index.html';
        }
    }
});
