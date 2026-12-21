$(document).ready(function () {

  const STORAGE_NAME = 'wanderly-activities';

  let activities = [];

  function loadActivities() {
    const saved = localStorage.getItem(STORAGE_NAME);

    if (saved !== null) {
      activities = JSON.parse(saved);
    }
  }

  function saveActivities() {
    localStorage.setItem(STORAGE_NAME, JSON.stringify(activities));
  }

  function makeCalendarEvent(activity) {
    let start = activity.date;

    if (activity.time !== '') {
      start = activity.date + 'T' + activity.time;
    }

    return {
      id: activity.id,
      title: activity.title + ' (' + activity.city + ')',
      start: start
    };
  }

  function updateStats() {
    const cities = [];
    const days = [];

    for (let i = 0; i < activities.length; i++) {
      const city = activities[i].city.toLowerCase();
      const date = activities[i].date;

      if (cities.indexOf(city) === -1) {
        cities.push(city);
      }

      if (days.indexOf(date) === -1) {
        days.push(date);
      }
    }

    $('#stat-activities').text(activities.length);
    $('#stat-cities').text(cities.length);
    $('#stat-days').text(days.length);
  }

  function handleEventClick(info) {
    const wantsToDelete = confirm('Remove "' + info.event.title + '"?');

    if (wantsToDelete === false) {
      return;
    }

    const remaining = [];

    for (let i = 0; i < activities.length; i++) {
      if (activities[i].id !== info.event.id) {
        remaining.push(activities[i]);
      }
    }

    activities = remaining;
    saveActivities();
    info.event.remove();
    updateStats();
  }

  const calendar = new FullCalendar.Calendar($('#calendar')[0], {
    initialView: 'dayGridMonth',
    height: 'auto',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,listWeek'
    },
    eventClick: handleEventClick
  });

  loadActivities();

  for (let i = 0; i < activities.length; i++) {
    calendar.addEvent(makeCalendarEvent(activities[i]));
  }

  calendar.render();
  updateStats();

  $('#event-form').on('submit', function (e) {
    e.preventDefault();

    const title = $('#event-title').val().trim();
    const city = $('#event-city').val().trim();
    const date = $('#event-date').val();
    const time = $('#event-time').val();

    if (title === '' || city === '' || date === '') {
      alert('Please fill in the activity, the city and the date.');
      return;
    }

    const newActivity = {
      id: String(Date.now()),
      title: title,
      city: city,
      date: date,
      time: time
    };

    activities.push(newActivity);
    saveActivities();
    calendar.addEvent(makeCalendarEvent(newActivity));
    updateStats();

    $('#event-title').val('');
    $('#event-city').val('');
    $('#event-date').val('');
    $('#event-time').val('');
  });

});