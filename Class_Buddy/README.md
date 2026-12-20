# Class Buddy - Milestone 2: A two-screen app with a tab bar

A phone-sized web app (plain HTML, CSS and JavaScript) with a bottom tab bar that switches between a **Home** screen and a **Timetable** screen. Switching tabs does not reload the page, and the browser Back button works.

## How to run
Open `index.html` in Chrome or Edge, press F12, turn on device mode (Ctrl+Shift+M) and set the size to **360 x 800**. No installation, account or API key is needed.

## What I completed
- **App name and welcome text:** changed to "Class Buddy" and my own welcome sentence (`index.html`).
- **`showScreen()`** (`app.js`): hides every screen except the chosen one, and sets `aria-current="page"` on the active tab only.
- **`renderTimetable()`** (`app.js`): sorts a copy of the four classes by start time and shows them as a list (09:00, 10:15, 11:30, 14:15). It uses `textContent`, so the data is never run as code.

## Pass checklist
| Check | Result |
|---|---|
| 1. Own app name and welcome text, viewed at 360 x 800 | Done |
| 2. Each tab shows only its own screen, active tab has `aria-current="page"` | Done |
| 3. Four classes listed, earliest start time first | Done |
| 4. Home -> Timetable -> Back returns to Home without a reload | Done |

## Tests
- **Ordinary case:** tapped Home, then Timetable, then pressed Back. Home returned, the page was not reloaded and no new network requests were made.
- **Boundary cases:** opening the page directly at `index.html#timetable` shows the Timetable screen. An unknown address such as `#nonsense` still shows the Home screen instead of a blank page.

## Screenshots (360 px wide)
Home screen: ![Home screen](screenshot-home-360.png)

Timetable screen: ![Timetable screen](screenshot-timetable-360.png)

## What I learned
Each tab is just a link to `#home` or `#timetable`. When the address changes, the browser records it in its history, so the Back button works without any extra code, and `hashchange` lets the app show the matching screen without reloading. I also learned to sort a copy of the array (`[...classes]`) so the original data stays unchanged.
