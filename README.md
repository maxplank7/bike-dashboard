# Bike dashboard

Live dashboard for an indoor bike that speaks the standard Bluetooth fitness-machine protocol (FTMS),
built for the Basic-Fit Smart Bike. It only reads data from the bike; it never sends commands.

- `index.html` – live dashboard: power, cadence, speed, level, ride time, zones, charts
- `game.html` – mini game: stay above a target power for 2 minutes
- `history.html` – saved rides, summaries, download for Garmin Connect (TCX)
- `decoder.js` – decodes the bike's Indoor Bike Data messages
- `ride.js` – ride timer, summary and TCX export (no UI, tested)
- `store.js` – saves rides in the browser (IndexedDB), per device

## Use

Needs a browser with Web Bluetooth: Chrome on a Mac, Windows or Android. Safari and every browser on
iPad/iPhone lack it (the Bluefy app is a workaround). The page must come from `https://` or `localhost`.

Locally: `python3 -m http.server 8000` in this folder, then open http://localhost:8000 in Chrome.

Only one app can be connected to the bike at a time. Rides and settings stay on the device that recorded them.

Demo data without a bike: `?demo` on the dashboard and history, `?sim` on the game.

## Tests

```
osascript -l JavaScript test-decoder.js
osascript -l JavaScript test-ride.js
```
