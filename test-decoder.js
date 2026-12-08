// Run: osascript -l JavaScript test-decoder.js   (uses packets captured from the bike)
ObjC.import('Foundation');
const dir = $.NSString.stringWithString($.NSProcessInfo.processInfo.environment.objectForKey('PWD')).js;
eval($.NSString.stringWithContentsOfFileEncodingError(dir + '/decoder.js', $.NSUTF8StringEncoding, null).js);
function dv(hex) { const b = hex.split(' ').map(h => parseInt(h, 16)); return new DataView(new Uint8Array(b).buffer); }
const cases = [
  ['00 01 1a 08 0c 00 56 01 05 00', { speed: 20.74, kcal: 12, kcalPerHour: 342, kcalPerMin: 5 }],
  ['fd 08 98 00 9b 00 d8 09 00 04 00 5f 00 5f 00 c7 01',
   { cadence: 76, avgCadence: 77.5, distance: 2520, resistance: 4, power: 95, avgPower: 95, elapsed: 455 }],
  ['fd 08 98 00 99 00 6c 0a 00 04 00 5f 00 5f 00 e1 01',
   { cadence: 76, avgCadence: 76.5, distance: 2668, resistance: 4, power: 95, avgPower: 95, elapsed: 481 }],
  ['fd 08 8e 00 90 00 11 0a 00 04 00 56 00 56 00 d1 01', { cadence: 71, power: 86, distance: 2577 }],
];
let fail = 0; const lines = [];
for (const [hex, want] of cases) {
  const got = decodeIndoorBikeData(dv(hex));
  for (const k in want) if (got[k] !== want[k]) { fail++; lines.push(`FAIL ${hex}: ${k} = ${got[k]}, want ${want[k]}`); }
  lines.push('ok   ' + JSON.stringify(got));
}
lines.push(fail ? `${fail} failures` : 'all passed');
lines.join('\n');
