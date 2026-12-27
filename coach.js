// Coach logic without UI or Bluetooth, so it can be tested on its own.

// A training is plain text: first line is the name, then one step per line:
//   3:00  level 4  sit
//   1:00  level 6  stand
//   3:00  level 7-8  sit      (a range: any level from 7 to 8 is fine)
//   5:00  level 5  90rpm      (a cadence target instead of, or next to, sit/stand)
//   0:10  level 5  sprint     (too short to shift: pedal as fast as you can)
//   10:00 free                (the rider picks the level)
// The second line may say where it belongs: @ FTP Builder | Tempo | week 1, 3
// Empty lines and lines starting with "# " are ignored ("#8" is a name, not a comment).
const OWN_PROGRAM = 'My own';
const RAMP_TEST = 'Ramp Test';   // climbs until you cannot go on
function parseTraining(text) {
  const lines = text.split('\n').map((l) => l.trim()).filter((l) => l && !/^#(\s|$)/.test(l));
  if (!lines.length) throw new Error('Training is empty');
  const name = lines.shift();
  const [program = OWN_PROGRAM, category = '', weeks = ''] =
    lines[0]?.startsWith('@') ? lines.shift().slice(1).split('|').map((x) => x.trim()) : [];
  const steps = lines.map((line, i) => {
    const m = line.match(/^(\d+):([0-5]\d)\s+(?:level\s+(\d+)(?:-(\d+))?|free)(?:\s+(\d+)rpm)?(?:\s+(sit|stand))?(\s+sprint)?$/i);
    if (!m) throw new Error(`Step ${i + 1} is not like "3:00 level 4 sit": ${line}`);
    const secs = Number(m[1]) * 60 + Number(m[2]);
    if (secs <= 0) throw new Error(`Step ${i + 1} has no duration`);
    const step = { secs, level: m[3] === undefined ? null : Number(m[3]) };
    if (m[6]) step.pos = m[6].toLowerCase();
    if (m[4] !== undefined) {
      step.maxLevel = Number(m[4]);
      if (step.maxLevel <= step.level) throw new Error(`Step ${i + 1}: a level range goes from low to high`);
    }
    if (m[5]) step.rpm = Number(m[5]);
    if (m[7]) step.sprint = true;
    return step;
  });
  if (!steps.length) throw new Error('Training has no steps');
  return { name, program, category, weeks, steps, total: steps.reduce((a, s) => a + s.secs, 0) };
}

// The converted trainings assume a rider who can hold level 10 for 1-2 minutes. Scale them for this
// rider, like FTP in Zwift, and never ask for a level the bike does not have.
const LOWEST_LEVEL = 2;          // level 1 has almost no resistance
const DEFAULT_FIT = { hardLevel: 10, bikeMax: 11 };

// Riders on this device, each with an own level (like FTP in Zwift) and an own log. The highest level
// belongs to the bike. Anything broken or missing in storage falls back to something usable.
function cleanRiders(raw) {
  const int = (v, lo, hi, dflt) => (Number.isInteger(v) ? Math.min(hi, Math.max(lo, v)) : dflt);
  const bikeMax = int(raw?.bikeMax, 5, 30, DEFAULT_FIT.bikeMax);
  const seen = new Set();
  const riders = (Array.isArray(raw?.riders) ? raw.riders : [])
    .filter((x) => Number.isInteger(x?.id) && !seen.has(x.id) && seen.add(x.id))
    .map((x) => ({ id: x.id, name: String(x.name ?? '').trim().slice(0, 20) || `Rider ${x.id}`,
                   hardLevel: int(x.hardLevel, 3, bikeMax, Math.min(DEFAULT_FIT.hardLevel, bikeMax)) }));
  if (!riders.length) riders.push({ id: 1, name: 'Rider 1', hardLevel: Math.min(DEFAULT_FIT.hardLevel, bikeMax) });
  return { bikeMax, riders, active: riders.some((x) => x.id === raw?.active) ? raw.active : riders[0].id };
}
// Rides saved before there were riders belong to rider 1.
const rideOf = (summary, riderId) => (summary.rider ?? 1) === riderId;

function fitTraining(training, fit) {
  // the ramp test looks for the rider's limit, so it climbs all levels for everyone
  const scale = training.name === RAMP_TEST ? 1 : fit.hardLevel / DEFAULT_FIT.hardLevel;
  const fitLevel = (level) => Math.min(fit.bikeMax, Math.max(LOWEST_LEVEL, Math.round(level * scale)));
  const steps = training.steps.map(({ maxLevel, ...s }) => {
    if (s.level === null) return s;
    const level = fitLevel(s.level), top = maxLevel === undefined ? level : fitLevel(maxLevel);
    return top > level ? { ...s, level, maxLevel: top } : { ...s, level };     // "2-3" can become just "2"
  });
  return { ...training, steps };
}

// Where are we after `elapsed` seconds of riding?
function trainingState(training, elapsed) {
  let start = 0;
  for (let i = 0; i < training.steps.length; i++) {
    const step = training.steps[i];
    if (elapsed < start + step.secs) {
      return { index: i, step, intoStep: elapsed - start, left: start + step.secs - elapsed,
               next: training.steps[i + 1] || null, prev: training.steps[i - 1] || null, done: false };
    }
    start += step.secs;
  }
  return { index: training.steps.length, step: null, intoStep: 0, left: 0, next: null, prev: null, done: true };
}

// Highest level that is still fine for a step, and the target as text: "4" or "7–8".
const topLevel = (step) => step.maxLevel ?? step.level;
const levelText = (step) => (step.level === null ? 'free' : step.maxLevel ? `${step.level}–${step.maxLevel}` : `${step.level}`);

// The steps for reading: a pattern that repeats becomes one group, [{ times: 5, steps: [hard, easy] }, ...].
function groupSteps(steps) {
  const same = (a, b) => ['secs', 'level', 'maxLevel', 'rpm', 'pos', 'sprint'].every((k) => a[k] === b[k]);
  const groups = [];
  for (let i = 0; i < steps.length;) {
    let best = { times: 1, len: 1 };
    for (let len = 1; len <= 8 && i + 2 * len <= steps.length; len++) {
      let times = 1;
      while (i + (times + 1) * len <= steps.length && steps.slice(i, i + len).every((s, k) => same(s, steps[i + times * len + k]))) times++;
      if (times > 1 && times * len > best.times * best.len) best = { times, len };
    }
    groups.push({ times: best.times, steps: steps.slice(i, i + best.len) });
    i += best.times * best.len;
  }
  return groups;
}

// What the bike really gave per level, from saved rides: the middle watts and cadence of all seconds
// ridden at a level. The first seconds after a shift do not count, and a level needs 30 s of data.
function levelBenchmark(rides) {
  const SETTLE = 5, MIN = 30, byLevel = {};
  for (const { samples } of rides) {
    let level = null, since = 0;
    for (const s of samples ?? []) {
      since = s.resistance === level ? since + 1 : 0; level = s.resistance;
      if (level === undefined || since < SETTLE || !s.moving || !(s.power > 0) || !(s.cadence > 0)) continue;
      (byLevel[level] ??= []).push(s);
    }
  }
  const middle = (list, key) => Math.round(list.map((s) => s[key]).sort((a, b) => a - b)[Math.floor(list.length / 2)]);
  return Object.keys(byLevel).map(Number).sort((a, b) => a - b).filter((l) => byLevel[l].length >= MIN)
    .map((l) => ({ level: l, watts: middle(byLevel[l], 'power'), rpm: middle(byLevel[l], 'cadence'), secs: byLevel[l].length }));
}

// Compare the bike's shifter position with the target level (or range target..max).
function levelStatus(actual, target, max = target) {
  if (actual === undefined || actual === null) return null;     // no data from the bike
  if (target === null) return null;                             // free: any level is fine
  return actual < target ? 'up' : actual > max ? 'down' : 'ok';
}

// Compare the cadence with the target; a few rpm off is fine.
const CADENCE_MARGIN = 5;
function cadenceHint(actual, target) {
  if (actual === undefined || actual === null || !target) return null;
  return actual < target - CADENCE_MARGIN ? 'faster' : actual > target + CADENCE_MARGIN ? 'slower' : 'ok';
}

// Did a saved ride finish its training? Rides saved before this was recorded compare the ride time
// with the training. null = no longer known.
function rideCompleted(summary, trainings) {
  if (typeof summary.completed === 'boolean') return summary.completed;
  const t = trainings.find((x) => x.name === summary.training);
  return t ? summary.rideTime >= t.total - 2 : null;
}

// Show "STAND UP" / "SIT DOWN" for the first few seconds of a step when the position changes
// (and at the very first step, so she knows how to start).
const POSITION_PROMPT_S = 5;
function positionPrompt(state) {
  if (state.done || !state.step.pos || state.intoStep >= POSITION_PROMPT_S) return null;
  if (state.prev && state.prev.pos === state.step.pos) return null;
  return state.step.pos === 'stand' ? 'stand' : 'sit';
}

if (typeof module !== 'undefined') module.exports = { parseTraining, trainingState, levelStatus, positionPrompt, topLevel, levelText,
  fitTraining, cleanRiders, rideOf, DEFAULT_FIT, cadenceHint, rideCompleted, groupSteps, levelBenchmark };
