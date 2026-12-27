# Status and parked work

Last updated on 27 December 2026. This file records what exists, the decisions behind it, and what is left,
so development can pick up from here.

## What exists

| Page | For | What it does |
|---|---|---|
| `index.html` | Rider who wants numbers | Live power, cadence, speed, level, own ride timer, zones, cadence band, 5-minute charts, End ride |
| `coach.html` | Both: guided trainings | Boombox look, 73 trainings in 6 categories, a level and log per rider, target level + cadence or sit/stand, full-screen alerts, 5-second warning, flash, optional sound, auto-pause, progress profile, end screen |
| `game.html` | Fun | Stay above a target power for 2 minutes |
| `history.html` | Both | Saved rides per device, summary, Download for Garmin (TCX) |

Online: https://maxplank7.github.io/bike-dashboard/ (public repo maxplank7/bike-dashboard, GitHub Pages from `main`).
Locally: `python3 -m http.server 8000` in this folder, then http://localhost:8000.

Test pages without a bike: `?demo` (dashboard, history), `?sim` (game, coach).

## Changes, in order

1. **Dashboard proof of concept:** reads the bike's standard Bluetooth fitness data (FTMS Indoor Bike Data) in Chrome.
2. **Game:** separate page, power above a target for 2 minutes.
3. **Dashboard round 2**
   - Own ride timer (the bike's console timer is unreliable), "no data" warning after 3 s, auto-reconnect every 5 s for 5 min.
   - Screen stays on (wake lock), power zones and cadence target with a settings panel.
   - Ride recording, End ride, auto-end after 10 min without pedalling, history page with summaries.
   - Garmin export as TCX (manual import into Garmin Connect).
4. **Tablet layout:** portrait and landscape, 44 px touch targets, Game and Dashboard buttons.
5. **Published:** git repo (author maxplank7 with GitHub no-reply address), public GitHub Pages.
6. **Coach, first version:** level check against the bike's shifter position, alerts, sound with on/off, mock trainings,
   start screen, end screen, saving to history; phone layout (portrait and landscape). Published.
7. **Start screen:** training cards share one row in landscape, however many trainings there are.

8. **5 × 3 min at 90% HR** and level ranges such as "level 7-8". Warm-up 3-4, recovery 2-3 and cool-down 2 were Claude's choice.
9. **Coach round 2 (27 December, boombox look):** all FTP Builder and Build Me Up trainings (72 different ones), categories
   and filters, riders with an own level and log, Coach button on the dashboard, `?v=` numbers on scripts.

10. **Training detail:** a tape opens its steps and levels first; tapping the profile while riding shows any step for 5 seconds.
    "Riders" also shows watts per level, measured from the rides saved on the device.

11. **Layout for Android phones** (after a first real ride on a Pixel 10 Pro): text in a panel is sized by that panel
    (`cqw`/`cqh`), the cadence hint sits next to the speaker, one compact header row in portrait, and on Android
    Start opens full screen.

## Decisions and hardware limits

- **Sizes:** use `dvh`, not `vh`. On Android `vh` counts the screen without the address bar, which made everything too big.
  Real visible sizes on a Pixel 10 Pro, estimated from screenshots: about 849 × 329 (landscape) and 412 × 795 (portrait).
- **Known watts per level:** only level 4 was ever captured here (86-95 W at 71-77 rpm). Read the others from "Watts per level".
- **Levels, not watts:** the rider finds this bike's watts inaccurate. % FTP was converted to levels with one anchor:
  level 10 can be held for 1-2 minutes, 7-8 for 3 minutes, and level 1 has almost no resistance (so it is never used). That is an estimate, still to be checked on the bike. The table is in `trainings.js`.
- **Your level** works like FTP in Zwift: it scales all trainings, also the own 5 × 3 min. Only the ramp test does not scale.
- **Highest level on the bike** is 11 (adjustable under the rider button). A target above it would leave "Shift up!" on the screen.
- **Blocks under 30 s:** too short to shift for, so the level stays and the hard ones say "Sprint!".
- **Riders:** rides saved before 27 December belong to rider 1.

- **Read-only:** the Basic-Fit bike has a manual orange shifter; it refuses FTMS control commands ("control not permitted",
  no target-setting features). The app never sends commands to the bike.
- **No heart rate:** the Garmin Vivoactive 4 broadcasts heart rate over ANT+, not Bluetooth. A Bluetooth chest strap would work.
- **Browsers:** Web Bluetooth works in Chrome on Mac, Windows and Android. It does not work in any browser on iPhone/iPad
  (Bluefy is a workaround).
- **Data per device:** rides and settings are stored in the browser of the device that recorded them; nothing is uploaded.
- **Garmin:** file export + manual import. Automatic upload would need an unofficial login method; not done.

## Tests

```
osascript -l JavaScript test-decoder.js   # bike data decoding, against captured messages
osascript -l JavaScript test-ride.js      # timer, zones, summary, TCX export (52 checks with decoder)
osascript -l JavaScript test-coach.js     # training format, steps, level check, sit/stand prompts
```

All pass. Layout was checked with screenshots at desktop, tablet and phone sizes, using simulated data.

## Not yet tested on real hardware

- Coach on the Android tablet (Chrome). On a Pixel 10 Pro connecting, level, cadence and screen staying on work;
  full screen on Start is not yet tried on a real phone.
- Dashboard: screen staying on, auto-reconnect when the console switches off, ride timer pausing.
- Garmin Connect accepting the exported TCX file.
- iPhone via Bluefy (connection, sound with the silent switch, screen lock, Garmin download).

## Parked: next steps when picking this up

1. **Check the levels on the bike.** Every saved ride (dashboard and coach) keeps watts, level and cadence per second, so the
   next trainings collect this by themselves. Later: read "Watts per level" under the rider button and adjust the
   % FTP table in `trainings.js`. A ride that is not ended with Stop, or by finishing, is not saved.
2. **Native app (Capacitor)** for iPhone, and optionally Android. Reuses the pages; only the Bluetooth connection
   moves to `@capacitor-community/bluetooth-le`. Needs Node.js, Xcode, and an Apple account
   (free: reinstall every 7 days; $99/year: TestFlight). Fixes Bluefy issues: screen lock, silent switch, Garmin download.
3. **WhatsApp:** Meta's WhatsApp Business MCP needs the number on the Cloud API; business-initiated messages outside
   the 24-hour window must use approved templates (paid per message). Idea: send the rider a short summary after each training.
4. **Other smart bikes:** if a Garmin/Tacx or Wahoo smart bike is bought, make the ride timer also count power > 0,
   calculate distance from speed, estimate calories, and hide the Level tile when the bike sends no level.
   Such bikes also accept resistance/ERG commands, which this read-only app does not use.
5. **Automatic Garmin upload:** parked on purpose (unofficial method, may break).
