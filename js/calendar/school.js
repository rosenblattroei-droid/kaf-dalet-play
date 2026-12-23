// School holidays in Israel, 5787 (2026–27): state schools in the Jewish sector. Checked on 23 December 2026 against the
// lists in Mako, Israel Hayom and an education network's circular. Lag BaOmer is left out: the lists disagree about it.
// Add the next year here once the Ministry of Education publishes it.
export const SCHOOL = [
  ['schoolHanukkah', '2026-12-06', '2026-12-12'], ['schoolPurim', '2027-03-23', '2027-03-24'], ['schoolPesach', '2027-04-13', '2027-04-28'],
  ['schoolAtzmaut', '2027-05-12', '2027-05-12'], ['schoolShavuot', '2027-06-10', '2027-06-12'], ['summerSecondary', '2027-06-21', '2027-08-31'], ['summerPrimary', '2027-07-01', '2027-08-31'],
].map(([id, from, to]) => ({ id, kind: 'school', off: false, from, to }));
