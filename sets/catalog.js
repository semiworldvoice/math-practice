// catalog.js: the list of quests on the home page (also read by the daily-email script, so keep ONE entry per line).
// date: 'YYYY-MM-DD' unlocks on that day (local time); date: null = bonus, always open.
window.CATALOG = [
  { id: '2026-11-30-primes', date: '2026-11-30', title: '🔢 Day 1: Primes & Divisibility', info: 'Lesson + 10 problems · about 40 min' },
  { id: '2026-12-01-divisors', date: '2026-12-01', title: '🔢 Day 2: Divisors, GCD & LCM', info: 'Lesson + 8 problems · about 40 min' },
  { id: '2026-12-02-remainders', date: '2026-12-02', title: '🔁 Day 3: Remainders & Patterns', info: 'Lesson + 8 problems · about 40 min' },
  { id: '2026-12-03-units', date: '2026-12-03', title: '🔚 Day 4: Units Digits & Cycles', info: 'Lesson + 8 problems · about 40 min' },
  { id: '2026-12-04-boss1', date: '2026-12-04', title: '⚔️ Week 1 Boss Battle: Number Theory', info: '10 mixed problems · about 40 min' },
  { id: '2026-12-05-mock-2019', date: '2026-12-05', title: '🎖️ Real Test Day: 2019 AMC 8', info: 'Real AMC 8 · 25 questions · 40 min, test conditions' },
  { id: 'amc10-set1', date: null, title: '🧗 Bonus: AMC 10 Practice Set', info: '25 questions · 75 min · high-school level' }
];
