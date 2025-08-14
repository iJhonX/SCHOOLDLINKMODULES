
document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('nav > ul > li');

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const submenu = item.querySelector('ul');
            if (submenu) {
                submenu.classList.toggle('active');
            }
        });
    });
});

// Función para manejar clics en las categorías
document.querySelectorAll('.categoria').forEach(categoria => {
    categoria.addEventListener('click', () => {
        const categoriaId = categoria.id;
        cargarContenido(categoriaId);
    });
});

// Función para cargar contenido basado en la categoría seleccionada
function cargarContenido(categoriaId) {
    const contenidoPrevio = document.getElementById('contenido-previo');
    contenidoPrevio.innerHTML = `Cargando contenido para ${categoriaId}...`;

    // Simulación de carga de contenido
    setTimeout(() => {
        contenidoPrevio.innerHTML = `Contenido de ${categoriaId} cargado exitosamente.`;
    }, 1000);
}
