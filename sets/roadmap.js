// roadmap.js: the whole plan to the AMC 8, shown on the home page (parent, 2026-12-21: "show all the upcoming courses").
// NOT read by the email script or the build scripts: a day only becomes a real quest when its set file is built and an entry
// with the same id is added to catalog.js. Entries with an id that is in the catalog show as ready; the rest show "being prepared".
// kind: 'lesson' | 'test' | 'review' | 'rest' | 'contest'
window.ROADMAP = [
  { unit: '🎲 Counting & Probability (fresh start)', items: [
    { day: '2026-12-21', kind: 'lesson', name: 'Probability, step by step', id: '2026-12-11-probability' },
    { day: '2026-12-22', kind: 'lesson', name: 'Counting choices: OR means add, AND means multiply', id: '2026-12-22-cp-counting' },
    { day: '2026-12-23', kind: 'lesson', name: 'Arrangements: when order matters', id: '2026-12-23-cp-arrangements' },
    { day: '2026-12-24', kind: 'lesson', name: 'Choosing groups: when order doesn\'t matter', id: '2026-12-24-cp-choosing' },
    { day: '2026-12-25', kind: 'rest', name: 'Holiday: rest day 🎄' },
    { day: '2026-12-26', kind: 'lesson', name: 'Casework and counting the opposite', id: '2026-12-26-cp-casework' },
    { day: '2026-12-27', kind: 'test', name: 'Real test: 2018 AMC 8 (with instant report; open early from Dec 23)', id: '2026-12-13-mock-2018' } ] },
  { unit: '📐 Geometry', items: [
    { day: '2026-12-28', kind: 'lesson', name: 'Angles and triangles' },
    { day: '2026-12-29', kind: 'lesson', name: 'Area and perimeter: cut, move, and add up' },
    { day: '2026-12-30', kind: 'lesson', name: 'The Pythagorean theorem and right triangles' },
    { day: '2026-12-31', kind: 'lesson', name: 'Circles' },
    { day: '2027-01-01', kind: 'rest', name: 'New Year: rest day 🎉' },
    { day: '2027-01-02', kind: 'lesson', name: '3D shapes: volume and surface area' },
    { day: '2027-01-03', kind: 'test', name: 'Real test: 2020 AMC 8' } ] },
  { unit: '➗ Arithmetic, Algebra & Logic', items: [
    { day: '2027-01-04', kind: 'lesson', name: 'Fractions, percents and ratios' },
    { day: '2027-01-05', kind: 'lesson', name: 'Rates: speed, work and time' },
    { day: '2027-01-06', kind: 'lesson', name: 'Mean, median and mode' },
    { day: '2027-01-07', kind: 'lesson', name: 'Equations and word problems' },
    { day: '2027-01-08', kind: 'lesson', name: 'Patterns and sequences' },
    { day: '2027-01-09', kind: 'lesson', name: 'Logic puzzles and clever computation' },
    { day: '2027-01-10', kind: 'test', name: 'Real test: 2022 AMC 8' } ] },
  { unit: '🏁 Final stretch: review and real tests', items: [
    { day: '2027-01-11', kind: 'review', name: 'Fix-it: your top 3 weak spots (built from your results)' },
    { day: '2027-01-12', kind: 'review', name: 'Mixed review: number theory' },
    { day: '2027-01-13', kind: 'review', name: 'Mixed review: counting and probability' },
    { day: '2027-01-14', kind: 'test', name: 'Real test: 2023 AMC 8' },
    { day: '2027-01-15', kind: 'review', name: 'Mixed review: geometry' },
    { day: '2027-01-16', kind: 'review', name: 'Test strategy: pacing, smart guessing, checking' },
    { day: '2027-01-17', kind: 'test', name: 'Real test: 2024 AMC 8' },
    { day: '2027-01-18', kind: 'review', name: 'Fix-it from the 2024 test' },
    { day: '2027-01-19', kind: 'review', name: 'Formula sheet and key ideas (light day)' },
    { day: '2027-01-20', kind: 'rest', name: 'Rest and easy warm-up: you\'re ready! 💪' },
    { day: '2027-01-21', kind: 'contest', name: 'The AMC 8 window opens (Jan 21–27). Good luck!' } ] }
];
