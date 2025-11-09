document.addEventListener('DOMContentLoaded', function () {
    var calendarEl = document.getElementById('calendar');
    var calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        selectable: true,
        themeSystem: 'bootstrap5',
        events: '/Calendar/GetEvents',
        dateClick: function (info) {
            $('#eventDate').val(info.dateStr);
            $('#eventModal').modal('show');
        }
    });
    calendar.render();
});