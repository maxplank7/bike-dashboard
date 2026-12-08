// Run: osascript -l JavaScript test-ride.js
ObjC.import('Foundation');
const dir = $.NSProcessInfo.processInfo.environment.objectForKey('PWD').js;
const load = (f) => $.NSString.stringWithContentsOfFileEncodingError(dir + '/' + f, $.NSUTF8StringEncoding, null).js;
const module = { exports: {} };
new Function('module', load('ride.js'))(module);
const { createRide, tickRide, shouldRetry, zoneFor, cadenceStatus, validSettings, DEFAULT_SETTINGS, summarize, bestAverage, counterTotal, shouldAutoEnd, toTcx, tcxFileName } = module.exports;
const out = []; let fail = 0;
const check = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) fail++;
  out.push((ok ? 'ok   ' : 'FAIL ') + name + ': ' + JSON.stringify(got) + (ok ? '' : ' (want ' + JSON.stringify(want) + ')')); };

// --- milestone 1: timer + freshness ---
let r = createRide(0);
check('pedalling + fresh counts', tickRide(r, { cadence: 76, power: 95 }, 1000, 1500), { fresh: true, pedalling: true });
check('cadence 0 is fresh but not riding', tickRide(r, { cadence: 0, power: 0 }, 2000, 2500), { fresh: true, pedalling: false });
check('3 s old is still fresh', tickRide(r, { cadence: 70 }, 3000, 6000).fresh, true);
check('3.1 s old is stale', tickRide(r, { cadence: 70 }, 3000, 6100), { fresh: false, pedalling: false });
check('never received data is stale', tickRide(createRide(0), {}, 0, 1000).fresh, false);
check('ride time counts only pedalling seconds', r.moving, 2);
check('samples only for fresh seconds', r.samples.length, 3);
check('retry within 5 min', shouldRetry(0, 299000), true);
check('give up after 5 min', shouldRetry(0, 300000), false);

// --- milestone 2: zones, cadence band, settings ---
const Z = [80, 110, 140];
check('79 W = Easy', zoneFor(79, Z), 0);
check('80 W = Steady (zone starts at its limit)', zoneFor(80, Z), 1);
check('139 W = Hard', zoneFor(139, Z), 2);
check('300 W = Very hard', zoneFor(300, Z), 3);
check('no power = no zone', zoneFor(undefined, Z), null);
check('cadence 79 slow', cadenceStatus(79, [80, 90]), 'slow');
check('cadence 80 ok', cadenceStatus(80, [80, 90]), 'ok');
check('cadence 90 ok', cadenceStatus(90, [80, 90]), 'ok');
check('cadence 91 fast', cadenceStatus(91, [80, 90]), 'fast');
check('defaults valid', validSettings(DEFAULT_SETTINGS), true);
check('zones out of order rejected', validSettings({ zones: [110, 80, 140], cadence: [80, 90] }), false);
check('empty input rejected', validSettings({ zones: [0, 110, 140], cadence: [80, 90] }), false);
check('cadence from > to rejected', validSettings({ zones: Z, cadence: [95, 90] }), false);

