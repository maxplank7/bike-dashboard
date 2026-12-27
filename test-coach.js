// Run: osascript -l JavaScript test-coach.js
ObjC.import('Foundation');
const dir = $.NSProcessInfo.processInfo.environment.objectForKey('PWD').js;
const load = (f) => $.NSString.stringWithContentsOfFileEncodingError(dir + '/' + f, $.NSUTF8StringEncoding, null).js;
const module = { exports: {} };
new Function('module', load('coach.js'))(module);
const { parseTraining, trainingState, levelStatus, positionPrompt, topLevel, levelText,
  fitTraining, cleanRiders, rideOf, cadenceHint, rideCompleted, groupSteps, levelBenchmark } = module.exports;
const TRAINING_TEXTS = new Function(load('trainings.js') + '; return TRAINING_TEXTS;')();
const out = []; let fail = 0;
const check = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) fail++;
  out.push((ok ? 'ok   ' : 'FAIL ') + name + ': ' + JSON.stringify(got) + (ok ? '' : ' (want ' + JSON.stringify(want) + ')')); };
const throws = (name, fn) => { try { fn(); check(name, 'no error', 'error'); } catch (e) { check(name, 'error', 'error'); } };

// parsing
const t = parseTraining('Test\n# comment\n\n1:00 level 4 sit\n0:30 Level 6 STAND\n2:00 level 4 sit');
check('name', t.name, 'Test');
check('steps', t.steps, [{ secs: 60, level: 4, pos: 'sit' }, { secs: 30, level: 6, pos: 'stand' }, { secs: 120, level: 4, pos: 'sit' }]);
check('total', t.total, 210);
throws('bad line rejected', () => parseTraining('X\n1:00 lvl 4 sit'));
throws('bad seconds rejected', () => parseTraining('X\n1:75 level 4 sit'));
throws('zero duration rejected', () => parseTraining('X\n0:00 level 4 sit'));
throws('no steps rejected', () => parseTraining('X'));
throws('empty rejected', () => parseTraining(''));
// new step types
const z = parseTraining('Z\n@ FTP Builder | Tempo | week 1, 3\n5:00 level 5 90rpm\n0:10 level 5 sprint\n10:00 free');
check('program, category, weeks', [z.program, z.category, z.weeks], ['FTP Builder', 'Tempo', 'week 1, 3']);
check('rpm, sprint, free', z.steps, [{ secs: 300, level: 5, rpm: 90 }, { secs: 10, level: 5, sprint: true }, { secs: 600, level: null }]);
check('no meta line = my own', t.program, 'My own');

// all trainings parse, have a unique name and a known category
const all = TRAINING_TEXTS.map(parseTraining);
const count = (key) => all.reduce((a, x) => ({ ...a, [x[key]]: (a[x[key]] || 0) + 1 }), {});
check('programs', count('program'), { 'My own': 1, 'FTP Builder': 23, 'Build Me Up': 49 });
check('categories', count('category'), { Intervals: 14, Endurance: 12, Tempo: 25, Threshold: 16, Test: 4, Technique: 2 });
check('unique names', new Set(all.map((x) => x.name)).size, 73);
check('levels 2-11, never 1', all.every((x) => x.steps.every((s) => s.level === null || (s.level >= 2 && s.level <= 11))), true);
check('hard steps under 30 s are sprints', all.every((x) => x.steps.every((s, i) => s.secs >= 30 || s.sprint
  || s.level === (x.steps[i - 1] ?? s).level)), true);   // the others need no shifting either
check('"#8" is a name, "# 8" a comment', [all.some((x) => x.name === '#8'), parseTraining('# 8\nN\n1:00 level 2').name], [true, 'N']);
const min = (n) => all.find((x) => x.name === n).total / 60;
check('lengths', ['5 × 3 min at 90% HR', 'Tempo 1.4', 'Circus', 'Tenacity'].map(min), [50, 67, 60, 120]);

// fitting to the rider and the bike
const f = parseTraining('F\n@ FTP Builder | Tempo\n1:00 level 1\n1:00 level 6\n1:00 level 11\n1:00 free');
const lv = (hardLevel, bikeMax) => fitTraining(f, { hardLevel, bikeMax }).steps.map((s) => s.level);
check('default: capped at the bike', lv(10, 10), [2, 6, 10, null]);
check('bike with level 11', lv(10, 11), [2, 6, 11, null]);
check('easier rider: in proportion', lv(7, 10), [2, 4, 8, null]);
check('stronger rider', lv(12, 14), [2, 7, 13, null]);
const span = (n, hardLevel) => { const l = fitTraining(all.find((x) => x.name === n), { hardLevel, bikeMax: 10 }).steps.map((s) => s.level).filter((v) => v !== null); return [Math.min(...l), Math.max(...l)]; };
check('Tempo 1.4 at level 10, 7 and 5 still goes up and down', [10, 7, 5].map((l) => span('Tempo 1.4', l)), [[2, 6], [2, 4], [2, 3]]);
check('ramp test climbs all levels for everyone', span('Ramp Test', 5), [2, 10]);
const own = (hardLevel) => fitTraining(all[0], { hardLevel, bikeMax: 11 }).steps.slice(0, 3).map(levelText);
check('own training at level 10 stays as written', own(10), ['3–4', '7–8', '2–3']);
check('own training scales, a range can become one level', [own(7), own(5)], [['2–3', '5–6', '2'], ['2', '4', '2']]);

