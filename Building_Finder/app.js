// Building Finder for the fictional Sample College.
// The buildings sit near latitude 0, longitude 0 (open ocean), so they cannot point to a real campus.
// No map service, account or API key is used. Never put a key or your real location in this code.
const buildings = [
  { name: 'Library', lat: 0.0012, lon: 0.0005 },
  { name: 'Science block', lat: -0.0004, lon: 0.0009 },
  { name: 'Canteen', lat: 0.0002, lon: -0.0003 }
];

// Distance in metres between two { lat, lon } points (haversine formula). This helper is complete.
function distanceMetres(a, b) {
  const earthRadius = 6371000;
  const toRadians = degrees => degrees * Math.PI / 180;
  const dLat = toRadians(b.lat - a.lat);
  const dLon = toRadians(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(a.lat)) * Math.cos(toRadians(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadius * Math.asin(Math.sqrt(h));
}

const message = document.getElementById('message');
const results = document.getElementById('results');

function showList(here) {
  results.replaceChildren();
  // 3: a NEW array of { name, metres }, so the buildings array itself is never changed.
  const withDistance = buildings.map(b => ({ name: b.name, metres: distanceMetres(here, b) }));
  withDistance.sort((a, b) => a.metres - b.metres);          // nearest first
  for (const item of withDistance) {
    const li = document.createElement('li');
    li.textContent = item.name + ' - ' + Math.round(item.metres) + ' m';  // textContent, never innerHTML
    results.append(li);
  }
  message.textContent = 'Nearest first: ' + withDistance.length + ' buildings listed.';
}

function showError(error) {
  // 2: a different, friendly message for each error code, each saying what to do next.
  results.replaceChildren();   // do not leave an old list on screen after a failure
  if (error.code === 1) {
    message.textContent = 'Location is blocked for this page, so I cannot find the nearest building. ' +
      'To allow it, click the site controls icon beside the address bar, set Location to Allow, then tap the button again.';
  } else if (error.code === 2) {
    message.textContent = 'Your position is not available right now. Check that location is switched on for your device ' +
      'and that you have a signal, then tap the button again.';
  } else if (error.code === 3) {
    message.textContent = 'Finding your position took too long (over 10 seconds). Tap the button to try again, ' +
      'ideally with a better signal.';
  } else {
    message.textContent = 'Something went wrong while finding your position. Please tap the button to try again.';
  }
}

document.getElementById('find').addEventListener('click', () => {
  if (location.protocol === 'file:') {
    message.textContent = 'Start serve.py, then visit http://127.0.0.1:8091. Browsers limit location on pages opened as files.';
    return;
  }
  if (!('geolocation' in navigator)) {
    message.textContent = 'This browser cannot share a location.';
    return;
  }
  // 1: the position is requested here, inside the click handler, and nowhere else.
  message.textContent = 'Asking for your location so I can find the nearest building...';
  navigator.geolocation.getCurrentPosition(
    position => showList({ lat: position.coords.latitude, lon: position.coords.longitude }),
    showError,
    { timeout: 10000 }   // 10 seconds, then error code 3
  );
});

console.log('Building Finder loaded. Location is requested only after a tap.');
