// Daily set: Mon Nov 30, 2026. Unit 1 introduction: The World of Whole Numbers (number theory foundations and theory).
// Added after the parent asked for real topic background, not just tricks. Every later NT lesson builds on these cards.
(function () {
const TOPIC = { NT: 'Number Theory' };

const lessonCards = [
{ title: '1. What is number theory?',
  html: `<p><b>Number theory</b> is the branch of math that studies the <b>whole numbers</b> 1, 2, 3, 4, … and their hidden structure. It asks questions like:</p>
  <ul><li>Which numbers divide which? (Does 7 divide 1001?)</li><li>How is every number built from smaller pieces? (360 = 2 · 2 · 2 · 3 · 3 · 5)</li>
  <li>What patterns appear in remainders and digits? (Why does 7<sup>n</sup> always end in 7, 9, 3, or 1?)</li></ul>
  <div class="why"><b>Why mathematicians love it:</b> the questions are easy to ask but full of surprises. The great mathematician Carl Friedrich Gauss called number theory <i>"the queen of mathematics."</i>
  It's also how modern internet security works: your bank's encryption relies on facts about prime numbers.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> about 4–5 of the 25 problems are number theory. This unit gives you the ideas behind all of them.</div>`,
  check: { q: 'Which of these is a number theory question?', c: ['What is the area of a 3 × 5 rectangle?', 'How many divisors does 60 have?', 'What is the chance of rolling a 6?', 'How fast is a car going 60 miles in 2 hours?', 'What is the volume of a cube with side 4?'], a: 1,
    hint: 'Number theory is about whole numbers and how they divide each other.', why: 'Counting the divisors of 60 is about how whole numbers divide each other, which is number theory. The others are geometry, probability and rates.' } },

{ title: '2. The foundation: division with remainder',
  html: `<p>Every whole number <b>a</b> can be divided by any positive whole number <b>b</b> to give a <b>quotient</b> q and a <b>remainder</b> r:</p>
  <div class="ex"><b>a = b × q + r</b>, where the remainder is always <b>0 ≤ r &lt; b</b>.<br>
  Example: 47 = 5 × 9 + 2 → quotient 9, remainder 2. The remainder must be less than 5 (otherwise another 5 would fit).</div>
  <p>When the remainder is <b>0</b>, we say <b>b divides a</b>, and write <b>b | a</b> (read "b divides a"). Then a is a <b>multiple</b> of b, and b is a <b>divisor</b> (or factor) of a.</p>
  <div class="ex">3 | 12 because 12 = 3 × 4 + 0. &nbsp; 5 ∤ 12 ("5 does not divide 12") because 12 = 5 × 2 + 2.</div>
  <div class="why"><b>Two facts that are always true:</b> 1 divides every number, and every number divides itself. Also, <b>every number divides 0</b> (0 = b × 0).</div>`,
  check: { q: 'Which statement is TRUE?', c: ['5 | 52', '4 | 18', '7 | 56', '8 | 20', '6 | 15'], a: 2,
    hint: '"b | a" means a ÷ b leaves remainder 0. Check each one.', why: '56 = 7 × 8 + 0, so 7 | 56. The others leave remainders (52 = 5·10 + 2, 18 = 4·4 + 2, 20 = 8·2 + 4, 15 = 6·2 + 3).' } },

{ title: '3. The rules of divisibility (and why they are true)',
  html: `<p>Divisibility follows a few simple rules. These rules are the reason every "trick" you'll learn this week works.</p>
  <div class="ex"><b>Rule 1 (sums and differences):</b> if d | a and d | b, then d | a + b and d | a − b.<br>
  <b>Why:</b> a = d × m and b = d × n, so a + b = d × (m + n). That's d times a whole number, so it's a multiple of d.<br>
  Example: 7 | 70 and 7 | 21, so 7 | 91. (That's why 91 = 7 × 13 is not prime!)</div>
  <div class="ex"><b>Rule 2 (multiples):</b> if d | a, then d divides every multiple of a. Example: 3 | 12, so 3 | 120 and 3 | 1200.</div>
  <div class="ex"><b>Rule 3 (chains):</b> if a | b and b | c, then a | c. Example: 4 | 12 and 12 | 60, so 4 | 60.</div>
  <div class="why"><b>See it in action:</b> is 3,000,012 divisible by 3? It's 3,000,000 + 12. 3 divides both pieces (Rules 2 and 1), so yes. No long division needed!</div>`,
  check: { q: 'If 7 divides both x and y, which number MUST 7 divide?', c: ['x + 1', 'x + y', '2x + 1', 'xy + 1', 'x + 3'], a: 1,
    hint: 'Use Rule 1: a sum of two multiples of 7 is a multiple of 7.', why: 'By Rule 1, x + y is a multiple of 7. Adding 1 or 3 to a multiple of 7 breaks it.' } },

{ title: '4. Primes: the atoms of the number world',
  html: `<p>A <b>prime</b> is a whole number greater than 1 whose only divisors are 1 and itself: 2, 3, 5, 7, 11, 13, …<br>
  A <b>composite</b> number has other divisors too: 12 = 3 × 4, 91 = 7 × 13.</p>
  <div class="why"><b>Why primes matter:</b> just as every molecule is built from atoms, every whole number greater than 1 is built by <b>multiplying primes</b>. Primes can't be broken down any further, so they're the "atoms" of multiplication.</div>
  <div class="ex"><b>Two special cases:</b><br>• <b>1 is not prime and not composite.</b> It's the "do-nothing" number for multiplication. (Card 6 explains why calling it prime would break things.)<br>
  • <b>2 is the only even prime.</b> Every other even number has 2 as a divisor, so it can't be prime.</div>`,
  check: { q: 'Which of these numbers is composite?', c: ['2', '13', '29', '51', '41'], a: 3,
    hint: 'Look for a number with a divisor other than 1 and itself. Try 3.', why: '51 = 3 × 17, so it is composite. The others are prime.' } },

{ title: '5. Finding primes: the Sieve of Eratosthenes',
  html: `<p>About 2,200 years ago, the Greek scholar <b>Eratosthenes</b> found a clever way to list all primes up to any number:</p>
  <div class="ex"><b>To find all primes up to 100:</b><br>
  ① Write 2 to 100. ② Circle 2, cross out every multiple of 2 (4, 6, 8, …). ③ Circle the next number left (3), cross out its multiples. ④ Repeat with 5, then 7.<br>
  ⑤ Everything left is prime: <b>25 primes below 100</b>.</div>
  <div class="why"><b>Why you can stop after 7:</b> any composite number up to 100 has a factor that is at most √100 = 10. (Factors come in pairs, and both can't be bigger than 10, since 11 × 11 = 121 &gt; 100.)
  So every composite up to 100 was already crossed out by 2, 3, 5 or 7. This is the same reason the "test primes up to √n" method works.</div>`,
  check: { q: 'How many prime numbers are less than 30?', c: ['8', '9', '10', '11', '12'], a: 2,
    hint: 'List them: 2, 3, 5, 7, 11, … keep going up to 29.', why: '2, 3, 5, 7, 11, 13, 17, 19, 23, 29: that is 10 primes.' } },

{ title: '6. The Fundamental Theorem of Arithmetic',
  html: `<div class="ex"><b>The Fundamental Theorem of Arithmetic:</b> every whole number greater than 1 can be written as a product of primes in <b>exactly one way</b> (if you ignore the order).<br>
  360 = 2³ · 3² · 5. However you split it first (36 × 10, or 8 × 45, or 4 × 90), you always end with three 2s, two 3s and one 5.</div>
  <div class="why"><b>Why a factorization always exists:</b> if a number isn't prime, split it into two smaller numbers. Keep splitting any piece that isn't prime. The pieces keep getting smaller, so the splitting must stop, and when it does, every piece is prime.<br>
  <b>Why 1 isn't prime:</b> if it were, 6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3 … would have endless "different" factorizations. Leaving 1 out keeps the factorization unique.</div>
  <div class="amc"><b>Why this is the most useful fact in AMC number theory:</b> the prime factorization is a number's unique <b>fingerprint</b>, and you can read everything from it. Divisors, GCD and LCM (Day 2), and perfect squares (every exponent is even: 144 = 2⁴ · 3²) all come from it.</div>`,
  check: { q: 'Which number is a perfect square?', c: ['2³ · 3²', '2² · 3³', '2⁴ · 3² · 5²', '2 · 3 · 5', '2² · 3 · 5²'], a: 2,
    hint: 'A perfect square has every exponent even in its prime factorization.', why: '2⁴ · 3² · 5² has all even exponents, so it equals (2² · 3 · 5)² = 60² = 3600.' } },

{ title: '7. The primes never run out (Euclid\'s proof)',
  html: `<p>Are there infinitely many primes? About 2,300 years ago, <b>Euclid</b> proved there are, with one of the most famous arguments in mathematics:</p>
  <div class="ex"><b>Euclid's idea:</b> suppose someone claims they have a <i>complete</i> list of primes, say 2, 3, 5. Multiply them all and add 1: 2 × 3 × 5 + 1 = <b>31</b>.<br>
  31 leaves remainder <b>1</b> when divided by 2, by 3 and by 5, so none of the listed primes divides it. But 31 (like every number) is made of primes. So it must be made of a prime that is NOT on the list.
  The list was not complete! This works for ANY list, so the primes never end.</div>
  <div class="why"><b>Careful:</b> the new number isn't always prime itself. 2 × 3 × 5 × 7 × 11 × 13 + 1 = 30031 = 59 × 509. But its prime factors (59 and 509) are still new primes, which is all the proof needs.</div>`,
  check: { q: 'The number N = 2 × 3 × 5 × 7 + 1 = 211. What is the remainder when N is divided by 7?', c: ['0', '1', '2', '6', '7'], a: 1,
    hint: '2 × 3 × 5 × 7 is a multiple of 7. What happens when you add 1?', why: '2 × 3 × 5 × 7 is a multiple of 7, so adding 1 leaves remainder 1. That is exactly Euclid\'s idea.' } },

{ title: '8. Even and odd (parity)',
  html: `<p>The simplest divisibility question: is a number divisible by 2? <b>Even</b> numbers are (2k); <b>odd</b> numbers leave remainder 1 (2k + 1). This is called the number's <b>parity</b>.</p>
  <table><tr><th>+</th><th>even</th><th>odd</th></tr><tr><td><b>even</b></td><td>even</td><td>odd</td></tr><tr><td><b>odd</b></td><td>odd</td><td>even</td></tr></table>
  <table style="margin-top:6px"><tr><th>×</th><th>even</th><th>odd</th></tr><tr><td><b>even</b></td><td>even</td><td>even</td></tr><tr><td><b>odd</b></td><td>even</td><td>odd</td></tr></table>
  <div class="why"><b>Why odd + odd = even:</b> think of pairing objects. Each odd number has one object left over, and the two leftovers pair up with each other. So (2a + 1) + (2b + 1) = 2(a + b + 1).</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> parity is a fast way to rule out answer choices. For example, the sum of 5 odd numbers must be odd.</div>`,
  check: { q: 'If a and b are both odd, which of these MUST be even?', c: ['a × b', 'a + b', 'a + b + 1', 'a × b + 2', '3a'], a: 1,
    hint: 'Use the addition table: odd + odd = ?', why: 'odd + odd = even. (a × b is odd, a + b + 1 is odd, a × b + 2 is odd, and 3a is odd.)' } },

{ title: '9. The map of Unit 1: how everything connects',
  html: `<div class="ex"><b>The big picture of number theory (this week):</b><br>
  <b>Division with remainder</b> (card 2) splits into two big ideas:<br>
  &nbsp;&nbsp;① <b>remainder 0 → divisibility</b> → its rules (card 3) → <b>primes</b> (cards 4–5) → <b>prime factorization</b> (card 6) → divisors, GCD, LCM (Day 2)<br>
  &nbsp;&nbsp;② <b>the remainder itself</b> → remainder arithmetic and cycles (Day 3) → units digits (Day 4, since a units digit is just the remainder when dividing by 10!)</div>
  <table><tr><th>Day</th><th>Topic</th><th>Built on</th></tr>
  <tr><td>Tue</td><td>Primes &amp; divisibility rules</td><td>cards 3–6 (the rules explain every shortcut)</td></tr>
  <tr><td>Wed</td><td>Divisors, GCD &amp; LCM</td><td>card 6 (reading the prime fingerprint)</td></tr>
  <tr><td>Thu</td><td>Remainders &amp; patterns</td><td>card 2 (division with remainder)</td></tr>
  <tr><td>Fri</td><td>Units digits &amp; cycles</td><td>Thursday's remainders</td></tr></table>
  <p>When you meet a new problem, ask: <b>"Is this about divisibility (remainder 0), or about the remainder itself?"</b> That question tells you which tools to use.</p>`,
  check: { q: '"What is the units digit of 3²⁰²⁶?" Which big idea does this problem belong to?', c: ['Divisibility rules', 'Prime factorization', 'Remainders and cycles', 'Parity', 'GCD and LCM'], a: 2,
    hint: 'A units digit is the remainder when you divide by 10.', why: 'Units digits are remainders when dividing by 10, so this is a remainders-and-cycles problem (Thursday and Friday).' } }
];

const Q = [
{ t:'NT', skill:'NT.divrules', ref:1, q:`Which of these statements is TRUE?`,
  c:['6 | 27','4 | 30','9 | 117','8 | 36','5 | 62'], a:2,
  h:[`"b | a" means "b divides a", that is, a ÷ b leaves remainder 0.`,
     `Check each: 27 ÷ 6, 30 ÷ 4, 117 ÷ 9, 36 ÷ 8, 62 ÷ 5. Which one has no remainder?`],
  steps:[
   `"b | a" means a = b × (whole number) with remainder 0.`,
   `27 = 6 × 4 + 3 ✗. 30 = 4 × 7 + 2 ✗. 36 = 8 × 4 + 4 ✗. 62 = 5 × 12 + 2 ✗.`,
   `117 = 9 × 13 + 0 ✓. So <b>9 | 117</b> is true.` ] },

{ t:'NT', skill:'NT.divrules', ref:2, q:`7 divides 1001 (1001 = 7 × 143). Which of these numbers must <b>also</b> be divisible by 7?`,
  c:['1002','1008','1010','1011','1013'], a:1,
  h:[`Use Rule 1 from card 3: if 7 divides two numbers, it divides their sum.`,
     `Which choice is 1001 plus a multiple of 7?`],
  steps:[
   `Each choice is 1001 plus something: 1002 = 1001 + 1, 1008 = 1001 + 7, 1010 = 1001 + 9, 1011 = 1001 + 10, 1013 = 1001 + 12.`,
   `By Rule 1, 1001 + 7 is a sum of two multiples of 7, so 7 divides it.`,
   `The others add 1, 9, 10 or 12, which are not multiples of 7, so they are not divisible by 7.`,
   `Answer: <b>1008</b> = 7 × 144 ✓` ] },

{ t:'NT', skill:'NT.primes', ref:4, q:`Using the Sieve of Eratosthenes (or any method), how many prime numbers are there between 1 and 50?`,
  c:['12','13','14','15','16'], a:3,
  h:[`Cross out the multiples of 2, 3, 5 and 7. You don't need to go further, because 7 × 7 = 49 is the last square below 50.`,
     `Start the list: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, … keep going up to 50.`],
  steps:[
   `Sieve: cross out the multiples of 2, 3, 5 and 7 (except those primes themselves).`,
   `Below 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 (10 primes).`,
   `From 30 to 50: 31, 37, 41, 43, 47 (5 more). 49 = 7 × 7 was crossed out.`,
   `Total: 10 + 5 = <b>15</b> primes.` ] },

{ t:'NT', skill:'NT.primes', ref:5, q:`A number has prime factorization 2³ × 3² × 5. Which of these is <b>NOT</b> a divisor of it?`,
  c:['8','9','15','25','40'], a:3,
  h:[`A divisor can only use primes the number has, and no more copies of each prime than the number has.`,
     `Write each choice in primes: 8 = 2³, 9 = 3², 15 = 3 × 5, 25 = 5², 40 = 2³ × 5. Which needs too many of some prime?`],
  steps:[
   `The number is 2³ × 3² × 5 (= 360). A divisor can use up to three 2s, two 3s and one 5.`,
   `8 = 2³ ✓, 9 = 3² ✓, 15 = 3 × 5 ✓, 40 = 2³ × 5 ✓.`,
   `25 = 5 × 5 needs <b>two</b> 5s, but the number has only one. So <b>25</b> is not a divisor.`,
   `Check: 360 ÷ 25 = 14.4, not a whole number ✓` ] },

{ t:'NT', skill:'NT.parity', ref:7, q:`What can you say for sure about the sum of three odd numbers?`,
  c:['It is always even','It is always odd','It is sometimes even and sometimes odd','It is always a multiple of 3','It is always prime'], a:1,
  h:[`Use the addition table: first add two of the odd numbers. Is the result even or odd?`,
     `odd + odd = even. Then even + odd = ?`],
  steps:[
   `Add the first two: odd + odd = even.`,
   `Add the third: even + odd = odd.`,
   `So the sum of three odd numbers is <b>always odd</b>. (Try it: 1 + 3 + 5 = 9.)`,
   `It's not always a multiple of 3 (1 + 1 + 3 = 5) and not always prime (1 + 3 + 5 = 9).` ] },

{ t:'NT', skill:'NT.remainders', ref:6, q:`Let N = 2 × 3 × 5 × 7 × 11 + 1 = 2311. What is the remainder when N is divided by 11?`,
  c:['0','1','2','10','11'], a:1,
  h:[`Think of N as (a multiple of 11) + 1.`,
     `2 × 3 × 5 × 7 × 11 contains 11 as a factor.`],
  steps:[
   `2 × 3 × 5 × 7 × 11 = 2310 is a multiple of 11, because 11 is one of the factors.`,
   `N = 2310 + 1, so dividing by 11 leaves remainder <b>1</b>.`,
   `This is Euclid's idea from card 7: N leaves remainder 1 when divided by 2, 3, 5, 7 and 11, so none of those primes divides it. (In fact 2311 is itself prime.)` ] },

{ t:'NT', skill:'NT.primes', ref:5, q:`Which of these numbers is a perfect square?`,
  c:['2⁵ × 3²','2² × 3² × 7','2⁶ × 5⁴','3³ × 5²','2 × 3² × 5²'], a:2,
  h:[`A perfect square is (something) × (itself). What happens to every exponent when you square a number?`,
     `Squaring doubles every exponent, so a perfect square has <b>all even</b> exponents.`],
  steps:[
   `If n = m × m, every prime appears twice as often in n as in m. So every exponent in a perfect square is even.`,
   `2⁵ × 3² ✗ (the 5 is odd). 2² × 3² × 7 ✗ (7 has exponent 1). 3³ × 5² ✗. 2 × 3² × 5² ✗ (2 has exponent 1).`,
   `2⁶ × 5⁴: all exponents even ✓. It equals (2³ × 5²)² = 200² = <b>40,000</b>.` ] },

{ t:'NT', skill:'NT.divrules', ref:2, q:`If 6 divides a number n, which of these must <b>also</b> divide n?`,
  c:['4','9','3','12','5'], a:2,
  h:[`Use Rule 3 from card 3 (chains): if a | 6 and 6 | n, then a | n.`,
     `Which choice is a divisor of 6?`],
  steps:[
   `Chain rule: 3 | 6 and 6 | n, so 3 | n.`,
   `The others can fail: n = 6 is divisible by 6 but not by 4, 9, 12 or 5.`,
   `Answer: <b>3</b>.` ] }
];

// Typed concept questions (one per lesson card, same order as lessonCards). He types first; then he sees the model answer.
const ASKS = [
 { q: 'In your own words, what is number theory about?', model: 'Number theory studies whole numbers and their hidden structure: which numbers divide which, how every number is built from primes, and the patterns in remainders and digits.' },
 { q: 'What does "3 | 12" mean? Use the word "remainder" in your answer.', model: '3 divides 12: when you divide 12 by 3, the remainder is 0. So 12 is a multiple of 3 (12 = 3 × 4).' },
 { q: 'Why MUST 7 divide 70 + 21? Explain the reason, not just the answer.', model: '70 = 7 × 10 and 21 = 7 × 3, so 70 + 21 = 7 × (10 + 3) = 7 × 13. A sum of two multiples of 7 is a multiple of 7 (Rule 1).' },
 { q: 'What is a prime number, and why is 1 not prime?', model: 'A prime has exactly two divisors: 1 and itself. The number 1 has only one divisor, so it does not count as prime.' },
 { q: 'In the Sieve up to 100, why is it enough to cross out multiples of 2, 3, 5 and 7?', model: 'Every composite number up to 100 has a factor no bigger than √100 = 10. The primes up to 10 are 2, 3, 5 and 7, so every composite gets crossed out.' },
 { q: 'What does the Fundamental Theorem of Arithmetic say? Give an example.', model: 'Every whole number greater than 1 is a product of primes in exactly one way (ignoring order). Example: 360 = 2³ · 3² · 5.' },
 { q: 'In Euclid\'s proof, why can\'t any prime on the list divide (the product of the list) + 1?', model: 'Each listed prime divides the product, so the product + 1 leaves remainder 1 when you divide by that prime. So none of them divides it.' },
 { q: 'Explain why odd + odd is always even.', model: 'An odd number is some pairs plus 1 leftover. Two odd numbers have two leftovers, which make one more pair, so everything is in pairs: (2a + 1) + (2b + 1) = 2(a + b + 1).' },
 { q: 'Division with remainder leads to two big ideas. What are they?', model: 'Remainder 0 gives divisibility (primes, prime factorization, divisors, GCD, LCM). The remainder itself gives remainder arithmetic, cycles and units digits.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

registerSet({
  id: '2026-11-30-nt-intro', kind: 'practice', limitMin: 40, color: '#2b4c7e',
  titleText: 'Unit 1 Intro: The World of Whole Numbers', title: '📖 Unit 1 Intro: The World of Whole Numbers',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Welcome to <b>Unit 1: Number Theory</b>! Today isn't about tricks. It's about the <b>big ideas</b> that every number theory problem is built on. Take your time with each card; tomorrow's lessons build on these ideas.</p>`,
  lessonCards, topics: TOPIC, questions: Q
});
})();
