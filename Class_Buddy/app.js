// Class Buddy (built from the Campus Pocket starter): a practice app for the fictional Sample College.
// No accounts, no network requests and no API keys. Never paste a key or password into app code.
const classes = [
  { title: 'Maths practice', room: 'Room B2', start: '11:30' },
  { title: 'English reading', room: 'Library', start: '09:00' },
  { title: 'Science lab', room: 'Lab 1', start: '14:15' },
  { title: 'Computer basics', room: 'Room C4', start: '10:15' }
];
const screenNames = ['home', 'timetable'];

function showScreen(name) {
  if (!screenNames.includes(name)) name = 'home';
  // 1: hide every .screen except the one whose id is name + '-screen'.
  document.querySelectorAll('.screen').forEach((screen) => {
    screen.hidden = screen.id !== name + '-screen';
  });
  // 2: mark the matching tab as the current page and clear the other tab.
  document.querySelectorAll('.tab').forEach((tab) => {
    if (tab.dataset.screen === name) {
      tab.setAttribute('aria-current', 'page');
    } else {
      tab.removeAttribute('aria-current');
    }
  });
  document.title = 'Class Buddy - ' + name;
}

function renderTimetable() {
  const list = document.getElementById('class-list');
  list.replaceChildren();
  // 3: sort a COPY (so the original array stays untouched), earliest start first.
  // "HH:MM" times with a leading zero compare correctly as plain text.
  const sorted = [...classes].sort((a, b) => a.start.localeCompare(b.start));
  sorted.forEach((c) => {
    const li = document.createElement('li');
    li.textContent = c.start + ' ' + c.title + ' - ' + c.room;  // textContent: data is never run as code
    list.appendChild(li);
  });
}

function screenFromAddress() {
  return location.hash.replace('#', '') || 'home';
}

// Each tab is a link to #home or #timetable. A hash change is kept in the browser history,
// so the Back button changes the hash too, and this listener shows the matching screen.
window.addEventListener('hashchange', () => showScreen(screenFromAddress()));
renderTimetable();
showScreen(screenFromAddress());
console.log('Class Buddy loaded.');
