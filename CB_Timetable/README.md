# Class Buddy Timetable - Milestone 3: Install your app and use it offline

A small timetable web app that can be installed and still opens with the network off. It uses a web app manifest, two icons and a service worker that caches every app file.

## How to run
1. Run `python serve.py` in this folder.
2. Open http://127.0.0.1:8080 in Chrome or Edge.
3. Stop the server with Ctrl+C when you want to test offline.

## Files
| File | What it does |
|---|---|
| `index.html`, `app.js` | The timetable page and its script |
| `manifest.json` | App name, description, colours, `display: standalone` and the two icons |
| `sw.js` | Service worker: caches `APP_FILES` and serves them when the network is off |
| `icon-192.png`, `icon-512.png` | App icons used by the manifest |
| `serve.py` | Local server for testing |

## What I completed
- **`manifest.json`:** replaced every TODO with my own name, description and colours, added both icons, set `display` to `standalone`.
- **`sw.js`:** completed `APP_FILES` with `./`, `./index.html`, `./app.js`, `./manifest.json` and both icons. The `./` entry matters because it is the address the app starts from.

## Pass checklist
| Check | Result |
|---|---|
| 1. No TODO values left in `manifest.json` | Done |
| 2. Both icons listed, `display` is `standalone`, checked in DevTools > Application > Manifest | Done, see screenshot |
| 3. Service worker activated and every app file in Cache storage | Done, see screenshots |
| 4. Stopped `serve.py` (Ctrl+C), reloaded, app still opens | Done, see screenshot |

## Tests
- **Ordinary case:** loaded the app online. The service worker installed and all six files appeared in Cache storage. Chrome's installability check reported no errors for the manifest.
- **Failure case:** stopped the server and reloaded. The page still opened from the cache and showed all the classes. The Online/Offline badge uses the browser's connection status, so it can still say "Online" when only the local server is stopped; ticking **Offline** in DevTools > Network tests a real loss of connection.

## Screenshots
Manifest: ![Manifest](screenshot-manifest.png)

Service worker: ![Service worker](screenshot-service-worker.png)

Cache storage: ![Cache storage](screenshot-cache-storage.png)

App working online: ![Online](screenshot-online-360.png)

App reloaded offline: ![Offline reload](screenshot-offline-reload-360.png)

## What I learned
A service worker can only serve files that were saved in the cache during install, so `APP_FILES` has to list everything the page needs, including the start address `./` and the icons. If even one listed file is missing, `cache.addAll()` fails and the whole install fails.
