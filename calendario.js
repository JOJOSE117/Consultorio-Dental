document.addEventListener('DOMContentLoaded', function () {
    const calendarEl = document.getElementById('calendar');

    const calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        locale: 'es',
        events: '/api/citas',
        eventClick: function (info) {
            const confirmacion = confirm(`¿Eliminar la cita de "${info.event.title}"?`);
            if (confirmacion) {
                fetch(`/api/citas/${info.event.id}`, {
                    method: 'DELETE'
                })
                .then(res => res.json())
                .then(data => {
                    alert(data.mensaje || data.error);
                    if (data.mensaje) {
                        info.event.remove(); // Elimina visualmente la cita
                    }
                })
                .catch(err => {
                    console.error('Error al eliminar la cita:', err);
                    alert('Ocurrió un error al intentar eliminar la cita.');
                });
            }
        }
    });

    calendar.render();
});
