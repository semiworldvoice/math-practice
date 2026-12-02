// Repair quest (2026-12-01) targeting the hardest Day 1 problem types (details are in the private progress notes, not here).
// Theme: factor big numbers with a method, not guesses; the rule for 11; combining two rules.
(function () {
const TOPIC = { NT: 'Number Theory' };

const lessonCards = [
{ title: '🔧 What we\'re fixing today (and why)',
  html: `<p>Yesterday's hardest problems had something in common: they needed you to <b>break a bigger number into primes</b> (2024, 91, 999) or to <b>combine two rules</b> (divisible by 6). When the answer wasn't obvious, it was tempting to guess between the choices.</p>
  <div class="why"><b>Today's goal:</b> learn a <b>method that always works</b>, so you never need to guess. A method is slower for 30 seconds and faster for the whole test, because it doesn't fail.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> "factor this number" hides inside problems about divisors, GCD, perfect squares and digit puzzles. Fixing this one skill helps many problems at once.</div>` },

{ title: '1. The factoring method: divide by the smallest prime, again and again',
  html: `<p>To break any number into primes, follow these steps:</p>
  <div class="ex"><b>① Try the primes in order: 2, 3, 5, 7, 11, 13, …</b> (use the quick rules: even, digit sum, ends in 0/5).<br>
  <b>② When one divides, write it down, and keep going with the quotient</b> (and try the same prime again!).<br>
  <b>③ Stop when what's left is 1, or a prime.</b> You know it's prime when no prime up to its square root divides it.</div>
  <div class="ex"><b>2024:</b> even → 2 × 1012 → 2 × 506 → 2 × 253. Now 253: not even, digit sum 10 (not 3), doesn't end in 0/5. Try 7: 7 × 36 = 252, no. Try 11: 11 × 23 = 253 ✓.<br>
  So <b>2024 = 2³ × 11 × 23</b>. Different primes: 2, 11, 23.</div>
  <div class="ex"><b>999:</b> digit sum 27 → 3 × 333 → 3 × 111 → 3 × 37. 37 is prime (not divisible by 2, 3, 5; and 7 × 7 = 49 &gt; 37). So <b>999 = 3³ × 37</b>.</div>
  <div class="why"><b>Why it never fails:</b> every number has a prime factorization (the Fundamental Theorem), and testing primes in order is guaranteed to find each one. No guessing needed.</div>`,
  check: { q: 'What is the sum of the different prime factors of 154?', c: ['18', '20', '22', '23', '25'], a: 1,
    hint: '154 is even: 154 = 2 × 77. Now keep going with 77.', why: '154 = 2 × 77 = 2 × 7 × 11, so the sum is 2 + 7 + 11 = 20.' } },

{ title: '2. Numbers that look prime but aren\'t (the 7s, 11s and 13s)',
  html: `<p>Numbers that pass the tests for 2, 3 and 5 can still hide a 7, 11 or 13. These fool almost everyone:</p>
  <table><tr><th>Looks prime</th><th>Really</th></tr>
  <tr><td>91</td><td>7 × 13</td></tr><tr><td>119</td><td>7 × 17</td></tr><tr><td>133</td><td>7 × 19</td></tr><tr><td>143</td><td>11 × 13</td></tr>
  <tr><td>187</td><td>11 × 17</td></tr><tr><td>209</td><td>11 × 19</td></tr><tr><td>221</td><td>13 × 17</td></tr><tr><td>253</td><td>11 × 23</td></tr></table>
  <div class="ex"><b>Quick test for 7: peel off a multiple of 7 you know.</b> 91 − 70 = 21, and 21 = 7 × 3, so 7 divides 91.<br>
  133 − 70 = 63 = 7 × 9, so 7 divides 133. This is the sum rule from the Unit 1 intro: (multiple of 7) + (multiple of 7) is a multiple of 7.</div>`,
  check: { q: 'Which of these numbers is NOT prime?', c: ['97', '101', '103', '107', '119'], a: 4,
    hint: 'Try peeling off 70 from each and see if a multiple of 7 is left.', why: '119 − 70 = 49 = 7 × 7, so 7 divides 119: 119 = 7 × 17.' } },

{ title: '3. The rule for 11, and why it works',
  html: `<div class="ex"><b>The rule:</b> start from the RIGHT and alternately add and subtract the digits. If you get 0 or a multiple of 11, the number is divisible by 11.<br>
  3542: 2 − 4 + 5 − 3 = <b>0</b> → divisible (3542 = 11 × 322). &nbsp; 1235: 5 − 3 + 2 − 1 = 3 → not divisible.</div>
  <div class="why"><b>Why it works:</b> 10 = 11 − 1, 100 = 99 + 1, 1000 = 1001 − 1, and 11 divides 11, 99 and 1001. So<br>
  3542 = 3 × 1000 + 5 × 100 + 4 × 10 + 2 = (multiples of 11) − 3 + 5 − 4 + 2.<br>
  The multiples of 11 don't matter (sum rule!), so only the alternating sum −3 + 5 − 4 + 2 = 0 decides.</div>
  <div class="ex"><b>Missing digit:</b> 7 ▢ 4 2 divisible by 11 → 2 − 4 + ▢ − 7 = ▢ − 9 must be 0, so ▢ = 9 (7942 = 11 × 722 ✓).</div>`,
  check: { q: 'Which number is divisible by 11?', c: ['3,215', '4,132', '5,184', '7,293', '8,142'], a: 3,
    hint: 'For each, compute (last digit) − (next) + (next) − (first).', why: '7293: 3 − 9 + 2 − 7 = −11, a multiple of 11. So 7293 = 11 × 663.' } },

{ title: '4. Combining rules: divisible by 6, 12 and 15',
  html: `<p>To test divisibility by <b>6</b>, check <b>2 AND 3</b>. For <b>12</b>, check <b>3 AND 4</b>. For <b>15</b>, check <b>3 AND 5</b>. (The two pieces must share no common factor.)</p>
  <div class="ex"><b>Method for a missing digit, one rule at a time:</b> 1 3 5 7 9 N divisible by 6.<br>
  ① Rule for 2: N is even → N could be 0, 2, 4, 6, 8.<br>
  ② Rule for 3: digit sum 25 + N must be a multiple of 3 → N could be 2, 5, 8.<br>
  ③ Keep only the digits on BOTH lists: N = 2 or 8.</div>
  <div class="why"><b>Why one rule isn't enough:</b> 8 is even but not divisible by 6; 9 has digit sum 9 but is odd. Divisible by 6 means it passes both, because 6 = 2 × 3.</div>`,
  check: { q: 'The three-digit number 4 8 N is divisible by 6. What is the sum of all possible digits N?', c: ['0', '6', '9', '12', '18'], a: 1,
    hint: 'Step 1: N even. Step 2: 4 + 8 + N = 12 + N must be a multiple of 3. Keep digits on both lists.', why: 'Even: 0, 2, 4, 6, 8. Multiple of 3: 0, 3, 6, 9. Both: 0 and 6, so the sum is 6.' } }
];

const ASKS = [
 { q: 'Which kind of problem gave you the most trouble yesterday, and what will you do differently?', model: 'Factoring bigger numbers like 2024 or 91. Instead of guessing answer choices, I will divide by 2, 3, 5, 7, 11, 13 in order until only primes are left.' },
 { q: 'Describe the method for factoring a big number step by step, so you never have to guess.', model: 'Divide by the smallest prime that works (2, then 3, 5, 7, 11 …). Write it down and keep going with the quotient, trying the same prime again. Stop when what is left is 1 or a prime.' },
 { q: 'Why does 91 look prime but isn\'t? How could you catch it?', model: '91 = 7 × 13. It isn\'t divisible by 2, 3 or 5, so it looks prime, but you must keep testing 7: 91 − 70 = 21, which is a multiple of 7. Test every prime up to √91, which is about 9.5.' },
 { q: 'How do you use the rule for 11? Try it on 3,542 and say what you get.', model: 'Starting from the right, alternately add and subtract the digits: 2 − 4 + 5 − 3 = 0. Zero (or a multiple of 11) means 3542 is divisible by 11.' },
 { q: 'Why must a number pass BOTH the 2-test and the 3-test to be divisible by 6?', model: '6 = 2 × 3, and 2 and 3 share no factor, so being divisible by both means 6 divides it. Passing only one is not enough: 8 is even but is not divisible by 6.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

const Q = [
{ t:'NT', skill:'NT.primes', ref:1, q:`What is the sum of the <b>different</b> prime factors of 1001?`,
  c:['21','24','28','31','35'], a:3,
  h:[`Use the method: 1001 is odd, digit sum 2 (not 3), doesn't end in 0/5. Keep trying 7, 11, 13…`,
     `1001 − 700 = 301 and 301 − 280 = 21, so 7 divides 1001: 1001 = 7 × 143. Now factor 143.`],
  steps:[
   `Not divisible by 2, 3 or 5. Try 7: 1001 = 7 × 143 ✓.`,
   `Now factor 143: not 7 (7 × 20 = 140, remainder 3). Try 11: 11 × 13 = 143 ✓.`,
   `So 1001 = 7 × 11 × 13. Different primes: 7, 11, 13.`,
   `Sum: 7 + 11 + 13 = <b>31</b>.` ] },

{ t:'NT', skill:'NT.primes', ref:1, q:`What is the largest prime factor of 2022?`,
  c:['3','101','337','674','1011'], a:2,
  h:[`2022 is even. Divide by 2 first, then keep going with the quotient.`,
     `2022 = 2 × 1011, and 1011 has digit sum 3, so 1011 = 3 × 337. Is 337 prime? Test primes up to √337 (about 18).`],
  steps:[
   `2022 = 2 × 1011.`,
   `1011: digit sum 1 + 0 + 1 + 1 = 3, so 1011 = 3 × 337.`,
   `337: not divisible by 2, 3 (digit sum 13), 5, 7 (7 × 48 = 336), 11 (11 × 30 = 330, remainder 7), 13 (13 × 25 = 325, remainder 12), or 17 (17 × 19 = 323, remainder 14). And 19 × 19 = 361 > 337, so 337 is prime.`,
   `2022 = 2 × 3 × 337. The largest prime factor is <b>337</b>.`,
   `⚠️ 674 and 1011 are factors, but not prime.` ] },

{ t:'NT', skill:'NT.primes', ref:2, q:`The product of two prime numbers is 143. What is their sum?`,
  c:['22','24','26','28','144'], a:1,
  h:[`143 isn't divisible by 2, 3, 5 or 7. Keep going: try 11.`,
     `Rule for 11 on 143: 3 − 4 + 1 = 0, so 11 divides it.`],
  steps:[
   `Test small primes: 143 is odd, digit sum 8, doesn't end in 0/5, and 143 − 140 = 3 (not divisible by 7).`,
   `Try 11: 3 − 4 + 1 = 0, so 11 divides 143: 143 = 11 × 13.`,
   `Both are prime. Sum: 11 + 13 = <b>24</b>.`,
   `⚠️ 144 = 1 + 143, but 1 is not prime.` ] },

{ t:'NT', skill:'NT.primes', ref:2, q:`Which of these numbers is prime?`,
  c:['133','143','147','149','153'], a:3,
  h:[`Check each for 3 (digit sum), 7 (peel off 70 or 140) and 11 (alternating sum).`,
     `133 − 70 = 63 (7 divides it). 143: 11 × 13. 147: digit sum 12. 153: digit sum 9. What's left?`],
  steps:[
   `133 = 7 × 19 (133 − 70 = 63 = 7 × 9).`,
   `143 = 11 × 13. 147 = 3 × 49 (digit sum 12). 153 = 9 × 17 (digit sum 9).`,
   `149: not divisible by 2, 3, 5, 7 (149 − 140 = 9) or 11 (9 − 4 + 1 = 6). √149 is about 12.2, so we're done.`,
   `<b>149</b> is prime.` ] },

{ t:'NT', skill:'NT.divrules', ref:3, q:`Which of these numbers is divisible by 11?`,
  c:['3,510','3,519','3,529','3,509','3,607'], a:3,
  h:[`Use the rule for 11: from the right, alternately add and subtract the digits.`,
     `For 3,509: 9 − 0 + 5 − 3 = ?`],
  steps:[
   `3510: 0 − 1 + 5 − 3 = 1 ✗. 3519: 9 − 1 + 5 − 3 = 10 ✗. 3529: 9 − 2 + 5 − 3 = 9 ✗.`,
   `3509: 9 − 0 + 5 − 3 = 11 ✓ (a multiple of 11).`,
   `3607: 7 − 0 + 6 − 3 = 10 ✗.`,
   `Answer: <b>3,509</b> = 11 × 319 ✓` ] },

{ t:'NT', skill:'NT.divrules', ref:3, q:`The four-digit number 7 ▢ 4 2 is divisible by 11. What digit goes in the box?`,
  c:['3','5','7','8','9'], a:4,
  h:[`From the right: 2 − 4 + ▢ − 7. This must be 0 or a multiple of 11.`,
     `2 − 4 + ▢ − 7 = ▢ − 9. Which digit makes that 0?`],
  steps:[
   `Alternating sum from the right: 2 − 4 + ▢ − 7 = ▢ − 9.`,
   `For divisibility by 11, ▢ − 9 must be 0 (or ±11, which no digit can make).`,
   `So ▢ = <b>9</b>.`,
   `Check: 7942 = 11 × 722 ✓` ] },

{ t:'NT', skill:'NT.divrules', ref:4, q:`The four-digit number 3 2 7 <i>N</i> is divisible by 12. What is the digit <i>N</i>?`,
  c:['0','2','4','6','8'], a:3,
  h:[`12 = 3 × 4. Use one rule at a time. Rule for 4: the last two digits, 7N, must be a multiple of 4.`,
     `Multiples of 4 in the 70s: 72 and 76. Now the rule for 3: 3 + 2 + 7 + N = 12 + N must be a multiple of 3.`],
  steps:[
   `12 = 3 × 4 (no common factor), so check 4 and 3.`,
   `Rule for 4: last two digits 7N must be divisible by 4 → 72 or 76 → N = 2 or 6.`,
   `Rule for 3: digit sum 12 + N must be a multiple of 3 → N = 0, 3, 6 or 9.`,
   `On both lists: N = <b>6</b>. Check: 3276 = 12 × 273 ✓` ] },

{ t:'NT', skill:'NT.divrules', ref:4, q:`How many two-digit numbers have digit sum 9 <b>and</b> are divisible by 6?`,
  c:['3','4','5','6','9'], a:2,
  h:[`List the two-digit numbers with digit sum 9: 18, 27, 36, …, 90.`,
     `Digit sum 9 already passes the rule for 3. For 6 they also need to be even.`],
  steps:[
   `Digit sum 9: 18, 27, 36, 45, 54, 63, 72, 81, 90.`,
   `All of them pass the rule for 3 (digit sum 9).`,
   `For divisibility by 6 they must also be even: 18, 36, 54, 72, 90.`,
   `That's <b>5</b> numbers.` ] }
];

registerSet({
  id: '2026-12-02-fixit', kind: 'practice', warmupFrom: '2026-12-01-primes', limitMin: 40, color: '#b8452e',
  titleText: 'Fix-it: Factoring Without Guessing', title: '🔧 Fix-it: Factoring Without Guessing',
  intro: `<p class="big">A repair quest built from <b>your</b> Day 1 results. We'll fix the exact things that were hard: finding hidden factors in big numbers, the rule for 11, and combining two rules. Learn the method once, and stop guessing for good! 🛠️</p>`,
  lessonCards, topics: TOPIC, questions: Q
});
})();