// riders
const two = { bikeMax: 12, active: 2, riders: [{ id: 1, name: 'A', hardLevel: 11 }, { id: 2, name: 'B', hardLevel: 6 }] };
check('riders kept', cleanRiders(two), { bikeMax: 12, riders: two.riders, active: 2 });
check('nothing stored', cleanRiders(null), { bikeMax: 11, riders: [{ id: 1, name: 'Rider 1', hardLevel: 10 }], active: 1 });
check('broken values repaired', cleanRiders({ bikeMax: 8, active: 9, riders: [{ id: 1, name: ' ', hardLevel: 99 }, { id: 1 }, 'x'] }),
  { bikeMax: 8, riders: [{ id: 1, name: 'Rider 1', hardLevel: 8 }], active: 1 });
check('old rides belong to rider 1', [rideOf({}, 1), rideOf({}, 2), rideOf({ rider: 2 }, 2), rideOf({ rider: 2 }, 1)], [true, false, true, false]);

// reading a training: repeats are grouped, and ungrouping gives the same steps back
const g = groupSteps(all[0].steps);
check('5 x 3 min in groups', g.map((x) => [x.times, x.steps.length]), [[1, 1], [5, 2], [1, 1]]);
check('grouping loses nothing', all.every((x) => JSON.stringify(groupSteps(x.steps).flatMap((q) => Array(q.times).fill(q.steps).flat())) === JSON.stringify(x.steps)), true);

// watts per level from rides
const ridden = (resistance, power, cadence, n, moving = true) => Array.from({ length: n }, () => ({ resistance, power, cadence, moving }));
check('watts per level', levelBenchmark([{ samples: [...ridden(4, 90, 75, 45), ...ridden(6, 140, 80, 35), ...ridden(8, 200, 80, 20), ...ridden(2, 0, 0, 60, false)] }, {}]),
  [{ level: 4, watts: 90, rpm: 75, secs: 40 }, { level: 6, watts: 140, rpm: 80, secs: 30 }]);
check('no rides, no benchmark', levelBenchmark([]), []);

// cadence, free level, finished rides
check('cadence hints', [84, 85, 95, 96, undefined].map((c) => cadenceHint(c, 90)), ['faster', 'ok', 'ok', 'slower', null]);
check('no cadence target', cadenceHint(84, undefined), null);
check('free: any level', levelStatus(4, null), null);
check('completed', [{ completed: false, rideTime: 9999 }, { training: 'Circus', rideTime: 3600 }, { training: 'Circus', rideTime: 900 }, { training: 'Gone', rideTime: 900 }]
  .map((s) => rideCompleted(s, all)), [false, true, false, null]);
check('no sit/stand prompt without a position', positionPrompt(trainingState(z, 0)), null);

// state
check('start', trainingState(t, 0).index, 0);
check('59 s: still step 1, 1 s left', [trainingState(t, 59).index, trainingState(t, 59).left], [0, 1]);
check('60 s: step 2', [trainingState(t, 60).index, trainingState(t, 60).intoStep], [1, 0]);
check('next step preview', trainingState(t, 70).next, { secs: 120, level: 4, pos: 'sit' });
check('last step has no next', trainingState(t, 100).next, null);
check('done at total', trainingState(t, 210).done, true);

// level check
check('same level ok', levelStatus(4, 4), 'ok');
check('too low -> up', levelStatus(3, 6), 'up');
check('too high -> down', levelStatus(7, 4), 'down');
check('no bike data -> nothing', levelStatus(undefined, 4), null);

// level range
const r = parseTraining('R\n3:00 level 7-8 sit').steps[0];
check('range parsed', r, { secs: 180, level: 7, pos: 'sit', maxLevel: 8 });
check('range text', [levelText(r), levelText({ level: 4 })], ['7–8', '4']);
check('range 6,7,8,9', [6, 7, 8, 9].map((l) => levelStatus(l, r.level, topLevel(r))), ['up', 'ok', 'ok', 'down']);
throws('reversed range rejected', () => parseTraining('X\n1:00 level 8-7 sit'));

// sit / stand prompt
check('first step prompts', positionPrompt(trainingState(t, 0)), 'sit');
check('sit->stand prompts stand', positionPrompt(trainingState(t, 61)), 'stand');
check('prompt gone after 5 s', positionPrompt(trainingState(t, 65)), null);
check('stand->sit prompts sit', positionPrompt(trainingState(t, 90)), 'sit');
const same = parseTraining('S\n1:00 level 3 sit\n1:00 level 5 sit');
check('no prompt when position stays', positionPrompt(trainingState(same, 60)), null);

out.push(fail ? fail + ' failures' : 'all passed'); out.join('\n');
