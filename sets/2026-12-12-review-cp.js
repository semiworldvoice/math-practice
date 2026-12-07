// Saturday review set. Week 2 (Counting & Probability) review: summary cards + 17 mixed problems (13 CP, 4 NT spiral).
// The site appends 8 real AMC 8 problems (realN: 8) for 25 in total.
(function () {
const TOPIC = { CP: 'Counting & Probability', NT: 'Number Theory' };

const lessonCards = [
{ title: '🗺 The week in one page',
  html: `<p>Every counting problem this week came down to a few questions. Ask them in this order:</p>
  <div class="ex"><b>① Does order matter?</b> If different orders give different outcomes (numbers, passwords, rankings, seats), <b>arrange</b>: n × (n − 1) × …. If order doesn't matter (teams, handshakes, groups), <b>choose</b>: C(n, k).<br>
  <b>② Are there restrictions?</b> Fill the <b>most restricted</b> spot first. Items that must be together: glue them into one <b>block</b>. Items that must be apart: total − together, or drop them into the <b>gaps</b> between the other items.<br>
  <b>③ Does it say "at least one" or "not"?</b> Count the opposite and subtract: <b>total − none</b>.<br>
  <b>④ Do my cases overlap?</b> Split into cases that don't overlap and add them. If two groups overlap, add both and subtract the overlap once.<br>
  <b>⑤ Is it probability?</b> First make sure the outcomes are <b>equally likely</b> (count ordered pairs, not sums). Then P = favorable ÷ total.</div>
  <div class="why"><b>Why one guide covers everything:</b> every counting problem is a sequence of steps (multiply), a split into separate cases (add), or easier to count from the opposite side (subtract). Probability is just counting twice: the favorable outcomes and all the outcomes.</div>` },

{ title: '1. Counting principles: add or multiply?',
  html: `<p><b>Multiplication principle:</b> a task done in steps (step 1 AND step 2) → multiply the numbers of choices. <b>Addition principle:</b> separate cases (case 1 OR case 2, never both) → add. <b>Counting a list</b> a, a + 1, …, b: there are <b>b − a + 1</b> numbers.</p>
  <div class="why"><b>Why multiply:</b> each of 3 choices for step 1 can be followed by each of 4 choices for step 2, so the outcomes fill a 3-by-4 table: 12 boxes.<br>
  <b>Why add:</b> the cases share no outcomes, so nothing is counted twice.<br>
  <b>Why the +1:</b> from 14 to 92 there are 92 − 14 = 78 gaps, and always one more number than gaps (like fence posts and fence sections): 79 numbers.</div>
  <div class="ex"><b>How many 3-digit numbers have all different digits and are multiples of 5?</b><br>
  The last digit (0 or 5) and the first digit (not 0) interfere, so split into cases.<br>
  Last digit 0: first digit 9 choices, middle digit 8 → 72.<br>
  Last digit 5: first digit 8 choices (not 0, not 5), middle digit 8 → 64.<br>
  Total: 72 + 64 = <b>136</b>.</div>
  <p><b>Most common trap:</b> filling spots left to right when a later spot is pickier. Fill the most restricted spot first, and split into cases when two restrictions interfere.</p>`,
  check: { q: 'A lunch is either one of 3 soups together with one of 4 sandwiches, or one of 2 salads alone. How many different lunches are possible?', c: ['9', '14', '24', '26', '48'], a: 1,
    hint: 'Soup AND sandwich → multiply. A salad is a separate case → add.', why: '3 × 4 = 12 soup-and-sandwich lunches, plus 2 salads: 12 + 2 = 14.' } },

{ title: '2. Arrangements: factorials, repeats, blocks and gaps',
  html: `<p><b>n different items in a row:</b> n! = n × (n − 1) × … × 1. <b>k of n items in order:</b> n × (n − 1) × … (k factors). <b>Identical items:</b> n! ÷ (a! × b! × …) when there are groups of a, b, … identical items.<br>
  <b>Together:</b> glue into a block, arrange, then multiply by the orders inside the block. <b>Not together:</b> total − together, or place the other items first and drop the separated items into different <b>gaps</b>.</p>
  <div class="why"><b>Why divide for identical items:</b> if the 4 A's in ALABAMA wore labels A₁, A₂, A₃, A₄, there would be 7! arrangements. Removing the labels makes the 4! orders of the A's look the same, so each real arrangement was counted 4! times: 7! ÷ 4! = 210.<br>
  <b>Why gaps work:</b> once the other items are placed, two items in different gaps can never touch, because something always sits between them.</div>
  <div class="ex"><b>Arrangements of ALABAMA with no two A's next to each other:</b> place L, B, M first: 3! = 6 ways. They make 4 gaps: _ L _ B _ M _. The 4 A's need 4 different gaps, so they fill all of them: 1 way. Total: <b>6</b> (out of 210).</div>
  <p><b>Most common trap:</b> forgetting the orders <i>inside</i> a block, or forgetting to divide when items are identical.</p>`,
  check: { q: 'In how many ways can 6 different books be arranged on a shelf if two particular books must NOT be next to each other?', c: ['120', '240', '360', '480', '600'], a: 3,
    hint: 'Count all arrangements, then subtract the ones where the two books are together (glue them into a block).', why: 'Total: 6! = 720. Together: the block plus 4 books gives 5! × 2 = 240. Not together: 720 − 240 = 480.' } },

{ title: '3. Choosing and paths: C(n, k) and Pascal\'s triangle',
  html: `<p><b>Choose k of n (order doesn't matter):</b> C(n, k) = [n × (n − 1) × … (k factors)] ÷ k!. <b>Handshakes</b> among n people: C(n, 2) = n(n − 1) ÷ 2. <b>Committees with conditions:</b> choose from each group separately, then multiply.<br>
  <b>Grid paths</b> with r steps right and u steps up: C(r + u, u). <b>Pascal's triangle:</b> each entry is the sum of the two above it, and row n lists C(n, 0), C(n, 1), …, C(n, n).</p>
  <div class="why"><b>Why divide by k!:</b> counting in order lists each group of k people k! times (once for each ordering), so dividing by k! counts each group once.<br>
  <b>Why paths are choices:</b> every path is a word like RRUURUR with r R's and u U's. Choosing which of the r + u positions hold the U's picks exactly one path.<br>
  <b>Why Pascal adds:</b> you reach a corner either from the left or from below, so the number of paths to it is the sum of the paths to those two neighbors.</div>
  <div class="ex"><b>A committee of 3 boys and 2 girls from 5 boys and 4 girls:</b> C(5, 3) × C(4, 2) = 10 × 6 = <b>60</b>.<br>
  <b>Paths with 4 steps right and 3 up:</b> C(7, 3) = 35. To <b>avoid</b> a point, subtract the paths through it: (paths to the point) × (paths from the point).</div>
  <p><b>Most common trap:</b> for "at least one from each group", do NOT pick one from each group and then pick the rest freely: the same committee gets counted several times. Use total − (committees missing a group).</p>`,
  check: { q: 'At a party, each of 10 people shakes hands once with every other person. How many handshakes are there?', c: ['45', '55', '90', '100', '120'], a: 0,
    hint: 'Each handshake is a pair of people, and the order of the two doesn\'t matter.', why: 'C(10, 2) = 10 × 9 ÷ 2 = 45. (10 × 9 = 90 counts every handshake twice.)' } },

{ title: '4. Casework and complements',
  html: `<p><b>Casework:</b> split into cases that don't overlap and together cover everything, then add. <b>Inclusion–exclusion:</b> #(A or B) = #A + #B − #(A and B). <b>Complement:</b> #(at least one) = total − #(none).</p>
  <div class="why"><b>Why subtract the overlap:</b> things in both A and B are counted once in #A and again in #B. Subtracting #(A and B) once leaves each of them counted exactly once.<br>
  <b>Why complements help:</b> "at least one" hides many cases (exactly one, exactly two, …), while "none" is a single simple case.</div>
  <div class="ex"><b>From 1 to 100, how many numbers are divisible by 2 or 5?</b> 50 + 20 − 10 = <b>60</b> (the 10 multiples of 10 were counted twice). So 100 − 60 = 40 are divisible by neither.<br>
  <b>3-digit numbers with at least one digit 7:</b> 900 in total; with no 7: 8 × 9 × 9 = 648; so 900 − 648 = <b>252</b>.</div>
  <p><b>Most common trap:</b> cases that overlap, like "first digit is 3" and "second digit is 3" (334 is in both). Either subtract the overlap or count the complement instead.</p>`,
  check: { q: 'How many 3-digit positive integers have at least one digit equal to 0?', c: ['81', '162', '171', '180', '729'], a: 2,
    hint: 'Count the 3-digit numbers with NO zero, and subtract from 900.', why: 'No zero: 9 × 9 × 9 = 729. At least one zero: 900 − 729 = 171.' } },

{ title: '5. Probability: count equally likely outcomes',
  html: `<p><b>P = favorable ÷ total</b>, but only when all outcomes are equally likely. <b>Complement:</b> P(not A) = 1 − P(A). <b>Independent events</b> (one doesn't affect the other): multiply. <b>Without replacement:</b> the totals shrink with each draw, or count groups with combinations. <b>Geometric probability:</b> favorable length (or area) ÷ total length (or area).</p>
  <div class="why"><b>Why check equal likelihood:</b> the sums 2 to 12 of two dice are NOT equally likely (a sum of 7 happens 6 ways, a sum of 2 only 1 way). The 36 ordered pairs (first die, second die) ARE equally likely, so count those.<br>
  <b>Why multiply independent events:</b> among all the times A happens, a fraction P(B) of them also have B, so the fraction with both is P(A) × P(B).</div>
  <div class="ex"><b>A bag has 5 red and 3 blue marbles. Two are drawn without replacement. What is P(both red)?</b><br>
  Draw by draw: 5/8 × 4/7 = 20/56 = <b>5/14</b>. With combinations: C(5, 2) ÷ C(8, 2) = 10/28 = 5/14 ✓.</div>
  <p><b>Most common trap:</b> for "exactly 2 red out of 3", one ordered product like R, R, B is not enough: multiply by the number of orders (RRB, RBR, BRR), or count with combinations.</p>`,
  check: { q: 'A fair coin is flipped 5 times. What is the probability of getting at least one head and at least one tail?', c: ['1/2', '3/4', '7/8', '15/16', '31/32'], a: 3,
    hint: 'The opposite is "all heads or all tails". How likely is that?', why: 'All heads: 1/32. All tails: 1/32. So the answer is 1 − 2/32 = 30/32 = 15/16.' } }
];

const Q = [
{ t:'CP', skill:'CP.mult', q:`How many 4-digit positive integers have only even digits and are divisible by 5?`,
  c:['64','100','125','200','500'], a:1,
  h:[`A multiple of 5 ends in 0 or 5. Which of those is even?`,
     `Fill the most restricted spots first: the last digit, then the first digit (it can't be 0), then the two middle digits.`],
  steps:[
   `Even digits: 0, 2, 4, 6, 8.`,
   `Divisible by 5 → the last digit is 0 or 5. Only 0 is even → 1 choice.`,
   `First digit: 2, 4, 6 or 8 (not 0) → 4 choices.`,
   `Each middle digit: any even digit → 5 choices each.`,
   `Multiplication principle: 4 × 5 × 5 × 1 = <b>100</b>.`,
   `Traps: letting the first digit be 0 gives 125; forgetting "divisible by 5" gives 500; forbidding 0 everywhere gives 64.` ] },

{ t:'NT', skill:'NT.units', q:`What is the units digit of 13<sup>2027</sup> + 27<sup>2026</sup> ?`,
  c:['0','2','4','6','8'], a:3,
  h:[`Only the last digit of each base matters: use the cycles of 3 (3, 9, 7, 1) and of 7 (7, 9, 3, 1).`,
     `2027 ÷ 4 leaves remainder 3, and 2026 ÷ 4 leaves remainder 2. Find each units digit, then add.`],
  steps:[
   `13<sup>2027</sup> ends like 3<sup>2027</sup>. Cycle 3, 9, 7, 1. 2027 = 4 × 506 + 3 → 3rd digit → 7.`,
   `27<sup>2026</sup> ends like 7<sup>2026</sup>. Cycle 7, 9, 3, 1. 2026 = 4 × 506 + 2 → 2nd digit → 9.`,
   `7 + 9 = 16 → units digit <b>6</b>.`,
   `Trap: using the same position in both cycles. The exponents are different, so the positions are too.` ] },

{ t:'CP', skill:'CP.perm', q:`How many distinct arrangements of the letters of PEPPER have the three P's <b>not</b> all next to each other?`,
  c:['48','60','120','360','708'], a:0,
  h:[`First count all arrangements: 6 letters with 3 identical P's and 2 identical E's.`,
     `Complement: glue PPP into one block, count those arrangements, and subtract.`],
  steps:[
   `All arrangements: 6! ÷ (3! × 2!) = 720 ÷ 12 = 60. (Divide because swapping identical letters gives the same word.)`,
   `P's all together: treat PPP as one block. Arrange the block, E, E, R: 4! ÷ 2! = 12. (The P's inside the block are identical, so there is no extra factor.)`,
   `Not all together: 60 − 12 = <b>48</b>.`,
   `Traps: 708 = 720 − 12 forgets that letters repeat; 60 ignores the restriction.` ] },

{ t:'CP', skill:'CP.prob', q:`A bag contains 4 red marbles and 3 blue marbles. Three marbles are drawn at random without replacement. What is the probability that exactly 2 of them are red?`,
  c:['6/35','12/35','144/343','18/35','22/35'], a:3,
  h:[`Count groups with combinations: how many ways are there to choose 3 of the 7 marbles? How many ways to choose 2 red and 1 blue?`,
     `Favorable: C(4, 2) × C(3, 1). Total: C(7, 3).`],
  steps:[
   `Total groups of 3: C(7, 3) = 35, all equally likely.`,
   `Favorable: choose 2 of the 4 red (C(4, 2) = 6) AND 1 of the 3 blue (3 ways) → 6 × 3 = 18.`,
   `Probability = <b>18/35</b>.`,
   `Check draw by draw: P(R, R, B in that order) = 4/7 × 3/6 × 3/5 = 6/35, and there are 3 orders (RRB, RBR, BRR): 3 × 6/35 = 18/35 ✓.`,
   `Traps: 6/35 forgets the 3 orders; 144/343 draws WITH replacement; 22/35 is "at least 2 red".` ] },

{ t:'CP', skill:'CP.mult', q:`How many 4-digit positive integers are odd and have four different digits?`,
  c:['1680','2016','2240','2268','2520'], a:2,
  h:[`Two spots are restricted: the last digit (odd) and the first digit (not 0). Fill them first.`,
     `Last digit: 5 choices. First digit: not 0 and not the digit already used → 8 choices. Then the two middle digits.`],
  steps:[
   `Last digit (most restricted): 1, 3, 5, 7 or 9 → 5 choices.`,
   `First digit: any digit except 0 and except the one already used → 10 − 2 = 8 choices.`,
   `Second digit: any of the 8 digits not yet used (0 is allowed now) → 8. Third digit: 7.`,
   `Total: 5 × 8 × 8 × 7 = <b>2240</b>.`,
   `Traps: 2520 = 5 × 9 × 8 × 7 forgets that the first digit can't be 0. Going left to right fails, because how many odd digits are left for the last spot depends on the earlier choices.` ] },

{ t:'NT', skill:'NT.primes', q:`What is the sum of the distinct prime factors of 4095?`,
  c:['28','31','34','37','99'], a:0,
  h:[`4095 ends in 5, so start with 5. What is 4095 ÷ 5? Then check the digit sum of the result.`,
     `4095 = 5 × 819, and 819 has digit sum 18, so 9 divides it. Keep going until every factor is prime. (Is 91 prime?)`],
  steps:[
   `Ends in 5: 4095 = 5 × 819.`,
   `819 has digit sum 8 + 1 + 9 = 18, so it is divisible by 9: 819 = 9 × 91 = 3² × 91.`,
   `91 is NOT prime: 91 = 7 × 13.`,
   `4095 = 3² × 5 × 7 × 13. Distinct primes: 3, 5, 7, 13.`,
   `Sum: 3 + 5 + 7 + 13 = <b>28</b>.`,
   `Traps: 99 treats 91 as prime; 31 counts the 3 twice ("distinct" means each prime once); 34 treats 9 as a prime.`,
   `Another route: 4095 = 4096 − 1 = 2¹² − 1 = (2⁶ − 1)(2⁶ + 1) = 63 × 65.` ] },

{ t:'CP', skill:'CP.perm', q:`Five students, labeled A, B, C, D and E, sit in a row of 5 chairs. A and B must sit next to each other, and C must not sit in either end chair. How many seatings are possible?`,
  c:['24','36','48','72','120'], a:0,
  h:[`Glue A and B into a block (2 orders inside it). How many seatings have A and B together?`,
     `From those, subtract the seatings with C in chair 1 or in chair 5.`],
  steps:[
   `A and B together: the block plus C, D, E makes 4 units → 4! = 24 orders, times 2 (AB or BA) = 48.`,
   `Remove the bad ones. C in chair 1: chairs 2 to 5 hold the block, D and E → 3! × 2 = 12.`,
   `C in chair 5: by symmetry, also 12. (C can't be in both end chairs, so these cases don't overlap.)`,
   `Good seatings: 48 − 12 − 12 = <b>24</b>.`,
   `Traps: 48 ignores the rule for C; 120 = 5! ignores both rules.` ] },

{ t:'NT', skill:'NT.remainders', q:`What is the remainder when 3<sup>2026</sup> is divided by 7?`,
  c:['1','2','4','5','6'], a:2,
  h:[`Find the remainders of 3¹, 3², 3³, … when divided by 7. Each time, multiply only the remainder by 3.`,
     `The remainders go 3, 2, 6, 4, 5, 1, then repeat: the cycle has length 6. Find the remainder of 2026 ÷ 6.`],
  steps:[
   `Remainders mod 7: 3 → 3 × 3 = 9 → 2 → 2 × 3 = 6 → 6 × 3 = 18 → 4 → 4 × 3 = 12 → 5 → 5 × 3 = 15 → 1.`,
   `Cycle: 3, 2, 6, 4, 5, 1 (length 6). After the 1, it starts over.`,
   `2026 = 6 × 337 + 4 → remainder 4 → 4th entry → <b>4</b>.`,
   `Trap: the cycle length is NOT always 4. Using 4 (2026 ÷ 4 leaves 2) gives the wrong answer 2. Always write the cycle out.` ] },

{ t:'CP', skill:'CP.comb', q:`A walker goes from corner (0, 0) to corner (6, 4) along grid lines, taking only unit steps right or up. The intersection at (3, 2) is closed. How many paths avoid it?`,
  c:['100','110','120','126','210'], a:1,
  h:[`Every path is a word with 6 R's and 4 U's. How many such words are there?`,
     `Paths through (3, 2) = (paths from (0, 0) to (3, 2)) × (paths from (3, 2) to (6, 4)). Subtract them.`],
  steps:[
   `All paths: choose which 4 of the 10 steps are U → C(10, 4) = 210.`,
   `To (3, 2): 3 R's and 2 U's → C(5, 2) = 10. From (3, 2) to (6, 4): also 3 R's and 2 U's → 10.`,
   `Through (3, 2): 10 × 10 = 100 (each first half can be followed by each second half).`,
   `Avoiding it: 210 − 100 = <b>110</b>.`,
   `Trap: 100 is the number of paths THROUGH the closed corner, not around it.` ] },

{ t:'CP', skill:'CP.case', q:`How many positive even integers less than 1000 have at least one digit equal to 3?`,
  c:['45','50','90','94','95'], a:4,
  h:[`"At least one" → count the opposite: even numbers with NO digit 3.`,
     `Write every number from 0 to 999 with three digits (7 → 007). Count the even ones with no 3, and remember that 000 is not positive.`],
  steps:[
   `Use the 3-digit forms 000 to 999. Even ones: 000, 002, …, 998 → 500 (this includes 000).`,
   `Even with no 3: hundreds digit 9 choices (not 3), tens digit 9, units digit 5 (0, 2, 4, 6, 8) → 9 × 9 × 5 = 405 (this also includes 000).`,
   `At least one 3: 500 − 405 = 95. (000 is in both counts, so it cancels out.)`,
   `Answer: <b>95</b>.`,
   `Traps: 499 − 405 = 94 removes 000 from only one of the counts. 90 counts only 3-digit numbers. Adding "hundreds digit 3" (50) and "tens digit 3" (50) double-counts numbers like 336.` ] },

{ t:'CP', skill:'CP.prob', q:`Two fair 6-sided dice are rolled. What is the probability that the product of the two numbers is a multiple of 6?`,
  c:['1/6','11/36','5/12','5/9','7/12'], a:2,
  h:[`Use the 36 equally likely ordered pairs. A multiple of 6 needs a factor of 2 AND a factor of 3.`,
     `Count the pairs that FAIL: no factor of 2 (both odd) or no factor of 3 (neither die is 3 or 6). Use inclusion–exclusion.`],
  steps:[
   `36 ordered pairs, all equally likely.`,
   `No factor of 2: both dice odd → 3 × 3 = 9 pairs.`,
   `No factor of 3: both dice in {1, 2, 4, 5} → 4 × 4 = 16 pairs.`,
   `Missing both (counted twice above): both dice in {1, 5} → 2 × 2 = 4 pairs.`,
   `Fail: 9 + 16 − 4 = 21. Succeed: 36 − 21 = 15.`,
   `Probability: 15/36 = <b>5/12</b>.`,
   `Traps: 11/36 counts only pairs containing a 6 (but 2 × 3 = 6 works too); 7/12 = 21/36 is the probability of failing.` ] },

{ t:'NT', skill:'NT.divisors', q:`How many positive divisors of 2028 are even?`,
  c:['4','6','9','12','18'], a:3,
  h:[`Factor 2028 completely. Start with 2028 = 4 × 507. Is 507 prime? (Check its digit sum.)`,
     `2028 = 2² × 3 × 13². An even divisor must use at least one factor of 2.`],
  steps:[
   `2028 = 4 × 507. The digit sum of 507 is 12, so 3 divides it: 507 = 3 × 169 = 3 × 13².`,
   `2028 = 2² × 3¹ × 13².`,
   `All divisors: (2 + 1)(1 + 1)(2 + 1) = 18 (each exponent can be anything from 0 up to its maximum).`,
   `Odd divisors use 2⁰ only: 1 × 2 × 3 = 6.`,
   `Even divisors: 18 − 6 = <b>12</b>. (Or directly: the exponent of 2 is 1 or 2 → 2 × 2 × 3 = 12.)`,
   `Traps: 18 counts all divisors; 6 counts the odd ones; 4 comes from treating 507 as prime.` ] },

{ t:'CP', skill:'CP.case', q:`How many 3-digit positive integers are even and have digits that add up to 10?`,
  c:['29','33','36','45','54'], a:0,
  h:[`Do casework on the units digit: it must be 0, 2, 4, 6 or 8.`,
     `In each case the first two digits must add up to 10 minus the units digit, and the first digit can't be 0.`],
  steps:[
   `Units digit 0: the first two digits add to 10: 19, 28, …, 91 → 9 ways.`,
   `Units digit 2: they add to 8: 17, 26, …, 80 → first digit 1 to 8 → 8 ways.`,
   `Units digit 4: they add to 6 → first digit 1 to 6 → 6 ways.`,
   `Units digit 6: they add to 4 → 4 ways. Units digit 8: they add to 2 (11 or 20) → 2 ways.`,
   `Total: 9 + 8 + 6 + 4 + 2 = <b>29</b>.`,
   `Traps: 33 lets the first digit be 0 (like 082); 54 counts the odd numbers too. Half of 54 is 27, but "exactly half are even" isn't true here, which is why we count case by case.` ] },

{ t:'CP', skill:'CP.perm', q:`Each of the digits 1, 2, 3, 4, 5, 6 is used exactly once to form a 6-digit number. In how many of these numbers are no two even digits next to each other?`,
  c:['12','24','36','72','144'], a:4,
  h:[`Place the odd digits 1, 3, 5 first. They create gaps where the even digits can go: _ O _ O _ O _.`,
     `There are 4 gaps. Put 2, 4 and 6 into 3 different gaps.`],
  steps:[
   `Arrange the odd digits: 3! = 6 ways.`,
   `They create 4 gaps (two ends and two in between): _ O _ O _ O _.`,
   `Each even digit needs its own gap (two in the same gap would touch). Choose gaps for 2, 4, 6 in order: 4 × 3 × 2 = 24.`,
   `Total: 6 × 24 = <b>144</b>.`,
   `Why gaps work: an odd digit always sits between two different gaps, so even digits in different gaps can never touch.`,
   `Traps: 36 = 3! × 3! allows only the pattern odd-even-odd-even-odd-even; 72 allows only the two strictly alternating patterns.` ] },

{ t:'CP', skill:'CP.prob', q:`A real number x is chosen at random between 0 and 6 (every point equally likely). Then a fair 6-sided die is rolled, showing n. What is the probability that x &lt; n?`,
  c:['1/6','1/3','5/12','1/2','7/12'], a:4,
  h:[`Split into 6 cases by the die roll. Each case has probability 1/6.`,
     `If the die shows n, then x &lt; n means x lands in the stretch from 0 to n: probability n/6.`],
  steps:[
   `Casework on the die: each n = 1, 2, …, 6 has probability 1/6.`,
   `Given n, x must land between 0 and n, a stretch n units long out of 6 → probability n/6 (geometric probability).`,
   `Combine the cases: (1/6) × (1/6 + 2/6 + 3/6 + 4/6 + 5/6 + 6/6) = (1/6) × (21/6) = 21/36.`,
   `21/36 = <b>7/12</b>.`,
   `Check: P(x &gt; n) is 5/12 by the same method, and 7/12 + 5/12 = 1 ✓. Guessing 1/2 "by symmetry" fails, because a roll of 6 makes x &lt; n certain.` ] },

{ t:'CP', skill:'CP.comb', q:`How many triangles have all three vertices among the 8 vertices of a regular octagon, but no side that is also a side of the octagon?`,
  c:['8','16','24','32','48'], a:1,
  h:[`Start with all triangles: C(8, 3). Then remove the ones that share at least one side with the octagon.`,
     `A triangle can share exactly 1 side or exactly 2 sides (three neighboring vertices). Count each case separately so nothing is removed twice.`],
  steps:[
   `All triangles: C(8, 3) = 56.`,
   `Exactly 2 octagon sides: three neighboring vertices. One such triangle for each middle vertex → 8.`,
   `Exactly 1 octagon side: pick the side (8 ways), then a third vertex that is not next to either end of it: 8 − 2 − 2 = 4 → 8 × 4 = 32.`,
   `Good triangles: 56 − 8 − 32 = <b>16</b>.`,
   `Trap: "8 sides × 6 other vertices = 48 bad triangles" counts each 2-side triangle twice (once from each of its two sides). Splitting into non-overlapping cases avoids the double count.` ] },

{ t:'CP', skill:'CP.prob', q:`Three different numbers are chosen at random from {1, 2, 3, …, 10}. What is the probability that their product is a multiple of 4?`,
  c:['1/3','1/2','7/12','2/3','11/12'], a:3,
  h:[`Complement: when is the product NOT a multiple of 4? When it has at most one factor of 2.`,
     `Not a multiple of 4: all three numbers odd, OR exactly one even number and it is 2, 6 or 10 (each has exactly one factor of 2). Count with combinations.`],
  steps:[
   `Total: C(10, 3) = 120 equally likely groups.`,
   `The product is NOT a multiple of 4 only when it has at most one factor of 2.`,
   `Case 1, no factor of 2: all three odd → C(5, 3) = 10.`,
   `Case 2, exactly one factor of 2: one number from {2, 6, 10} and two odd numbers → 3 × C(5, 2) = 3 × 10 = 30. (4 and 8 each have two 2s already, and two even numbers give at least two 2s.)`,
   `Not a multiple of 4: 10 + 30 = 40. Multiple of 4: 1 − 40/120 = 80/120 = <b>2/3</b>.`,
   `Traps: 11/12 removes only the all-odd groups; 1/2 also removes groups whose only even number is 4 or 8, which already contain 2 × 2; 1/3 is the complement.` ] }
];
// Which summary card each Counting & Probability problem uses (card r = weekday r). NT spiral problems have no card.
[[0,1],[2,2],[3,5],[4,1],[6,2],[8,3],[9,4],[10,5],[12,4],[13,2],[14,5],[15,3],[16,5]].forEach(([i, r]) => { Q[i].ref = r; });

// Key ideas (one per lesson card, same order as lessonCards), shown after each check.
const ASKS = [
 { q: 'What do you ask first when you meet a counting problem?', model: 'Does order matter (arrange or choose)? Are there restrictions (most restricted first, blocks, gaps)? Does it say "at least one" or "not" (total − none)? Do my cases overlap? For probability: are the outcomes equally likely?' },
 { q: 'When do you add and when do you multiply?', model: 'Multiply when the task happens in steps (this AND then that): every choice in one step pairs with every choice in the next. Add when the outcomes split into separate cases (this OR that) that never overlap.' },
 { q: 'Why do you divide by 4! when arranging the letters of ALABAMA?', model: 'With labels on the four A\'s there would be 7! arrangements. Each real arrangement appears 4! times, once for each way to order the labeled A\'s, so divide by 4!.' },
 { q: 'Why is the number of grid paths with 4 steps right and 3 steps up equal to C(7, 3)?', model: 'Every path is a 7-letter word with 4 R\'s and 3 U\'s. Choosing which 3 of the 7 positions are U\'s gives exactly one path, and every path comes from exactly one such choice.' },
 { q: 'Why does inclusion–exclusion subtract the overlap?', model: 'Things in both groups are counted once in each group, so twice in total. Subtracting the overlap once makes every item count exactly once.' },
 { q: 'Why is the probability of rolling a sum of 2 with two dice not 1/11?', model: 'The 11 possible sums are not equally likely. The 36 ordered pairs are, and only (1, 1) gives a sum of 2, so the probability is 1/36.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

registerSet({
  id: '2026-12-12-review-cp', kind: 'practice', warmupFrom: '2026-12-11-probability', limitMin: 40, color: '#b0457a',
  titleText: 'Week 2 Review: Counting & Probability', title: '⚔️ Week 2 Review: Counting &amp; Probability',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Saturday review! First a one-page summary of the week, then 25 challenging problems: 17 mixed review problems (including a few number theory problems from last week) and 8 real AMC 8 problems.</p>`,
  lessonCards, topics: TOPIC, questions: Q, realN: 8
});
})();
