// Ride logic without any UI or Bluetooth, so it can be tested on its own.
const STALE_MS = 3000;           // no update for this long = "no data"

function createRide(now) {
  return { startedAt: now, moving: 0, samples: [] };
}

// Call once a second. Counts the second as riding time only when the data is
// fresh and you are pedalling; records a sample whenever the data is fresh.
function tickRide(ride, state, lastPacketAt, now) {
  const fresh = lastPacketAt > 0 && now - lastPacketAt <= STALE_MS;
  const pedalling = fresh && (state.cadence ?? 0) > 0;
  if (pedalling) ride.moving++;
  if (fresh) {
    ride.samples.push({
      t: now, power: state.power, cadence: state.cadence, speed: state.speed,
      distance: state.distance, resistance: state.resistance, kcal: state.kcal, moving: pedalling,
    });
  }
  return { fresh, pedalling };
}

// Retry plan for automatic reconnect: every 5 s, give up after 5 minutes.
const RECONNECT_EVERY_MS = 5000, RECONNECT_GIVE_UP_MS = 5 * 60 * 1000;
function shouldRetry(lostAt, now) { return now - lostAt < RECONNECT_GIVE_UP_MS; }

if (typeof module !== 'undefined') module.exports = { createRide, tickRide, shouldRetry, STALE_MS };

// ---------- milestone 2: zones and cadence band ----------
const DEFAULT_SETTINGS = { zones: [80, 110, 140], cadence: [80, 90] };
const ZONE_NAMES = ['Easy', 'Steady', 'Hard', 'Very hard'];

// zones = upper limits of the first three zones, e.g. [80, 110, 140]
function zoneFor(power, zones) {
  if (power === undefined || power === null) return null;
  let z = 0; while (z < zones.length && power >= zones[z]) z++;
  return z;                     // 0 = Easy … 3 = Very hard
}
function cadenceStatus(cadence, band) {
  if (cadence === undefined || cadence === null) return null;
  return cadence < band[0] ? 'slow' : cadence > band[1] ? 'fast' : 'ok';
}
function validSettings(s) {
  const z = s?.zones, c = s?.cadence, num = (v) => Number.isFinite(v) && v > 0;
  return Array.isArray(z) && z.length === 3 && z.every(num) && z[0] < z[1] && z[1] < z[2]
      && Array.isArray(c) && c.length === 2 && c.every(num) && c[0] < c[1];
}
if (typeof module !== 'undefined') Object.assign(module.exports, { zoneFor, cadenceStatus, validSettings, DEFAULT_SETTINGS, ZONE_NAMES });

// ---------- milestone 3: summary ----------
const AUTO_END_MS = 10 * 60 * 1000;   // end the ride after 10 min without pedalling
function shouldAutoEnd(ride, now) {
  const last = [...ride.samples].reverse().find((s) => s.moving);
  return ride.moving > 0 && !!last && now - last.t >= AUTO_END_MS;
}

// sum of increases of a counter that may reset (e.g. the bike's distance after a console restart)
function counterTotal(values) {
  let total = 0, prev = null;
  for (const v of values) { if (v === undefined) continue; if (prev !== null && v > prev) total += v - prev; prev = v; }
  return total;
}
// best average over `secs` consecutive recorded seconds (null if the ride is shorter)
function bestAverage(values, secs) {
  if (values.length < secs) return null;
  let sum = 0, best = -Infinity;
  for (let i = 0; i < values.length; i++) {
    sum += values[i]; if (i >= secs) sum -= values[i - secs];
    if (i >= secs - 1) best = Math.max(best, sum / secs);
  }
  return Math.round(best);
}
function summarize(ride, settings) {
  const s = ride.samples, mv = s.filter((x) => x.moving);
  const pw = mv.map((x) => x.power).filter((v) => v !== undefined);
  const cad = mv.map((x) => x.cadence).filter((v) => v !== undefined);
  const avg = (a) => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : null);
  const zones = [0, 0, 0, 0], levels = {};
  let inBand = 0;
  for (const x of mv) {
    const z = zoneFor(x.power, settings.zones); if (z !== null) zones[z]++;
    if (x.resistance !== undefined) levels[x.resistance] = (levels[x.resistance] || 0) + 1;
    if (cadenceStatus(x.cadence, settings.cadence) === 'ok') inBand++;
  }
  // best efforts use every recorded second, with 0 W while not pedalling
  const allPower = s.map((x) => (x.moving ? x.power ?? 0 : 0));
  return {
    startedAt: ride.startedAt, endedAt: s.length ? s[s.length - 1].t : ride.startedAt,
    rideTime: ride.moving, distance: counterTotal(s.map((x) => x.distance)), kcal: counterTotal(s.map((x) => x.kcal)),
    avgPower: avg(pw), maxPower: pw.length ? Math.max(...pw) : null,
    best1min: bestAverage(allPower, 60), best5min: bestAverage(allPower, 300),
    avgCadence: avg(cad), zones, levels, cadenceInBand: inBand, settings,
  };
}
if (typeof module !== 'undefined') Object.assign(module.exports, { summarize, bestAverage, counterTotal, shouldAutoEnd });

