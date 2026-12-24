// The first training is real; the others are mock trainings, to be replaced by real ones.
// Format: see parseTraining in coach.js.
const TRAINING_TEXTS = [
`5 × 3 min at 90% HR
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

`Easy 15 min
3:00 level 2 sit
4:00 level 3 sit
1:00 level 4 stand
3:00 level 3 sit
1:00 level 4 stand
3:00 level 2 sit`,

`Intervals 20 min
# warm-up
4:00 level 3 sit
# 4 x (1 min hard standing, 2 min recovery seated)
1:00 level 6 stand
2:00 level 4 sit
1:00 level 6 stand
2:00 level 4 sit
1:00 level 6 stand
2:00 level 4 sit
1:00 level 6 stand
2:00 level 4 sit
# cool-down
4:00 level 2 sit`,

`Climb 25 min
4:00 level 3 sit
4:00 level 4 sit
3:00 level 5 sit
3:00 level 6 sit
2:00 level 7 stand
1:00 level 6 sit
2:00 level 8 stand
2:00 level 5 sit
4:00 level 2 sit`,
];
