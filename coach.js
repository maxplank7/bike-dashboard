// Coach logic without UI or Bluetooth, so it can be tested on its own.

// A training is plain text: first line is the name, then one step per line:
//   3:00  level 4  sit
//   1:00  level 6  stand
// Empty lines and lines starting with # are ignored.
function parseTraining(text) {
  const lines = text.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  if (!lines.length) throw new Error('Training is empty');
  const name = lines.shift();
  const steps = lines.map((line, i) => {
    const m = line.match(/^(\d+):([0-5]\d)\s+level\s+(\d+)\s+(sit|stand)$/i);
    if (!m) throw new Error(`Line ${i + 2} is not like "3:00 level 4 sit": ${line}`);
    const secs = Number(m[1]) * 60 + Number(m[2]);
    if (secs <= 0) throw new Error(`Line ${i + 2} has no duration`);
    return { secs, level: Number(m[3]), pos: m[4].toLowerCase() };
  });
  if (!steps.length) throw new Error('Training has no steps');
  return { name, steps, total: steps.reduce((a, s) => a + s.secs, 0) };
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

// Compare the bike's shifter position with the target level.
function levelStatus(actual, target) {
  if (actual === undefined || actual === null) return null;     // no data from the bike
  return actual === target ? 'ok' : actual < target ? 'up' : 'down';
}

// Show "STAND UP" / "SIT DOWN" for the first few seconds of a step when the position changes
// (and at the very first step, so she knows how to start).
const POSITION_PROMPT_S = 5;
function positionPrompt(state) {
  if (state.done || state.intoStep >= POSITION_PROMPT_S) return null;
  if (state.prev && state.prev.pos === state.step.pos) return null;
  return state.step.pos === 'stand' ? 'stand' : 'sit';
}

if (typeof module !== 'undefined') module.exports = { parseTraining, trainingState, levelStatus, positionPrompt };
