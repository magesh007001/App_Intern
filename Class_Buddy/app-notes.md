# Campus Pocket starter notes

Campus Pocket is a fictional two-screen app for the made-up Sample College. Open index.html straight from this folder in Chrome or Edge. No server, account, app store or API key is needed.

## Test at phone size
1. Open index.html and press F12 to open DevTools.
2. Switch on the device toolbar (Ctrl+Shift+M) and set a responsive size of 360 x 800 pixels.
3. Read the Console panel: the starter prints one line when app.js has loaded.
4. Switch the device toolbar off afterwards to check a wider window as well.

## What to change
- index.html: the app name and the Home welcome sentence.
- app.js: TODO 1 and TODO 2 in showScreen(), and TODO 3 in renderTimetable().
- style.css: optional. The tabs are already 56 pixels tall, above the usual 48-pixel minimum for touch.

## How the navigation works
Each tab is a link to #home or #timetable. When the part of the address after # changes, the hashchange listener calls showScreen(). The browser keeps those changes in its history, so Back can return to the previous screen without loading the page again. Open the Network panel while you tap: no new page request should appear.

## Before you share
Keep the data fictional. Do not add real names, phone numbers, passwords or API keys to the code or screenshots.