// --- milestone 3: summary ---
check('counter total simple', counterTotal([100, 150, 200]), 100);
check('counter survives a console reset', counterTotal([2000, 2100, 0, 50]), 150);
check('counter ignores missing values', counterTotal([10, undefined, 30]), 20);
check('best average too short', bestAverage([100, 100], 3), null);
check('best 2 s average', bestAverage([100, 200, 300, 100], 2), 250);
const sr = createRide(0);
const seq = [ // 6 s: 4 pedalling, 1 stopped, 1 pedalling at level 7
  { power: 90, cadence: 85, resistance: 4, distance: 1000, kcal: 10 },
  { power: 100, cadence: 85, resistance: 4, distance: 1006, kcal: 10 },
  { power: 120, cadence: 75, resistance: 4, distance: 1012, kcal: 11 },
  { power: 150, cadence: 95, resistance: 4, distance: 1018, kcal: 11 },
  { power: 0, cadence: 0, resistance: 4, distance: 1018, kcal: 11 },
  { power: 140, cadence: 88, resistance: 7, distance: 1025, kcal: 12 },
];
seq.forEach((st, i) => tickRide(sr, st, (i + 1) * 1000, (i + 1) * 1000));
const sm = summarize(sr, DEFAULT_SETTINGS);
check('ride time', sm.rideTime, 5);
check('distance', sm.distance, 25);
check('kcal', sm.kcal, 2);
check('avg power over pedalling seconds', sm.avgPower, 120);
check('max power', sm.maxPower, 150);
check('time per zone [easy, steady, hard, very hard] (140 W = very hard)', sm.zones, [0, 2, 1, 2]);
check('time per level', sm.levels, { 4: 4, 7: 1 });
check('seconds in cadence band', sm.cadenceInBand, 3);
check('best 1 min needs 60 s', sm.best1min, null);
check('no auto-end within 10 min', shouldAutoEnd(sr, 6000 + 599000), false);
check('auto-end after 10 min still', shouldAutoEnd(sr, 6000 + 600000), true);
check('no auto-end before any pedalling', shouldAutoEnd(createRide(0), 9e9), false);

// --- milestone 4: TCX export (parsed back with macOS's XML parser) ---
const t0 = Date.UTC(2026, 11, 8, 20, 0, 0);
const tr = createRide(t0);
[{ power: 95, cadence: 76, speed: 20.7, distance: 2000, kcal: 10 },
 { power: 0, cadence: 0, speed: 0, distance: 2000, kcal: 10 },        // stopped
 { power: 110, cadence: 80, speed: 21.6, distance: 2006, kcal: 11 },
 { power: 120, cadence: 82, speed: 22.0, distance: 10, kcal: 11 },     // console restarted: counter reset
 { power: 130, cadence: 84, speed: 22.3, distance: 16, kcal: 12 }]
  .forEach((st, i) => tickRide(tr, st, t0 + i * 1000, t0 + i * 1000));
const xml = toTcx({ summary: summarize(tr, DEFAULT_SETTINGS), samples: tr.samples });
const err = Ref();
const doc = $.NSXMLDocument.alloc.initWithXMLStringOptionsError(xml, 0, err);
check('TCX parses as XML', !doc.isNil(), true);
const q = (path) => { const n = doc.nodesForXPathError(path, null); return ObjC.unwrap(n).map((x) => x.stringValue.js); };
check('sport is biking', q("//*[local-name()='Activity']/@Sport"), ['Biking']);
check('activity id is start time', q("//*[local-name()='Id']"), ['2026-12-08T20:00:00.000Z']);
check('one trackpoint per second', q("//*[local-name()='Trackpoint']").length, 5);
check('ride time in lap', q("//*[local-name()='Lap']/*[local-name()='TotalTimeSeconds']"), ['4']);
check('lap distance survives counter reset', q("//*[local-name()='Lap']/*[local-name()='DistanceMeters']"), ['12.0']);
check('distance per point is cumulative', q("//*[local-name()='Trackpoint']/*[local-name()='DistanceMeters']"), ['0.0', '0.0', '6.0', '6.0', '12.0']);
check('watts per point (0 when stopped)', q("//*[local-name()='Watts']"), ['95', '0', '110', '120', '130']);
check('speed in m/s', q("//*[local-name()='Speed']")[0], '5.75');
check('cadence per point', q("//*[local-name()='Trackpoint']/*[local-name()='Cadence']"), ['76', '0', '80', '82', '84']);
check('average watts in lap', q("//*[local-name()='AvgWatts']"), ['114']);
check('calories', q("//*[local-name()='Calories']"), ['2']);
check('file name', /^bike-ride-2026-12-0[89]-\d{4}\.tcx$/.test(tcxFileName(t0)), true);

out.push(fail ? fail + ' failures' : 'all passed'); out.join('\n');
