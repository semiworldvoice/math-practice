// Daily set. Review week, Day 1: counting & probability + number theory, every problem is like an earlier one.
// Interleaved format: 6 short cards (C&P and NT take turns), then 5 problems per card: 4 look-alikes of earlier problems + 1 real AMC stub.
(function () {
const cell = 'border:1px solid #c9d3e6;padding:3px 9px;text-align:center';
const diceTable = hl => {
  let h = `<table style="border-collapse:collapse;margin:8px 0;font-size:16px"><tr><th style="${cell}">red ↓ · blue →</th>` + [1, 2, 3, 4, 5, 6].map(b => `<th style="${cell}">${b}</th>`).join('') + '</tr>';
  for (let r = 1; r <= 6; r++) {
    h += `<tr><th style="${cell}">${r}</th>`;
    for (let b = 1; b <= 6; b++) h += `<td style="${cell}${hl(r, b) ? ';background:#ffe08a;color:#222;font-weight:bold' : ''}">${r + b}</td>`;
    h += '</tr>';
  }
  return h + '</table>';
};

const lessonCards = [
{ title: '1. Dice and coins: wanted ÷ all',
  html: `<div class="ex"><b>Example:</b> roll two dice. What is P(sum is 5)?<br>
  ${diceTable((r, b) => r + b === 5)}
  <b>All:</b> 6 × 6 = 36 cells.<br>
  <b>Wanted:</b> (1,4), (2,3), (3,2), (4,1) → 4 cells.<br>
  <b>Divide:</b> 4/36 = <b>1/9</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> saying "there are 11 sums, so 1/11". The sums are not equally likely. Count <b>cells</b>. Also, (1,4) and (4,1) are two different rolls, just like HT and TH are two different coin patterns.</div>`,
  check: { q: `Two fair dice are rolled. What is the probability that the sum is 11?`, c: ['1/11', '1/36', '1/18', '1/12', '1/6'], a: 2,
    hint: `Which cells of the table say 11? You need a 5 and a 6.`,
    steps: [`All: 6 × 6 = <b>36</b> cells.`,
      `Wanted: (5,6) and (6,5) → <b>2</b> cells.`,
      `Divide: 2/36 = <b>1/18</b>.`,
      `<b>Traps:</b> 1/36 forgets that (5,6) and (6,5) are different rolls. 1/11 counts sums, not cells.`],
    why: `(5,6) and (6,5) are 2 of the 36 cells → 1/18.` } },

{ title: '2. Factor trees for big numbers',
  html: `<div class="ex"><b>Example:</b> find all the prime factors of 858.<br>
  858 is even: 858 = 2 × 429<br>
  429 has digit sum 15, so 3 works: 429 = 3 × 143<br>
  143: not 2, 3, 5 or 7. Try 11: 143 = 11 × 13<br>
  11 and 13 are prime, so stop.<br>
  858 = <b>2 × 3 × 11 × 13</b></div>
  <div class="why"><b>⚠️ The usual mistake:</b> stopping too early. 143 looks prime, but it isn't. A factor like 143 or 429 is never a "prime factor". Keep splitting until every piece is prime.</div>`,
  check: { q: `What is the sum of the <b>different</b> prime factors of 60?`, c: ['12', '10', '8', '30', '19'], a: 1,
    hint: `Start with 60 = 2 × 30. Keep splitting. Then use each different prime once.`,
    steps: [`60 = 2 × 30, 30 = 2 × 15, and 15 = 3 × 5.`,
      `So 60 = 2 × 2 × 3 × 5. The different primes are <b>2, 3, 5</b>.`,
      `Add: 2 + 3 + 5 = <b>10</b>.`,
      `<b>Traps:</b> 12 counts the 2 twice. 8 forgets the 2. 19 = 4 + 15, but 4 and 15 are not prime.`],
    why: `60 = 2 × 2 × 3 × 5, and 2 + 3 + 5 = 10.` } },

{ title: '3. At least one = 1 − none',
  html: `<div class="ex"><b>Example:</b> a spinner has 5 equal sections, and 1 is red. Spin it twice. What is P(red at least once)?<br>
  <b>None:</b> not red, then not red → 4/5 × 4/5 = 16/25<br>
  <b>At least one:</b> 1 − 16/25 = <b>9/25</b></div>
  <p>Does the question say heads <b>in a row</b>? Then write the list of patterns and look for HH.</p>
  <div class="why"><b>⚠️ The usual mistake:</b> adding 1/5 + 1/5 = 2/5. That counts "red both times" twice. The other mistake is stopping at 16/25. That is the opposite of what you want.</div>`,
  check: { q: `Three fair coins are flipped. What is the probability of getting at least one tail?`, c: ['1/8', '1/2', '7/8', '3/4', '3/8'], a: 2,
    hint: `The opposite is "no tails". How many of the 8 patterns have no tails?`,
    steps: [`All: 2 × 2 × 2 = <b>8</b> patterns.`,
      `No tails: only HHH → <b>1/8</b>.`,
      `At least one tail: 1 − 1/8 = <b>7/8</b>.`,
      `<b>Traps:</b> 1/8 is the opposite. 3/8 is "exactly one tail".`],
    why: `Only HHH has no tails, so 1 − 1/8 = 7/8.` } },

{ title: '4. Is it prime? Two-prime puzzles',
  html: `<div class="ex"><b>Example:</b> two primes multiply to 209. What is their sum?<br>
  2? 209 is odd ✗<br>
  3? Digit sum 11 ✗<br>
  5? It ends in 9 ✗<br>
  7? 7 × 29 = 203, 6 left over ✗<br>
  11? 11 × 19 = 209 ✓<br>
  Sum: 11 + 19 = <b>30</b></div>
  <div class="why"><b>⚠️ The usual mistake:</b> giving up after 2, 3 and 5 and calling it prime. Always test 7, 11 and 13 too. And never use 1 × 209: <b>1 is not a prime number</b>.</div>`,
  check: { q: `Which of these numbers is prime?`, c: ['53', '39', '49', '63', '77'], a: 0,
    hint: `Test each number: is it in the 3 times table? Is it in the 7 times table?`,
    steps: [`39 = 3 × 13 ✗. 49 = 7 × 7 ✗.`,
      `63 = 7 × 9 ✗. 77 = 7 × 11 ✗.`,
      `53: not 2, 3, 5 or 7, and 11 × 11 = 121 is bigger than 53. So <b>53</b> is prime.`],
    why: `The others split: 3 × 13, 7 × 7, 7 × 9, 7 × 11. Only 53 is prime.` } },

{ title: '5. AND means multiply, then add the cases',
  html: `<div class="ex"><b>Example:</b> each day the chance of rain is 1/4. What is P(rain on exactly one of two days)?<br>
  <b>Case 1:</b> rain AND dry → 1/4 × 3/4 = 3/16<br>
  <b>Case 2:</b> dry AND rain → 3/4 × 1/4 = 3/16<br>
  <b>Add the cases:</b> 3/16 + 3/16 = 6/16 = <b>3/8</b></div>
  <div class="why"><b>⚠️ The usual mistake:</b> stopping after one case (3/16). Ask: "Is there another way it can happen?" The other mistake is adding when the word is AND. AND makes a chance <b>smaller</b>, so multiply.</div>`,
  check: { q: `A spinner has 5 equal sections numbered 1 to 5. You spin it once and flip a fair coin. What is the probability of getting a 3 AND tails?`, c: ['7/10', '1/5', '1/2', '1/10', '1/7'], a: 3,
    hint: `Find each part alone: P(3) and P(tails). AND means multiply.`,
    steps: [`P(3) = <b>1/5</b>.`,
      `P(tails) = <b>1/2</b>.`,
      `AND → multiply: 1/5 × 1/2 = <b>1/10</b>.`,
      `<b>Trap:</b> 7/10 = 1/5 + 1/2 adds instead of multiplying.`],
    why: `1/5 × 1/2 = 1/10.` } },

{ title: '6. How many divisors?',
  html: `<div class="ex"><b>Example:</b> how many divisors does 180 have?<br>
  <b>Factor:</b> 180 = 2² × 3² × 5¹<br>
  <b>Add 1 to each exponent:</b> 3, 3, 2<br>
  <b>Multiply:</b> 3 × 3 × 2 = <b>18</b></div>
  <p>Why add 1? A divisor can use zero, one or two 2s. That is 3 choices, not 2.</p>
  <div class="why"><b>⚠️ The usual mistake:</b> forgetting the + 1 (2 × 2 × 1 = 4), or adding 3 + 3 + 2 = 8. You make a choice for each prime, so <b>multiply</b>.</div>`,
  check: { q: `How many positive divisors does 45 have?`, c: ['2', '4', '5', '6', '9'], a: 3,
    hint: `45 = 3² × 5¹. Add 1 to each exponent, then multiply.`,
    steps: [`Factor: 45 = 9 × 5 = 3² × 5¹.`,
      `Exponents 2 and 1 → add 1 → <b>3</b> and <b>2</b>.`,
      `Multiply: 3 × 2 = <b>6</b>. Check: 1, 3, 5, 9, 15, 45 ✓`,
      `<b>Traps:</b> 5 adds 3 + 2. 4 forgets 1 and 45. 2 forgets the + 1.`],
    why: `45 = 3² × 5¹ → 3 × 2 = 6.` } }
];

const LP = [
// ---------- card 1: dice table and coin list ----------
// like probability #2 (rolling doubles)
{ lp:0, t:'CP', skill:'CP.prob', q:`A red die and a blue die are rolled. What is the probability that the blue number is exactly 1 more than the red number?`,
  c:['1/6','5/36','1/36','5/18','5/11'], a:1,
  h:[`Use the dice table: 36 cells. List the (red, blue) cells that work, starting with red 1.`, `Red 1 needs blue 2: (1,2). Then (2,3). Keep going. Does red 6 work?`],
  steps:[`All: 6 × 6 = <b>36</b> cells.`, `Wanted: (1,2), (2,3), (3,4), (4,5), (5,6) → <b>5</b> cells.`, `Divide: <b>5/36</b>.`, `<b>Traps:</b> 1/6 counts red 6 too, but there is no blue 7. 5/18 also counts red being 1 more than blue.`] },

// like probability #5 (4 coins, exactly 2 heads)
{ lp:0, t:'CP', skill:'CP.prob', q:`Four fair coins are flipped. What is the probability of getting exactly 3 heads?`,
  c:['1/4','3/4','1/5','1/16','1/2'], a:0,
  h:[`List the patterns with exactly 3 heads. All: 2 × 2 × 2 × 2 patterns.`, `There are 16 patterns in all. Exactly 3 heads means exactly 1 tail. Where can the T go?`],
  steps:[`All: 2 × 2 × 2 × 2 = <b>16</b> patterns.`, `Exactly 3 heads: THHH, HTHH, HHTH, HHHT → <b>4</b> patterns.`, `Divide: 4/16 = <b>1/4</b>.`, `<b>Traps:</b> 3/4 is "3 out of 4 coins", not patterns. 1/16 counts just one pattern. 1/5 treats 0, 1, 2, 3, 4 heads as equally likely.`] },

// like probability #14 (the sum is prime)
{ lp:0, t:'CP', skill:'CP.prob', q:`Two fair dice are rolled. What is the probability that the sum is a multiple of 3?`,
  c:['4/11','7/36','11/36','1/3','1/9'], a:3,
  h:[`Which sums work? 3, 6, 9 and 12. Count the cells for each sum, then add.`, `Sum 3 has 2 cells: (1,2) and (2,1). Now count the cells for sums 6, 9 and 12.`],
  steps:[`All: <b>36</b> cells. The sums that work are 3, 6, 9 and 12.`, `Sum 3 → 2 cells. Sum 6 → 5 cells: (1,5), (2,4), (3,3), (4,2), (5,1).`, `Sum 9 → 4 cells: (3,6), (4,5), (5,4), (6,3). Sum 12 → 1 cell: (6,6).`, `Add: 2 + 5 + 4 + 1 = <b>12</b> cells.`, `Divide: 12/36 = <b>1/3</b>.`, `<b>Traps:</b> 4/11 counts sums, not cells. 7/36 counts (1,2) and (2,1) as the same roll. 11/36 forgets (6,6).`] },

// like probability #15 (3 dice, the sum is 10)
{ lp:0, t:'CP', skill:'CP.prob', q:`Three fair dice are rolled. What is the probability that the sum of the three numbers is 6?`,
  c:['1/16','1/72','1/24','5/18','5/108'], a:4,
  h:[`All: 6 × 6 × 6. Fix the first die, then count cells for the other two dice.`, `If the first die is 1, the other two must add to 5. That is 4 cells. Now try 2, 3 and 4 for the first die.`],
  steps:[`All: 6 × 6 × 6 = <b>216</b> rolls.`, `First die 1 → the other two add to 5 → <b>4</b> ways. First die 2 → they add to 4 → <b>3</b> ways.`, `First die 3 → they add to 3 → <b>2</b> ways. First die 4 → they add to 2 → <b>1</b> way. Then stop: 5 is too big.`, `Add the cases: 4 + 3 + 2 + 1 = <b>10</b> rolls.`, `Divide: 10/216 = <b>5/108</b>.`, `<b>Traps:</b> 1/16 treats the 16 sums as equally likely. 1/72 forgets that 1-2-3 and 3-2-1 are different rolls. 5/18 divides by 36, but there are three dice.`] },

{ lp:0, realPr:'2019-6', skill:'CP.prob', key:'C' },

// ---------- card 2: factor trees ----------
// like primes #5 (sum of the different prime factors of 2024)
{ lp:1, t:'NT', skill:'NT.primes', q:`What is the sum of the <b>different</b> prime factors of 140?`,
  c:['16','12','14','39','70'], a:2,
  h:[`Make a factor tree. 140 is even, so start by dividing by 2.`, `140 = 2 × 70 and 70 = 2 × 35. Now split 35.`],
  steps:[`140 is even: 140 = 2 × 70, and 70 = 2 × 35.`, `35 = 5 × 7, and both are prime. So 140 = 2 × 2 × 5 × 7.`, `"Different" → use 2 only once: 2 + 5 + 7 = <b>14</b>.`, `<b>Traps:</b> 16 counts the 2 twice. 12 forgets the 2. 39 = 4 + 35, but 4 and 35 are not prime.`] },

// like primes #10 (largest prime factor of 999)
{ lp:1, t:'NT', skill:'NT.primes', q:`What is the largest prime factor of 855?`,
  c:['5','19','57','95','171'], a:1,
  h:[`Make a factor tree. 855 ends in 5, so divide by 5 first.`, `855 = 5 × 171. The digit sum of 171 is 9, so 3 works. Keep splitting.`],
  steps:[`855 ends in 5: 855 = 5 × 171.`, `171 has digit sum 9, so divide by 3: 171 = 3 × 57.`, `57 has digit sum 12, so divide by 3 again: 57 = 3 × 19. And 19 is prime.`, `855 = 3 × 3 × 5 × 19. The largest prime is <b>19</b>.`, `<b>Traps:</b> 57, 95 and 171 are factors, but they are not prime. They all still split.`] },

// like fix-it #1 (sum of the different prime factors of 1001)
{ lp:1, t:'NT', skill:'NT.primes', q:`What is the sum of the <b>different</b> prime factors of 1309?`,
  c:['28','18','194','35','24'], a:3,
  h:[`2, 3 and 5 don't work. Test 7 next.`, `1309 = 7 × 187. Is 187 prime? Test 11.`],
  steps:[`1309 is odd, its digit sum is 13, and it doesn't end in 0 or 5. So 2, 3 and 5 don't work.`, `Try 7: 1309 = 7 × 187 ✓.`, `Don't stop! Try 11 on 187: 187 = 11 × 17 ✓. Both are prime.`, `Add: 7 + 11 + 17 = <b>35</b>.`, `<b>Traps:</b> 194 = 7 + 187 stops too early, because 187 is not prime. 28 = 11 + 17 forgets the 7.`] },

// like fix-it #2 (largest prime factor of 2022)
{ lp:1, t:'NT', skill:'NT.primes', q:`What is the largest prime factor of 2046?`,
  c:['31','11','341','682','1023'], a:0,
  h:[`Split 2046 step by step: first divide by 2, then use the digit sum.`, `2046 = 2 × 1023, and 1023 has digit sum 6. Divide by 3. Then test 7 and 11 on what is left.`],
  steps:[`2046 is even: 2046 = 2 × 1023.`, `1023 has digit sum 6: 1023 = 3 × 341.`, `341 looks prime. Test it: 7 × 48 = 336 leaves 5 ✗. But 11 × 31 = 341 ✓.`, `31 is prime. So 2046 = 2 × 3 × 11 × 31, and the largest prime is <b>31</b>.`, `<b>Traps:</b> 341 looks prime, but it is 11 × 31. 682 and 1023 are factors, but not prime.`] },

{ lp:1, realPr:'2016-9', skill:'NT.primes' },

// ---------- card 3: at least one = 1 - none ----------
// like probability #7 (spinner with 4 sections, red at least once)
{ lp:2, t:'CP', skill:'CP.prob', q:`A spinner has 10 equal sections, and exactly 1 of them is gold. It is spun twice. What is the probability that it lands on gold at least once?`,
  c:['1/5','81/100','1/100','9/50','19/100'], a:4,
  h:[`"At least once" → find P(no gold at all), then do 1 − that.`, `Not gold on one spin: 9/10. Not gold both times: 9/10 × 9/10.`],
  steps:[`Opposite of "at least once": <b>no gold at all</b>.`, `No gold on both spins: 9/10 × 9/10 = <b>81/100</b>.`, `At least once: 1 − 81/100 = <b>19/100</b>.`, `<b>Traps:</b> 1/5 = 1/10 + 1/10 counts "gold both times" twice. 81/100 is the opposite. 9/50 is "exactly once".`] },

// like probability #6 (two dice, at least one shows a 1 or a 2)
{ lp:2, t:'CP', skill:'CP.prob', q:`Two fair dice are rolled. What is the probability that at least one of them shows a 3 or higher?`,
  c:['1/9','4/9','8/9','2/3','35/36'], a:2,
  h:[`Find the opposite first: neither die shows a 3 or higher. What numbers are left?`, `Each die must be a 1 or a 2. So "none" has 2 × 2 cells out of 36.`],
  steps:[`Opposite: neither die is 3 or higher, so both dice show 1 or 2.`, `That is 2 × 2 = <b>4</b> cells out of 36: 4/36 = <b>1/9</b>.`, `At least one: 1 − 1/9 = <b>8/9</b>.`, `<b>Traps:</b> 1/9 is the opposite. 4/9 is "both are 3 or higher". 35/36 only takes away (1,1).`] },

// like probability #16 (6 flips, at least 2 heads AND at least 2 tails)
{ lp:2, t:'CP', skill:'CP.prob', q:`A fair coin is flipped 5 times. What is the probability of getting at least 2 heads AND at least 2 tails?`,
  c:['5/8','13/16','15/16','5/16','3/8'], a:0,
  h:[`Count the opposite. Which numbers of heads are NOT allowed?`, `Not allowed: 0, 1, 4 or 5 heads. 0 heads is 1 pattern. 1 head is 5 patterns.`],
  steps:[`All: 2 × 2 × 2 × 2 × 2 = <b>32</b> patterns.`, `Not allowed: 0 heads → 1. 1 head → 5. 4 heads (only 1 tail) → 5. 5 heads → 1.`, `Not allowed: 1 + 5 + 5 + 1 = <b>12</b>. Allowed: 32 − 12 = <b>20</b>.`, `Divide: 20/32 = <b>5/8</b>.`, `<b>Traps:</b> 13/16 forgets "at least 2 tails". 15/16 only takes away all heads and all tails. 3/8 is the opposite.`] },

// like real 2013 AMC 8 #8 (heads in a row), with one more coin
{ lp:2, t:'CP', skill:'CP.prob', q:`A fair coin is flipped 4 times. What is the probability that there are at least 2 heads in a row somewhere?`,
  c:['11/16','3/4','7/16','1/2','1/4'], a:3,
  h:[`List the patterns and look for HH. Go by the number of heads: 4, 3, then 2.`, `4 heads: HHHH works. 3 heads: HHHT, HHTH, HTHH, THHH all have an HH. Now check the patterns with 2 heads.`],
  steps:[`All: 2 × 2 × 2 × 2 = <b>16</b> patterns.`, `4 heads: HHHH → <b>1</b>. 3 heads: HHHT, HHTH, HTHH, THHH → <b>4</b>. All of them have HH.`, `2 heads next to each other: HHTT, THHT, TTHH → <b>3</b>.`, `Add: 1 + 4 + 3 = <b>8</b>.`, `Divide: 8/16 = <b>1/2</b>.`, `<b>Traps:</b> 11/16 counts all patterns with at least 2 heads, even HTHT. 3/4 = 1/4 + 1/4 + 1/4 counts HHHH and others more than once.`] },

{ lp:2, realPr:'2013-8', skill:'CP.prob' },

// ---------- card 4: is it prime? ----------
// like primes #1 (which number is prime?)
{ lp:3, t:'NT', skill:'NT.primes', q:`Which of these numbers is prime?`,
  c:['69','93','77','95','71'], a:4,
  h:[`Test each number with 2, 3, 5 and 7. For 3, add the digits.`, `69 has digit sum 15, so 3 divides it. Now test 93, 77, 95 and 71.`],
  steps:[`69: digit sum 15 → 69 = 3 × 23 ✗. 93: digit sum 12 → 93 = 3 × 31 ✗.`, `77 = 7 × 11 ✗. 95 ends in 5 → 95 = 5 × 19 ✗.`, `71: it is odd, its digit sum is 8, it doesn't end in 0 or 5, and 7 × 10 = 70 leaves 1.`, `We can stop at 7, because 11 × 11 = 121 is bigger than 71. So <b>71</b> is prime.`, `<b>Trap:</b> 69 and 93 look prime because they are odd. Always add the digits.`] },

// like primes #8 (two primes multiply to 91)
{ lp:3, t:'NT', skill:'NT.primes', q:`The product of two prime numbers is 203. What is their sum?`,
  c:['204','22','36','29','38'], a:2,
  h:[`Find the first prime that divides 203. Test 2, 3, 5, then 7.`, `7 × 29 = 203. Are both of them prime?`],
  steps:[`203 is odd, its digit sum is 5, and it doesn't end in 0 or 5. So 2, 3 and 5 don't work.`, `Try 7: 7 × 29 = 203 ✓. Both 7 and 29 are prime.`, `Add: 7 + 29 = <b>36</b>.`, `<b>Traps:</b> 204 = 1 + 203, but 1 is not prime. 22 = 29 − 7 subtracts. 29 is only one of the primes.`] },

// like intro #3 (how many primes are between 1 and 50)
{ lp:3, t:'NT', skill:'NT.primes', q:`How many prime numbers are between 70 and 90?`,
  c:['4','5','6','7','8'], a:1,
  h:[`Cross out even numbers and numbers ending in 5. Then test the rest with 3 and 7.`, `Left to test: 71, 73, 77, 79, 81, 83, 87, 89.`],
  steps:[`Cross out the even numbers, 75 and 85. Left: 71, 73, 77, 79, 81, 83, 87, 89.`, `Test 3 with digit sums: 81 = 3 × 27 ✗ and 87 = 3 × 29 ✗.`, `Test 7: 77 = 7 × 11 ✗. No need to test 11, because 11 × 11 = 121 is too big.`, `Primes: 71, 73, 79, 83, 89 → <b>5</b>.`, `<b>Traps:</b> 6 usually means 87 or 77 stayed on the list. 8 forgets to test 3 and 7.`] },

// like primes #8 (two-prime puzzle), now with the sum given
{ lp:3, t:'NT', skill:'NT.primes', q:`The sum of two prime numbers is 45. What is their product?`,
  c:['44','126','164','86','506'], a:3,
  h:[`45 is odd. An odd sum needs one even number and one odd number. Which prime is even?`, `The only even prime is 2. So the other prime is 45 − 2.`],
  steps:[`45 is odd, so one of the primes is even and the other is odd.`, `The only even prime is <b>2</b>. The other prime is 45 − 2 = <b>43</b>.`, `Is 43 prime? Not 2, 3 or 5, and 7 × 6 = 42 leaves 1. Yes ✓`, `Multiply: 2 × 43 = <b>86</b>.`, `<b>Traps:</b> 44 = 1 × 44, but 1 and 44 are not prime. 126 = 3 × 42 and 164 = 4 × 41 each use a number that is not prime.`] },

{ lp:3, realPr:'2003-2', skill:'NT.primes' },

// ---------- card 5: AND multiply, then add the cases ----------
// like probability #9 (3 sections, red both times)
{ lp:4, t:'CP', skill:'CP.prob', q:`A spinner has 5 equal sections, and exactly 1 of them has a star. It is spun twice. What is the probability that it lands on the star both times?`,
  c:['1/25','2/5','1/5','1/10','2/25'], a:0,
  h:[`"Both times" means star AND star. AND means multiply.`, `P(star) on one spin is 1/5. Do 1/5 × 1/5.`],
  steps:[`One spin: P(star) = <b>1/5</b>.`, `Star AND star → multiply: 1/5 × 1/5 = <b>1/25</b>.`, `Check: 5 × 5 = 25 pairs of spins, and only one pair is star, star ✓`, `<b>Traps:</b> 2/5 = 1/5 + 1/5 adds. AND makes the chance smaller, not bigger. 1/5 is only one spin.`] },

// like probability #17 (two spinners, even product)
{ lp:4, t:'CP', skill:'CP.prob', q:`A fair die is rolled, and a spinner with 5 equal sections numbered 1 to 5 is spun. What is the probability that the product of the two numbers is even?`,
  c:['3/10','1/2','1/5','9/10','7/10'], a:4,
  h:[`A product is odd only when BOTH numbers are odd. Find that chance first.`, `P(die is odd) = 3/6 = 1/2 and P(spinner is odd) = 3/5. AND → multiply.`],
  steps:[`Even product has many cases. Odd product has just one: odd AND odd.`, `P(die odd) = 3/6 = 1/2. P(spinner odd) = 3/5 (it shows 1, 3 or 5).`, `P(odd product) = 1/2 × 3/5 = <b>3/10</b>.`, `P(even product) = 1 − 3/10 = <b>7/10</b>.`, `<b>Traps:</b> 3/10 is the opposite. 1/5 = 1/2 × 2/5 is "both even", but one even number is enough. 9/10 = 1/2 + 2/5 counts "both even" twice.`] },

// like probability #18 (free throws, exactly 2 of 3)
{ lp:4, t:'CP', skill:'CP.prob', q:`An archer hits the target with probability 4/5 on every shot. The shots don't affect each other. She takes 3 shots. What is the probability that she hits exactly 2 times?`,
  c:['16/125','64/125','48/125','16/25','4/5'], a:2,
  h:[`Find the chance of one order, like hit, hit, miss. Then count the orders.`, `P(miss) = 1/5. Hit AND hit AND miss: 4/5 × 4/5 × 1/5 = 16/125. Where else can the miss be?`],
  steps:[`P(hit) = 4/5, so P(miss) = 1 − 4/5 = <b>1/5</b>.`, `One order: hit, hit, miss → 4/5 × 4/5 × 1/5 = <b>16/125</b>.`, `The miss can be shot 1, 2 or 3 → <b>3</b> orders with the same chance.`, `Add the cases: 16/125 + 16/125 + 16/125 = <b>48/125</b>.`, `<b>Traps:</b> 16/125 is only one order. 64/125 is "hits all 3". 16/25 forgets the miss.`] },

// like real 2019 AMC 8 #18 (even sum) and probability #17
{ lp:4, t:'CP', skill:'CP.prob', q:`Spinner A has 5 equal sections numbered 1 to 5. Spinner B has 3 equal sections numbered 1 to 3. Both are spun. What is the probability that the sum of the two numbers is even?`,
  c:['2/5','8/15','2/15','1/2','7/15'], a:1,
  h:[`An even sum happens in two ways: odd + odd, or even + even. Find each one, then add.`, `Odd AND odd: spinner A is odd with chance 3/5, spinner B is odd with chance 2/3. Multiply.`],
  steps:[`Even sum = (odd AND odd) or (even AND even). Two cases.`, `Case 1, both odd: 3/5 × 2/3 = <b>6/15</b>.`, `Case 2, both even: 2/5 × 1/3 = <b>2/15</b>.`, `Add the cases: 6/15 + 2/15 = <b>8/15</b>.`, `<b>Traps:</b> 2/5 = 6/15 forgets even + even. 2/15 forgets odd + odd. 1/2 is a guess: these spinners have more odd numbers than even ones.`] },

{ lp:4, realPr:'2019-18', skill:'CP.prob', key:'C' },

// ---------- card 6: how many divisors ----------
// like boss battle #3 (divisors of 200)
{ lp:5, t:'NT', skill:'NT.divisors', q:`How many positive divisors does 56 have?`,
  c:['3','4','6','8','7'], a:3,
  h:[`Factor 56 into primes. Then add 1 to each exponent and multiply.`, `56 = 8 × 7 = 2³ × 7¹. The exponents are 3 and 1.`],
  steps:[`Factor: 56 = 8 × 7 = 2³ × 7¹.`, `Exponents 3 and 1 → add 1 → <b>4</b> and <b>2</b>.`, `Multiply: 4 × 2 = <b>8</b>. Check: 1, 2, 4, 7, 8, 14, 28, 56 ✓`, `<b>Traps:</b> 3 = 3 × 1 forgets the + 1. 6 adds 4 + 2, or forgets 1 and 56.`] },

// like divisors #2 (divisors of 240)
{ lp:5, t:'NT', skill:'NT.divisors', q:`How many positive divisors does 420 have?`,
  c:['9','16','24','22','12'], a:2,
  h:[`Make a factor tree for 420. Then add 1 to each exponent and multiply.`, `420 = 42 × 10 = 2² × 3 × 5 × 7. A prime with no exponent has exponent 1.`],
  steps:[`Factor: 420 = 42 × 10 = 2 × 3 × 7 × 2 × 5 = 2² × 3¹ × 5¹ × 7¹.`, `Exponents 2, 1, 1, 1 → add 1 → 3, 2, 2, 2.`, `Multiply: 3 × 2 × 2 × 2 = <b>24</b>.`, `<b>Traps:</b> 9 adds 3 + 2 + 2 + 2. 16 = 2 × 2 × 2 × 2 forgets that the prime 2 appears twice. 22 leaves out 1 and 420.`] },

// like boss battle #10 (exactly 3 divisors, from 1 to 30)
{ lp:5, t:'NT', skill:'NT.divisors', q:`How many whole numbers from 1 to 150 have <b>exactly 3</b> positive divisors?`,
  c:['12','4','6','35','5'], a:4,
  h:[`3 = 2 + 1, so the number is one prime with exponent 2: prime × prime.`, `Start the list: 2 × 2 = 4, then 3 × 3 = 9. Use the next primes until you pass 150.`],
  steps:[`(exponent + 1) must equal 3, so there is one prime and its exponent is <b>2</b>. The number is a prime squared.`, `Prime squares: 2² = 4, 3² = 9, 5² = 25, 7² = 49, 11² = 121.`, `Next is 13² = 169. That is past 150, so stop.`, `The count is <b>5</b>.`, `<b>Traps:</b> 12 counts every perfect square, but 36 has 9 divisors. 6 counts 1, but 1 has only one divisor. 4 forgets 121.`] },

// like divisors #2 (divisors of 240), as a story like the real problem that follows
{ lp:5, t:'NT', skill:'NT.divisors', q:`A band has 144 members. They stand in equal rows, with at least 2 rows and at least 2 people in each row. How many different numbers of rows are possible?`,
  c:['15','13','8','14','7'], a:1,
  h:[`The number of rows must be a divisor of 144. Count the divisors, then remove the ones that aren't allowed.`, `144 = 2⁴ × 3². Add 1 to each exponent and multiply. Which two divisors are not allowed?`],
  steps:[`The rows are equal, so the number of rows is a <b>divisor</b> of 144.`, `Factor: 144 = 16 × 9 = 2⁴ × 3².`, `Divisors: 5 × 3 = <b>15</b>.`, `Not allowed: 1 row, and 144 rows (only 1 person in each).`, `15 − 2 = <b>13</b>.`, `<b>Traps:</b> 15 forgets the "at least 2" rules. 14 removes only one of them. 8 = 4 × 2 forgets the + 1.`] },

{ lp:5, realPr:'2015-22', skill:'NT.divisors' }
];
LP.forEach(p => { p.ref = p.lp; });                       // each practice problem's "📘 Review the lesson card" button
const Q = LP;

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'Two dice: why do we count cells and not sums?', model: 'All 36 cells are equally likely, but the sums are not. A middle sum fills more cells than a sum at the end.' },
 { q: 'When is a factor tree finished?', model: 'When every piece is prime. If a piece looks prime, test 7, 11 and 13 before you stop.' },
 { q: 'What is the opposite of "at least one"?', model: '"None". So P(at least one) = 1 − P(none).' },
 { q: 'When can you stop testing primes?', model: 'When prime × prime is bigger than the number. If nothing worked by then, the number is prime.' },
 { q: 'When do you multiply, and when do you add?', model: 'Multiply inside one case (this AND that). Then add the different cases.' },
 { q: 'Why do we add 1 to each exponent?', model: 'Because a divisor can also use zero of that prime. Exponent 2 gives 3 choices: 0, 1 or 2 of them.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });
// ⚡ One-line rule at the top of each card, and how to change it for different questions.
const QUICK = [
 { rule: `P = wanted ÷ all. Two dice: all = 36 cells. Coins: all = 2 × 2 × … (one 2 for each coin).`, vary: [`Two dice, sum is 2 → only (1,1) → 1/36`, `5 coins, all tails → 1 pattern out of 32`, `Three dice → all = 6 × 6 × 6`] },
 { rule: `Divide by the smallest prime that works, again and again, until every piece is prime.`, vary: [`"Different prime factors" → use each prime once`, `"Largest prime factor" → the biggest prime in the tree: 221 = 13 × 17 → 17`, `Looks prime? → test 7, 11 and 13 first`] },
 { rule: `P(at least one) = 1 − P(none).`, vary: [`Two dice, at least one 6 → 1 − 5/6 × 5/6`, `Chance 1/7 each time, 2 tries → 1 − 6/7 × 6/7`, `"Heads in a row" → list the patterns and look for HH`] },
 { rule: `Is it prime? Divide by 2, 3, 5, 7, 11, 13, … Stop when prime × prime is bigger than the number.`, vary: [`Is 103 prime? → test 2, 3, 5, 7 and stop (11 × 11 is too big)`, `Product of two primes → find the first prime that divides it, then divide`, `Two primes with an odd sum → one of them is 2`] },
 { rule: `AND → multiply. More than one way → find each way, then add.`, vary: [`A die shows 6 AND a coin shows heads → 1/6 × 1/2`, `Exactly one hit in 2 shots → (hit, miss) + (miss, hit)`, `Even sum → (odd, odd) + (even, even)`] },
 { rule: `Factor into primes, add 1 to each exponent, multiply.`, vary: [`2⁶ × 3 → 7 × 2 = 14 divisors`, `Prime × different prime, like 77 → 2 × 2 = 4 divisors`, `Exactly 3 divisors → a prime squared, like 17 × 17`] }
];
lessonCards.forEach((c, i) => { if (QUICK[i]) c.quick = QUICK[i]; });

registerSet({
  id: '2026-12-30-review-1', kind: 'practice', limitMin: 40, color: '#b0457b',
  titleText: 'Review Day 1', title: '🔁 Review Day 1: Probability & Primes',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Today reviews dice, coins and "at least one", plus primes, factor trees and divisors. Every problem is like one that was tricky before, so read the ⚡ rule first, then solve before you pick a letter.</p>`,
  lessonCards, topics: { CP: 'Counting & Probability', NT: 'Number Theory' }, questions: Q, interleave: true, realN: 0
});
})();
