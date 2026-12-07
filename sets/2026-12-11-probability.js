// Daily set. Unit 2 (Counting & Probability), Day 5: probability = counting ÷ counting.
// Ideas: equally likely outcomes (36-cell dice table, 2^n coins), the complement, independent events multiply,
// drawing without replacement (count with combinations), geometric probability (area ÷ area, length ÷ length).
(function () {
const TOPIC = { CP: 'Counting & Probability' };

const lessonCards = [
{ title: '🗺 Big picture: probability is counting, divided by counting',
  html: `<p>The probability of an event is a number from 0 (impossible) to 1 (certain):</p>
  <p class="big">P(event) = (number of favorable outcomes) ÷ (number of total outcomes)</p>
  <div class="why"><b>The fine print:</b> this formula works <b>only when every outcome is equally likely</b>. A fair die has 6 equally likely faces, so P(rolling a 5) = 1/6.
  But "I either win the lottery or I don't" is 2 outcomes that are <i>not</i> equally likely, so the chance is <b>not</b> 1/2!</div>
  <p>So every probability problem is really <b>two counting problems</b>: count the good outcomes, count all outcomes. Every tool from this week (multiplying choices, combinations, casework, counting the opposite) gets used here.</p>
  <div class="amc"><b>🧭 On the AMC 8:</b> always give the answer as a fraction in lowest terms, and before dividing ask yourself: <b>"Are my outcomes really equally likely?"</b></div>` },

{ title: '1. Make sure the outcomes are equally likely',
  html: `<p>When you roll two dice, the <b>sums</b> 2 to 12 are 11 possible results, but they are <b>not</b> equally likely. The equally likely outcomes are the <b>36 ordered pairs</b> (first die, second die): 6 × 6 = 36.</p>
  <div class="ex"><b>The 6 × 6 table:</b> sum 7 happens 6 ways: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → P(sum 7) = 6/36 = <b>1/6</b>.<br>
  Sum 2 happens only 1 way: (1,1) → P(sum 2) = <b>1/36</b>. Very different!<br>
  <b>Coins:</b> n coins give 2<sup>n</sup> equally likely outcomes. 3 coins: 2 × 2 × 2 = 8 (HHH, HHT, …). Exactly 2 heads: HHT, HTH, THH → <b>3/8</b>.</div>
  <div class="why"><b>Why the order matters:</b> think of one die as red and one as blue. "Red 3, blue 4" and "red 4, blue 3" are two <i>different</i> rolls, each with chance 1/36. Each of the 36 (red, blue) pairs is equally likely because every red face can go with every blue face. That's why we count ordered pairs, not just "a 3 and a 4".</div>`,
  check: { q: 'Two fair dice are rolled. What is the probability that the sum is 8?', c: ['1/11', '5/36', '1/6', '1/9', '2/11'], a: 1,
    hint: 'List the ordered pairs that add to 8, starting with (2,6).', why: '(2,6), (3,5), (4,4), (5,3), (6,2): 5 of the 36 equally likely pairs → 5/36. (1/11 is the mistake of treating the 11 sums as equally likely.)' } },

{ title: '2. The complement: count what you DON\'T want',
  html: `<p>An event either happens or it doesn't, so</p>
  <p class="big">P(not A) = 1 − P(A)</p>
  <div class="why"><b>Why:</b> every outcome is either in A or not in A, never both. So (good outcomes) + (bad outcomes) = (all outcomes). Divide by all outcomes: P(A) + P(not A) = 1.</div>
  <div class="ex"><b>"At least one" problems:</b> two dice are rolled. P(at least one 6)?<br>
  Directly, you'd need cases (first is 6, second is 6, both…) and might double count (6,6).<br>
  Opposite: "no 6 at all" → each die has 5 choices → 5 × 5 = 25 outcomes → P = 25/36.<br>
  So P(at least one 6) = 1 − 25/36 = <b>11/36</b>. (Check: 6 + 6 − 1 = 11 pairs contain a 6 ✓)</div>
  <div class="amc"><b>🧭 Signal words:</b> "at least one", "not", "at least two" → think about the opposite first. The opposite of "at least one" is "none".</div>`,
  check: { q: 'Four fair coins are flipped. What is the probability of getting at least one head?', c: ['1/2', '1/16', '3/4', '4/5', '15/16'], a: 4,
    hint: 'The opposite of "at least one head" is "no heads at all": TTTT.', why: 'Only TTTT has no heads: 1 of 16 outcomes. So P = 1 − 1/16 = 15/16.' } },

{ title: '3. Independent events multiply',
  html: `<p>Two events are <b>independent</b> if one can't affect the other: separate coins, separate dice, separate spins. Then</p>
  <p class="big">P(A and B) = P(A) × P(B)</p>
  <div class="why"><b>Why (a fraction of a fraction):</b> flip a coin and roll a die. Half of all the possible (coin, die) results have heads. Of <i>those</i>, 1/6 also have a 6. Half of a sixth is 1/2 × 1/6 = <b>1/12</b>.<br>
  It's really counting: 2 × 6 = 12 equally likely (coin, die) outcomes, and exactly 1 is (H, 6).</div>
  <div class="ex">Spin a spinner with 4 equal sections (1 red) and roll a die. P(red and an even number) = 1/4 × 3/6 = 1/4 × 1/2 = <b>1/8</b>.<br>
  Three heads in a row: 1/2 × 1/2 × 1/2 = <b>1/8</b>.</div>
  <div class="why"><b>Order matters for "exactly":</b> P(exactly one head in 2 flips) is HT <i>or</i> TH = 1/4 + 1/4 = 1/2, not 1/4. List the orders, multiply for each, then add.</div>`,
  check: { q: 'A fair coin is flipped and a fair die is rolled. What is the probability of getting heads AND a number greater than 4?', c: ['1/12', '1/3', '1/6', '5/12', '2/3'], a: 2,
    hint: 'P(heads) = 1/2. Which die numbers are greater than 4?', why: 'Greater than 4 means 5 or 6: 2/6 = 1/3. Independent, so 1/2 × 1/3 = 1/6.' } },

{ title: '4. Drawing WITHOUT replacement: use combinations',
  html: `<p>If you pull two marbles out of a bag and don't put the first one back, the draws are <b>not</b> independent: the first draw changes what's left.</p>
  <div class="ex"><b>A bag has 4 red and 2 blue marbles. Draw 2. P(both red)?</b><br>
  <b>Way 1 (combinations):</b> any 2 of the 6 marbles are equally likely: C(6,2) = 15 pairs. Red pairs: C(4,2) = 6. So P = 6/15 = <b>2/5</b>.<br>
  <b>Way 2 (step by step):</b> first red: 4/6. Now only 3 red out of 5 remain: 3/5. So 4/6 × 3/5 = 12/30 = <b>2/5</b> ✓<br>
  <b>Wrong way:</b> 4/6 × 4/6 = 4/9. That would be right only if the first marble went back in the bag.</div>
  <div class="why"><b>Why combinations work:</b> grabbing 2 marbles at once, every <i>pair</i> of marbles is equally likely to be the one you grab. So favorable pairs ÷ all pairs is exactly the "counting ÷ counting" rule. Use C(n, k) whenever order doesn't matter, for both the top and the bottom.</div>`,
  check: { q: 'A bag has 3 red and 2 blue marbles. Two are drawn without replacement. What is the probability both are red?', c: ['9/25', '3/5', '3/10', '1/2', '2/5'], a: 2,
    hint: 'Count pairs: C(5,2) total pairs, C(3,2) red pairs.', why: 'C(3,2) = 3 red pairs out of C(5,2) = 10 pairs → 3/10. (Step by step: 3/5 × 2/4 = 3/10 ✓. 9/25 is the "put it back" mistake.)' } },

{ title: '5. Geometric probability: area ÷ area',
  html: `<p>When a point is picked "at random" from a region, there are infinitely many outcomes, so we can't count them. Instead we <b>measure</b> them:</p>
  <p class="big">P = (favorable area) ÷ (total area)   or   (favorable length) ÷ (total length)</p>
  <div class="why"><b>Why:</b> "at random" means equal-sized pieces are equally likely. Cut the board into many tiny equal squares; the chance of landing in a region is (squares in the region) ÷ (all squares), which is just area ÷ area. It's still counting ÷ counting!</div>
  <div class="ex"><b>Dart:</b> a dart lands at a random spot on a 10 × 10 square board. The bullseye is a 5 × 5 square. P(bullseye) = 25/100 = <b>1/4</b> (not 5/10: use <i>areas</i>, not side lengths).<br>
  <b>Segment:</b> a point is picked at random on a segment of length 10. P(it lands in the middle 4 units) = 4/10 = <b>2/5</b>.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> draw the picture, shade the favorable part, and find both areas. For "two random numbers x and y", draw a square with x across and y up.</div>`,
  check: { q: 'A dart lands at a random point on a 6 × 6 square board. A 2 × 2 square is painted in the center. What is the probability the dart lands in the painted square?', c: ['1/3', '1/6', '1/9', '1/12', '2/9'], a: 2,
    hint: 'Compare areas: 2 × 2 versus 6 × 6.', why: 'Painted area 4, total area 36 → 4/36 = 1/9. (1/3 is the side-length mistake.)' } }
];

const Q = [
{ t:'CP', skill:'CP.prob', q:`Two fair six-sided dice are rolled. What is the probability that the sum of the two numbers is a prime number?`,
  c:['5/11','1/3','5/12','7/18','1/2'], a:2,
  h:[`The 11 possible sums are NOT equally likely. Use the 36 ordered pairs.`,
     `Prime sums: 2, 3, 5, 7, 11. Count the pairs for each: 2 → 1 way, 3 → 2 ways, …`],
  steps:[
   `Total: 6 × 6 = 36 equally likely ordered pairs.`,
   `Prime sums possible: 2, 3, 5, 7, 11.`,
   `Sum 2: (1,1) → 1. Sum 3: (1,2),(2,1) → 2. Sum 5: (1,4),(2,3),(3,2),(4,1) → 4. Sum 7 → 6. Sum 11: (5,6),(6,5) → 2.`,
   `Favorable: 1 + 2 + 4 + 6 + 2 = 15.`,
   `P = 15/36 = <b>5/12</b>.`,
   `Trap: "5 prime sums out of 11 sums" gives 5/11, but the sums are not equally likely.` ] },

{ t:'CP', skill:'CP.prob', q:`Three fair six-sided dice are rolled. What is the probability that the sum of the three numbers is 10?`,
  c:['1/16','1/6','25/216','1/9','1/8'], a:4,
  h:[`There are 6 × 6 × 6 = 216 equally likely ordered rolls. Count the ones with sum 10.`,
     `Fix the first die. If it is 1, the other two must add to 9 (4 ways). Continue for first die = 2, 3, 4, 5, 6.`],
  steps:[
   `Total outcomes: 6³ = 216 ordered triples (first, second, third die).`,
   `First die 1 → other two sum to 9: (3,6),(4,5),(5,4),(6,3) → 4 ways.`,
   `First die 2 → sum 8 → 5 ways. First die 3 → sum 7 → 6 ways.`,
   `First die 4 → sum 6 → 5 ways. First die 5 → sum 5 → 4 ways. First die 6 → sum 4 → 3 ways.`,
   `Favorable: 4 + 5 + 6 + 5 + 4 + 3 = 27.`,
   `P = 27/216 = <b>1/8</b>.`,
   `Trap: there are 16 possible sums (3 to 18), but 1/16 is wrong because they are not equally likely.` ] },

{ t:'CP', skill:'CP.prob', q:`A fair coin is flipped 6 times. What is the probability of getting at least 2 heads AND at least 2 tails?`,
  c:['25/32','57/64','31/32','13/16','15/32'], a:0,
  h:[`Count the opposite. Which head-counts fail? 0, 1, 5 or 6 heads.`,
     `0 heads: 1 way. 1 head: 6 ways (choose which flip). 5 heads: 6 ways. 6 heads: 1 way.`],
  steps:[
   `Total: 2⁶ = 64 equally likely sequences.`,
   `"At least 2 heads and at least 2 tails" means 2, 3 or 4 heads. The opposite is 0, 1, 5 or 6 heads.`,
   `0 heads: 1. Exactly 1 head: 6 (pick its spot). Exactly 5 heads = exactly 1 tail: 6. 6 heads: 1.`,
   `Bad sequences: 1 + 6 + 6 + 1 = 14.`,
   `P = 1 − 14/64 = 50/64 = <b>25/32</b>.`,
   `Check directly: 2 heads C(6,2) = 15, 3 heads C(6,3) = 20, 4 heads 15 → 50 ✓. (57/64 forgets the "at least 2 tails" part.)` ] },

{ t:'CP', skill:'CP.prob', q:`Spinner A has 4 equal sections numbered 1, 2, 3, 4. Spinner B has 3 equal sections numbered 1, 2, 3. Both are spun. What is the probability that the product of the two numbers is even?`,
  c:['1/3','1/2','7/12','2/3','5/6'], a:3,
  h:[`A product is odd only when BOTH numbers are odd. Find that first.`,
     `P(A odd) = 2/4 and P(B odd) = 2/3. The spinners are independent, so multiply. Then use the complement.`],
  steps:[
   `A product is even unless both factors are odd.`,
   `P(A odd) = 2/4 = 1/2 (1 or 3). P(B odd) = 2/3 (1 or 3).`,
   `Independent spins: P(both odd) = 1/2 × 2/3 = 1/3.`,
   `P(even product) = 1 − 1/3 = <b>2/3</b>.`,
   `Check by counting: 4 × 3 = 12 pairs; odd products are (1,1),(1,3),(3,1),(3,3) = 4, so 8 of 12 are even → 2/3 ✓` ] },

{ t:'CP', skill:'CP.prob', q:`A basketball player makes each free throw with probability 2/3, and each shot is independent of the others. She takes 3 free throws. What is the probability that she makes exactly 2 of them?`,
  c:['4/27','4/9','8/27','2/3','1/3'], a:1,
  h:[`One particular order, like Make, Make, Miss, has probability 2/3 × 2/3 × 1/3.`,
     `How many different orders have exactly 2 makes? Which shot is the miss?`],
  steps:[
   `P(make) = 2/3, so P(miss) = 1/3.`,
   `One order, Make-Make-Miss: 2/3 × 2/3 × 1/3 = 4/27.`,
   `The miss can be the 1st, 2nd or 3rd shot → 3 orders, each 4/27.`,
   `P(exactly 2) = 3 × 4/27 = 12/27 = <b>4/9</b>.`,
   `Check: P(0) = 1/27, P(1) = 6/27, P(2) = 12/27, P(3) = 8/27, and 1 + 6 + 12 + 8 = 27 ✓. (4/27 forgets the 3 orders.)` ] },

{ t:'CP', skill:'CP.prob', q:`A drawer holds 4 red socks and 3 blue socks. Two socks are pulled out at random (without replacement). What is the probability that they are the same color?`,
  c:['25/49','1/2','2/7','4/7','3/7'], a:4,
  h:[`Count pairs: there are C(7,2) = 21 equally likely pairs of socks.`,
     `Same color = two reds or two blues. C(4,2) red pairs, C(3,2) blue pairs.`],
  steps:[
   `All pairs: C(7,2) = 21.`,
   `Two reds: C(4,2) = 6. Two blues: C(3,2) = 3.`,
   `Matching pairs: 6 + 3 = 9.`,
   `P = 9/21 = <b>3/7</b>.`,
   `Check step by step: if the first sock is red (4/7), the second matches with 3/6; if blue (3/7), with 2/6. 4/7 × 1/2 + 3/7 × 1/3 = 2/7 + 1/7 = 3/7 ✓. (25/49 is the "put it back" mistake.)` ] },

{ t:'CP', skill:'CP.prob', q:`A club has 5 girls and 4 boys. A committee of 3 members is chosen at random. What is the probability that the committee has at least one girl and at least one boy?`,
  c:['1/6','37/42','5/6','20/21','2/3'], a:2,
  h:[`Total committees: C(9,3) = 84. Use the complement.`,
     `The bad committees are "all girls" and "all boys". Count both.`],
  steps:[
   `Total committees: C(9,3) = 84 (order doesn't matter).`,
   `Opposite of "at least one of each": all girls or all boys.`,
   `All girls: C(5,3) = 10. All boys: C(4,3) = 4. Bad: 14.`,
   `P = 1 − 14/84 = 70/84 = <b>5/6</b>.`,
   `Check directly: 2 girls + 1 boy: 10 × 4 = 40; 1 girl + 2 boys: 5 × 6 = 30; 40 + 30 = 70 ✓. (37/42 forgets the all-boys case.)` ] },

{ t:'CP', skill:'CP.prob', q:`Two numbers x and y are each chosen at random from 0 to 2 (any real numbers, not just whole numbers). What is the probability that x + y < 1?`,
  c:['1/4','1/2','1/16','1/8','3/8'], a:3,
  h:[`Draw a 2 × 2 square: x across, y up. Every point is an equally likely pair (x, y).`,
     `x + y < 1 is the region below the line from (1, 0) to (0, 1). What shape is it?`],
  steps:[
   `All pairs (x, y) fill a 2 × 2 square: area 4.`,
   `x + y < 1 is the corner triangle below the line through (1, 0) and (0, 1).`,
   `It is a right triangle with legs 1 and 1: area = 1/2 × 1 × 1 = 1/2.`,
   `P = (1/2) ÷ 4 = <b>1/8</b>.`,
   `Traps: 1/4 forgets the 1/2 in the triangle area; 1/2 compares lengths (1 out of 2) instead of areas.` ] }
];

// 📘 "Learn as you go" group: each problem carries a short lesson box (teach).
const P2 = [
{ t:'CP', skill:'CP.prob',
  teach:{ title:'Two dice: use the 36 ordered pairs', html:`<p>The sums 2 to 12 are <b>not</b> equally likely. The equally likely outcomes are the 6 × 6 = <b>36 ordered pairs</b> (first die, second die), so count pairs.</p>
    <div class="ex">Sum 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 pairs → P = 6/36 = <b>1/6</b>.</div>` },
  q:`Two fair dice are rolled. What is the probability that the sum is at least 10?`,
  c:['1/6','3/11','1/12','5/36','1/4'], a:0,
  h:[`"At least 10" means 10, 11 or 12. Count the ordered pairs for each.`, `Sum 10: (4,6),(5,5),(6,4). Sum 11: 2 pairs. Sum 12: 1 pair.`],
  steps:[`Sum 10: 3 pairs. Sum 11: (5,6),(6,5) → 2. Sum 12: (6,6) → 1.`, `Favorable: 3 + 2 + 1 = 6 of 36.`, `P = 6/36 = <b>1/6</b>. (3/11 wrongly treats the 11 sums as equally likely.)`] },

{ t:'CP', skill:'CP.prob',
  teach:{ title:'Coins: 2ⁿ equally likely outcomes', html:`<p>With n coins there are 2 × 2 × … × 2 = <b>2<sup>n</sup></b> equally likely sequences. To count sequences with exactly k heads, choose which k flips are heads: C(n, k).</p>
    <div class="ex">3 coins, exactly 2 heads: HHT, HTH, THH → C(3,2) = 3 of 8 → <b>3/8</b>.</div>` },
  q:`Four fair coins are flipped. What is the probability of getting exactly 3 heads?`,
  c:['1/5','1/4','3/8','1/16','1/2'], a:1,
  h:[`Total: 2⁴ = 16 sequences.`, `Exactly 3 heads means exactly 1 tail. Where can the tail go?`],
  steps:[`Total: 2⁴ = 16.`, `Exactly 3 heads = exactly 1 tail: THHH, HTHH, HHTH, HHHT → 4 ways (= C(4,3)).`, `P = 4/16 = <b>1/4</b>. (1/5 wrongly treats "0, 1, 2, 3, 4 heads" as equally likely.)`] },

{ t:'CP', skill:'CP.prob',
  teach:{ title:'"At least one": use the complement', html:`<p>P(at least one) = 1 − P(none). "None" is usually one simple case, while "at least one" has many overlapping cases.</p>
    <div class="ex">Two dice, at least one 6: P(no 6) = 5/6 × 5/6 = 25/36, so P = 1 − 25/36 = <b>11/36</b>.</div>` },
  q:`A spinner has 4 equal sections, and exactly one of them is red. It is spun 3 times. What is the probability that it lands on red at least once?`,
  c:['3/4','37/64','27/64','1/64','7/16'], a:1,
  h:[`Find P(never red) first. Each spin is not red with probability 3/4.`, `P(never red) = 3/4 × 3/4 × 3/4 = 27/64.`],
  steps:[`P(not red on one spin) = 3/4.`, `P(never red in 3 spins) = (3/4)³ = 27/64.`, `P(at least one red) = 1 − 27/64 = <b>37/64</b>.`, `Trap: 1/4 + 1/4 + 1/4 = 3/4 double counts spins where red shows up more than once.`] },

{ t:'CP', skill:'CP.prob',
  teach:{ title:'"Not": count the opposite, then subtract', html:`<p>P(not A) = 1 − P(A), because every outcome is either in A or not in A. If the event you want is messy, count its opposite instead.</p>
    <div class="ex">Two dice, NOT doubles: doubles are 6 of 36 pairs, so P = 1 − 6/36 = <b>5/6</b>.</div>` },
  q:`A whole number from 1 to 50 is chosen at random. What is the probability that it is NOT divisible by 3 and NOT divisible by 4?`,
  c:['11/25','12/25','1/2','17/25','13/25'], a:4,
  h:[`Count the opposite: numbers divisible by 3 or by 4. Careful: multiples of 12 are counted twice.`, `Multiples of 3: 16. Multiples of 4: 12. Multiples of 12: 4.`],
  steps:[`Divisible by 3: 16 numbers (3 to 48). Divisible by 4: 12 numbers (4 to 48).`, `Both (multiples of 12): 12, 24, 36, 48 → 4, counted twice.`, `Divisible by 3 or 4: 16 + 12 − 4 = 24.`, `Not divisible by either: 50 − 24 = 26 → P = 26/50 = <b>13/25</b>. (11/25 forgets to subtract the overlap.)`] },

{ t:'CP', skill:'CP.prob',
  teach:{ title:'Independent events multiply', html:`<p>If two things can't affect each other (separate coins, dice, spins), P(A and B) = P(A) × P(B). It's a fraction of a fraction: of the outcomes where A happens, the fraction P(B) also have B.</p>
    <div class="ex">Coin and die: P(heads and 6) = 1/2 × 1/6 = <b>1/12</b>. (Counting check: 1 of the 12 (coin, die) outcomes.)</div>` },
  q:`A spinner has 5 equal sections numbered 1 to 5. It is spun twice. What is the probability that both spins land on odd numbers?`,
  c:['9/25','3/10','3/5','6/25','1/4'], a:0,
  h:[`P(odd) on one spin = 3/5 (1, 3 or 5).`, `The second spin doesn't care about the first, so multiply.`],
  steps:[`P(odd on one spin) = 3/5.`, `Spins are independent: 3/5 × 3/5 = <b>9/25</b>.`, `Counting check: 5 × 5 = 25 pairs, 3 × 3 = 9 are both odd ✓. (3/10 is the without-replacement answer, but a spinner can repeat a number.)`] },

{ t:'CP', skill:'CP.prob',
  teach:{ title:'Chains of independent events', html:`<p>For several independent events in a row, keep multiplying. Each new factor takes a fraction of what's left.</p>
    <div class="ex">Three heads in a row: 1/2 × 1/2 × 1/2 = <b>1/8</b>.</div>` },
  q:`On each of the next 3 days, the chance of rain is 1/3, and the days are independent. What is the probability that it does NOT rain on any of the 3 days?`,
  c:['1/27','19/27','8/27','1/3','2/9'], a:2,
  h:[`P(no rain on one day) = 1 − 1/3 = 2/3.`, `Multiply for 3 days.`],
  steps:[`P(dry day) = 1 − 1/3 = 2/3.`, `Three dry days: 2/3 × 2/3 × 2/3 = <b>8/27</b>.`, `(19/27 = 1 − 8/27 is the chance of rain on at least one day, the opposite event.)`] },

{ t:'CP', skill:'CP.prob',
  teach:{ title:'Without replacement: count pairs with C(n, 2)', html:`<p>When you draw without putting back, the draws are not independent. Easiest fix: every <b>pair</b> is equally likely, so P = (good pairs) ÷ (all pairs).</p>
    <div class="ex">4 red + 2 blue marbles, draw 2: P(both red) = C(4,2) ÷ C(6,2) = 6/15 = <b>2/5</b>. (Step by step: 4/6 × 3/5 = 2/5 ✓)</div>` },
  q:`Five cards numbered 1, 2, 3, 4, 5 are in a hat. Two cards are drawn without replacement. What is the probability that the sum of the two numbers is even?`,
  c:['13/25','1/2','3/10','2/5','3/5'], a:3,
  h:[`A sum is even when both numbers are odd or both are even.`, `All pairs: C(5,2) = 10. Odd pairs: C(3,2). Even pairs: C(2,2).`],
  steps:[`All pairs: C(5,2) = 10.`, `Both odd (from 1, 3, 5): C(3,2) = 3. Both even (2, 4): C(2,2) = 1.`, `Good pairs: 3 + 1 = 4 → P = 4/10 = <b>2/5</b>.`, `(13/25 is what you'd get if the first card went back in the hat.)`] },

{ t:'CP', skill:'CP.prob',
  teach:{ title:'Geometric probability: measure instead of count', html:`<p>For a point chosen at random in a region, P = favorable area ÷ total area. On a segment, use length ÷ length. Equal-sized pieces are equally likely, so measuring is just counting tiny pieces.</p>
    <div class="ex">Dart on a 10 × 10 board, bullseye a 5 × 5 square: P = 25/100 = <b>1/4</b>.</div>` },
  q:`A point P is chosen at random on a segment AB of length 12. What is the probability that P is closer to A than to B, and also at least 2 units away from A?`,
  c:['1/2','1/6','2/3','5/12','1/3'], a:4,
  h:[`Put A at 0 and B at 12. "Closer to A" means P is less than 6.`, `"At least 2 from A" means P is at least 2. Which stretch satisfies both?`],
  steps:[`Place A at 0 and B at 12.`, `Closer to A: P < 6. At least 2 from A: P ≥ 2.`, `Both: from 2 to 6, a length of 4.`, `P = 4/12 = <b>1/3</b>.`] }
];
[0,0,1,2,2,3,3,4].forEach((r, i) => { Q[i].ref = r + 1; });   // which lesson card each problem uses

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'When can you find a probability by dividing favorable outcomes by total outcomes?', model: 'Only when every outcome is equally likely; then P = (favorable outcomes) ÷ (total outcomes), so a probability problem is two counting problems.' },
 { q: 'Why are the sums of two dice not equally likely?', model: 'The equally likely outcomes are the 36 ordered pairs, and different sums use different numbers of pairs: sum 7 has 6 pairs but sum 2 has only 1.' },
 { q: 'Why is P(at least one) = 1 − P(none)?', model: 'Every outcome either has at least one or has none, never both, so the two probabilities add to 1; "none" is usually a single easy case to count.' },
 { q: 'Why do you multiply probabilities for independent events?', model: 'It is a fraction of a fraction: of the outcomes where A happens, the fraction P(B) also have B, so P(A and B) = P(A) × P(B).' },
 { q: 'How do you handle drawing two marbles without replacement?', model: 'The first draw changes what is left, so don\'t multiply the same fraction twice; count instead: (favorable pairs) ÷ (all pairs), using combinations like C(n, 2).' },
 { q: 'How do you find a probability when a point is chosen at random from a region?', model: 'Divide the favorable area by the total area (or length by length), because equal-sized pieces of the region are equally likely.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

registerSet({
  id: '2026-12-11-probability', kind: 'practice', warmupFrom: '2026-12-10-casework', limitMin: 40, color: '#7a4fd8',
  titleText: 'Unit 2 Day 5: Probability', title: '🎲 Unit 2 · Day 5: Probability',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Unit 2 · Counting &amp; Probability · Day 5. Probability is counting, divided by counting. Reopen the lesson any time with 📘.</p>`,
  lessonCards, topics: TOPIC, questions: Q, practice2: P2, groups: true
});
})();
