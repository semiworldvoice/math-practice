// Daily set. Review week, Day 6: counting & probability + number theory, alternating. Interleaved format: 6 short cards,
// 5 problems per card (look-alikes of missed problems + 1 real AMC problem; cards 1 and 3 have 2 real ones). Written 2026-12-29.
(function () {
const TOPIC = { CP: 'Counting & Probability', NT: 'Number Theory' };

const lessonCards = [
{ title: '1. Split into cases',
  html: `<p>Pick <b>one thing</b> to split by. Go through it in order, count each case, then add.</p>
  <div class="ex"><b>Al, Bo and Cy share 5 stickers. Each gets at least 1. How many ways?</b><br>
  Split by what Al gets:<br>
  Al 1 → Bo and Cy share 4: 1+3, 2+2, 3+1 → <b>3</b><br>
  Al 2 → they share 3: 1+2, 2+1 → <b>2</b><br>
  Al 3 → they share 2: 1+1 → <b>1</b><br>
  Total: 3 + 2 + 1 = <b>6</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> stopping after one case, or missing the very first or very last case. Check both ends before you add.</div>`,
  check: { q: `In how many ways can you make 20¢ using only nickels (5¢) and pennies (1¢)? You don't have to use both kinds.`, c: ['4', '5', '3', '6', '20'], a: 1,
    hint: `Split by the number of nickels: 0, 1, 2, … The pennies fill the rest.`,
    steps: [`Split by the number of nickels. 4 nickels is already 20¢, so the cases are 0, 1, 2, 3, 4.`,
      `In each case the pennies are decided: 20, 15, 10, 5 or 0 pennies → <b>1</b> way each.`,
      `That is 5 cases → <b>5</b> ways.`,
      `<b>Trap:</b> 4 forgets "0 nickels" (all pennies).`],
    why: `0, 1, 2, 3 or 4 nickels: 5 ways.` } },

{ title: '2. Remainders and common multiples, mixed',
  html: `<p>If a number splits evenly into two sizes, it is a multiple of their <b>LCM</b>.</p>
  <div class="ex"><b>Shells in rows of 4 leave 2 over. In rows of 6 they also leave 2 over. There are between 20 and 30 shells. How many?</b><br>
  Take away the 2 extra: now both 4 and 6 fit evenly.<br>
  LCM of 4 and 6 = 12 → 12, 24, 36, …<br>
  Put the 2 back: 14, <b>26</b>, 38, …<br>
  Between 20 and 30: <b>26</b>. Check: 26 = 4 × 6 + 2 = 6 × 4 + 2 ✓</div>
  <div class="why"><b>⚠️ The usual mistake:</b> multiplying 4 × 6 = 24 instead of using the LCM, which is only 12. Another one: forgetting to put the leftover back.</div>`,
  check: { q: `A red light blinks every 6 seconds and a green light blinks every 8 seconds. They just blinked together. In how many seconds will they blink together again?`, c: ['48', '14', '2', '24', '16'], a: 3,
    hint: `List the multiples of 8 and stop at the first one that 6 also divides.`,
    steps: [`Together again → a common multiple of 6 and 8. The next time → the smallest one, the <b>LCM</b>.`,
      `Multiples of 8: 8, 16, <b>24</b>. The first one that 6 divides is 24.`,
      `<b>Traps:</b> 48 = 6 × 8 also works, but it isn't the first time. 14 adds them. 2 is the GCD.`],
    why: `The LCM of 6 and 8 is 24.` } },

{ title: '3. Overlap: A + B − both',
  html: `<div class="ex"><b>12 kids play soccer, 9 play tennis, and 5 play both.</b><br>
  Soccer or tennis: 12 + 9 = 21, but the 5 were counted twice.<br>
  21 − 5 = <b>16</b>.<br>
  Check: only soccer 7, both 5, only tennis 4 → 7 + 5 + 4 = 16 ✓</div>
  <div class="ex"><b>Pick one of the tennis kids. What is the chance they also play soccer?</b><br>
  Both ÷ tennis = <b>5/9</b>. Only the 9 tennis kids can be picked.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> forgetting to subtract "both", or dividing by <b>everyone</b> when the problem picks from just one group.</div>`,
  check: { q: `On one street, 16 kids have a bike and 11 kids have a scooter. 6 of these kids have both. How many kids have a bike or a scooter (or both)?`, c: ['21', '27', '15', '10', '5'], a: 0,
    hint: `Adding 16 + 11 counts the 6 kids with both twice.`,
    steps: [`Add the two groups: 16 + 11 = <b>27</b>.`,
      `The 6 kids with both were counted twice, so subtract them once: 27 − 6 = <b>21</b>.`,
      `Check: only bike 10, both 6, only scooter 5 → 10 + 6 + 5 = 21 ✓`,
      `<b>Traps:</b> 27 doesn't subtract. 15 subtracts the 6 twice.`],
    why: `16 + 11 − 6 = 21.` } },

{ title: '4. Digit puzzles: tens digit and units digit',
  html: `<p>47 is not 4 + 7. It is 10 × 4 + 7. So a number with tens digit t and units digit u is <b>10t + u</b>.</p>
  <div class="ex"><b>Which two-digit numbers are 4 times the sum of their digits?</b><br>
  10t + u = 4 × (t + u) = 4t + 4u<br>
  Take 4t and u from both sides: 6t = 3u, so <b>u = 2t</b>.<br>
  The numbers: 12, 24, 36, 48.<br>
  Check: 36 = 4 × (3 + 6) ✓</div>
  <div class="why"><b>⚠️ The usual mistake:</b> mixing up which digit is which, or letting the tens digit be 0. Test your answer in the story before you pick a letter.</div>`,
  check: { q: `The tens digit of a two-digit number is twice its units digit. The two digits add up to 12. What is the number?`, c: ['48', '93', '75', '66', '84'], a: 4,
    hint: `List digit pairs that add up to 12: 3 and 9, 4 and 8, 5 and 7, 6 and 6. In which pair is one digit twice the other?`,
    steps: [`Pairs that add to 12: 3 and 9, 4 and 8, 5 and 7, 6 and 6.`,
      `One is twice the other: <b>4 and 8</b>.`,
      `The <b>tens</b> digit is the bigger one: <b>84</b>.`,
      `<b>Trap:</b> 48 has the digits the wrong way around.`],
    why: `8 is twice 4, 8 + 4 = 12, and 8 is the tens digit: 84.` } },

{ title: '5. Count the opposite',
  html: `<p>See "at least one" or "has a repeat"? Count what you <b>don't</b> want and subtract.</p>
  <div class="ex"><b>2-letter codes made from A, B, C, D (repeats are fine). How many have at least one A?</b><br>
  All codes: 4 × 4 = <b>16</b>.<br>
  Opposite, no A (only B, C, D): 3 × 3 = <b>9</b>.<br>
  At least one A: 16 − 9 = <b>7</b>.<br>
  List: AA, AB, AC, AD, BA, CA, DA ✓</div>
  <div class="why"><b>⚠️ The usual mistake:</b> stopping at 9. That is the opposite, so you still have to subtract. Another one: 4 + 4 = 8 counts AA twice.</div>`,
  check: { q: `A spinner has 5 equal sections numbered 1 to 5. You spin it twice, so there are 25 possible outcomes. How many have at least one 5?`, c: ['16', '10', '9', '8', '24'], a: 2,
    hint: `Count the opposite: no 5 on either spin. Each spin then has 4 choices.`,
    steps: [`All outcomes: 5 × 5 = <b>25</b>.`,
      `Opposite, no 5: 4 × 4 = <b>16</b>.`,
      `At least one 5: 25 − 16 = <b>9</b>.`,
      `<b>Traps:</b> 16 is the opposite. 10 counts (5, 5) twice. 8 leaves out (5, 5).`],
    why: `25 − 16 = 9.` } },

{ title: '6. Primes and divisors: name the tool first',
  html: `<p>Almost every problem here starts with a <b>factor tree</b>. Then ask: what do they want?</p>
  <div class="ex"><b>84</b> = 2 × 42 = 2 × 2 × 21 = 2² × 3 × 7<br>
  <b>Largest prime factor?</b> Read it off: <b>7</b>.<br>
  <b>How many divisors?</b> The exponents are 2, 1, 1. Add 1 to each, then multiply: 3 × 2 × 2 = <b>12</b>.<br>
  List: 1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42, 84 ✓</div>
  <div class="why"><b>⚠️ The usual mistake:</b> stopping the tree too early (21 is not prime!), or multiplying the exponents without adding 1.</div>`,
  check: { q: `How many positive divisors does 45 have?`, c: ['3', '6', '4', '2', '5'], a: 1,
    hint: `45 = 3 × 3 × 5. Write it with exponents, add 1 to each exponent, and multiply.`,
    steps: [`Factor tree: 45 = 3² × 5. The exponents are 2 and 1.`,
      `Add 1 to each, then multiply: 3 × 2 = <b>6</b>.`,
      `List: 1, 3, 5, 9, 15, 45 ✓`,
      `<b>Trap:</b> 2 = 2 × 1 multiplies the exponents without adding 1.`],
    why: `45 = 3² × 5 → (2 + 1) × (1 + 1) = 6.` } }
];

const LP = [
// ---- card 1: cases ----
// like casework #3 (rectangles in a strip of 5)
{ lp:0, t:'CP', skill:'CP.case', q:`A row of 7 parking spaces is empty. A long truck takes 1 or more spaces next to each other. How many different blocks of spaces could be used? (A block can be 1 space, all 7, or anything between.)`,
  c:['27','7','28','21','49'], a:2,
  h:[`Split by the size of the block: 1 space, 2 spaces, …, 7 spaces.`, `Size 1: 7 blocks. Size 2: 6 blocks (1–2, 2–3, …, 6–7). Keep going to size 7.`],
  steps:[`Split by size. A block of 1 space: <b>7</b> places. A block of 2: <b>6</b> places. A block of 3: <b>5</b> places.`, `Each time the block grows by 1, it fits in one place fewer: 4, 3, 2, and then 1 for all 7 spaces.`, `Add: 7 + 6 + 5 + 4 + 3 + 2 + 1 = <b>28</b>.`, `<b>Traps:</b> 27 forgets the block of all 7. 21 forgets the single spaces. 7 counts only the single spaces.`] },
// like casework #18 (3-digit numbers with digit sum 7)
{ lp:0, t:'CP', skill:'CP.case', q:`How many 3-digit numbers have digits that add up to 6? (Like 204 or 123.)`,
  c:['28','20','15','21','6'], a:3,
  h:[`Split by the first digit: 1, 2, 3, 4, 5 or 6. It can't be 0.`, `First digit 1: the other two add to 5 → 05, 14, 23, 32, 41, 50 → 6 numbers. Now first digit 2.`],
  steps:[`First digit 1: the other two add to 5 → 05, 14, 23, 32, 41, 50 → <b>6</b>.`, `First digit 2: they add to 4 → 04, 13, 22, 31, 40 → <b>5</b>.`, `First digit 3 → <b>4</b>. First digit 4 → <b>3</b>. First digit 5 → <b>2</b>. First digit 6: only 600 → <b>1</b>.`, `Add: 6 + 5 + 4 + 3 + 2 + 1 = <b>21</b>.`, `<b>Traps:</b> 28 lets the first digit be 0. 20 forgets 600. 6 stops after the first case.`] },
// like mock 2019 #25 (sharing apples, each gets at least 2)
{ lp:0, t:'CP', skill:'CP.case', q:`Kim, Lou and Max share 10 oranges. Each of them must get at least 2 oranges. In how many ways can they share them?`,
  c:['15','36','66','14','5'], a:0,
  h:[`Split by how many Kim gets: 2, 3, 4, … What is the most Kim can get if Lou and Max each need 2?`, `Kim 2 → Lou and Max share 8, each at least 2: Lou gets 2, 3, 4, 5 or 6 → 5 ways.`],
  steps:[`Split by Kim. Lou and Max need at least 4 together, so Kim gets 2, 3, 4, 5 or 6.`, `Kim 2: Lou gets 2 to 6 → <b>5</b> ways (Max gets the rest).`, `Kim 3: Lou gets 2 to 5 → <b>4</b>. Kim 4 → <b>3</b>. Kim 5 → <b>2</b>. Kim 6 → <b>1</b>.`, `Add: 5 + 4 + 3 + 2 + 1 = <b>15</b>.`, `<b>Traps:</b> 5 stops after the first case. 14 misses the last case (6, 2, 2). 36 only makes sure each one gets at least 1.`] },
{ lp: 0, realPr: '2018-19', skill: 'CP.case', key: 'C' },
{ lp: 0, realPr: '2019-25', skill: 'CP.comb', key: 'C' },

// ---- card 2: remainders and common multiples ----
// like divisors #6 (two buses, next time together)
{ lp:1, t:'NT', skill:'NT.divisors', q:`A ferry leaves the dock every 15 minutes, and a tour boat leaves every 25 minutes. They both leave at 9:00 AM. When is the next time they leave together?`,
  c:['9:40 AM','10:00 AM','3:15 PM','9:50 AM','10:15 AM'], a:4,
  h:[`"Next time together" → LCM of 15 and 25. List the multiples of 25 until 15 divides one.`, `25, 50, 75 → 75 = 15 × 5. So it is 75 minutes after 9:00.`],
  steps:[`Together again → a common multiple of 15 and 25. Next time → the LCM.`, `Multiples of 25: 25 no, 50 no, <b>75</b> yes (75 = 15 × 5).`, `75 minutes = 1 hour 15 minutes, so 9:00 → <b>10:15 AM</b>.`, `<b>Traps:</b> 9:40 adds 15 + 25. 3:15 PM uses 15 × 25 = 375 minutes. The boats meet then too, but not for the first time.`] },
// like the "same remainder every time" problems in the remainders lesson
{ lp:1, t:'NT', skill:'NT.remainders', q:`Omar has between 50 and 80 coins. When he puts them in rows of 5, there are 3 left over. When he puts them in rows of 7, there are also 3 left over. How many coins does he have?`,
  c:['73','70','68','38','78'], a:0,
  h:[`Take away the 3 extra coins. Now both 5 and 7 divide the number evenly.`, `The LCM of 5 and 7 is 35, so the number is 35 + 3, or 70 + 3, … Which one is between 50 and 80?`],
  steps:[`Without the 3 extra coins, both 5 and 7 divide the number → a multiple of <b>35</b>: 35, 70, 105, …`, `Put the 3 back: 38, <b>73</b>, 108, …`, `Between 50 and 80: <b>73</b>.`, `Check: 73 = 5 × 14 + 3 = 7 × 10 + 3 ✓`, `<b>Traps:</b> 70 forgets to put the 3 back. 38 is too small. 68 and 78 work for rows of 5 but not for rows of 7.`] },
// like the "one short" problem in the remainders lesson (remainders 2, 3, 4)
{ lp:1, t:'NT', skill:'NT.remainders', q:`What is the smallest positive whole number that leaves remainder 3 when divided by 4, remainder 5 when divided by 6, and remainder 8 when divided by 9?`,
  c:['36','23','35','37','215'], a:2,
  h:[`Look at each remainder: 3 is one less than 4, 5 is one less than 6, 8 is one less than 9. The number is always one short.`, `So the number + 1 is a multiple of 4, 6 and 9. Find their LCM.`],
  steps:[`Each remainder is one short of a full group. So <b>number + 1</b> is divisible by 4, 6 and 9.`, `LCM of 4, 6 and 9: multiples of 9 are 9, 18, 27, <b>36</b>. 36 is the first one that 4 and 6 both divide.`, `The number is 36 − 1 = <b>35</b>.`, `Check: 35 = 4 × 8 + 3 = 6 × 5 + 5 = 9 × 3 + 8 ✓`, `<b>Traps:</b> 36 and 37 forget to go one down. 23 works for 4 and 6 but not for 9. 215 = 4 × 6 × 9 − 1 works, but it isn't the smallest.`] },
// like mock 2019 #23 (fractions of the points, a small leftover)
{ lp:1, t:'NT', skill:'NT.divisors', q:`In a music club, 1/3 of the members are 6th graders, 2/5 are 7th graders, and 14 are 8th graders. The rest are teachers, and there are at most 3 teachers. How many members are in the club?`,
  c:['45','60','75','44','15'], a:1,
  h:[`You can only have whole people. So the number of members is a multiple of 3 and of 5. List the possible numbers.`, `Try 15, 30, 45, 60, 75. For each one, take away 1/3, 2/5 and 14. How many teachers are left?`],
  steps:[`1/3 and 2/5 of the club are whole numbers of people → the total is a multiple of 3 and 5, so of <b>15</b>.`, `<b>45:</b> 15 + 18 + 14 = 47. Too many people already ✗ (15 and 30 are too small too).`, `<b>60:</b> 20 + 24 + 14 = 58 → 2 teachers ✓`, `<b>75:</b> 25 + 30 + 14 = 69 → 6 teachers, too many ✗. Bigger clubs leave even more teachers.`, `The club has <b>60</b> members.`, `<b>Traps:</b> 44 is only the 6th and 7th graders. 15 is the LCM, just the starting point.`] },
{ lp: 1, realPr: '2019-23', skill: 'NT.remainders', key: 'B' },

// ---- card 3: overlap ----
// like casework #4 (1 to 30, multiples of 2 or 5)
{ lp:2, t:'CP', skill:'CP.case', q:`How many whole numbers from 1 to 60 are multiples of 3 or multiples of 5 (or both)?`,
  c:['32','28','24','4','20'], a:1,
  h:[`Count each list, then subtract the numbers that are on both.`, `Multiples of 3: 60 ÷ 3 = 20. Multiples of 5: 60 ÷ 5 = 12. On both: multiples of 15.`],
  steps:[`Multiples of 3: 60 ÷ 3 = <b>20</b>. Multiples of 5: 60 ÷ 5 = <b>12</b>.`, `On both lists (multiples of 15): 15, 30, 45, 60 → <b>4</b>.`, `20 + 12 − 4 = <b>28</b>.`, `<b>Traps:</b> 32 counts 15, 30, 45 and 60 twice. 24 subtracts the 4 two times.`] },
// like casework #14 (piano, guitar, neither: how many both?)
{ lp:2, t:'CP', skill:'CP.case', q:`There are 40 campers. 23 of them went hiking, 19 went fishing, and 6 did neither. How many campers did both?`,
  c:['2','34','15','8','11'], a:3,
  h:[`First take away the 6 who did neither. How many campers did at least one thing?`, `40 − 6 = 34 did at least one. But 23 + 19 = 42. Why is 42 bigger than 34?`],
  steps:[`At least one: 40 − 6 = <b>34</b> campers.`, `Add the lists: 23 + 19 = <b>42</b>. That is more than 34 because the "both" campers were counted twice.`, `Both: 42 − 34 = <b>8</b>.`, `Check: only hiking 15, both 8, only fishing 11, neither 6 → 15 + 8 + 11 + 6 = 40 ✓`, `<b>Traps:</b> 2 = 42 − 40 forgets the 6 who did neither. 15 is only hiking and 11 is only fishing.`] },
// like mock 2019 #15 (sunglasses and caps)
{ lp:2, t:'CP', skill:'CP.prob', q:`At a fair, 24 people wear a hat and 40 people wear a wristband. Some wear both. If you pick one of the hat people at random, the probability that they also wear a wristband is 1/3. If you pick one of the wristband people at random, what is the probability that they also wear a hat?`,
  c:['1/3','3/5','1/8','2/3','1/5'], a:4,
  h:[`First find how many people wear both. Use the hat people: 1/3 of 24.`, `8 people wear both. Now you pick from the 40 wristband people. How many of those also wear a hat?`],
  steps:[`1/3 of the 24 hat people wear both: 24 ÷ 3 = <b>8</b> people.`, `Those same 8 people are also among the wristband people.`, `Now pick from the <b>40</b> wristband people: 8/40 = <b>1/5</b>.`, `<b>Traps:</b> 1/3 thinks the chance is the same both ways, but the groups have different sizes. 3/5 = 24/40 thinks every hat person has a wristband. 1/8 = 8/64 divides by the two groups added up.`] },
{ lp: 2, realPr: '2008-11', skill: 'CP.case' },
{ lp: 2, realPr: '2019-15', skill: 'CP.prob', key: 'B' },

// ---- card 4: digit puzzles ----
// like fixit #8 (two-digit numbers with a given digit sum)
{ lp:3, t:'NT', skill:'NT.digits', q:`The digits of a two-digit number add up to 11. The units digit is 3 more than the tens digit. What is the number?`,
  c:['47','74','38','58','65'], a:0,
  h:[`List the digit pairs that add up to 11: 2 and 9, 3 and 8, 4 and 7, 5 and 6.`, `Which pair has digits that are 3 apart? Then put the bigger digit in the units place.`],
  steps:[`Pairs that add to 11: 2 and 9, 3 and 8, 4 and 7, 5 and 6.`, `3 apart: <b>4 and 7</b>.`, `The units digit is the bigger one → <b>47</b>.`, `<b>Traps:</b> 74 has the digits the wrong way around. 58 has digits 3 apart, but 5 + 8 = 13.`] },
// like fixit #8 (digit sum 9 and divisible by 6)
{ lp:3, t:'NT', skill:'NT.digits', q:`How many two-digit numbers have digits that add up to 12 and are divisible by 4?`,
  c:['7','1','2','3','4'], a:2,
  h:[`List every two-digit number with digit sum 12. Start at 39.`, `39, 48, 57, 66, 75, 84, 93. Now test each one: does 4 divide it?`],
  steps:[`Digit sum 12: 39, 48, 57, 66, 75, 84, 93.`, `Divisible by 4 → must be even: 48, 66, 84.`, `48 = 4 × 12 ✓, 84 = 4 × 21 ✓, but 66 ÷ 4 leaves 2 ✗`, `So there are <b>2</b> numbers.`, `<b>Traps:</b> 3 counts 66, but even is not enough for 4. 7 forgets the "divisible by 4" part.`] },
// like casework #11 and counting #17 (comparing the digits of a number)
{ lp:3, t:'NT', skill:'NT.digits', q:`When the two digits of a two-digit number are swapped, the number gets bigger by 36. How many two-digit numbers work?`,
  c:['4','5','6','1','9'], a:1,
  h:[`Write the number as 10t + u. After the swap it is 10u + t. Subtract them.`, `(10u + t) − (10t + u) = 9u − 9t. That must be 36, so u − t = 4.`],
  steps:[`Before: 10t + u. After: 10u + t. The difference is 9u − 9t = 9 × (u − t).`, `9 × (u − t) = 36 → <b>u − t = 4</b>.`, `The tens digit starts at 1: 15, 26, 37, 48, 59 → <b>5</b> numbers.`, `Check: 51 − 15 = 36 ✓ and 95 − 59 = 36 ✓`, `<b>Traps:</b> 6 also counts 04, which isn't a two-digit number. 4 is the difference of the digits, not how many numbers there are.`] },
// like casework #11 and fixit #8: an equation with digits, then find all of them
{ lp:3, t:'NT', skill:'NT.digits', q:`Some two-digit numbers are exactly 7 times the sum of their digits. What do you get when you add all of these numbers together?`,
  c:['84','126','147','189','210'], a:4,
  h:[`Write the number as 10t + u, and set it equal to 7 × (t + u).`, `10t + u = 7t + 7u → 3t = 6u → t = 2u. So the tens digit is twice the units digit.`],
  steps:[`10t + u = 7 × (t + u) = 7t + 7u.`, `Take 7t and u from both sides: 3t = 6u, so <b>t = 2u</b>.`, `Units digit 1, 2, 3, 4 → the numbers 21, 42, 63, 84. (Units digit 5 would need tens digit 10.)`, `Check: 63 = 7 × (6 + 3) ✓`, `Add: 21 + 42 + 63 + 84 = <b>210</b>.`, `<b>Traps:</b> 189 forgets 21. 126 forgets 84. 84 is only the biggest one.`] },
{ lp: 3, realPr: '2014-22', skill: 'NT.digits' },

// ---- card 5: count the opposite ----
// like casework #6 (3-letter codes with at least one A)
{ lp:4, t:'CP', skill:'CP.case', q:`A sticker strip has 3 spots. Each spot gets a star, a moon, a sun or a cloud, and the same sticker can be used again. How many different strips have at least one star?`,
  c:['27','64','48','37','16'], a:3,
  h:[`Opposite of "at least one star": no star at all. Count all strips, then the strips with no star.`, `All: 4 × 4 × 4 = 64. No star: each spot has 3 choices.`],
  steps:[`All strips: 4 × 4 × 4 = <b>64</b>.`, `Opposite, no star: 3 × 3 × 3 = <b>27</b>.`, `At least one star: 64 − 27 = <b>37</b>.`, `<b>Traps:</b> 27 is the opposite. 48 = 3 × 16 picks a spot for a star and fills the rest any way, so strips with 2 or 3 stars are counted again. 16 only counts a star in the first spot.`] },
// like casework #9 (two dice, sum at least 4)
{ lp:4, t:'CP', skill:'CP.case', q:`Two dice (6 sides each) are rolled. Of the 36 possible outcomes, how many have a sum less than 10?`,
  c:['30','6','33','26','8'], a:0,
  h:[`Sums 2 to 9 are a lot of cases. What is the opposite?`, `The opposite is a sum of 10, 11 or 12. Sum 10: (4, 6), (5, 5), (6, 4). Now count sums 11 and 12.`],
  steps:[`Opposite of "less than 10": sum 10, 11 or 12.`, `Sum 10: (4, 6), (5, 5), (6, 4) → <b>3</b>. Sum 11: (5, 6), (6, 5) → <b>2</b>. Sum 12: (6, 6) → <b>1</b>.`, `The opposite has 3 + 2 + 1 = <b>6</b> outcomes.`, `Sum less than 10: 36 − 6 = <b>30</b>.`, `<b>Traps:</b> 33 counts each of the sums 10, 11, 12 as just one outcome. 26 leaves out sum 9. 6 is the opposite.`] },
// like casework #8 (4 flips, at least 2 tails) and probability #16
{ lp:4, t:'CP', skill:'CP.case', q:`A coin is flipped 6 times. Of the 64 possible outcomes (like HTTHTH), how many have at least 2 heads?`,
  c:['63','58','57','15','7'], a:2,
  h:[`The opposite of "at least 2 heads" has two cases: 0 heads, or exactly 1 head.`, `0 heads: TTTTTT → 1 outcome. Exactly 1 head: the H can be in any of the 6 spots.`],
  steps:[`All outcomes: <b>64</b>.`, `Opposite, 0 heads: TTTTTT → <b>1</b>.`, `Opposite, exactly 1 head: the H goes in one of 6 spots → <b>6</b>.`, `At least 2 heads: 64 − 1 − 6 = <b>57</b>.`, `<b>Traps:</b> 63 only takes away 0 heads. 58 only takes away 1 head. 7 is the opposite. 15 is <b>exactly</b> 2 heads.`] },
// like casework #15 (3-digit numbers with at least one even digit)
{ lp:4, t:'CP', skill:'CP.case', q:`How many 3-digit numbers have at least one digit 7? (Like 174 or 707.)`,
  c:['648','271','280','225','252'], a:4,
  h:[`Opposite: no 7 at all. Count all 3-digit numbers, then the ones with no 7.`, `All: 900. No 7: the first digit can't be 0 or 7 → 8 choices. Each other digit has 9 choices.`],
  steps:[`All 3-digit numbers, 100 to 999: <b>900</b>.`, `Opposite, no 7: the first digit is not 0 and not 7 → <b>8</b> choices. The other two digits: <b>9</b> choices each.`, `8 × 9 × 9 = <b>648</b>.`, `At least one 7: 900 − 648 = <b>252</b>.`, `<b>Traps:</b> 271 = 1000 − 729 lets the first digit be 0. 280 = 100 + 90 + 90 counts numbers like 177 more than once. 225 is <b>exactly</b> one 7. 648 is the opposite.`] },
{ lp: 4, realPr: '2016-17', skill: 'CP.case' },

// ---- card 6: primes and divisors ----
// like primes #10 (largest prime factor of 999) and fixit #2 (2022)
{ lp:5, t:'NT', skill:'NT.primes', q:`What is the largest prime factor of 930?`,
  c:['93','31','5','155','15'], a:1,
  h:[`Make a factor tree. 930 ends in 0, so start with 10 × 93.`, `10 = 2 × 5. Is 93 prime? Add its digits: 9 + 3 = 12, so 3 divides it.`],
  steps:[`930 = 10 × 93 = 2 × 5 × 93.`, `93 is not prime: 9 + 3 = 12, so 3 divides it. 93 = 3 × 31.`, `930 = 2 × 3 × 5 × 31, and 31 is prime. The largest is <b>31</b>.`, `<b>Traps:</b> 93 and 155 = 5 × 31 divide 930, but they aren't prime.`] },
// like divisors #2 (divisors of 240) and boss1 #3 (divisors of 200)
{ lp:5, t:'NT', skill:'NT.divisors', q:`How many positive divisors does 180 have?`,
  c:['4','8','9','18','17'], a:3,
  h:[`Factor tree first. Then add 1 to each exponent and multiply.`, `180 = 18 × 10 = 2² × 3² × 5. The exponents are 2, 2 and 1.`],
  steps:[`180 = 18 × 10 = (2 × 3 × 3) × (2 × 5) = <b>2² × 3² × 5</b>.`, `The exponents are 2, 2, 1. Add 1 to each: 3, 3, 2.`, `Multiply: 3 × 3 × 2 = <b>18</b>.`, `Why + 1? Each divisor can use 0, 1 or 2 twos. That is 3 choices.`, `<b>Traps:</b> 4 = 2 × 2 × 1 forgets to add 1. 9 forgets the 5, because 5 also has an exponent: 1.`] },
// like boss1 #10 (exactly 3 divisors, 1 to 30)
{ lp:5, t:'NT', skill:'NT.divisors', q:`How many whole numbers from 1 to 150 have exactly 3 positive divisors?`,
  c:['5','12','6','4','11'], a:0,
  h:[`Try small numbers: 4 has divisors 1, 2, 4. And 9 has 1, 3, 9. What kind of numbers are these?`, `They are squares of primes: 2 × 2, 3 × 3, 5 × 5, … Keep going until you pass 150.`],
  steps:[`Exactly 3 divisors means 1, a prime p, and p × p. So the number is the <b>square of a prime</b>.`, `2² = 4, 3² = 9, 5² = 25, 7² = 49, 11² = 121.`, `13² = 169 is too big. So there are <b>5</b>.`, `<b>Traps:</b> 12 counts every square (16 has 5 divisors: 1, 2, 4, 8, 16). 6 also counts 1, which has only one divisor. 4 forgets 121.`] },
// like divisors #2 (divisors of 240) with one more step
{ lp:5, t:'NT', skill:'NT.divisors', q:`How many of the positive divisors of 720 are even?`,
  c:['30','6','15','8','24'], a:4,
  h:[`Factor tree, then count all divisors. Then count the odd ones, which use no 2 at all, and subtract.`, `720 = 72 × 10 = 2⁴ × 3² × 5. All divisors: 5 × 3 × 2.`],
  steps:[`720 = 72 × 10 = <b>2⁴ × 3² × 5</b>.`, `All divisors: (4 + 1) × (2 + 1) × (1 + 1) = 5 × 3 × 2 = <b>30</b>.`, `Odd divisors use no 2, so only 3² × 5 matters: 3 × 2 = <b>6</b>.`, `Even divisors: 30 − 6 = <b>24</b>.`, `<b>Traps:</b> 30 is all the divisors. 6 is the odd ones. 15 guesses that half are even.`] },
{ lp: 5, realPr: '2012-18', skill: 'NT.primes' }
];
LP.forEach(p => { p.ref = p.lp; });                       // each practice problem's "📘 Review the lesson card" button
const Q = LP;

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'How do you split a problem into cases?', model: 'Pick one thing to split by (the size, the first digit, what the first person gets). Go through it in order, count each case, then add. Check the first and last case.' },
 { q: 'When do you use the LCM?', model: 'When a number must fit evenly into two sizes, or when two things happen together again. If the same leftover appears each time, add it to a multiple of the LCM.' },
 { q: 'What do you do when two groups overlap?', model: 'A or B = A + B − both, because the "both" people were counted twice. To find both: A + B − (A or B).' },
 { q: 'How do you write a two-digit number with letters?', model: '10t + u, where t is the tens digit (not 0) and u is the units digit. With the digits swapped it is 10u + t.' },
 { q: 'When do you count the opposite?', model: 'When you see "at least one" or "has a repeat", or when what you want has many more cases than what you don\'t want. Then wanted = all − opposite.' },
 { q: 'What is the first step in a prime or divisor problem?', model: 'Make the factor tree all the way down to primes. For prime factors, read them off. For the number of divisors, add 1 to each exponent and multiply.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });
// ⚡ One-line rule at the top of each card, and how to change it for different questions.
const QUICK = [
 { rule: `Split by one thing, count each case in order, then add.`, vary: [`Digit problems → split by the first digit (never 0)`, `Sharing → split by what the first person gets`, `Rectangles in a strip of 4 squares → split by length: 4 + 3 + 2 + 1 = 10`] },
 { rule: `Fits evenly into both → a multiple of the LCM. Same leftover each time → multiple of the LCM + leftover.`, vary: [`1/3 and 1/4 of a team are whole kids → the team is a multiple of 12`, `Always one short → multiple of the LCM − 1`, `Next time together → start time + LCM`] },
 { rule: `A or B = A + B − both.`, vary: [`Neither → everyone − (A or B)`, `Want both → A + B − (A or B)`, `Pick from group A, chance of also being in B → both ÷ A`] },
 { rule: `Tens digit t, units digit u → the number is 10t + u.`, vary: [`Swap the digits → 10u + t`, `Units digit is 2 more than the tens digit → u = t + 2`, `Only a few numbers fit → list them all and test each one`] },
 { rule: `Wanted = all − opposite.`, vary: [`Two dice, at least one 6 → 36 − 25 = 11`, `Has a repeat → all − (all different)`, `At least 2 → all − (none) − (exactly 1)`] },
 { rule: `Factor tree first. Number of divisors = (each exponent + 1), multiplied.`, vary: [`72 = 2³ × 3² → 4 × 3 = 12 divisors`, `Largest prime factor → go all the way down to primes, then read it off`, `Even divisors → all divisors − odd divisors`] }
];
lessonCards.forEach((c, i) => { if (QUICK[i]) c.quick = QUICK[i]; });

registerSet({
  id: '2027-01-05-review-6', kind: 'practice', warmupFrom: '2027-01-04-review-5', limitMin: 40, color: '#b0457b',
  titleText: 'Review Day 6', title: '🔁 Review Day 6',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Last review day: cases, overlap and counting the opposite, plus common multiples, digit puzzles and divisors. Every problem is like one that was tricky before, so name the tool first, then solve.</p>`,
  lessonCards, topics: TOPIC, questions: Q, interleave: true, realN: 0
});
})();
