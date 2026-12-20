// Campus Pocket Timetable: fictional practice data, no accounts, no API keys.
// This file is complete. Your work is in manifest.json and sw.js.
const classes = [
  { start: '09:00', title: 'English reading', room: 'Library' },
  { start: '10:15', title: 'Computer basics', room: 'Room C4' },
  { start: '11:30', title: 'Maths practice', room: 'Room B2' },
  { start: '13:30', title: 'Study hall', room: 'Room A1' },
  { start: '14:15', title: 'Science lab', room: 'Lab 1' }
];

function renderClasses() {
  const list = document.getElementById('class-list');
  list.replaceChildren();
  for (const item of classes) {
    const row = document.createElement('li');
    const heading = document.createElement('strong');
    heading.textContent = item.start + '  ' + item.title;
    row.append(heading, item.room);
    list.append(row);
  }
}

function showNetwork() {
  const badge = document.getElementById('network');
  badge.textContent = navigator.onLine ? 'Online' : 'Offline';
  badge.classList.toggle('offline', !navigator.onLine);
}

renderClasses();
showNetwork();
window.addEventListener('online', showNetwork);
window.addEventListener('offline', showNetwork);

const status = document.getElementById('status');
if (location.protocol === 'file:') {
  status.textContent = 'Opened as a file. Start serve.py, then visit http://127.0.0.1:8080 so the service worker can start.';
} else if (!('serviceWorker' in navigator)) {
  status.textContent = 'This browser does not support service workers. Try a current Chrome or Edge.';
} else {
  navigator.serviceWorker.register('sw.js')
    .then(registration => { status.textContent = 'Service worker registered for ' + registration.scope + '. Check DevTools > Application.'; })
    .catch(error => { status.textContent = 'Service worker did not register: ' + error.message; });
}
console.log('Campus Pocket Timetable loaded. Complete manifest.json and APP_FILES in sw.js.');
