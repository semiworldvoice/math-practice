// Daily set (rescheduled 2026-11-29: Unit 1 intro inserted on Nov 30). Week 1 (Number Theory), Day 4: units digits & power cycles.
// Targets: diagnostic #5 (units digit of 7^2026: 4 wrong guesses, 13.7 minutes).
(function () {
const TOPIC = { NT: 'Number Theory' };

const lessonCards = [
{ title: '🗺 Big picture: units digits are remainders mod 10',
  html: `<p>The units (ones) digit of a number is exactly its <b>remainder when divided by 10</b>: 347 = 10 × 34 + <b>7</b>. So units-digit problems are just <b>yesterday's remainder arithmetic, with 10 as the divisor</b>.</p>
  <div class="why"><b>Why powers MUST repeat:</b> each power's last digit depends only on the previous last digit, and there are only 10 possible last digits (0 to 9). So the sequence of last digits has to come back to a digit it has seen before, and from then on it repeats forever.
  This "only so many boxes" reasoning is called the <b>pigeonhole idea</b>. It's why every power has a cycle, and why the 3-step method works for any base.</div>` },

{ title: '1. Why only the last digit matters',
  html: `<p>To find the units (ones) digit of a product, multiply just the units digits.</p>
  <div class="why"><b>Why:</b> 38 × 47 = (30 + 8)(40 + 7). Every part except 8 × 7 has a factor of 10, so it ends in 0 and can't change the last digit.
  Only 8 × 7 = 5<b>6</b> matters → 38 × 47 ends in <b>6</b>. (Check: 38 × 47 = 1786 ✓)</div>
  <div class="ex">23 × 47 × 89: 3 × 7 = 21 → keep 1; then 1 × 9 = 9 → ends in <b>9</b>.</div>`,
  check: { q: 'What is the units digit of 38 × 47?', c: ['4', '5', '6', '8', '1'], a: 2,
    hint: 'Multiply only the last digits: 8 × 7.', why: '8 × 7 = 56 → units digit 6.' } },

{ title: '2. Powers repeat in cycles',
  html: `<p>Each new power multiplies the last digit by the base, so the last digits <b>must</b> start repeating.</p>
  <div class="ex"><b>Powers of 2:</b> 2, 4, 8, 16, 32, 64, 128, 256… → last digits <b>2, 4, 8, 6</b>, 2, 4, 8, 6… (cycle length 4)<br>
  <b>Powers of 3:</b> 3, 9, 27, 81, 243… → <b>3, 9, 7, 1</b>, 3… (length 4)<br>
  <b>Powers of 7:</b> 7, 49, 343, 2401… → <b>7, 9, 3, 1</b>, 7… (length 4)</div>
  <div class="why"><b>No memorizing needed:</b> to find any cycle, keep multiplying <i>only the last digit</i>. For 7: 7 → 7×7 = 4<b>9</b> → 9×7 = 6<b>3</b> → 3×7 = 2<b>1</b> → 1×7 = <b>7</b>, back to the start.</div>`,
  check: { q: 'What is the units digit of 3³ (= 3 × 3 × 3)?', c: ['1', '3', '6', '7', '9'], a: 3,
    hint: 'The cycle of 3 is 3, 9, 7, 1. Which is 3rd?', why: '3³ = 27 → units digit 7.' } },

{ title: '3. The 3-step method (the diagnostic problem, solved in 1 minute)',
  html: `<div class="ex"><b>Units digit of 7<sup>2026</sup>:</b><br>
  <b>① Find the cycle:</b> 7, 9, 3, 1 (length 4).<br>
  <b>② Divide the exponent by the cycle length:</b> 2026 ÷ 4 = 506 remainder <b>2</b>.<br>
  <b>③ Use the remainder as the position:</b> remainder 2 → 2nd digit of the cycle → <b>9</b>.</div>
  <div class="why"><b>Why step ② works:</b> after every 4 powers the last digit returns to 7. 2026 = 4 × 506 + 2, so 506 full cycles bring us back to the start, then we go 2 more steps: 7, <b>9</b>.<br>
  This is yesterday's remainder lesson in action!</div>
  <p>On the diagnostic this took 14 minutes and 4 guesses. With this method it takes about 1 minute. ⚡</p>`,
  check: { q: 'What is the units digit of 2²⁰²⁶?', c: ['2', '4', '6', '8', '0'], a: 1,
    hint: 'Cycle of 2: 2, 4, 8, 6. Find 2026 ÷ 4\'s remainder.', why: '2026 = 4 × 506 + 2 → 2nd digit of 2, 4, 8, 6 → 4.' } },

{ title: '4. Remainder 0 means the END of the cycle',
  html: `<div class="ex"><b>Units digit of 3<sup>100</sup>:</b> cycle 3, 9, 7, 1. 100 ÷ 4 = 25 remainder <b>0</b>.<br>
  Remainder 0 → exactly 25 full cycles → we land on the <b>last</b> digit of the cycle → <b>1</b>.</div>
  <div class="why"><b>Check with small numbers:</b> 3⁴ = 81 ends in 1, and 4 ÷ 4 leaves remainder 0. So remainder 0 ↔ the 4th (last) position. ✓<br>
  When unsure, test a small exponent with the same remainder.</div>`,
  check: { q: 'What is the units digit of 3¹⁰⁰?', c: ['1', '3', '7', '9', '0'], a: 0,
    hint: '100 ÷ 4 leaves remainder 0. Remainder 0 → the last digit of the cycle 3, 9, 7, 1.', why: 'Remainder 0 → last in the cycle → 1.' } },

{ title: '5. Short cycles, and only the base\'s last digit matters',
  html: `<div class="ex"><b>Always the same:</b> bases ending in 0, 1, 5, 6 (6 × 6 = 36 → still 6).<br>
  <b>Length 2:</b> bases ending in 4 → 4, 6, 4, 6 (odd exponent → 4, even → 6). Ending in 9 → 9, 1 (odd → 9, even → 1).<br>
  <b>Length 4:</b> bases ending in 2, 3, 7, 8.</div>
  <div class="why"><b>Big bases:</b> 17<sup>17</sup> behaves exactly like 7<sup>17</sup>, and 2029<sup>5</sup> like 9<sup>5</sup>. Only the base's last digit matters (card 1!).</div>`,
  check: { q: 'What is the units digit of 19¹⁹?', c: ['1', '3', '7', '9', '0'], a: 3,
    hint: '19 ends in 9. The cycle of 9 is 9, 1. Is 19 odd or even?', why: '9 has the cycle 9, 1, and an odd exponent gives 9.' } },

{ title: '6. Bonus tricks and the AMC 8',
  html: `<div class="ex"><b>Factorials:</b> 5! = 120 ends in 0, and so does every later factorial (they all contain 2 × 5). So 1! + 2! + … + 50! ends like 1 + 2 + 6 + 24 = 33 → <b>3</b>.<br>
  <b>Pair 2s with 5s:</b> 2<sup>10</sup> × 5<sup>10</sup> = 10<sup>10</sup> ends in 0.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> units-digit questions are quick points: find the cycle, divide, done. <b>Never guess-cycle through the answer choices.</b> Writing the cycle takes 30 seconds.</div>`,
  check: { q: 'What is the units digit of 1! + 2! + 3! + … + 10!?', c: ['0', '1', '3', '4', '9'], a: 2,
    hint: 'From 5! on, every term ends in 0. Add only 1! + 2! + 3! + 4!.', why: '1 + 2 + 6 + 24 = 33 → units digit 3.' } }
];

const Q = [
{ t:'NT', skill:'NT.units', q:`What is the units digit of 23 × 47 × 89 ?`,
  c:['0','1','3','7','9'], a:4,
  h:[`Only the last digits matter: work with 3 × 7 × 9.`,
     `3 × 7 = 21 → keep the 1. Then 1 × 9 = ?`],
  steps:[
   `Keep only the units digits: 3, 7, 9.`,
   `3 × 7 = 21 → units digit 1.`,
   `1 × 9 = 9 → units digit <b>9</b>.`,
   `(The real product is 96,189. It ends in 9 ✓)` ] },

{ t:'NT', skill:'NT.units', q:`What is the units digit of 2<sup>10</sup> ?`,
  c:['0','2','4','6','8'], a:2,
  h:[`Write the cycle of 2: 2, 4, 8, 16 → 6, 32 → 2, … The cycle is 2, 4, 8, 6.`,
     `10 ÷ 4 = 2 remainder 2. Which digit is 2nd in the cycle?`],
  steps:[
   `Cycle of last digits for powers of 2: 2, 4, 8, 6 (length 4).`,
   `Divide the exponent by 4: 10 ÷ 4 = 2 remainder 2.`,
   `Remainder 2 → 2nd digit of the cycle → <b>4</b>.`,
   `Check: 2¹⁰ = 1024 ✓` ] },

{ t:'NT', skill:'NT.units', q:`What is the units digit of 3<sup>2025</sup> ?`,
  c:['1','3','5','7','9'], a:1,
  h:[`Write out the cycle: 3, 9, 27 → 7, 81 → 1, 243 → 3, …`,
     `The cycle 3, 9, 7, 1 has length 4. Find 2025 ÷ 4's remainder.`],
  steps:[
   `① Cycle for 3: 3, 9, 7, 1 (length 4).`,
   `② 2025 ÷ 4 = 506 remainder 1 (since 4 × 506 = 2024).`,
   `③ Remainder 1 → 1st digit → <b>3</b>.` ] },

{ t:'NT', skill:'NT.units', q:`What is the units digit of 4<sup>2027</sup> ?`,
  c:['0','2','4','6','8'], a:2,
  h:[`Powers of 4: 4, 16, 64, 256, … What are their last digits?`,
     `The cycle is 4, 6 (length 2): odd exponents end in 4, even exponents end in 6.`],
  steps:[
   `4¹ = 4, 4² = 16, 4³ = 64, 4⁴ = 256 → last digits 4, 6, 4, 6, …`,
   `The cycle 4, 6 has length 2.`,
   `2027 is odd → 1st digit of the cycle → <b>4</b>.` ] },

{ t:'NT', skill:'NT.units', q:`What is the units digit of 7<sup>4</sup> + 8<sup>4</sup> ?`,
  c:['1','3','5','7','9'], a:3,
  h:[`Find each units digit separately, then add them. Cycle of 7: 7, 9, 3, 1. Cycle of 8: 8, 4, 2, 6.`,
     `Exponent 4 → remainder 0 → the LAST digit of each cycle.`],
  steps:[
   `7⁴: cycle 7, 9, 3, 1. Exponent 4 = 4 × 1 remainder 0 → last in cycle → 1.`,
   `8⁴: cycle 8, 4, 2, 6. Remainder 0 → last in cycle → 6.`,
   `Add the units digits: 1 + 6 = 7 → units digit <b>7</b>.`,
   `Check: 7⁴ = 2401 and 8⁴ = 4096; 2401 + 4096 = 6497 ✓` ] },

{ t:'NT', skill:'NT.units', q:`What is the units digit of 1! + 2! + 3! + … + 50! ?  (n! = 1 × 2 × 3 × … × n)`,
  c:['0','1','2','3','4'], a:3,
  h:[`5! = 120 ends in 0. What about 6!, 7!, …? (They all contain 5! as a factor.)`,
     `Only 1! + 2! + 3! + 4! matter: 1 + 2 + 6 + 24.`],
  steps:[
   `5! = 120 ends in 0. Every later factorial is 5! times more numbers, so it ends in 0 too.`,
   `So only 1! + 2! + 3! + 4! affect the units digit.`,
   `1 + 2 + 6 + 24 = 33.`,
   `Units digit: <b>3</b>.` ] },

{ t:'NT', skill:'NT.units', q:`What is the units digit of 2<sup>2026</sup> × 5<sup>2025</sup> ?`,
  c:['0','2','4','5','8'], a:0,
  h:[`2 × 5 = 10. Can you pair up 2s with 5s?`,
     `2²⁰²⁶ × 5²⁰²⁵ = 2 × (2 × 5)²⁰²⁵ = 2 × 10²⁰²⁵.`],
  steps:[
   `Split off one 2: 2²⁰²⁶ = 2 × 2²⁰²⁵.`,
   `Pair the rest with the 5s: 2²⁰²⁵ × 5²⁰²⁵ = 10²⁰²⁵.`,
   `So the number is 2 × 10²⁰²⁵ = 2000…0 (a 2 followed by 2025 zeros).`,
   `Its units digit is <b>0</b>.`,
   `Another way: 2²⁰²⁶ ends in 4 (cycle 2, 4, 8, 6; 2026 leaves remainder 2) and 5²⁰²⁵ ends in 5. 4 × 5 = 20 → 0 ✓` ] },

{ t:'NT', skill:'NT.units', q:`What is the units digit of 17<sup>17</sup> ?`,
  c:['0','1','3','7','9'], a:3,
  h:[`Only the last digit of the base matters: 17 behaves like 7. Cycle of 7: 7, 9, 3, 1.`,
     `17 ÷ 4 = 4 remainder 1. Which digit is 1st in the cycle?`],
  steps:[
   `The base 17 ends in 7, so use the cycle for 7: 7, 9, 3, 1.`,
   `Divide the exponent by 4: 17 ÷ 4 = 4 remainder 1.`,
   `Remainder 1 → 1st digit → <b>7</b>.` ] }
];

// 📘 "Learn as you go" group (two-group design, on by default from 2026-12-04): each problem carries a short lesson box (teach).
const P2 = [
{ t:'NT', skill:'NT.units',
  teach:{ title:'Only the last digits matter', html:`<p>To get the units digit of a product, multiply <b>only the units digits</b>, and keep only the last digit each time.</p>
    <div class="ex">23 × 47 × 89: 3 × 7 = 21 → keep 1; 1 × 9 = 9 → ends in <b>9</b>.</div>` },
  q:`What is the units digit of 46 × 57 × 38 ?`,
  c:['2','4','6','8','0'], a:2,
  h:[`Work only with the last digits: 6, 7 and 8.`, `6 × 7 = 42 → keep 2. Then 2 × 8 = ?`],
  steps:[`Last digits: 6, 7, 8.`, `6 × 7 = 42 → keep 2.`, `2 × 8 = 16 → units digit <b>6</b>.`, `Check: 46 × 57 × 38 = 99,636 ✓`] },

{ t:'NT', skill:'NT.units',
  teach:{ title:'Sums work the same way', html:`<p>For a sum, add the units digits (and keep the last digit). For a product, multiply them.</p>
    <div class="ex">38 × 47 + 15: 8 × 7 = 56 → 6; then 6 + 5 = 11 → ends in <b>1</b>.</div>` },
  q:`What is the units digit of 123 × 456 + 789 ?`,
  c:['7','1','3','5','9'], a:0,
  h:[`First the product: 3 × 6. Then add the 9.`, `3 × 6 = 18 → 8. Then 8 + 9 = 17 → ?`],
  steps:[`123 × 456 ends like 3 × 6 = 18 → 8.`, `Add 789: 8 + 9 = 17 → units digit <b>7</b>.`, `Check: 56,088 + 789 = 56,877 ✓`] },

{ t:'NT', skill:'NT.units',
  teach:{ title:'Powers repeat in cycles', html:`<p>Keep multiplying <b>only the last digit</b> by the base until it comes back. That's the cycle.</p>
    <div class="ex">Powers of 2: 2, 4, 8, 16 → 6, 32 → 2, … The cycle is <b>2, 4, 8, 6</b> (length 4).</div>` },
  q:`The last digits of 8, 8², 8³, … repeat in a cycle. What is the units digit of 8<sup>5</sup> ?`,
  c:['2','8','4','6','0'], a:1,
  h:[`Find the cycle: 8, 8 × 8 = 64 → 4, 4 × 8 = 32 → 2, 2 × 8 = 16 → 6, …`, `The cycle 8, 4, 2, 6 has length 4. The 5th power starts the cycle again.`],
  steps:[`Cycle of 8: 8, 4, 2, 6 (then back to 8).`, `Powers 1–4 use one full cycle; power 5 is the 1st digit again.`, `Units digit: <b>8</b>. (Check: 8⁵ = 32,768 ✓)`] },

{ t:'NT', skill:'NT.units',
  teach:{ title:'The 3-step method for huge powers', html:`<p><b>① Find the cycle. ② Divide the exponent by the cycle length. ③ The remainder is the position.</b></p>
    <div class="ex">7<sup>2026</sup>: cycle 7, 9, 3, 1 (length 4). 2026 ÷ 4 = 506 remainder <b>2</b> → 2nd digit → <b>9</b>.</div>` },
  q:`What is the units digit of 3<sup>2030</sup> ?`,
  c:['1','3','9','7','5'], a:2,
  h:[`① The cycle of 3 is 3, 9, 7, 1.`, `② 2030 ÷ 4 = 507 remainder 2. ③ Take the 2nd digit.`],
  steps:[`① Cycle of 3: 3, 9, 7, 1 (length 4).`, `② 2030 = 4 × 507 + 2 → remainder 2.`, `③ 2nd digit of the cycle: <b>9</b>.`] },

{ t:'NT', skill:'NT.units',
  teach:{ title:'Remainder 0 means the LAST digit', html:`<p>If the exponent divides evenly by the cycle length, full cycles just finished, so use the <b>last</b> digit of the cycle.</p>
    <div class="ex">3<sup>100</sup>: cycle 3, 9, 7, 1. 100 ÷ 4 leaves <b>0</b> → last digit → <b>1</b>. (Check small: 3⁴ = 81 ✓)</div>` },
  q:`What is the units digit of 7<sup>2024</sup> ?`,
  c:['3','7','9','0','1'], a:4,
  h:[`The cycle of 7 is 7, 9, 3, 1. Find 2024 ÷ 4's remainder.`, `2024 ÷ 4 = 506 remainder 0. Remainder 0 → which digit?`],
  steps:[`Cycle of 7: 7, 9, 3, 1.`, `2024 = 4 × 506 → remainder 0.`, `Remainder 0 → the LAST digit of the cycle → <b>1</b>. (Check: 7⁴ = 2401 ends in 1 ✓)`] },

{ t:'NT', skill:'NT.units',
  teach:{ title:'Short cycles: 4 and 9', html:`<p>Bases ending in 4 go 4, 6, 4, 6, … and bases ending in 9 go <b>9, 1, 9, 1</b>, …: an <b>odd</b> exponent gives the first digit, an <b>even</b> one the second.</p>
    <div class="ex">4<sup>2027</sup>: 2027 is odd → <b>4</b>. 9<sup>10</sup>: 10 is even → <b>1</b>.</div>` },
  q:`What is the units digit of 9<sup>2027</sup> ?`,
  c:['1','9','3','7','0'], a:1,
  h:[`Powers of 9: 9, 81, 729, … The cycle is 9, 1.`, `Is 2027 odd or even?`],
  steps:[`Cycle of 9: 9, 1 (length 2).`, `2027 is odd → 1st digit of the cycle.`, `Units digit: <b>9</b>.`] },

{ t:'NT', skill:'NT.units',
  teach:{ title:'Big bases: only the base\'s last digit matters', html:`<p>A big base behaves like its last digit: 17<sup>17</sup> acts like 7<sup>17</sup>, and 2029<sup>5</sup> like 9<sup>5</sup>.</p>
    <div class="ex">17<sup>17</sup>: use 7's cycle 7, 9, 3, 1; 17 ÷ 4 leaves 1 → <b>7</b>.</div>` },
  q:`What is the units digit of 2022<sup>3</sup> ?`,
  c:['2','4','6','8','0'], a:3,
  h:[`2022 ends in 2, so it acts like 2³.`, `2³ = 8.`],
  steps:[`Only the base's last digit matters: 2022 acts like 2.`, `2³ = 8, so the units digit is <b>8</b>.`] },

{ t:'NT', skill:'NT.units',
  teach:{ title:'Factorials end in 0 from 5! on', html:`<p>5! = 120, and every later factorial contains 2 × 5 = 10, so they <b>all end in 0</b>. Only the small ones matter.</p>
    <div class="ex">1! + 2! + … + 50!: only 1 + 2 + 6 + 24 = 33 matters → ends in <b>3</b>.</div>` },
  q:`What is the units digit of 3! + 4! + 5! + 6! + … + 20! ?`,
  c:['4','6','3','9','0'], a:4,
  h:[`From 5! on, every term ends in 0. Which terms are left?`, `Only 3! + 4! = 6 + 24 matter.`],
  steps:[`5!, 6!, …, 20! all end in 0.`, `3! + 4! = 6 + 24 = 30.`, `Units digit: <b>0</b>.`] }
];
[0,2,2,4,3,5,5,4].forEach((r, i) => { Q[i].ref = r + 1; });   // which lesson card each problem uses

// Typed concept questions (one per lesson card, same order as lessonCards). He types first; then he sees the model answer.
const ASKS = [
 { q: 'Why must the last digits of powers repeat in a cycle?', model: 'Each last digit depends only on the previous last digit, and there are only 10 possible digits. So some digit must come back, and from then on the pattern repeats.' },
 { q: 'Why does only the last digit matter when you find the units digit of 38 × 47?', model: '38 × 47 = (30 + 8)(40 + 7). Every part except 8 × 7 is a multiple of 10, so it can\'t change the last digit.' },
 { q: 'Write the cycle of last digits for powers of 3 and explain how you found it.', model: '3, 9, 7, 1. Keep multiplying only the last digit by 3: 3, 9, 27 → 7, 21 → 1, then 3 again.' },
 { q: 'Explain the 3 steps for finding the units digit of 7²⁰²⁶.', model: '1) The cycle is 7, 9, 3, 1 (length 4). 2) 2026 ÷ 4 leaves remainder 2. 3) Take the 2nd digit of the cycle: 9.' },
 { q: 'If the exponent divided by 4 leaves remainder 0, which digit of the cycle do you use, and why?', model: 'The LAST digit of the cycle, because a whole number of full cycles has finished.' },
 { q: 'What is the units digit of any power of 6, and why?', model: 'Always 6, because 6 × 6 = 36 ends in 6 again, so the last digit never changes.' },
 { q: 'Why does every factorial from 5! onward end in 0?', model: 'From 5! on, every factorial contains both 2 and 5 as factors, and 2 × 5 = 10.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

registerSet({
  id: '2026-12-04-units', kind: 'practice', warmupFrom: '2026-12-03-remainders', limitMin: 40, color: '#2f8f6f',
  titleText: 'Day 4: Units Digits & Cycles', title: '🔚 Day 4: Units Digits &amp; Cycles',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Week 1 · Number Theory · Day 4. Goal: every units-digit problem in under 1 minute! ⚡</p>`,
  lessonCards, topics: TOPIC, questions: Q, practice2: P2, groups: true
});
})();
