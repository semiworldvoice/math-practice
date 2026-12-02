// catalog.js: the list of quests on the home page (also read by the daily-email script, so keep ONE entry per line).
// date: 'YYYY-MM-DD' = the planned day. Lessons are always open so he can explore ahead;
// entries with test: true (real AMC tests, the benchmark) stay locked until their day. date: null = bonus.
window.CATALOG = [
  { id: '2026-11-30-nt-intro', date: '2026-11-30', title: '📖 Unit 1 Intro: The World of Whole Numbers', info: 'Big-ideas lesson (9 cards) + 8 problems', focus: 'What number theory is: division with remainder, the rules of divisibility, primes as building blocks, the Fundamental Theorem of Arithmetic, Euclid\'s proof, and even/odd' },
  { id: '2026-12-01-primes', date: '2026-12-01', title: '🔢 Day 1: Primes & Divisibility', info: 'Lesson + 10 problems', focus: 'Turning the big ideas into tools: testing primes, factor trees, and WHY the divisibility rules for 2, 3, 4, 5, 8, 9, 11 work' },
  { id: '2026-12-02-fixit', date: '2026-12-02', title: '🔧 Fix-it: Factoring Without Guessing', info: 'Repair quest built from your Day 1 results: 4 short cards + 8 problems', focus: 'A method that never needs guessing: factoring big numbers like 2024 and 91, the rule for 11 (and why it works), and combining two rules for 6 and 12' },
  { id: '2026-12-02-divisors', date: '2026-12-03', title: '🔢 Day 2: Divisors, GCD & LCM', info: 'Lesson + 8 problems', focus: 'Reading a number\'s prime fingerprint: counting divisors, GCD as the overlap and LCM as the union' },
  { id: '2026-12-03-remainders', date: '2026-12-04', title: '🔁 Day 3: Remainders & Patterns', info: 'Lesson + 8 problems', focus: 'Modular (clock) arithmetic: calculating with remainders, cycles, and finding the 2026th thing in a pattern' },
  { id: '2026-12-04-units', date: '2026-12-06', title: '🔚 Day 4: Units Digits & Cycles', info: 'Lesson + 8 problems', focus: 'Units digits are remainders mod 10: why powers must cycle, and the 3-step method' },
  { id: '2026-12-05-mock-2019', date: '2026-12-05', title: '🎖️ Real Test Day: 2019 AMC 8', info: 'Real AMC 8 · 25 questions · 40 min, test conditions', focus: 'A real AMC 8 (2019) under test conditions: 40 minutes, answer every question', test: true },
  { id: '2026-12-06-boss1', date: '2026-12-07', title: '⚔️ Week 1 Boss Battle: Number Theory', info: '10 mixed problems', focus: 'Boss battle: mixed review of the whole number theory week, so name the skill first, then solve' },
  { id: 'amc10-set1', date: null, title: '🧗 Bonus: AMC 10 Practice Set', info: '25 questions · high-school level' }
];