// ---------- milestone 4: Garmin export (TCX) ----------
// record = { summary, samples } as saved by the dashboard
function toTcx(record) {
  const { summary: s, samples } = record;
  const iso = (t) => new Date(t).toISOString();
  const int = (v) => Math.max(0, Math.round(v));
  let dist = 0, prev = null, maxSpeed = 0;
  const points = samples.map((x) => {
    if (x.distance !== undefined) { if (prev !== null && x.distance > prev) dist += x.distance - prev; prev = x.distance; }
    const mps = x.speed !== undefined && x.moving ? x.speed / 3.6 : 0;
    maxSpeed = Math.max(maxSpeed, mps);
    const cad = x.moving && x.cadence !== undefined ? `<Cadence>${Math.min(254, int(x.cadence))}</Cadence>` : '<Cadence>0</Cadence>';
    const watts = x.moving && x.power !== undefined ? int(x.power) : 0;
    return `<Trackpoint><Time>${iso(x.t)}</Time><DistanceMeters>${dist.toFixed(1)}</DistanceMeters>${cad}`
      + `<Extensions><ns3:TPX><ns3:Speed>${mps.toFixed(2)}</ns3:Speed><ns3:Watts>${watts}</ns3:Watts></ns3:TPX></Extensions></Trackpoint>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<TrainingCenterDatabase xmlns="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2" xmlns:ns3="http://www.garmin.com/xmlschemas/ActivityExtension/v2">
<Activities><Activity Sport="Biking"><Id>${iso(s.startedAt)}</Id>
<Lap StartTime="${iso(samples.length ? samples[0].t : s.startedAt)}">
<TotalTimeSeconds>${s.rideTime}</TotalTimeSeconds><DistanceMeters>${dist.toFixed(1)}</DistanceMeters>
<MaximumSpeed>${maxSpeed.toFixed(2)}</MaximumSpeed><Calories>${int(s.kcal)}</Calories><Intensity>Active</Intensity>
${s.avgCadence !== null ? `<Cadence>${Math.min(254, int(s.avgCadence))}</Cadence>` : ''}<TriggerMethod>Manual</TriggerMethod>
<Track>
${points.join('\n')}
</Track>
<Extensions><ns3:LX>${s.avgPower !== null ? `<ns3:AvgWatts>${int(s.avgPower)}</ns3:AvgWatts>` : ''}${s.maxPower !== null ? `<ns3:MaxWatts>${int(s.maxPower)}</ns3:MaxWatts>` : ''}</ns3:LX></Extensions>
</Lap>
<Notes>Indoor bike ride recorded with the bike dashboard</Notes>
</Activity></Activities>
</TrainingCenterDatabase>
`;
}
function tcxFileName(startedAt) {
  const d = new Date(startedAt), p = (n) => String(n).padStart(2, '0');
  return `bike-ride-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.tcx`;
}
if (typeof module !== 'undefined') Object.assign(module.exports, { toTcx, tcxFileName });
