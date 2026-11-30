// catalog.js: the list of quests on the home page (also read by the daily-email script, so keep ONE entry per line).
// date: 'YYYY-MM-DD' unlocks on that day (local time); date: null = bonus, always open.
window.CATALOG = [
  { id: '2026-11-30-primes', date: '2026-11-30', title: '🔢 Day 1: Primes & Divisibility', info: 'Lesson + 10 problems · about 40 min', focus: 'Primes, prime factorization, and divisibility rules (2, 3, 4, 5, 8, 9, 11)' },
  { id: '2026-12-01-divisors', date: '2026-12-01', title: '🔢 Day 2: Divisors, GCD & LCM', info: 'Lesson + 8 problems · about 40 min', focus: 'Counting divisors without missing any, GCD and LCM, and which one a word problem wants' },
  { id: '2026-12-02-remainders', date: '2026-12-02', title: '🔁 Day 3: Remainders & Patterns', info: 'Lesson + 8 problems · about 40 min', focus: 'Remainders, calendar cycles, and finding the 2026th thing in a repeating pattern' },
  { id: '2026-12-03-units', date: '2026-12-03', title: '🔚 Day 4: Units Digits & Cycles', info: 'Lesson + 8 problems · about 40 min', focus: 'The units digit of huge powers, using the 3-step cycle method' },
  { id: '2026-12-04-boss1', date: '2026-12-04', title: '⚔️ Week 1 Boss Battle: Number Theory', info: '10 mixed problems · about 40 min', focus: 'Boss battle: mixed review of all four number theory skills from this week' },
  { id: '2026-12-05-mock-2019', date: '2026-12-05', title: '🎖️ Real Test Day: 2019 AMC 8', info: 'Real AMC 8 · 25 questions · 40 min, test conditions', focus: 'A real AMC 8 (2019) under test conditions: 40 minutes, answer every question' },
  { id: 'amc10-set1', date: null, title: '🧗 Bonus: AMC 10 Practice Set', info: '25 questions · 75 min · high-school level' }
];
