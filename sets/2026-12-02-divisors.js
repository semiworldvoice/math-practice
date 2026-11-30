// Daily set (rescheduled 2026-11-29: Unit 1 intro inserted on Nov 30). Week 1 (Number Theory), Day 2: divisors, GCD & LCM.
// Targets: diagnostic #10 (divisors of 72: answered 10, correct 12).
(function () {
const TOPIC = { NT: 'Number Theory' };

const lessonCards = [
{ title: '🗺 Big picture: reading a number\'s prime fingerprint',
  html: `<p>The Fundamental Theorem says every number has a unique <b>prime fingerprint</b>, like 72 = 2³ · 3². Today you'll learn to <b>read</b> that fingerprint.</p>
  <div class="ex"><b>Every divisor of 72 is built from 72's own primes:</b> you choose how many 2s (0 to 3) and how many 3s (0 to 2). So counting divisors becomes a <b>counting</b> problem: number theory and counting are connected!</div>
  <div class="why"><b>GCD and LCM as overlapping fingerprints:</b> picture the primes of two numbers in a Venn diagram. The <b>GCD</b> uses only the primes they <i>share</i> (the overlap). The <b>LCM</b> uses <i>everything</i> either number needs (the union).
  Keep that picture in mind and the formulas on the next cards will make sense instead of feeling like rules to memorize.</div>` },

{ title: '1. Listing divisors without missing any',
  html: `<p>Divisors come in <b>pairs</b> that multiply to the number. List the pairs from the outside in:</p>
  <div class="ex"><b>Divisors of 36:</b> 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6. Next would be 9 × 4, which we already have, so stop.<br>
  Divisors: 1, 2, 3, 4, 6, 9, 12, 18, 36 → <b>9 divisors</b>.</div>
  <div class="why"><b>When to stop:</b> once the small number passes √n, the pairs just repeat backwards. For 36, √36 = 6.
  On the diagnostic, listing the divisors of 72 and missing two gave 10 instead of 12. Pair-listing (or the formula on card 3) prevents that.</div>`,
  check: { q: 'How many positive divisors does 48 have? (List the pairs!)', c: ['8', '9', '10', '12', '16'], a: 2,
    hint: 'Pairs: 1×48, 2×24, 3×16, … keep going until the pairs meet.', why: '1×48, 2×24, 3×16, 4×12, 6×8 → 5 pairs = 10 divisors.' } },

{ title: '2. Perfect squares have an odd number of divisors',
  html: `<p>Divisors pair up, so the count is usually <b>even</b>. The only exception is when a divisor pairs with <b>itself</b>: d × d = n.</p>
  <div class="ex">36 = 6 × 6, so 6 is counted once → 36 has 9 divisors (odd).<br>40 has pairs 1×40, 2×20, 4×10, 5×8 → 8 divisors (even).</div>
  <div class="why"><b>The rule:</b> n has an odd number of divisors <b>exactly when n is a perfect square</b>. This shows up in classic puzzles, like lockers being opened and closed.</div>`,
  check: { q: 'Which number has an ODD number of positive divisors?', c: ['48', '50', '64', '72', '90'], a: 2,
    hint: 'Look for the perfect square.', why: '64 = 8 × 8 is a perfect square, so it has an odd number of divisors (7 of them: 1, 2, 4, 8, 16, 32, 64).' } },

{ title: '3. The divisor-counting formula (and WHY it works)',
  html: `<p>Shortcut: if n = p<sup>a</sup> · q<sup>b</sup> · …, then the number of divisors is <b>(a+1)(b+1)…</b></p>
  <div class="why"><b>Why:</b> every divisor of 12 = 2² · 3 is built by choosing how many 2s (0, 1 or 2 → <b>3 choices</b>) and how many 3s (0 or 1 → <b>2 choices</b>).
  <table style="margin-top:6px"><tr><th></th><th>no 3</th><th>one 3</th></tr><tr><td>no 2</td><td>1</td><td>3</td></tr><tr><td>one 2</td><td>2</td><td>6</td></tr><tr><td>two 2s</td><td>4</td><td>12</td></tr></table>
  3 × 2 = 6 divisors. That's the <b>multiplication principle</b> from counting: number theory and counting are connected!</div>
  <div class="ex">72 = 2³ · 3² → (3+1)(2+1) = 12. &nbsp; 240 = 2⁴ · 3 · 5 → (4+1)(1+1)(1+1) = 20. Don't forget the hidden exponent 1!</div>`,
  check: { q: 'How many divisors does 2³ · 5² (= 200) have?', c: ['5', '6', '10', '12', '15'], a: 3,
    hint: 'Add 1 to each exponent: 3 → 4 and 2 → 3. Then multiply.', why: '(3+1)(2+1) = 4 × 3 = 12.' } },

{ title: '4. Greatest Common Divisor (GCD)',
  html: `<p>The <b>GCD</b> of two numbers is the biggest number that divides both.</p>
  <div class="ex"><b>Method 1 (small numbers): list.</b> Divisors of 12: 1, 2, 3, 4, 6, 12. Divisors of 18: 1, 2, 3, 6, 9, 18. Biggest in both: <b>6</b>.<br>
  <b>Method 2 (any numbers): primes.</b> 84 = 2² · 3 · 7 and 126 = 2 · 3² · 7. Take the primes they <b>share</b>, each with the <b>smaller</b> power: 2 · 3 · 7 = <b>42</b>.</div>
  <div class="why"><b>Why "smaller power":</b> a common divisor can't use more 2s than either number has. 126 has only one 2, so the GCD can have at most one 2.</div>`,
  check: { q: 'What is GCD(36, 60)?', c: ['4', '6', '12', '18', '180'], a: 2,
    hint: '36 = 2² · 3² and 60 = 2² · 3 · 5. Shared primes, smaller powers.', why: 'Shared: 2² and 3¹ → 4 × 3 = 12.' } },

{ title: '5. Least Common Multiple (LCM)',
  html: `<p>The <b>LCM</b> of two numbers is the smallest number that both divide into.</p>
  <div class="ex"><b>Method 1: list multiples.</b> 8: 8, 16, <b>24</b>, 32… and 12: 12, <b>24</b>… → LCM = 24.<br>
  <b>Method 2: primes.</b> Take <b>every</b> prime that appears, each with the <b>bigger</b> power. 12 = 2² · 3, 18 = 2 · 3², 30 = 2 · 3 · 5 → 2² · 3² · 5 = <b>180</b>.</div>
  <div class="why"><b>Why "bigger power":</b> the LCM must contain each number completely. To contain 12 it needs 2², and to contain 18 it needs 3².</div>`,
  check: { q: 'What is LCM(8, 12)?', c: ['4', '24', '48', '96', '20'], a: 1,
    hint: 'List multiples of 12 (12, 24, 36…) and find the first one divisible by 8.', why: '24 is the first multiple of 12 that 8 divides. (96 = 8 × 12 is a common multiple, but not the least.)' } },

{ title: '6. GCD × LCM, and which one a word problem wants',
  html: `<div class="ex"><b>Magic fact:</b> for two numbers, <b>GCD × LCM = the product of the numbers</b>. Example: 84 and 126 → 42 × 252 = 10584 = 84 × 126.</div>
  <div class="why"><b>Word problem decoder:</b><br>
  • "split into identical groups", "largest size", "no leftovers" → <b>GCD</b> (cutting things <i>down</i>).<br>
  • "happen together again", "line up again", "smallest number of each" → <b>LCM</b> (waiting <i>up</i> until things match).</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> about 1–2 problems per test use divisors, GCD or LCM, often hidden in a story (buses, lights, tiles, kits).</div>`,
  check: { q: 'Two lights flash at the same moment. One flashes every 6 seconds, the other every 8 seconds. After how many seconds do they next flash together?', c: ['2', '14', '24', '48', '12'], a: 2,
    hint: '"Together again" → LCM(6, 8).', why: 'LCM(6, 8) = 24. (48 = 6 × 8 is also a time they flash together, but not the first.)' } }
];

const Q = [
{ t:'NT', skill:'NT.divisors', q:`How many positive divisors does 36 have?`,
  c:['8','9','10','12','18'], a:1,
  h:[`List the divisor pairs that multiply to 36: 1 × 36, 2 × 18, …`,
     `Or use the shortcut: 36 = 2² · 3². Add 1 to each exponent and multiply.`],
  steps:[
   `Prime factorization: 36 = 4 × 9 = 2² · 3².`,
   `Add 1 to each exponent: 2 + 1 = 3 and 2 + 1 = 3.`,
   `Multiply: 3 × 3 = <b>9</b> divisors.`,
   `Check by listing pairs: 1×36, 2×18, 3×12, 4×9, 6×6 → 1, 2, 3, 4, 6, 9, 12, 18, 36. That's 9 ✓ (odd, because 36 is a perfect square).` ] },

{ t:'NT', skill:'NT.divisors', q:`How many positive divisors does 240 have?`,
  c:['8','10','12','16','20'], a:4,
  h:[`First write 240 as a product of primes. Try 240 = 16 × 15.`,
     `240 = 2⁴ · 3 · 5. Now add 1 to each exponent and multiply.`],
  steps:[
   `240 = 16 × 15 = 2⁴ × 3 × 5.`,
   `The exponents are 4, 1, 1 (3 = 3¹ and 5 = 5¹, so don't forget those 1s!).`,
   `Add 1 to each: 5, 2, 2.`,
   `Multiply: 5 × 2 × 2 = <b>20</b> divisors.`,
   `⚠️ Trap: forgetting the hidden exponent 1 on 3 and 5 gives 5 × 1 × 1 = 5, which isn't even a choice.` ] },

{ t:'NT', skill:'NT.divisors', q:`What is the greatest common divisor (GCD) of 84 and 126?`,
  c:['7','21','42','84','252'], a:2,
  h:[`Write both as primes: 84 = 2² · 3 · 7 and 126 = 2 · 3² · 7.`,
     `GCD = the primes they share, each with the SMALLER power.`],
  steps:[
   `84 = 4 × 21 = 2² · 3 · 7.`,
   `126 = 2 × 63 = 2 · 3² · 7.`,
   `Shared primes with smaller powers: 2¹ (smaller of 2² and 2¹), 3¹ (smaller of 3¹ and 3²), 7¹.`,
   `GCD = 2 × 3 × 7 = <b>42</b>. (Check: 84 ÷ 42 = 2 and 126 ÷ 42 = 3 ✓)`,
   `⚠️ 252 is the LCM, not the GCD.` ] },

{ t:'NT', skill:'NT.divisors', q:`What is the least common multiple (LCM) of 12, 18, and 30?`,
  c:['180','360','540','1080','6480'], a:0,
  h:[`Factor each: 12 = 2² · 3, 18 = 2 · 3², 30 = 2 · 3 · 5.`,
     `LCM = every prime that appears, each with its BIGGEST power.`],
  steps:[
   `12 = 2² · 3, 18 = 2 · 3², 30 = 2 · 3 · 5.`,
   `Biggest power of each prime: 2² (from 12), 3² (from 18), 5¹ (from 30).`,
   `LCM = 4 × 9 × 5 = <b>180</b>.`,
   `Check: 180 ÷ 12 = 15, 180 ÷ 18 = 10, 180 ÷ 30 = 6 ✓`,
   `⚠️ Trap: 12 × 18 × 30 = 6480 is a common multiple, but not the <i>least</i> one.` ] },

{ t:'NT', skill:'NT.divisors', q:`Ms. Lee has 48 pencils and 72 erasers. She packs them into identical kits, using every pencil and every eraser with nothing left over. What is the <b>largest</b> number of kits she can make?`,
  c:['6','8','12','24','120'], a:3,
  h:[`The number of kits must divide 48 AND divide 72. Is that GCD or LCM?`,
     `Splitting into equal groups → GCD. Find GCD(48, 72).`],
  steps:[
   `Each kit gets the same number of pencils, so the number of kits divides 48. Same for erasers: it divides 72.`,
   `We want the largest number that divides both: the GCD.`,
   `48 = 2⁴ · 3 and 72 = 2³ · 3². Smaller powers: 2³ · 3 = 24.`,
   `<b>24 kits</b>, each with 2 pencils and 3 erasers. ✓` ] },

{ t:'NT', skill:'NT.divisors', q:`Bus A stops at the school every 12 minutes and Bus B every 20 minutes. Both stop there at 8:00 AM. When is the next time they stop there together?`,
  c:['8:40 AM','9:00 AM','9:20 AM','10:00 AM','12:00 PM'], a:1,
  h:[`Bus A comes at 8:12, 8:24, 8:36, … (multiples of 12). Bus B at multiples of 20. When do the lists first match?`,
     `"Happen together again" → LCM. Find LCM(12, 20).`],
  steps:[
   `Bus A arrives every 12 minutes, Bus B every 20 minutes. They meet at a time that is a multiple of BOTH: a common multiple.`,
   `The first time is the least common multiple: LCM(12, 20).`,
   `12 = 2² · 3 and 20 = 2² · 5. Biggest powers: 2² · 3 · 5 = 60.`,
   `60 minutes after 8:00 is <b>9:00 AM</b>.`,
   `⚠️ Trap: 12 × 20 = 240 minutes (12:00 PM) is a time they meet, but not the first one.` ] },

{ t:'NT', skill:'NT.divisors', q:`How many whole numbers from 1 to 100 (including 100) have an <b>odd</b> number of positive divisors?`,
  c:['5','7','8','9','10'], a:4,
  h:[`Divisors come in pairs d and n ÷ d. When can a divisor be its own partner?`,
     `Only when d × d = n, so n is a perfect square. How many perfect squares are from 1 to 100?`],
  steps:[
   `Divisors pair up: d with n ÷ d. That makes the count even…`,
   `…unless some divisor pairs with itself: d × d = n. That happens exactly when n is a perfect square.`,
   `So we count the perfect squares from 1 to 100: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.`,
   `That's <b>10</b> numbers.`,
   `⚠️ Trap: forgetting 100 (= 10²) gives 9.` ] },

{ t:'NT', skill:'NT.divisors', q:`Two positive integers have GCD 6 and LCM 180. One of them is 36. What is the other number?`,
  c:['30','36','45','60','180'], a:0,
  h:[`For any two numbers, GCD × LCM = (first number) × (second number).`,
     `6 × 180 = 36 × (other number). Solve for the other number.`],
  steps:[
   `Use the rule GCD × LCM = product of the two numbers.`,
   `6 × 180 = 1080.`,
   `36 × (other) = 1080, so other = 1080 ÷ 36 = <b>30</b>.`,
   `Check: GCD(36, 30) = 6 ✓ and LCM(36, 30) = 180 ✓` ] }
];

[2,2,3,4,5,5,1,5].forEach((r, i) => { Q[i].ref = r + 1; });   // which lesson card each problem uses

// Typed concept questions (one per lesson card, same order as lessonCards). He types first; then he sees the model answer.
const ASKS = [
 { q: 'In your own words: how is the GCD like the "overlap" of two prime fingerprints?', model: 'The GCD uses only the primes both numbers share, each with the smaller power, like the overlap of two circles in a Venn diagram.' },
 { q: 'When listing divisor pairs of a number, how do you know when to stop?', model: 'Stop when the smaller number of the pair passes √n. After that, the pairs just repeat in reverse order.' },
 { q: 'Why does a perfect square have an odd number of divisors?', model: 'Divisors come in pairs, except the square root, which pairs with itself. So one divisor is left without a partner, making the count odd.' },
 { q: 'Why does 2³ · 3² have (3 + 1)(2 + 1) divisors?', model: 'A divisor chooses how many 2s (0, 1, 2 or 3: 4 choices) and how many 3s (0, 1 or 2: 3 choices). By the multiplication principle that is 4 × 3 = 12.' },
 { q: 'Explain how to find the GCD of 36 and 60 using prime factorizations.', model: '36 = 2² · 3² and 60 = 2² · 3 · 5. Take the primes they share, each with the smaller power: 2² · 3 = 12.' },
 { q: 'Why does the LCM use the BIGGER power of each prime?', model: 'The LCM must contain each number completely, so it needs as many copies of each prime as the number that has the most.' },
 { q: 'How do you decide whether a word problem needs the GCD or the LCM?', model: 'Splitting into equal groups or the largest possible size → GCD. Things happening together again or the smallest common amount → LCM.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

registerSet({
  id: '2026-12-02-divisors', kind: 'practice', warmupFrom: '2026-12-01-primes', limitMin: 40, color: '#2f8f6f',
  titleText: 'Day 2: Divisors, GCD & LCM', title: '🔢 Day 2: Divisors, GCD &amp; LCM',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Week 1 · Number Theory · Day 2. Read the lesson, then beat 8 problems. You can reopen the lesson any time with the 📘 button.</p>`,
  lessonCards, topics: TOPIC, questions: Q
});
})();
