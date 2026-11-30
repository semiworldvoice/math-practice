// Daily set (rescheduled 2026-11-29: Unit 1 intro inserted on Nov 30). Week 1 boss battle: mixed Number Theory review (spaced repetition / retention check).
// Includes "sibling" problems of diagnostic misses: #5 (units digit of a power) -> Q4, Q7; #10 (counting divisors) -> Q3.
(function () {
const TOPIC = { NT: 'Number Theory' };

const lesson = `<div class="lecture">
<h2>⚔️ Boss Battle: Number Theory Week Review</h2>
<p>No new lesson today. This is a <b>review battle</b> with all four skills from this week, mixed up like on the real AMC 8.
For each problem, first ask yourself: <b>"Which skill is this?"</b> Then use that skill's method.</p>
<table>
<tr><th>If the problem asks…</th><th>It's this skill</th><th>Your move</th></tr>
<tr><td>"prime", "factor", "divisible by"</td><td>Primes / divisibility rules</td><td>Factor tree, digit-sum rules</td></tr>
<tr><td>"how many divisors", "largest group", "together again"</td><td>Divisors, GCD &amp; LCM</td><td>(a+1)(b+1), GCD = split, LCM = meet again</td></tr>
<tr><td>"remainder", "day of the week", "the 2026th…"</td><td>Remainders &amp; patterns</td><td>Divide by the cycle length, use the remainder</td></tr>
<tr><td>"units digit", "last digit"</td><td>Units digits &amp; cycles</td><td>Write the cycle, divide the exponent</td></tr>
</table>
<p>🎯 Goal: 7+ first-try solves, and <b>no guess-cycling</b> (earn the 🥷 No-Guess Ninja badge!).</p>
</div>`;

const Q = [
{ t:'NT', skill:'NT.primes', q:`What is the sum of the <b>different</b> prime factors of 210?`,
  c:['10','15','17','19','210'], a:2,
  h:[`Factor 210: 210 = 21 × 10.`,
     `21 = 3 × 7 and 10 = 2 × 5. Add the different primes.`],
  steps:[
   `210 = 21 × 10 = 3 × 7 × 2 × 5.`,
   `The different primes are 2, 3, 5, 7.`,
   `Sum: 2 + 3 + 5 + 7 = <b>17</b>.` ] },

{ t:'NT', skill:'NT.divrules', q:`Which of these numbers is divisible by 6?`,
  c:['1222','1234','1244','1254','1264'], a:3,
  h:[`Divisible by 6 means divisible by BOTH 2 and 3. They're all even, so check the rule for 3.`,
     `Rule for 3: the digit sum must be a multiple of 3. Find each digit sum.`],
  steps:[
   `6 = 2 × 3. All five numbers are even, so they pass the test for 2.`,
   `Test for 3 (digit sum): 1222 → 7 ✗, 1234 → 10 ✗, 1244 → 11 ✗, 1254 → 12 ✓, 1264 → 13 ✗.`,
   `The answer is <b>1254</b>. (Check: 1254 ÷ 6 = 209 ✓)` ] },

{ t:'NT', skill:'NT.divisors', q:`How many positive divisors does 200 have?`,
  c:['10','12','14','15','16'], a:1,
  h:[`Prime factorization first: 200 = 8 × 25.`,
     `200 = 2³ · 5². Add 1 to each exponent and multiply.`],
  steps:[
   `200 = 8 × 25 = 2³ · 5².`,
   `Exponents 3 and 2 → add 1 to each → 4 and 3.`,
   `4 × 3 = <b>12</b> divisors.`,
   `Check by pairs: 1·200, 2·100, 4·50, 5·40, 8·25, 10·20 → 6 pairs = 12 ✓` ] },

{ t:'NT', skill:'NT.units', q:`What is the units digit of 7<sup>2030</sup> ?`,
  c:['1','3','5','7','9'], a:4,
  h:[`Cycle of 7: 7, 9, 3, 1 (length 4).`,
     `2030 ÷ 4 = 507 remainder 2. Which digit is 2nd in the cycle?`],
  steps:[
   `① Cycle for 7: 7, 9, 3, 1.`,
   `② 2030 ÷ 4 = 507 remainder 2 (4 × 507 = 2028).`,
   `③ Remainder 2 → 2nd digit → <b>9</b>.`,
   `This is the same type of problem as diagnostic #5. Did it take under a minute this time? ⚡` ] },

{ t:'NT', skill:'NT.remainders', q:`Today is Saturday. What day of the week will it be 50 days from today?`,
  c:['Sunday','Monday','Tuesday','Friday','Saturday'], a:0,
  h:[`Days repeat every 7. Find 50 ÷ 7's remainder.`,
     `50 = 7 × 7 + 1. Move forward 1 day.`],
  steps:[
   `50 ÷ 7 = 7 remainder 1 (7 × 7 = 49).`,
   `7 full weeks bring us back to Saturday; then move 1 more day.`,
   `Saturday + 1 day = <b>Sunday</b>.` ] },

{ t:'NT', skill:'NT.divisors', q:`What is the smallest positive integer divisible by each of 1, 2, 3, 4, 5, and 6?`,
  c:['30','36','60','72','120'], a:2,
  h:[`You want the LCM of 1, 2, 3, 4, 5, 6.`,
     `Biggest powers needed: 2² (from 4), 3 (from 3 or 6), 5.`],
  steps:[
   `"Divisible by each" → least common multiple.`,
   `Prime powers needed: 2² (covers 2 and 4), 3 (covers 3; with 2 it covers 6), 5.`,
   `LCM = 4 × 3 × 5 = <b>60</b>.`,
   `⚠️ 30 fails because it isn't divisible by 4.` ] },

{ t:'NT', skill:'NT.units', q:`What is the units digit of 2<sup>100</sup> ?`,
  c:['0','2','4','6','8'], a:3,
  h:[`Cycle of 2: 2, 4, 8, 6.`,
     `100 ÷ 4 = 25 remainder 0. Remainder 0 means the LAST digit of the cycle.`],
  steps:[
   `Cycle for 2: 2, 4, 8, 6 (length 4).`,
   `100 ÷ 4 = 25 remainder 0.`,
   `Remainder 0 → the last digit of the cycle → <b>6</b>.`,
   `⚠️ Remainder 0 is NOT "position 0". It's the end of a full cycle.` ] },

{ t:'NT', skill:'NT.remainders', q:`What is the smallest whole number greater than 1 that leaves a remainder of 1 when divided by 3, by 4, and by 5?`,
  c:['31','41','59','61','121'], a:3,
  h:[`If N leaves remainder 1 each time, then N − 1 is divisible by 3, 4, and 5.`,
     `N − 1 = LCM(3, 4, 5) = 60.`],
  steps:[
   `Remainder 1 each time → N − 1 is a multiple of 3, 4, and 5.`,
   `Smallest such multiple (other than 0): LCM(3, 4, 5) = 60.`,
   `N = 60 + 1 = <b>61</b>.`,
   `⚠️ 59 is the answer to a different question ("1 LESS than a multiple"). Read carefully!` ] },

{ t:'NT', skill:'NT.divisors', q:`An 84 cm by 60 cm sheet of paper is cut into identical squares with no paper left over. What is the side length of the <b>largest</b> possible square, in cm?`,
  c:['4','6','12','24','30'], a:2,
  h:[`The square's side must divide both 84 and 60 evenly. Largest such number?`,
     `GCD(84, 60): 84 = 2² · 3 · 7 and 60 = 2² · 3 · 5.`],
  steps:[
   `The side must divide 84 (no leftover along one edge) and 60 (along the other).`,
   `Largest common divisor: GCD(84, 60).`,
   `84 = 2² · 3 · 7 and 60 = 2² · 3 · 5 → shared: 2² · 3 = <b>12</b>.`,
   `Check: 84 ÷ 12 = 7 and 60 ÷ 12 = 5, so the sheet makes a 7 × 5 grid of squares ✓` ] },

{ t:'NT', skill:'NT.divisors', q:`How many whole numbers from 1 to 30 have <b>exactly 3</b> positive divisors?`,
  c:['2','3','4','5','10'], a:1,
  h:[`Try 4: its divisors are 1, 2, 4. Try 9: 1, 3, 9. What kind of numbers are these?`,
     `Exactly 3 divisors ⇔ the square of a prime (p² has divisors 1, p, p²). List prime squares up to 30.`],
  steps:[
   `A number with exactly 3 divisors must be a perfect square (odd count), and its square root must be prime.`,
   `So n = p² with p prime: 2² = 4, 3² = 9, 5² = 25 (7² = 49 is too big).`,
   `That's <b>3</b> numbers.`,
   `⚠️ 16 = 4² has 5 divisors (1, 2, 4, 8, 16), because 4 isn't prime.` ] }
];

registerSet({
  id: '2026-12-06-boss1', kind: 'practice', limitMin: 40, color: '#b8452e',
  titleText: 'Week 1 Boss Battle: Number Theory', title: '⚔️ Week 1 Boss Battle: Number Theory',
  limitNote: 'Time to wrap up the battle.',
  intro: `<p class="big">10 mixed problems from this week. Name the skill first, then solve. Defeat the boss! 🐉</p>`,
  lesson, boss: { name: 'Number Dragon', icon: '🐉' }, topics: TOPIC, questions: Q
});
})();
