// Función para el botón de acción
function iniciarAventura() {
    var alerta = document.getElementById('alerta-estado');
    if (alerta.classList.contains('d-none')) {
        alerta.classList.remove('d-none');
        alerta.classList.add('d-flex');
    } else {
        alerta.classList.remove('d-flex');
        alerta.classList.add('d-none');
    }
}

// Scroll suave al presionar el botón "Ir arriba"
document.getElementById('btn-ir-arriba').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
