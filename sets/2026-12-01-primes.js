// Daily set (rescheduled 2026-11-29: Unit 1 intro inserted on Nov 30). Week 1 (Number Theory), Day 1: primes, prime factorization, divisibility rules.
(function () {
const TOPIC = { PR: 'Primes', PF: 'Prime factorization', DV: 'Divisibility rules' };

const Q = [
{ t:'PR', q:`Which of these numbers is <b>prime</b>?`,
  c:['51','57','87','91','97'], a:4,
  h:[`A prime has exactly two divisors: 1 and itself. Try dividing each number by small primes: 2, 3, 5, 7.`,
     `Divisibility by 3: add the digits. 5 + 1 = 6, 5 + 7 = 12, 8 + 7 = 15 are all multiples of 3. And 91 = 7 × ?`],
  steps:[
   `51: digits add to 5 + 1 = 6, a multiple of 3. So 51 = 3 × 17, not prime.`,
   `57: digits add to 5 + 7 = 12, a multiple of 3. So 57 = 3 × 19, not prime.`,
   `87: digits add to 8 + 7 = 15, a multiple of 3. So 87 = 3 × 29, not prime.`,
   `91 = 7 × 13, not prime. (This one fools a lot of people!)`,
   `97: not divisible by 2, 3, 5, or 7. Since 10 × 10 = 100 > 97, we only need to test primes up to 9. So 97 is <b>prime</b>.` ] },

{ t:'PF', q:`What is the <b>prime factorization</b> of 360?`,
  c:['2³ · 3² · 5','2² · 3² · 10','2³ · 3 · 15','2² · 3³ · 5','2⁴ · 3 · 5'], a:0,
  h:[`A prime factorization uses <b>only prime numbers</b>. Build a factor tree: 360 = 36 × 10.`,
     `36 = 2 × 2 × 3 × 3 and 10 = 2 × 5. Now count how many 2s, 3s and 5s there are.`],
  steps:[
   `Split 360 into easy pieces: 360 = 36 × 10.`,
   `Break each piece into primes: 36 = 2 × 2 × 3 × 3 and 10 = 2 × 5.`,
   `All together: 2 × 2 × 2 × 3 × 3 × 5. That's three 2s, two 3s, one 5.`,
   `Written with exponents: <b>2³ · 3² · 5</b>. (Check: 8 × 9 × 5 = 360 ✓)`,
   `⚠️ Trap: (B) and (C) also equal 360, but 10 and 15 are not prime, so they aren't <i>prime</i> factorizations.` ] },

{ t:'DV', q:`The four-digit number 5 2 ▢ 4 is divisible by 9. What digit goes in the box?`,
  c:['1','3','5','7','9'], a:3,
  h:[`Rule for 9: a number is divisible by 9 exactly when the sum of its digits is divisible by 9.`,
     `The digits you know add up to 5 + 2 + 4 = 11. What digit brings the total to a multiple of 9?`],
  steps:[
   `Rule: a number is divisible by 9 when its digit sum is divisible by 9.`,
   `Known digits: 5 + 2 + 4 = 11.`,
   `The next multiple of 9 after 11 is 18, so the box must be 18 − 11 = 7. (The one after that, 27, would need 16, which isn't a digit.)`,
   `The answer is <b>7</b>. Check: 5274 ÷ 9 = 586 ✓` ] },

{ t:'DV', q:`How many of these numbers are divisible by 4?<br>1,234 &nbsp;&nbsp; 5,716 &nbsp;&nbsp; 30,018 &nbsp;&nbsp; 77,772 &nbsp;&nbsp; 123,456`,
  c:['1','2','3','4','5'], a:2,
  h:[`Rule for 4: look only at the <b>last two digits</b>. If they form a number divisible by 4, the whole number is.`,
     `The last two digits are 34, 16, 18, 72, 56. Which of these are multiples of 4?`],
  steps:[
   `Rule: a number is divisible by 4 when its last two digits form a multiple of 4. (100 is a multiple of 4, so the rest of the number doesn't matter.)`,
   `1,234 → 34. 34 ÷ 4 = 8.5 ✗`,
   `5,716 → 16 = 4 × 4 ✓. 30,018 → 18 ✗.`,
   `77,772 → 72 = 4 × 18 ✓. 123,456 → 56 = 4 × 14 ✓.`,
   `That's 3 numbers: <b>3</b>.` ] },

{ t:'PF', q:`What is the sum of the <b>different</b> prime factors of 2024?`,
  c:['13','23','26','34','36'], a:4,
  h:[`2024 is even, so keep dividing by 2 until you can't: 2024 → 1012 → 506 → 253.`,
     `Now factor 253. Try 11: 11 × 23 = 253.`],
  steps:[
   `Divide by 2 while you can: 2024 = 2 × 1012 = 2 × 2 × 506 = 2 × 2 × 2 × 253.`,
   `253 is odd. Test 3 (2 + 5 + 3 = 10, no), 5 (no), 7 (7 × 36 = 252, no), 11: 11 × 23 = 253 ✓.`,
   `So 2024 = 2³ × 11 × 23.`,
   `The different prime factors are 2, 11, 23. Their sum: 2 + 11 + 23 = <b>36</b>.`,
   `⚠️ "Different" means count 2 only once, even though it appears three times.` ] },

{ t:'DV', q:`Which of these numbers is divisible by 11?`,
  c:['1235','2465','3542','4613','5728'], a:2,
  h:[`Rule for 11: alternately subtract and add the digits from left to right. If the result is a multiple of 11 (including 0), the number is divisible by 11.`,
     `Example: for 3542, compute 3 − 5 + 4 − 2.`],
  steps:[
   `Rule: alternate − and + between the digits. If the result is 0 or a multiple of 11, the number is divisible by 11.`,
   `1235: 1 − 2 + 3 − 5 = −3 ✗. 2465: 2 − 4 + 6 − 5 = −1 ✗.`,
   `3542: 3 − 5 + 4 − 2 = 0 ✓`,
   `4613: 4 − 6 + 1 − 3 = −4 ✗. 5728: 5 − 7 + 2 − 8 = −8 ✗.`,
   `The answer is <b>3542</b>. Check: 11 × 322 = 3542 ✓` ] },

{ t:'PR', q:`How many prime numbers are between 40 and 60?`,
  c:['4','5','6','7','8'], a:1,
  h:[`Skip the even numbers and the ones ending in 5. Then test what's left for 3 and 7.`,
     `The candidates are 41, 43, 47, 49, 51, 53, 57, 59. Which ones are divisible by 3 or 7?`],
  steps:[
   `Even numbers and numbers ending in 5 aren't prime here. Candidates: 41, 43, 47, 49, 51, 53, 57, 59.`,
   `49 = 7 × 7 ✗. 51 = 3 × 17 ✗ (digits add to 6). 57 = 3 × 19 ✗ (digits add to 12).`,
   `The rest, 41, 43, 47, 53, 59, aren't divisible by 2, 3, 5, or 7. Since 8 × 8 = 64 > 60, that's enough testing.`,
   `There are <b>5</b> primes.` ] },

{ t:'PR', q:`The product of two prime numbers is 91. What is their sum?`,
  c:['20','22','24','26','92'], a:0,
  h:[`Find two primes that multiply to 91. Try dividing 91 by 2, 3, 5, 7, …`,
     `91 ÷ 7 = 13.`],
  steps:[
   `Test small primes: 91 is odd (not 2), digit sum 10 (not 3), doesn't end in 0 or 5 (not 5).`,
   `Try 7: 91 ÷ 7 = 13. Both 7 and 13 are prime ✓`,
   `Sum: 7 + 13 = <b>20</b>.`,
   `⚠️ Trap: 92 = 1 + 91, but 1 is <b>not</b> a prime number, and 91 isn't prime either.` ] },

{ t:'DV', q:`The six-digit number 1 3 5 7 9 <i>N</i> is divisible by 6. What is the sum of all possible values of the digit <i>N</i>?`,
  c:['8','10','12','15','18'], a:1,
  h:[`Divisible by 6 means divisible by <b>both</b> 2 and 3.`,
     `For 2: N must be even. For 3: the digit sum 1 + 3 + 5 + 7 + 9 + N = 25 + N must be a multiple of 3.`],
  steps:[
   `6 = 2 × 3, so the number must pass both tests.`,
   `Test for 2: the last digit N must be even: 0, 2, 4, 6, or 8.`,
   `Test for 3: the digit sum is 1 + 3 + 5 + 7 + 9 + N = 25 + N, which must be a multiple of 3. So 25 + N = 27, 30, or 33, giving N = 2, 5, or 8.`,
   `N must pass both tests: even AND in {2, 5, 8}, so N = 2 or N = 8.`,
   `Sum: 2 + 8 = <b>10</b>.` ] },

{ t:'PF', q:`What is the largest prime factor of 999?`,
  c:['3','9','27','37','111'], a:3,
  h:[`999 has digit sum 27, so it's divisible by 9. Find 999 ÷ 9.`,
     `999 = 9 × 111. Now factor 111. Its digit sum is 3.`],
  steps:[
   `Digit sum of 999 is 27, so 999 is divisible by 9: 999 = 9 × 111.`,
   `111 has digit sum 3, so 111 = 3 × 37.`,
   `So 999 = 3 × 3 × 3 × 37 = 3³ × 37.`,
   `Is 37 prime? It's not divisible by 2, 3, or 5, and 7 × 7 = 49 > 37. Yes!`,
   `The largest prime factor is <b>37</b>. (9, 27, 111 aren't prime, so they can't be the answer.)` ] }
];

const lessonCards = [
{ title: '🗺 Big picture: from theory to fast tools',
  html: `<p>Yesterday you learned the big ideas: <b>divisibility and its rules</b>, <b>primes as atoms</b>, and the <b>Fundamental Theorem</b> (every number has a unique prime fingerprint).</p>
  <p>Today you'll turn those ideas into <b>fast tools</b>: testing whether a number is prime, building factor trees, and the divisibility rules for 2, 3, 4, 5, 8, 9 and 11.</p>
  <div class="why"><b>The key insight:</b> every divisibility rule today is <b>Rule 1 from yesterday</b> (sums of multiples are multiples) in disguise. For example, the rule for 4 works because 100 is a multiple of 4,
  and the rule for 9 works because 10 = 9 + 1, 100 = 99 + 1, and so on. Watch for the <b>Why it works</b> box on each card. Understanding the why means you can rebuild any rule you forget.</div>` },

{ title: '1. Divisors and multiples: the basic language',
  html: `<p>Number theory is the study of whole numbers and how they split into pieces. Two words come up all the time:</p>
  <div class="ex"><b>3 is a divisor (factor) of 12</b> because 12 = 3 × 4 with nothing left over.<br>
  <b>12 is a multiple of 3</b> for the same reason. It's the same fact, said from the other side.</div>
  <p>Divisors of a number are <b>small</b> (at most the number itself). Multiples are <b>big</b> (at least the number itself), and there are infinitely many.</p>
  <div class="why"><b>💡 Memory trick:</b> a divisor <i>divides into</i> the number; a multiple is what you get when you <i>multiply</i> the number.</div>`,
  check: { q: 'Which of these is a divisor of 30?', c: ['4', '6', '8', '9', '60'], a: 1,
    hint: 'A divisor goes into 30 evenly. Try dividing 30 by each choice.', why: '30 = 6 × 5 with no remainder. (60 is a multiple of 30, not a divisor.)' } },

{ title: '2. Primes and composites',
  html: `<p>A <b>prime number</b> has <b>exactly two</b> divisors: 1 and itself. Examples: 2, 3, 5, 7, 11, 13.</p>
  <p>A <b>composite number</b> has more than two divisors. For example, 12 has divisors 1, 2, 3, 4, 6, 12.</p>
  <div class="why"><b>⚠️ Two facts that trip people up:</b><br>• <b>1 is NOT prime</b>: it has only ONE divisor.<br>• <b>2 is the only even prime</b>: every other even number is divisible by 2.</div>
  <div class="ex"><b>Memorize the primes under 50</b> (they show up constantly on the AMC 8):<br>2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47</div>`,
  check: { q: 'Which of these is NOT prime?', c: ['31', '37', '41', '51', '53'], a: 3,
    hint: 'Try the digit-sum test for 3 on each number.', why: '51 = 3 × 17. Its digits add to 5 + 1 = 6, a multiple of 3.' } },

{ title: '3. How to test whether a number is prime (the √n rule)',
  html: `<p>To check whether n is prime, try dividing by primes 2, 3, 5, 7, … But when can you <b>stop</b>?</p>
  <div class="why"><b>Why you can stop at √n:</b> divisors come in pairs that multiply to n, like 3 × 31 = 93. In every pair, one number is at most √n.
  So if nothing up to √n divides n, nothing bigger can either: it would need a small partner, and we already checked all the small ones.</div>
  <div class="ex"><b>Is 97 prime?</b> √97 is a bit less than 10 (10 × 10 = 100). Test the primes below 10: 2 (odd), 3 (9 + 7 = 16, no), 5 (doesn't end in 0 or 5), 7 (7 × 13 = 91, 7 × 14 = 98, no). → <b>97 is prime</b>.<br>
  <b>Is 91 prime?</b> 91 = 7 × 13 → <b>not prime</b>. 91 looks prime, and that fools a lot of people!</div>`,
  check: { q: 'To check whether 113 is prime, what is the LARGEST prime you need to try dividing by?', c: ['5', '7', '10', '11', '13'], a: 1,
    hint: '10 × 10 = 100 and 11 × 11 = 121. So √113 is between 10 and 11. Which primes are below that?', why: '√113 ≈ 10.6, so you only test 2, 3, 5, 7. None divide 113, so 113 is prime.' } },

{ title: '4. Prime factorization: breaking a number into primes',
  html: `<p>Every whole number bigger than 1 can be written as a product of primes in <b>exactly one way</b> (apart from order). That's its <b>prime factorization</b>, like the number's DNA.</p>
  <div class="ex"><b>Factor tree for 360:</b><br>360 → 36 × 10<br>36 → 6 × 6 → (2 × 3) × (2 × 3)<br>10 → 2 × 5<br>
  All the primes: 2, 2, 2, 3, 3, 5 → <b>360 = 2³ · 3² · 5</b>. Start the tree any way you like and you'll always end with the same primes.</div>
  <div class="amc"><b>🧭 Why this matters for the AMC 8:</b> prime factorization unlocks counting divisors, GCD and LCM, perfect squares, and "different prime factors" questions. It's the #1 tool in number theory.</div>`,
  check: { q: 'What is the prime factorization of 84?', c: ['2 · 42', '4 · 21', '2² · 3 · 7', '2 · 3 · 14', '2³ · 7'], a: 2,
    hint: 'Keep splitting until every piece is prime. 42, 4, 21 and 14 are not prime.', why: '84 = 4 × 21 = 2 · 2 · 3 · 7 = 2² · 3 · 7. Check: 4 × 3 × 7 = 84 ✓' } },

{ title: '5. Divisibility rules for 2, 5, 10, 4 and 8: look at the end',
  html: `<p><b>2:</b> last digit even. <b>5:</b> last digit 0 or 5. <b>10:</b> last digit 0.</p>
  <p><b>4:</b> look at the <b>last two digits</b>. <b>8:</b> look at the <b>last three digits</b>.</p>
  <div class="why"><b>Why it works:</b> 5,716 = 5,700 + 16. Since 100 is divisible by 4, so is 5,700 (and any number of hundreds).
  So only the leftover 16 decides: 16 ÷ 4 = 4 ✓, which means 5,716 is divisible by 4. For 8, the same idea works with 1000 (1000 = 8 × 125).</div>
  <div class="ex">Is 3,416 divisible by 8? Last three digits: 416 = 8 × 52 ✓ → yes.</div>`,
  check: { q: 'Which number is divisible by 8?', c: ['5,124', '3,416', '7,812', '2,204', '9,330'], a: 1,
    hint: 'Check only the last three digits of each: 124, 416, 812, 204, 330.', why: '416 = 8 × 52, so 3,416 is divisible by 8. The others leave remainders.' } },

{ title: '6. Divisibility rules for 3 and 9: add the digits',
  html: `<p><b>3:</b> a number is divisible by 3 when its <b>digit sum</b> is. <b>9:</b> divisible by 9 when its digit sum is.</p>
  <div class="why"><b>Why it works:</b> 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1. So<br>
  5274 = 5·1000 + 2·100 + 7·10 + 4 = (5·999 + 2·99 + 7·9) + (5 + 2 + 7 + 4).<br>
  The first part is always a multiple of 9, so whether 5274 is divisible by 9 (or 3) depends only on 5 + 2 + 7 + 4 = 18. ✓</div>
  <div class="ex"><b>Missing-digit problems</b> (very common on the AMC 8): 52▢4 is divisible by 9. The known digits add to 11, and the next multiple of 9 is 18, so ▢ = 7.</div>`,
  check: { q: 'The number 7 2 ▢ 5 is divisible by 9. What digit goes in the box?', c: ['1', '3', '4', '5', '8'], a: 2,
    hint: '7 + 2 + 5 = 14. What brings 14 up to the next multiple of 9?', why: '14 + 4 = 18, a multiple of 9. So ▢ = 4, and 7245 = 9 × 805 ✓' } },

{ title: '7. Combining rules (6, 12, 15…) and the rule for 11',
  html: `<p>To test a number like 6 = 2 × 3, test <b>both</b> pieces: divisible by 6 ⇔ divisible by 2 AND by 3. Likewise 12 = 3 × 4 and 15 = 3 × 5.</p>
  <div class="why"><b>⚠️ Careful:</b> the two pieces must share no common factor. 12 = 3 × 4 works. 12 = 2 × 6 does NOT work: 18 passes the tests for 2 and for 6, but 18 is not divisible by 12.</div>
  <p><b>11:</b> alternately subtract and add the digits. If you get 0 or a multiple of 11, the number is divisible by 11.</p>
  <div class="ex">3542 → 3 − 5 + 4 − 2 = 0 → divisible by 11 (3542 = 11 × 322 ✓).</div>`,
  check: { q: 'Which number is divisible by 12?', c: ['1,316', '2,124', '3,318', '4,226', '5,130'], a: 1,
    hint: 'Divisible by 12 means divisible by 3 (digit sum) AND by 4 (last two digits).', why: '2,124: digit sum 9 (divisible by 3) and last two digits 24 (divisible by 4) → 2124 = 12 × 177 ✓' } },

{ title: '8. How this shows up on the AMC 8 (and the traps)',
  html: `<div class="amc"><b>Typical questions:</b> "Which number is prime?", "missing digit so the number is divisible by 9", "sum of the different prime factors", "largest prime factor".</div>
  <div class="why"><b>⚠️ Traps to avoid:</b><br>
  • 1 is not prime.<br>• "Different prime factors" counts each prime once: 2024 = 2³ · 11 · 23 has different primes 2, 11, 23.<br>
  • A factorization like 2 · 42 isn't a <i>prime</i> factorization until every piece is prime.<br>
  • Numbers that look prime but aren't: 51 = 3·17, 57 = 3·19, 87 = 3·29, 91 = 7·13, 119 = 7·17, 133 = 7·19, 143 = 11·13.</div>
  <p>You're ready! Now go beat today's 10 problems. 💪</p>`,
  check: { q: 'Which of these numbers is prime?', c: ['119', '133', '143', '149', '161'], a: 3,
    hint: 'Test 7, 11 and 13 on each one (√ of these numbers is about 12).', why: '119 = 7·17, 133 = 7·19, 143 = 11·13, 161 = 7·23, but 149 has no prime factor up to 12, so it is prime.' } }
];

[2,3,5,4,3,6,1,2,6,3].forEach((r, i) => { Q[i].ref = r + 1; });   // which lesson card each problem uses

// Typed concept questions (one per lesson card, same order as lessonCards). He types first; then he sees the model answer.
const ASKS = [
 { q: 'How do today\'s divisibility rules connect to yesterday\'s "sum rule"?', model: 'Each rule splits the number into a part that is already a multiple (all the hundreds for 4, or the 9s, 99s, 999s for 9) plus a leftover. By the sum rule, only the leftover decides.' },
 { q: 'What is the difference between a divisor of 6 and a multiple of 6? Give one example of each.', model: 'A divisor goes into 6 evenly, like 3. A multiple is 6 times a whole number, like 18.' },
 { q: 'Is 2 prime? Why is it the only even prime?', model: 'Yes, 2\'s only divisors are 1 and 2. Every other even number is also divisible by 2, so it has more than two divisors.' },
 { q: 'Why do you only need to test primes up to √n to check whether n is prime?', model: 'Divisors come in pairs that multiply to n, and one number in each pair is at most √n. If nothing up to √n divides n, nothing bigger can either.' },
 { q: 'Write the prime factorization of 60 and explain how you found it.', model: '60 = 6 × 10 = (2 · 3) · (2 · 5) = 2² · 3 · 5. Keep splitting into factors until every piece is prime.' },
 { q: 'Why does the divisibility rule for 4 only look at the last two digits?', model: '100 is a multiple of 4, so all the hundreds (and thousands…) are divisible by 4. Only the last two digits can leave a remainder.' },
 { q: 'Why does adding the digits tell you whether a number is divisible by 9?', model: '10 = 9 + 1, 100 = 99 + 1, and so on, so the number = (a multiple of 9) + (its digit sum). Only the digit sum decides.' },
 { q: 'To test divisibility by 12, why do we check 3 and 4 instead of 2 and 6?', model: '12 = 3 × 4, and 3 and 4 share no common factor. 2 and 6 share the factor 2, so 18 passes both tests but isn\'t divisible by 12.' },
 { q: 'Name one trap from today\'s lesson and how to avoid it.', model: 'For example: 1 is not prime; "different prime factors" counts each prime once; numbers like 91 = 7 × 13 look prime but aren\'t, so test them.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

registerSet({
  id: '2026-12-01-primes', kind: 'practice', warmupFrom: '2026-11-30-nt-intro', limitMin: 40, color: '#2f8f6f',
  titleText: 'Day 1: Primes & Divisibility', title: '🔢 Day 1: Primes &amp; Divisibility',
  limitNote: 'Time to wrap up today\'s set.',
  intro: `<p class="big">Week 1 · Number Theory · Day 1. Read the lesson, then beat 10 problems. Reopen it any time with 📘.</p>`,
  lessonCards,
  topics: TOPIC,
  questions: Q.map((q, i) => Object.assign(q, { skill: ['NT.primes','NT.primes','NT.divrules','NT.divrules','NT.primes','NT.divrules','NT.primes','NT.primes','NT.divrules','NT.primes'][i] }))
});
})();
