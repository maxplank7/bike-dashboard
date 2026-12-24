// Run: osascript -l JavaScript test-coach.js
ObjC.import('Foundation');
const dir = $.NSProcessInfo.processInfo.environment.objectForKey('PWD').js;
const load = (f) => $.NSString.stringWithContentsOfFileEncodingError(dir + '/' + f, $.NSUTF8StringEncoding, null).js;
const module = { exports: {} };
new Function('module', load('coach.js'))(module);
const { parseTraining, trainingState, levelStatus, positionPrompt, topLevel, levelText } = module.exports;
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
// trainings parse and have the advertised length
const mins = TRAINING_TEXTS.map((x) => parseTraining(x)).map((x) => [x.name, x.total / 60]);
check('trainings', mins, [['5 × 3 min at 90% HR', 50], ['Easy 15 min', 15], ['Intervals 20 min', 20], ['Climb 25 min', 25]]);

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
