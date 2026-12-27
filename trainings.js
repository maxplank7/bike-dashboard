// All trainings. Format: see parseTraining in coach.js.
// FTP Builder and Build Me Up follow the steps on https://whatsonzwift.com/workouts/ftp-builder and /build-me-up.
// Their % FTP was converted to bike levels for a rider who can hold level 10 for 1-2 minutes (about 135%)
// and level 7-8 for 3 minutes. Level 1 has almost no resistance, so no training uses it:
//   up to 48% = 2, 59% = 3, 71% = 4, 82% = 5, 94% = 6, 106% = 7, 117% = 8, 129% = 9, 141% = 10, more = 11
// The rider's own level scales these levels (fitTraining in coach.js). Ramps became steps of one level.
// Blocks under 30 s are too short to shift for: the level stays and the hard ones are marked "sprint".
const TRAINING_TEXTS = [
`5 × 3 min at 90% HR
@ My own | Intervals
# warm-up
10:00 level 3-4 sit
# 5 x (3 min at 90% of max heart rate, 4 min recovery)
3:00 level 7-8 sit
4:00 level 2-3 sit
3:00 level 7-8 sit
4:00 level 2-3 sit
3:00 level 7-8 sit
4:00 level 2-3 sit
3:00 level 7-8 sit
4:00 level 2-3 sit
3:00 level 7-8 sit
4:00 level 2-3 sit
# cool-down
5:00 level 2 sit`,

`Foundation 1.1
@ FTP Builder | Endurance | week 1
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
4:00 level 5 70rpm
2:00 level 3 85rpm
4:00 level 5 100rpm
2:00 level 3 85rpm
1:00 level 5 85rpm
0:20 level 5 65rpm
1:00 level 5 85rpm
0:20 level 5 65rpm
1:00 level 5 85rpm
0:20 level 5 65rpm
2:00 level 3 85rpm
4:00 level 5 70rpm
2:00 level 3 85rpm
1:00 level 5 70rpm
1:00 level 5 100rpm
1:00 level 5 70rpm
1:00 level 5 100rpm
0:30 level 4 85rpm
5:00 level 3 85rpm
4:30 level 2 85rpm`,

`Strength 1.2
@ FTP Builder | Intervals | week 1
2:30 level 2 85rpm
3:30 level 3 85rpm
3:00 level 4 90rpm
1:00 level 5 90rpm
2:30 level 5 100rpm
0:30 level 6 100rpm
5:00 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
9:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
0:30 level 4 85rpm
5:00 level 3 85rpm
4:30 level 2 85rpm`,

`Foundation 1.3
@ FTP Builder | Endurance | week 1
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
5:00 level 5 70rpm
2:00 level 3 85rpm
5:00 level 5 100rpm
2:00 level 3 85rpm
5:00 level 5
2:00 level 3 85rpm
1:00 level 5 70rpm
0:15 level 5 100rpm
1:00 level 5 70rpm
0:15 level 5 100rpm
1:00 level 5 70rpm
0:15 level 5 100rpm
1:00 level 5 70rpm
0:15 level 5 100rpm
2:00 level 3 85rpm
5:00 level 5 100rpm
3:00 level 3 85rpm
2:00 level 2 85rpm`,

`Tempo 1.4
@ FTP Builder | Tempo | week 1
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
4:00 level 6
2:00 level 3
4:00 level 6
2:00 level 3
4:00 level 6
2:00 level 3
6:00 level 6 70rpm
3:00 level 3 85rpm
6:00 level 6 85rpm
3:00 level 3 85rpm
2:30 level 6 100rpm
3:30 level 5 100rpm
1:30 level 5 85rpm
0:30 level 5 65rpm
1:30 level 5 85rpm
0:30 level 5 65rpm
1:30 level 5 85rpm
0:30 level 5 65rpm
1:30 level 5 85rpm
0:30 level 5 65rpm
1:30 level 5 85rpm
0:30 level 5 65rpm
3:00 level 3 85rpm
2:00 level 2 85rpm`,

`Foundation 2.1
@ FTP Builder | Endurance | week 2
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
6:30 level 5 85rpm
2:00 level 3 85rpm
6:00 level 5 70rpm
2:00 level 3 85rpm
6:00 level 5 100rpm
2:00 level 3 85rpm
6:00 level 5
2:00 level 3 85rpm
3:00 level 5 100rpm
3:00 level 5 70rpm
3:00 level 3 85rpm
2:00 level 2 85rpm`,

`Strength 2.2
@ FTP Builder | Intervals | week 2
1:30 level 2 85rpm
2:00 level 3 85rpm
2:00 level 4 85rpm
0:30 level 5 85rpm
4:00 level 5 95rpm
2:50 level 6 100rpm
0:10 level 6 sprint
5:00 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
9:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
0:30 level 4 85rpm
5:00 level 3 85rpm
4:30 level 2 85rpm`,

`Foundation 2.3
@ FTP Builder | Endurance | week 2
1:30 level 2 85rpm
2:00 level 3 85rpm
2:00 level 4 85rpm
0:30 level 5 85rpm
6:00 level 5 95rpm
2:00 level 3 85rpm
1:00 level 5 90rpm
1:00 level 5 100rpm
1:00 level 5 90rpm
1:00 level 5 100rpm
1:00 level 5 90rpm
1:00 level 5 100rpm
2:00 level 3 85rpm
2:00 level 5 90rpm
2:00 level 5 95rpm
2:00 level 5 100rpm
2:00 level 3 85rpm
6:00 level 5 95rpm
2:00 level 3 85rpm
1:00 level 5 90rpm
1:00 level 5 100rpm
1:00 level 5 90rpm
1:00 level 5 100rpm
1:00 level 5 90rpm
1:00 level 5 100rpm
2:00 level 3 85rpm
2:00 level 5 90rpm
2:00 level 5 95rpm
2:00 level 5 100rpm
3:30 level 3 85rpm
2:30 level 2 85rpm`,

`Tempo 2.4
@ FTP Builder | Tempo | week 2
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
4:00 level 6
2:00 level 3
4:00 level 6
2:00 level 3
4:00 level 6
2:00 level 3
4:00 level 6
2:00 level 3
2:00 level 3 85rpm
3:00 level 6 90rpm
3:00 level 6 100rpm
3:00 level 3 85rpm
3:00 level 6 90rpm
3:00 level 6 100rpm
3:00 level 3 85rpm
3:00 level 6 90rpm
3:00 level 6 100rpm
3:00 level 3 85rpm
1:00 level 7 100rpm
3:00 level 3 85rpm
1:00 level 7 100rpm
3:00 level 3 85rpm
1:00 level 7 100rpm
3:00 level 3 85rpm
1:00 level 7 100rpm
4:00 level 3 85rpm
2:00 level 2 85rpm`,

`Active Recovery 2.5
@ FTP Builder | Endurance | week 2
5:00 level 3 85rpm
2:00 level 5 100rpm
5:00 level 3 90rpm
2:00 level 5 100rpm
5:00 level 3 90rpm
2:00 level 5 100rpm
5:00 level 3 90rpm
2:00 level 5 100rpm
5:00 level 3 90rpm
2:00 level 5 100rpm
5:00 level 3 90rpm
2:00 level 5 100rpm
2:00 level 3 85rpm`,

`Foundation 3.1
@ FTP Builder | Endurance | week 3
2:00 level 2 85rpm
2:30 level 3 85rpm
3:00 level 4 85rpm
0:30 level 5 85rpm
6:00 level 5 95rpm
1:00 level 3 85rpm
6:00 level 5 100rpm
1:00 level 3 85rpm
2:00 level 5 90rpm
2:00 level 5 95rpm
2:00 level 5 100rpm
1:00 level 3 85rpm
1:00 level 5 90rpm
1:00 level 5 100rpm
1:00 level 5 90rpm
1:00 level 5 100rpm
1:00 level 5 90rpm
1:00 level 5 100rpm
1:00 level 3 85rpm
6:00 level 5 95rpm
1:00 level 3 85rpm
6:00 level 5 100rpm
1:30 level 3 85rpm
3:30 level 2 85rpm`,

`Strength 3.2
@ FTP Builder | Intervals | week 3
2:00 level 2 85rpm
2:00 level 3 85rpm
2:30 level 4 85rpm
0:30 level 5 85rpm
4:00 level 5 95rpm
3:00 level 6 100rpm
5:00 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
11:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
11:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm
0:10 level 3 sprint
1:50 level 3 85rpm`,

`Tempo 3.4
@ FTP Builder | Tempo | week 3
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
4:00 level 6 90rpm
2:00 level 3 85rpm
4:00 level 6 90rpm
2:00 level 3 85rpm
4:00 level 6 90rpm
2:00 level 3 85rpm
4:00 level 6 90rpm
4:00 level 3 85rpm
3:00 level 6 90rpm
3:00 level 6 100rpm
3:00 level 3 85rpm
3:00 level 6 90rpm
3:00 level 6 100rpm
3:00 level 3 85rpm
3:00 level 6 90rpm
3:00 level 6 100rpm
3:00 level 3 85rpm
1:00 level 7 100rpm
3:00 level 3 85rpm
1:00 level 7 100rpm
3:00 level 3 85rpm
1:00 level 7 100rpm
3:00 level 3 85rpm
1:00 level 7 100rpm
3:00 level 3 85rpm
1:00 level 7 100rpm
4:00 level 3 85rpm
2:00 level 2 85rpm`,

`Foundation 4.1
@ FTP Builder | Endurance | week 4
2:00 level 2 85rpm
2:30 level 3 85rpm
3:00 level 4 85rpm
0:30 level 5 85rpm
8:00 level 5 95rpm
1:00 level 3 85rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:00 level 3 85rpm
2:00 level 5 90rpm
2:00 level 5 95rpm
4:00 level 5 100rpm
1:00 level 3 85rpm
8:00 level 5 95rpm
1:00 level 3 85rpm
8:00 level 5 95rpm
1:00 level 3 85rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 3 85rpm
3:30 level 2 85rpm`,

`Intermittent 4.2
@ FTP Builder | Tempo | week 4
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
5:00 level 6 90rpm
2:00 level 3 85rpm
2:00 level 6 90rpm
0:30 level 6 105rpm
2:00 level 6 90rpm
0:30 level 6 105rpm
2:00 level 3 85rpm
5:00 level 6 95rpm
2:00 level 3 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
4:00 level 3 85rpm
0:30 level 7 70rpm
0:30 level 5 90rpm
0:30 level 7 70rpm
0:30 level 5 90rpm
0:30 level 7 70rpm
0:30 level 5 90rpm
0:30 level 7 70rpm
0:30 level 5 90rpm
0:30 level 7 70rpm
0:30 level 5 90rpm
0:30 level 7 70rpm
0:30 level 5 90rpm
4:00 level 3 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
0:30 level 7 100rpm
0:30 level 5 85rpm
1:30 level 3 85rpm
3:30 level 2 85rpm`,

`Foundation 4.3
@ FTP Builder | Endurance | week 4, 5, 6
2:00 level 2 85rpm
2:30 level 3 85rpm
3:00 level 4 85rpm
0:30 level 5 85rpm
8:00 level 5 95rpm
2:00 level 3 85rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
2:00 level 3 85rpm
2:00 level 5 90rpm
2:00 level 5 95rpm
4:00 level 5 100rpm
2:00 level 3 85rpm
8:00 level 5 95rpm
2:00 level 3 85rpm
8:00 level 5 95rpm
2:00 level 3 85rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 5 100rpm
0:30 level 5 70rpm
1:30 level 3 85rpm
3:30 level 2 85rpm`,

`Tempo 4.4
@ FTP Builder | Tempo | week 4
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
5:00 level 6 95rpm
2:00 level 3 85rpm
5:00 level 6 95rpm
2:00 level 3 85rpm
5:00 level 6 100rpm
2:00 level 3 85rpm
5:00 level 6 95rpm
2:00 level 3 85rpm
3:00 level 6 90rpm
3:00 level 7 95rpm
3:00 level 7 100rpm
3:00 level 6 90rpm
2:00 level 7 100rpm
3:00 level 3 85rpm
2:00 level 7 95rpm
3:00 level 3 85rpm
2:00 level 7 95rpm
3:00 level 3 85rpm
2:00 level 7 95rpm
1:00 level 3 85rpm
2:00 level 2 85rpm`,

`Active Recovery 4.5
@ FTP Builder | Endurance | week 4, 5
5:00 level 3 85rpm
3:00 level 5 100rpm
2:00 level 3 90rpm
3:00 level 5 100rpm
2:00 level 3 90rpm
3:00 level 5 100rpm
2:00 level 3 90rpm
3:00 level 5 100rpm
2:00 level 3 90rpm
3:00 level 5 100rpm
2:00 level 3 90rpm
3:00 level 5 100rpm
2:00 level 3 90rpm
3:00 level 5 100rpm
2:00 level 3 85rpm`,

`Foundation 5.1
@ FTP Builder | Endurance | week 5, 6
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
3:00 level 6 95rpm
5:00 level 5 95rpm
2:00 level 3 85rpm
3:00 level 6 100rpm
5:00 level 5 90rpm
2:00 level 3 85rpm
0:30 level 7 95rpm
2:00 level 6 95rpm
0:30 level 5 95rpm
5:00 level 5 90rpm
2:00 level 3 85rpm
3:00 level 6 95rpm
5:00 level 5 95rpm
2:00 level 3 85rpm
3:00 level 6 100rpm
5:00 level 5 90rpm
1:30 level 3 85rpm
3:30 level 2 85rpm`,

`Threshold Development 5.2
@ FTP Builder | Threshold | week 5
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
4:00 level 6 95rpm
2:00 level 3 85rpm
4:00 level 6 90rpm
2:00 level 3 85rpm
1:00 level 6 95rpm
1:00 level 6 105rpm
1:00 level 6 95rpm
1:00 level 6 105rpm
2:00 level 3 85rpm
4:00 level 6 100rpm
2:00 level 3 85rpm
4:00 level 6 90rpm
2:00 level 3 85rpm
4:00 level 7 95rpm
2:00 level 3 85rpm
1:00 level 7 90rpm
1:00 level 7 95rpm
1:00 level 7 100rpm
1:00 level 7 105rpm
2:00 level 3 85rpm
4:00 level 7 100rpm
2:00 level 3 85rpm
1:00 level 7 95rpm
1:00 level 7 105rpm
1:00 level 7 95rpm
1:00 level 7 105rpm
2:00 level 3 85rpm
4:00 level 7 100rpm
1:30 level 3 85rpm
3:30 level 2 85rpm`,

`Threshold Development 5.4
@ FTP Builder | Threshold | week 5
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
2:00 level 5 90rpm
2:00 level 6 95rpm
1:00 level 7 100rpm
5:00 level 3 85rpm
3:00 level 6 60rpm
3:00 level 6 90rpm
3:00 level 6 60rpm
3:00 level 6 90rpm
6:00 level 3 85rpm
3:00 level 6 60rpm
3:00 level 6 90rpm
3:00 level 6 60rpm
3:00 level 6 90rpm
5:00 level 7 95rpm
3:00 level 3 85rpm
5:00 level 7 95rpm
1:00 level 3 85rpm
2:00 level 2 85rpm`,

`Threshold Development 6.2
@ FTP Builder | Threshold | week 6
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
4:00 level 6 95rpm
2:00 level 3 85rpm
4:00 level 6 90rpm
2:00 level 3 85rpm
1:00 level 6 95rpm
1:00 level 6 105rpm
1:00 level 6 95rpm
1:00 level 6 105rpm
2:00 level 3 85rpm
4:00 level 6 100rpm
2:00 level 3 85rpm
4:00 level 6 90rpm
2:00 level 3 85rpm
5:00 level 7 95rpm
2:00 level 3 85rpm
1:00 level 7 90rpm
1:00 level 7 95rpm
1:00 level 7 100rpm
1:00 level 7 105rpm
1:00 level 7 110rpm
2:00 level 3 85rpm
5:00 level 7 100rpm
2:00 level 3 85rpm
1:15 level 7 95rpm
1:15 level 7 105rpm
1:15 level 7 95rpm
1:15 level 7 105rpm
2:00 level 3 85rpm
5:00 level 7 100rpm
1:30 level 3 85rpm
3:30 level 2 85rpm`,

`Threshold Development 6.4
@ FTP Builder | Threshold | week 6
2:30 level 2 85rpm
3:30 level 3 85rpm
3:30 level 4 85rpm
0:30 level 5 85rpm
2:00 level 5 90rpm
2:00 level 6 95rpm
1:00 level 7 100rpm
5:00 level 3 85rpm
3:00 level 6 60rpm
3:00 level 6 90rpm
3:00 level 6 60rpm
3:00 level 6 90rpm
6:00 level 3 85rpm
3:00 level 6 60rpm
3:00 level 6 90rpm
3:00 level 6 60rpm
3:00 level 6 90rpm
5:00 level 7 95rpm
3:00 level 3 85rpm
5:00 level 7 95rpm
3:00 level 3 85rpm
5:00 level 7 95rpm
1:00 level 3 85rpm
2:00 level 2 85rpm`,

`Flexible Free Ride 6.5
@ FTP Builder | Endurance | week 6
45:00 free`,

`Ramp Test
@ Build Me Up | Test | week 0
5:00 free
1:00 level 2 85rpm
1:00 level 3 85rpm
1:00 level 4 85rpm
1:00 level 5 85rpm
1:00 level 6 85rpm
1:00 level 7 85rpm
1:00 level 8 85rpm
1:00 level 9 85rpm
1:00 level 10 85rpm
19:00 level 11 85rpm
10:00 level 3`,

`Zone Benchmarking (35 min)
@ Build Me Up | Test | week 0
6:00 level 2
2:30 level 3
6:30 level 4
2:00 free
4:00 level 5
2:00 free
3:00 level 7
2:00 free
2:00 level 8
2:00 free
1:00 level 9
2:00 free`,

`Devedeset
@ Build Me Up | Tempo | week 1
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
10:00 level 6 90rpm
4:00 level 3 85rpm
10:00 level 6 80rpm
4:00 level 3 85rpm
2:00 level 6 90rpm
1:00 level 6 70rpm
2:00 level 6 90rpm
1:00 level 6 70rpm
4:00 level 6 100rpm
1:30 level 3
5:30 level 2`,

`Pedaling Drills
@ Build Me Up | Technique | week 1, 4, 8, 12
2:30 level 2
3:00 level 3
3:30 level 4
1:00 level 5
0:30 level 6 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 7 110rpm
2:30 level 3 85rpm
10:00 free
0:30 level 3
4:30 level 2`,

`Red Unicorn
@ Build Me Up | Tempo | week 1
2:00 level 2
3:00 level 3
5:00 level 4 95rpm
1:00 level 5 95rpm
0:30 level 7 95rpm
0:30 level 3 85rpm
1:00 level 5 100rpm
0:30 level 7 100rpm
0:30 level 3 85rpm
1:00 level 5 105rpm
0:30 level 8 105rpm
4:30 level 3 85rpm
1:00 level 5 90rpm
0:30 level 7 70rpm
1:00 level 5 90rpm
0:30 level 7 70rpm
1:00 level 5 90rpm
0:30 level 7 70rpm
1:00 level 5 90rpm
0:30 level 7 70rpm
1:00 level 5 90rpm
0:30 level 7 70rpm
1:00 level 5 90rpm
0:30 level 7 70rpm
2:00 level 3 85rpm
1:00 level 5 70rpm
0:30 level 7 100rpm
1:00 level 5 70rpm
0:30 level 7 100rpm
1:00 level 5 70rpm
0:30 level 7 100rpm
1:00 level 5 70rpm
0:30 level 7 100rpm
1:00 level 5 70rpm
0:30 level 7 100rpm
1:00 level 5 70rpm
0:30 level 7 100rpm
2:00 level 3 85rpm
1:00 level 5 90rpm
0:30 level 7 90rpm
1:00 level 5 90rpm
0:30 level 7 90rpm
1:00 level 5 90rpm
0:30 level 7 90rpm
1:00 level 5 90rpm
0:30 level 7 90rpm
1:00 level 5 90rpm
0:30 level 7 90rpm
1:00 level 5 90rpm
0:30 level 7 90rpm
2:00 level 3 85rpm
1:00 level 5 75rpm
0:30 level 7 60rpm
1:00 level 5 75rpm
0:30 level 7 60rpm
1:00 level 5 75rpm
0:30 level 7 60rpm
1:00 level 5 75rpm
0:30 level 7 60rpm
1:00 level 5 75rpm
0:30 level 7 60rpm
1:00 level 5 75rpm
0:30 level 7 60rpm
2:00 level 3 85rpm
5:00 level 5 95rpm
1:00 level 5 70rpm
1:00 level 5 105rpm
1:00 level 5 70rpm
1:00 level 5 105rpm
1:00 level 5 70rpm
1:00 level 5 105rpm
1:00 level 5 70rpm
1:00 level 5 105rpm
1:00 level 5 70rpm
1:00 level 5 105rpm
5:00 level 5 95rpm
0:30 level 5
2:00 level 4
2:00 level 3
1:30 level 2`,

`Zone Benchmarking (30 min)
@ Build Me Up | Test | week 1
3:00 level 2
1:30 level 3
5:30 level 4
2:00 free
4:00 level 5
2:00 free
3:00 level 7
2:00 free
2:00 level 8
2:00 free
1:00 level 9
2:00 free`,

`Halvfems
@ Build Me Up | Tempo | week 2
3:30 level 2
1:30 level 3
1:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
12:00 level 6 90rpm
4:00 level 3 85rpm
1:00 level 6 60rpm
1:00 level 6 90rpm
1:00 level 6 60rpm
1:00 level 6 90rpm
1:00 level 6 60rpm
1:00 level 6 90rpm
1:00 level 6 60rpm
1:00 level 6 90rpm
1:00 level 6 60rpm
1:00 level 6 90rpm
1:00 level 6 60rpm
1:00 level 6 90rpm
4:00 level 3 85rpm
2:00 level 6 100rpm
1:00 level 6 65rpm
2:00 level 6 100rpm
1:00 level 6 65rpm
2:00 level 6 100rpm
1:00 level 6 65rpm
2:00 level 6 100rpm
1:00 level 6 65rpm
1:30 level 3
4:30 level 2`,

`Mishmash
@ Build Me Up | Tempo | week 2
3:00 level 2
3:30 level 3
3:30 level 4
3:00 level 5 95rpm
1:00 level 7 65rpm
1:00 level 4 85rpm
3:00 level 5 100rpm
1:00 level 7 65rpm
1:00 level 4 85rpm
3:00 level 5 70rpm
1:00 level 7 100rpm
1:00 level 4 85rpm
3:00 level 5 95rpm
1:00 level 7 65rpm
2:00 level 4 85rpm
4:00 level 6 95rpm
4:00 level 5 85rpm
4:00 level 4 75rpm
4:00 level 6 75rpm
4:00 level 5 85rpm
4:00 level 4 95rpm
3:00 level 6
4:30 level 5
4:30 level 4
3:00 level 5 65rpm
2:00 level 5 95rpm
3:00 level 5 65rpm
1:00 level 5 100rpm
1:00 level 5 60rpm
1:00 level 5 100rpm
1:00 level 5 60rpm
1:00 level 5 100rpm
1:00 level 5 60rpm
1:00 level 5 100rpm
1:00 level 5 60rpm
1:00 level 5 100rpm
1:00 level 5 60rpm
1:00 level 5 100rpm
1:00 level 5 60rpm
3:00 level 3`,

`Orange Unicorn
@ Build Me Up | Tempo | week 2
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
1:00 level 5 95rpm
0:30 level 7 95rpm
0:30 level 3 85rpm
1:00 level 5 105rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
1:00 level 5 110rpm
0:30 level 8 110rpm
4:30 level 3 85rpm
2:00 level 6
0:30 level 7
2:00 level 6
0:30 level 7
2:00 level 6
0:30 level 7
2:00 level 6
0:30 level 7
2:00 level 6
0:30 level 7
2:00 level 6
0:30 level 7
2:00 level 3
2:00 level 6 75rpm
0:30 level 7 110rpm
2:00 level 6 75rpm
0:30 level 7 110rpm
2:00 level 6 75rpm
0:30 level 7 110rpm
2:00 level 6 75rpm
0:30 level 7 110rpm
2:00 level 6 75rpm
0:30 level 7 110rpm
2:00 level 6 75rpm
0:30 level 7 110rpm
2:00 level 3
2:00 level 6 65rpm
0:30 level 7 65rpm
2:00 level 6 65rpm
0:30 level 7 65rpm
2:00 level 6 65rpm
0:30 level 7 65rpm
2:00 level 6 65rpm
0:30 level 7 65rpm
2:00 level 6 65rpm
0:30 level 7 65rpm
2:00 level 6 65rpm
0:30 level 7 65rpm
2:00 level 3
2:00 level 6
0:30 level 7
2:00 level 6
0:30 level 7
2:00 level 6
0:30 level 7
2:00 level 6
0:30 level 7
2:00 level 6
0:30 level 7
2:00 level 6
0:30 level 7
0:30 level 5
0:30 level 4
1:00 level 3
2:00 level 2`,

`What Goes Up, Must Come Down
@ Build Me Up | Threshold | week 2
1:30 level 2
2:30 level 3
1:00 level 4
5:00 level 4 90rpm
3:00 level 5 100rpm
2:00 level 3 85rpm
5:00 level 7 100rpm
2:00 level 3 85rpm
6:00 level 7 90rpm
2:00 level 3 85rpm
7:00 level 7 80rpm
2:00 level 3 85rpm
8:00 level 6 70rpm
2:00 level 3 85rpm
9:00 level 6 60rpm
0:30 level 4
1:00 level 3
0:30 level 2`,

`Amalgam
@ Build Me Up | Threshold | week 3
2:30 level 2
3:00 level 3
3:30 level 4
1:00 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
2:00 level 6 75rpm
1:00 level 6 60rpm
2:00 level 6 75rpm
1:00 level 6 60rpm
1:00 level 6 75rpm
1:00 level 6 55rpm
1:00 level 6 75rpm
1:00 level 6 55rpm
5:00 level 4 85rpm
10:00 level 7 90rpm
2:30 level 3 85rpm
3:00 level 4 85rpm
0:15 level 4 sprint
0:45 level 2 85rpm
0:15 level 2 sprint
0:45 level 2 85rpm
0:15 level 2 sprint
0:45 level 2 85rpm
0:15 level 2 sprint
0:45 level 2 85rpm
0:15 level 2 sprint
0:45 level 2 85rpm
0:15 level 2 sprint
0:45 level 2 85rpm
5:00 level 4 85rpm
2:00 level 8
1:00 level 3 85rpm
2:00 level 8
1:00 level 3 85rpm
2:00 level 8
2:30 level 3 85rpm
3:00 level 4 85rpm
10:00 level 7 90rpm
1:00 level 4
2:30 level 3
1:30 level 2`,

`Ham Sandwich
@ Build Me Up | Intervals | week 3
2:30 level 2
3:00 level 3
3:30 level 4
1:00 level 5
0:30 level 5 95rpm
0:30 level 7 95rpm
0:30 level 5 85rpm
0:30 level 7 105rpm
0:30 level 5 85rpm
0:30 level 8 110rpm
2:00 level 3 85rpm
0:30 level 4
2:00 level 6 90rpm
0:30 level 8 110rpm
2:00 level 6 90rpm
0:30 level 8 110rpm
2:00 level 6 90rpm
0:30 level 8 110rpm
2:00 level 6 90rpm
0:30 level 8 110rpm
0:30 level 4
2:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
2:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
2:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
2:30 level 3 85rpm
0:30 level 4
2:00 level 6 90rpm
0:30 level 8 110rpm
2:00 level 6 90rpm
0:30 level 8 110rpm
2:00 level 6 90rpm
0:30 level 8 110rpm
2:00 level 6 90rpm
0:30 level 8 110rpm
2:00 level 2`,

`Novanta
@ Build Me Up | Tempo | week 3
3:30 level 2
1:30 level 3
1:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
4:00 level 6 90rpm
1:00 level 6 65rpm
4:00 level 6 90rpm
1:00 level 6 65rpm
4:00 level 6 90rpm
1:00 level 6 65rpm
4:00 level 6 90rpm
1:00 level 6 65rpm
3:00 level 3 85rpm
5:00 level 6 90rpm
1:00 level 6 100rpm
1:00 level 6 70rpm
1:00 level 6 100rpm
1:00 level 6 70rpm
1:00 level 6 100rpm
1:00 level 6 70rpm
1:00 level 6 100rpm
1:00 level 6 70rpm
1:00 level 6 100rpm
1:00 level 6 70rpm
5:00 level 6 90rpm
1:00 level 3
4:00 level 2`,

`Yellow Unicorn
@ Build Me Up | Tempo | week 3
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
1:00 level 5 95rpm
0:30 level 7 95rpm
0:30 level 3 85rpm
1:00 level 5 105rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
1:00 level 5 110rpm
0:30 level 8 110rpm
4:30 level 3 85rpm
2:00 level 6
1:00 level 7
2:00 level 6
1:00 level 7
2:00 level 6
1:00 level 7
2:00 level 6
1:00 level 7
2:00 level 6
1:00 level 7
2:00 level 6
1:00 level 7
2:00 level 3
2:00 level 6 70rpm
1:00 level 7 110rpm
2:00 level 6 70rpm
1:00 level 7 110rpm
2:00 level 6 70rpm
1:00 level 7 110rpm
2:00 level 6 70rpm
1:00 level 7 110rpm
2:00 level 6 70rpm
1:00 level 7 110rpm
2:00 level 6 70rpm
1:00 level 7 110rpm
2:00 level 3
2:00 level 6 95rpm
1:00 level 7 60rpm
2:00 level 6 95rpm
1:00 level 7 60rpm
2:00 level 6 95rpm
1:00 level 7 60rpm
2:00 level 6 95rpm
1:00 level 7 60rpm
2:00 level 6 95rpm
1:00 level 7 60rpm
2:00 level 6 95rpm
1:00 level 7 60rpm
2:00 level 3
5:00 level 5 90rpm
1:00 level 5 100rpm
1:00 level 5 65rpm
1:00 level 5 100rpm
1:00 level 5 65rpm
1:00 level 5 100rpm
1:00 level 5 65rpm
1:00 level 5 100rpm
1:00 level 5 65rpm
1:00 level 5 100rpm
1:00 level 5 65rpm
5:00 level 5 90rpm
1:30 level 3
3:30 level 2`,

`Purple Unicorn
@ Build Me Up | Threshold | week 4
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 6 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
3:00 level 6 90rpm
1:00 level 7 65rpm
0:30 level 8 65rpm
3:00 level 6 90rpm
1:00 level 7 65rpm
0:30 level 8 65rpm
3:00 level 6 90rpm
1:00 level 7 65rpm
0:30 level 8 65rpm
3:00 level 6 90rpm
1:00 level 7 65rpm
0:30 level 8 65rpm
5:00 level 3 85rpm
3:00 level 6 75rpm
1:00 level 7 90rpm
0:30 level 8 105rpm
3:00 level 6 75rpm
1:00 level 7 90rpm
0:30 level 8 105rpm
3:00 level 6 75rpm
1:00 level 7 90rpm
0:30 level 8 105rpm
3:00 level 6 75rpm
1:00 level 7 90rpm
0:30 level 8 105rpm
5:00 level 3 85rpm
3:00 level 6 90rpm
1:00 level 7 75rpm
0:30 level 8 65rpm
3:00 level 6 90rpm
1:00 level 7 75rpm
0:30 level 8 65rpm
3:00 level 6 90rpm
1:00 level 7 75rpm
0:30 level 8 65rpm
3:00 level 6 90rpm
1:00 level 7 75rpm
0:30 level 8 65rpm
5:00 level 3 85rpm
3:00 level 5 90rpm
1:00 level 7 100rpm
0:30 level 7 65rpm
3:00 level 5 90rpm
1:00 level 7 100rpm
0:30 level 8 65rpm
3:00 level 6 90rpm
1:00 level 7 100rpm
0:30 level 8 65rpm
3:00 level 6 90rpm
1:00 level 8 100rpm
0:30 level 9 100rpm
0:30 level 3
2:30 level 2`,

`Sneaky
@ Build Me Up | Tempo | week 4
2:00 level 2
3:00 level 3
5:00 level 4 95rpm
3:00 level 5 90rpm
1:00 level 7 90rpm
1:00 level 3 85rpm
3:00 level 5 60rpm
1:00 level 7 60rpm
1:00 level 3 85rpm
3:00 level 5 90rpm
1:00 level 7 90rpm
1:00 level 3 85rpm
3:00 level 5 60rpm
1:00 level 7 60rpm
1:00 level 3 85rpm
3:00 level 5 90rpm
1:00 level 7 90rpm
1:00 level 3 85rpm
3:00 level 5 60rpm
1:00 level 7 60rpm
1:00 level 3 85rpm
3:00 level 5 90rpm
1:00 level 7 90rpm
1:00 level 3 85rpm
3:00 level 5 60rpm
0:30 level 7 100rpm
0:30 level 8
1:00 level 3 85rpm
5:00 level 4 90rpm
3:00 level 3
2:00 level 2`,

`#8
@ Build Me Up | Intervals | week 5
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
2:00 level 8 105rpm
3:00 level 3 85rpm
2:00 level 8 105rpm
3:00 level 3 85rpm
2:00 level 8 105rpm
3:00 level 3 85rpm
10:00 level 4 90rpm
2:00 level 8 105rpm
3:00 level 3 85rpm
2:00 level 8 105rpm
3:00 level 3 85rpm
2:00 level 8 105rpm
3:00 level 3 85rpm
0:30 level 3
4:30 level 2`,

`Escalation
@ Build Me Up | Tempo | week 5
2:30 level 2
3:00 level 3
3:30 level 4
1:00 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
4:00 level 7 100rpm
8:00 level 5 90rpm
3:00 level 3 85rpm
4:00 level 7 70rpm
2:00 level 5 70rpm
1:00 level 5 100rpm
2:00 level 5 70rpm
1:00 level 5 100rpm
2:00 level 5 70rpm
3:00 level 3 85rpm
0:30 level 6
0:30 level 7 100rpm
0:30 level 6
1:00 level 5 85rpm
0:30 level 6
0:30 level 7 100rpm
0:30 level 6
2:00 level 5 85rpm
0:30 level 6
0:30 level 7 100rpm
0:30 level 6
3:00 level 5 85rpm
0:30 level 6
0:30 level 7 100rpm
0:30 level 6
3:00 level 3 85rpm
2:00 level 7 90rpm
1:00 level 5 90rpm
1:00 level 5 65rpm
1:00 level 5 90rpm
1:00 level 5 65rpm
1:00 level 5 90rpm
1:00 level 5 65rpm
1:00 level 5 90rpm
1:00 level 5 65rpm
2:00 level 7 90rpm
5:00 level 3 85rpm
0:30 level 11 100rpm
0:30 level 4 85rpm
0:30 level 11 100rpm
0:30 level 4 85rpm
0:30 level 11 100rpm
0:30 level 4 85rpm
0:30 level 11 100rpm
0:30 level 4 85rpm
0:30 level 11 100rpm
0:30 level 4 85rpm
5:00 level 3 85rpm
0:30 level 11 100rpm
0:30 level 4 85rpm
0:30 level 11 100rpm
0:30 level 4 85rpm
0:30 level 11 100rpm
0:30 level 4 85rpm
0:30 level 11 100rpm
0:30 level 4 85rpm
0:30 level 11 100rpm
0:30 level 4 85rpm
3:00 level 2`,

`Method
@ Build Me Up | Tempo | week 5
2:30 level 2
3:00 level 3
3:30 level 4
1:00 level 5
0:30 level 6 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 7 110rpm
2:30 level 3 85rpm
10:00 free
10:00 level 5 75rpm
2:00 level 3 85rpm
5:00 level 5 75rpm
5:00 level 5 85rpm
2:00 level 3 85rpm
2:00 level 6 100rpm
0:30 level 6 65rpm
2:00 level 6 100rpm
0:30 level 6 65rpm
2:00 level 6 100rpm
0:30 level 6 65rpm
2:00 level 6 100rpm
0:30 level 6 65rpm
2:00 level 3 85rpm
10:00 level 5
2:00 level 3
2:00 level 5
0:30 level 4
3:00 level 5
0:30 level 4
3:30 level 5
0:30 level 4
3:00 level 2`,

`Tine
@ Build Me Up | Tempo | week 5
2:30 level 2
3:00 level 3
3:30 level 4
1:00 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
3:00 level 5 90rpm
0:30 level 6 90rpm
2:00 level 7 90rpm
0:30 level 6 90rpm
3:00 level 5 90rpm
4:00 level 3 85rpm
3:00 level 5 80rpm
0:30 level 6 80rpm
2:00 level 7 80rpm
0:30 level 6 80rpm
3:00 level 5 90rpm
4:00 level 3 85rpm
3:00 level 5 70rpm
0:30 level 6 70rpm
2:00 level 7 70rpm
0:30 level 6 70rpm
3:00 level 5 90rpm
4:00 level 3 85rpm
0:30 level 3
5:30 level 2`,

`15.9
@ Build Me Up | Intervals | week 6
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
2:30 level 8 105rpm
3:00 level 3 85rpm
2:30 level 8 105rpm
3:00 level 3 85rpm
2:30 level 8 105rpm
3:00 level 3 85rpm
2:30 level 8 105rpm
3:00 level 3 85rpm
2:30 level 8 105rpm
3:00 level 3 85rpm
10:00 level 6 90rpm
1:00 level 6
1:00 level 5
1:30 level 4
1:30 level 3
2:30 level 2`,

`Attack!
@ Build Me Up | Tempo | week 6
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
0:30 level 11 110rpm
9:30 level 5 90rpm
3:00 level 3 85rpm
0:30 level 11 110rpm
10:30 level 5 90rpm
3:00 level 3 85rpm
0:30 level 11 110rpm
12:30 level 5 90rpm
1:00 level 5
1:00 level 4
1:00 level 3
2:00 level 2`,

`C.A.
@ Build Me Up | Tempo | week 6
3:00 level 2
1:30 level 3
0:30 level 4
5:00 level 4 90rpm
0:30 level 8 100rpm
0:30 level 3 85rpm
0:30 level 8 100rpm
0:30 level 3 85rpm
0:30 level 8 100rpm
2:30 level 3 85rpm
3:00 level 6 90rpm
2:00 level 6 100rpm
1:00 level 5 115rpm
2:00 level 3 85rpm
3:00 level 6 90rpm
2:00 level 6 100rpm
1:00 level 5 115rpm
2:00 level 3 85rpm
3:00 level 6 90rpm
2:00 level 6 100rpm
1:00 level 5 115rpm
2:00 level 3 85rpm
3:00 level 6 90rpm
2:00 level 6 100rpm
1:00 level 5 115rpm
2:00 level 3 85rpm
3:00 level 6 90rpm
2:00 level 6 100rpm
1:00 level 5 115rpm
0:30 level 5
1:30 level 4
1:30 level 3
3:30 level 2`,

`HWBTWTDWH
@ Build Me Up | Tempo | week 6
2:00 level 2
3:00 level 3
3:00 level 4
2:00 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
0:30 level 3 85rpm
2:00 level 3
2:00 level 6 90rpm
1:00 level 6 60rpm
2:00 level 6 90rpm
1:00 level 6 60rpm
2:00 level 6 90rpm
1:00 level 6 60rpm
2:00 level 6 90rpm
1:00 level 6 60rpm
2:00 level 6 90rpm
1:00 level 6 60rpm
3:00 level 3 85rpm
5:00 level 5 70rpm
5:00 level 6 85rpm
5:00 level 6 100rpm
3:00 level 3 85rpm
5:00 level 6 100rpm
5:00 level 6 85rpm
5:00 level 5 70rpm
3:00 level 3 85rpm
0:30 level 8 65rpm
0:30 level 6
5:00 level 5 90rpm
0:30 level 6
0:30 level 8 65rpm
1:00 level 3 85rpm
0:30 level 8 65rpm
0:30 level 6
5:00 level 5 90rpm
0:30 level 6
0:30 level 8 65rpm
1:30 level 3
4:30 level 2`,

`Uphill Battle
@ Build Me Up | Threshold | week 6
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 5 95rpm
1:00 level 4 85rpm
0:30 level 6 105rpm
1:00 level 4 85rpm
0:30 level 7 115rpm
2:00 level 3 85rpm
5:00 level 7 95rpm
0:30 level 9
2:30 level 3 85rpm
5:00 level 7 95rpm
0:30 level 9
2:30 level 3 85rpm
5:00 level 7 95rpm
0:30 level 9
3:00 level 3 85rpm
0:30 level 10 100rpm
0:30 level 4 90rpm
0:30 level 10 100rpm
0:30 level 4 90rpm
0:30 level 10 100rpm
0:30 level 4 90rpm
0:30 level 10 100rpm
0:30 level 4 90rpm
0:30 level 10 100rpm
0:30 level 4 90rpm
3:00 level 3 85rpm
0:30 level 10 100rpm
0:30 level 4 90rpm
0:30 level 10 100rpm
0:30 level 4 90rpm
0:30 level 10 100rpm
0:30 level 4 90rpm
0:30 level 10 100rpm
0:30 level 4 90rpm
0:30 level 10 100rpm
0:30 level 4 90rpm
0:30 level 3
6:30 level 2`,

`Cucumber
@ Build Me Up | Tempo | week 7
3:30 level 2
1:30 level 3
5:00 level 4 90rpm
3:00 level 5 100rpm
2:00 level 3 85rpm
0:30 level 7 100rpm
0:30 level 10 110rpm
0:15 level 10 sprint
2:00 level 3 85rpm
10:00 level 6 90rpm
2:00 level 4 85rpm
10:00 level 6 75rpm
2:00 level 4 85rpm
3:20 level 6 90rpm
3:20 level 6 105rpm
3:20 level 6 90rpm
2:00 level 4 85rpm
0:30 level 7 100rpm
0:30 level 10 110rpm
0:15 level 10 sprint
2:00 level 3 85rpm
5:00 level 7 90rpm
5:00 level 6 90rpm
2:00 level 4 85rpm
2:30 level 7 100rpm
2:30 level 6 80rpm
2:30 level 7 100rpm
2:30 level 6 80rpm
2:30 level 7 100rpm
2:30 level 6 80rpm
0:30 level 7 100rpm
0:30 level 10 110rpm
0:15 level 10 sprint
1:36 level 3
2:39 level 2`,

`Giza
@ Build Me Up | Tempo | week 7
3:30 level 2
1:30 level 3
1:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
8:00 level 5 75rpm
1:00 level 3 85rpm
8:00 level 5 85rpm
1:00 level 3 85rpm
8:00 level 6 100rpm
1:00 level 3 85rpm
8:00 level 5 85rpm
1:00 level 3 85rpm
8:00 level 5 75rpm
0:30 level 5
0:30 level 4
1:00 level 3
2:00 level 2`,

`Kirizuma
@ Build Me Up | Threshold | week 7
3:00 level 2
3:30 level 3
3:30 level 4
2:00 level 5 95rpm
0:30 level 3 85rpm
2:00 level 6 100rpm
0:30 level 3 85rpm
2:00 level 7 105rpm
3:00 level 3 85rpm
4:00 level 6 90rpm
3:00 level 7 90rpm
0:30 level 8 90rpm
3:00 level 7 90rpm
4:00 level 6 90rpm
4:00 level 3 85rpm
4:00 level 6 90rpm
3:00 level 7 90rpm
0:30 level 8 90rpm
3:00 level 7 90rpm
4:00 level 6 90rpm
4:00 level 3 85rpm
4:00 level 6 90rpm
2:00 level 7 95rpm
1:00 level 7 100rpm
0:30 level 8 105rpm
1:00 level 7 100rpm
2:00 level 7 95rpm
4:00 level 6 90rpm
4:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
0:30 level 3
4:00 level 2`,

`LOX
@ Build Me Up | Intervals | week 7
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
3:00 level 8 105rpm
3:00 level 3 85rpm
3:00 level 8 105rpm
3:00 level 3 85rpm
3:00 level 8 105rpm
3:00 level 3 85rpm
3:00 level 8 105rpm
3:00 level 3 85rpm
3:00 level 8 105rpm
3:00 level 3 85rpm
10:00 level 6 90rpm
0:30 level 6
1:00 level 5
1:00 level 4
0:30 level 3
2:00 level 2`,

`Spaded Sweetie
@ Build Me Up | Threshold | week 7
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
0:15 level 3 sprint
0:30 level 3 85rpm
0:30 level 10 110rpm
1:00 level 3 85rpm
1:00 level 9 110rpm
1:00 level 3 85rpm
0:30 level 10 110rpm
1:00 level 3 85rpm
0:15 level 3 sprint
2:00 level 3 85rpm
0:30 level 5
4:00 level 6 95rpm
1:00 level 7 105rpm
0:15 level 7 85rpm
0:30 level 5
4:00 level 6 95rpm
1:00 level 7 105rpm
0:30 level 4 85rpm
0:30 level 5
4:00 level 7 95rpm
1:00 level 7 105rpm
1:00 level 4 85rpm
0:30 level 5
4:00 level 7 95rpm
1:00 level 7 105rpm
2:00 level 4 85rpm
0:30 level 6
4:00 level 7 95rpm
1:00 level 8 115rpm
0:31 level 5
1:03 level 4
1:34 level 3
2:37 level 2`,

`Bricolage
@ Build Me Up | Threshold | week 8
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
10:00 level 7 90rpm
2:00 level 3 85rpm
3:00 level 4 90rpm
1:00 level 4 100rpm
1:00 level 4 70rpm
1:00 level 4 100rpm
1:00 level 4 70rpm
1:00 level 4 100rpm
1:00 level 4 70rpm
1:00 level 4 100rpm
1:00 level 4 70rpm
2:00 level 4 90rpm
3:00 level 5 90rpm
0:20 level 5 sprint
3:00 level 5 90rpm
0:20 level 5 sprint
3:00 level 5 90rpm
0:20 level 5 sprint
3:00 level 5 90rpm
0:20 level 5 sprint
3:00 level 5 90rpm
0:20 level 5 sprint
3:00 level 5 90rpm
0:20 level 5 sprint
2:00 level 3 85rpm
3:00 level 4 90rpm
1:00 level 4 100rpm
1:00 level 4 70rpm
1:00 level 4 100rpm
1:00 level 4 70rpm
1:00 level 4 100rpm
1:00 level 4 70rpm
1:00 level 4 100rpm
1:00 level 4 70rpm
2:00 level 4 90rpm
1:00 level 9 100rpm
2:00 level 3 85rpm
1:00 level 9 100rpm
2:00 level 3 85rpm
1:00 level 9 100rpm
2:00 level 3 85rpm
1:00 level 9 100rpm
2:00 level 3 85rpm
1:00 level 9 100rpm
2:00 level 3 85rpm
15:00 level 4 90rpm
10:00 level 7 90rpm
1:30 level 3
3:30 level 2`,

`Hang Ten
@ Build Me Up | Tempo | week 8
3:30 level 2
1:30 level 3
5:00 level 4
1:00 level 7 90rpm
2:00 level 5 90rpm
1:00 level 8 90rpm
2:00 level 5 90rpm
1:00 level 7 90rpm
2:00 level 4 85rpm
1:00 level 7 60rpm
2:00 level 5 60rpm
1:00 level 8 60rpm
2:00 level 5 60rpm
1:00 level 7 60rpm
2:00 level 4 85rpm
1:00 level 7 90rpm
2:00 level 5 90rpm
1:00 level 8 90rpm
2:00 level 5 90rpm
1:00 level 7 90rpm
2:00 level 4 85rpm
1:00 level 7 60rpm
2:00 level 5 60rpm
1:00 level 8 60rpm
2:00 level 5 60rpm
1:00 level 7 60rpm
2:00 level 4 85rpm
1:00 level 7 100rpm
2:00 level 5
1:00 level 8 110rpm
2:00 level 5
1:00 level 7 90rpm
2:00 level 4 85rpm
1:30 level 3
3:30 level 2`,

`Circus
@ Build Me Up | Intervals | week 9
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
5:00 level 3 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
5:00 level 3 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:15 level 7 sprint
0:15 level 7 90rpm
0:30 level 3
4:30 level 2`,

`Malevolent
@ Build Me Up | Threshold | week 9
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
15:00 level 6 90rpm
1:00 level 8 110rpm
10:00 level 6 90rpm
1:00 level 8 110rpm
5:00 level 6 90rpm
1:00 level 8 110rpm
2:30 level 6 90rpm
1:00 level 8 110rpm
1:00 level 6 90rpm
1:00 level 8 110rpm
0:30 level 6 90rpm
1:00 level 8 110rpm
0:15 level 8 90rpm
1:00 level 8 110rpm
3:45 level 2`,

`Melange
@ Build Me Up | Threshold | week 9
4:00 level 2
1:00 level 3
5:00 level 3 95rpm
5:00 level 4 100rpm
0:30 level 6 100rpm
1:00 level 3 85rpm
0:30 level 7 105rpm
1:00 level 3 85rpm
0:30 level 8 110rpm
1:00 level 3
2:30 level 3 85rpm
10:00 level 6 75rpm
10:00 level 4 90rpm
2:00 level 7 100rpm
1:00 level 3 85rpm
2:00 level 7 100rpm
1:00 level 3 85rpm
2:00 level 7 100rpm
1:00 level 3 85rpm
2:00 level 7 100rpm
1:00 level 3 85rpm
2:00 level 7 100rpm
1:00 level 3 85rpm
2:00 level 7 100rpm
1:00 level 3 85rpm
10:00 level 4 90rpm
0:20 level 4 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
10:00 level 4 90rpm
2:00 level 2`,

`Mosaic
@ Build Me Up | Intervals | week 9
2:00 level 2
3:00 level 3
3:00 level 4
2:00 level 5
0:30 level 6 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
3:00 level 8 100rpm
3:00 level 4 85rpm
3:00 level 8 100rpm
3:00 level 4 85rpm
3:00 level 8 100rpm
3:00 level 4 85rpm
3:00 level 8 100rpm
3:00 level 4 85rpm
3:00 level 8 100rpm
3:00 level 4 85rpm
5:00 level 3 85rpm
1:00 level 7 95rpm
1:00 level 5 65rpm
1:00 level 7 95rpm
1:00 level 5 65rpm
1:00 level 7 95rpm
1:00 level 5 65rpm
1:00 level 7 95rpm
1:00 level 5 65rpm
1:00 level 7 95rpm
1:00 level 5 65rpm
1:00 level 7 95rpm
1:00 level 5 65rpm
1:00 level 7 95rpm
1:00 level 5 65rpm
1:00 level 7 95rpm
1:00 level 5 65rpm
1:00 level 7 95rpm
1:00 level 5 65rpm
1:00 level 7 95rpm
1:00 level 5 65rpm
5:00 level 3 85rpm
5:00 level 6 90rpm
1:00 level 7 105rpm
5:00 level 6 80rpm
1:00 level 7 95rpm
5:00 level 6 70rpm
1:00 level 7 85rpm
1:00 level 6 85rpm
1:00 level 6 60rpm
1:00 level 6 85rpm
1:00 level 6 60rpm
1:00 level 6 85rpm
1:00 level 7 100rpm
5:00 level 6 80rpm
1:00 level 7 95rpm
5:00 level 6 90rpm
1:00 level 7 105rpm
1:00 level 3
3:00 level 2`,

`Baffling Beau
@ Build Me Up | Intervals | week 10
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
0:40 level 9 110rpm
0:20 level 9 85rpm
0:40 level 9 110rpm
0:20 level 9 85rpm
0:40 level 9 110rpm
0:20 level 9 85rpm
0:40 level 9 110rpm
0:20 level 9 85rpm
0:40 level 9 110rpm
0:20 level 9 85rpm
0:40 level 9 110rpm
0:20 level 9 85rpm
0:40 level 9 110rpm
0:20 level 9 85rpm
0:40 level 9 110rpm
0:20 level 9 85rpm
0:40 level 9 110rpm
0:20 level 9 85rpm
0:40 level 9 110rpm
0:20 level 9 85rpm
5:00 level 4 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
0:30 level 10 110rpm
0:30 level 3 85rpm
5:00 level 4 85rpm
0:20 level 4 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
0:20 level 3 sprint
0:40 level 3 85rpm
1:00 level 3
4:00 level 2`,

`Exemplar
@ Build Me Up | Tempo | week 10
1:30 level 2
2:30 level 3
1:00 level 4
5:00 level 4 95rpm
3:00 level 5 100rpm
2:00 level 3 85rpm
8:00 level 6 75rpm
2:00 level 6 100rpm
8:00 level 6 75rpm
2:00 level 6 100rpm
3:00 level 4 85rpm
2:00 level 6 90rpm
2:00 level 6 70rpm
2:00 level 6 90rpm
2:00 level 6 70rpm
2:00 level 6 90rpm
2:00 level 6 70rpm
2:00 level 6 90rpm
2:00 level 6 70rpm
2:00 level 6 90rpm
2:00 level 6 70rpm
2:00 level 2`,

`Exigent
@ Build Me Up | Threshold | week 10
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
5:00 level 7 90rpm
2:00 level 4 85rpm
1:00 level 8 105rpm
2:00 level 4 85rpm
5:00 level 7 90rpm
2:00 level 4 85rpm
1:00 level 8 105rpm
2:00 level 4 85rpm
5:00 level 7 90rpm
2:00 level 4 85rpm
1:00 level 8 105rpm
2:00 level 4 85rpm
5:00 level 7 90rpm
2:00 level 4 85rpm
1:00 level 8 105rpm
2:00 level 3 85rpm
3:00 level 6 100rpm
1:00 level 6 70rpm
3:00 level 6 100rpm
1:00 level 6 70rpm
3:00 level 6 100rpm
1:00 level 6 70rpm
3:00 level 6 100rpm
3:00 level 3 85rpm
15:00 level 6 90rpm
2:00 level 2`,

`Potpourri
@ Build Me Up | Tempo | week 10
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
1:00 level 6 100rpm
1:00 level 6 60rpm
1:00 level 6 100rpm
1:00 level 6 60rpm
1:00 level 6 100rpm
1:00 level 6 60rpm
1:00 level 6 100rpm
1:00 level 6 60rpm
1:00 level 6 100rpm
1:00 level 6 60rpm
3:00 level 3 85rpm
15:00 level 6 90rpm
3:00 level 3 85rpm
6:00 level 5
6:00 level 6
2:00 level 3`,

`Serrated
@ Build Me Up | Intervals | week 10
1:30 level 2
2:30 level 3
1:00 level 4
5:00 level 4 95rpm
3:00 level 5 100rpm
2:00 level 3 85rpm
0:30 level 8
1:30 level 9
2:00 level 3 85rpm
0:30 level 8
1:30 level 9
2:00 level 3 85rpm
0:30 level 8
1:30 level 9
2:00 level 3 85rpm
0:30 level 8
1:30 level 9
2:00 level 3 85rpm
0:30 level 8
1:30 level 9
2:00 level 3 85rpm
0:30 level 8
1:30 level 9
8:00 level 3 85rpm
0:30 level 10
3:00 level 6 90rpm
1:00 level 7 90rpm
3:00 level 6 90rpm
1:00 level 7 90rpm
3:00 level 6 90rpm
1:00 level 7 90rpm
3:00 level 6 90rpm
1:00 level 7 90rpm
3:00 level 6 90rpm
1:00 level 7 90rpm
0:30 level 10
3:00 level 6 90rpm
1:00 level 7 90rpm
3:00 level 6 90rpm
1:00 level 7 90rpm
3:00 level 6 90rpm
1:00 level 7 90rpm
3:00 level 6 90rpm
1:00 level 7 90rpm
3:00 level 6 90rpm
1:00 level 7 90rpm
4:00 level 2`,

`Aspire
@ Build Me Up | Threshold | week 11
3:00 level 2
1:30 level 3
0:30 level 4
5:00 level 4 95rpm
2:00 level 5 100rpm
1:00 level 3 85rpm
2:00 level 6 105rpm
1:00 level 3
2:00 level 7 110rpm
1:00 level 3 85rpm
0:30 level 8 110rpm
1:00 level 3 85rpm
0:30 level 8 115rpm
4:00 level 3 85rpm
2:00 level 7 100rpm
2:00 level 6 85rpm
2:00 level 7 100rpm
2:00 level 6 85rpm
2:00 level 7 100rpm
2:00 level 6 85rpm
2:00 level 7 100rpm
2:00 level 6 85rpm
2:00 level 7 100rpm
2:00 level 6 85rpm
5:00 level 3 85rpm
1:30 level 7 100rpm
2:30 level 6 85rpm
1:30 level 7 100rpm
2:30 level 6 85rpm
1:30 level 7 100rpm
2:30 level 6 85rpm
1:30 level 7 100rpm
2:30 level 6 85rpm
1:30 level 7 100rpm
2:30 level 6 85rpm
5:00 level 3 85rpm
1:00 level 7 70rpm
3:00 level 6 90rpm
1:00 level 7 70rpm
3:00 level 6 90rpm
1:00 level 7 70rpm
3:00 level 6 90rpm
1:00 level 7 70rpm
3:00 level 6 90rpm
1:00 level 7 70rpm
3:00 level 6 90rpm
5:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:30 level 3
4:30 level 2`,

`Breakfast Returns
@ Build Me Up | Intervals | week 11
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
3:00 level 3 85rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
3:00 level 3 85rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
0:30 level 10 105rpm
0:30 level 4 90rpm
3:00 level 3 85rpm
1:30 level 3
4:30 level 2`,

`Ruckus
@ Build Me Up | Threshold | week 11
1:30 level 2
2:30 level 3
1:00 level 4
5:00 level 4 95rpm
3:00 level 5 100rpm
2:00 level 3 85rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
3:00 level 3
2:00 level 7 90rpm
1:00 level 5 70rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
2:00 level 7 90rpm
1:00 level 5 70rpm
1:00 level 4
0:30 level 3
1:30 level 2`,

`Tenacity
@ Build Me Up | Tempo | week 11
3:00 level 2
1:30 level 3
0:30 level 4
5:00 level 4 95rpm
2:00 level 5 100rpm
0:30 level 3 85rpm
2:00 level 6 105rpm
0:30 level 3 85rpm
2:00 level 7 110rpm
3:00 level 3 85rpm
5:00 level 6 90rpm
0:05 level 6 sprint
5:00 level 6 90rpm
0:05 level 6 sprint
5:00 level 6 90rpm
0:05 level 6 sprint
5:00 level 6 90rpm
0:05 level 6 sprint
5:00 level 6 90rpm
0:05 level 6 sprint
5:00 level 6 90rpm
0:05 level 6 sprint
6:00 level 3 85rpm
5:00 level 6 90rpm
0:05 level 6 sprint
5:00 level 6 90rpm
0:05 level 6 sprint
5:00 level 6 90rpm
0:05 level 6 sprint
5:00 level 6 90rpm
0:05 level 6 sprint
5:00 level 6 90rpm
0:05 level 6 sprint
5:00 level 6 90rpm
0:05 level 6 sprint
6:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
2:00 level 2 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
1:00 level 8 100rpm
1:00 level 3 85rpm
2:00 level 3
7:00 level 2`,

`Thew
@ Build Me Up | Intervals | week 11
4:30 level 2
2:30 level 3
2:30 level 4
0:30 level 5
0:30 level 7 95rpm
0:30 level 3 85rpm
0:30 level 7 105rpm
0:30 level 3 85rpm
0:30 level 8 115rpm
2:30 level 3 85rpm
0:30 level 9
0:30 level 10
1:00 level 3 85rpm
2:00 level 8 100rpm
3:00 level 4 85rpm
0:30 level 9
0:30 level 10
1:00 level 3 85rpm
2:00 level 8 100rpm
3:00 level 4 85rpm
0:30 level 9
0:30 level 10
1:00 level 3 85rpm
2:00 level 8 100rpm
3:00 level 4 85rpm
0:30 level 9
0:30 level 10
1:00 level 3 85rpm
2:00 level 8 100rpm
3:00 level 4 85rpm
0:30 level 9
0:30 level 10
1:00 level 3 85rpm
2:00 level 8 100rpm
3:00 level 4 85rpm
0:30 level 9
0:30 level 10
1:00 level 3 85rpm
2:00 level 8 100rpm
3:00 level 4 85rpm
0:30 level 4
0:30 level 3
2:00 level 2`,

`Alpha
@ Build Me Up | Technique | week 12
4:00 level 2 80rpm
4:00 level 3 90rpm
4:00 level 4 100rpm
4:00 level 5 110rpm
2:00 level 3 85rpm
3:00 level 7 100rpm
2:00 level 3 85rpm
1:00 level 8 110rpm
2:00 level 3 85rpm
0:30 level 9 110rpm
0:30 level 3 85rpm
0:30 level 9 110rpm
0:30 level 3 85rpm
0:30 level 3
1:30 level 2`,

`FTP Test
@ Build Me Up | Test | week 12
9:30 level 2
5:00 level 3
5:30 level 4
0:40 level 8
0:20 level 8 sprint
0:40 level 8
0:20 level 8 sprint
0:40 level 8
0:20 level 8 sprint
5:00 level 4
5:00 level 8
10:00 level 4
20:00 free
2:30 level 4
3:00 level 3
4:30 level 2`,

`Renewal
@ Build Me Up | Endurance | week 12
4:30 level 2
0:30 level 3
5:00 level 3 95rpm
1:00 level 4 100rpm
0:30 level 4
5:00 level 3 95rpm
1:00 level 4 100rpm
0:30 level 4
4:00 level 3 95rpm
1:00 level 4 100rpm
0:30 level 4
3:00 level 3 95rpm
1:00 level 4 100rpm
0:30 level 4
2:00 level 2`,
];
