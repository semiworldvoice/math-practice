// Daily set: Unit 2 (Counting & Probability), Day 4: casework, inclusion-exclusion, complementary counting, symmetry, digit problems.
// Targets: counting & probability on the 2019 mock (1 of 5 right). Problems are harder than earlier days (Q: AMC 8 #8-#20 level).
(function () {
const TOPIC = { CP: 'Counting & Probability' };

const lessonCards = [
{ title: '🗺 Big picture: split it up, or count the opposite',
  html: `<p>Many AMC 8 counting problems are too messy for one formula. Strong problem solvers don't hunt for a magic formula. They <b>organize</b>: they split the problem into cases, or they count what they <i>don't</i> want and subtract.</p>
  <p>Organized casework has exactly two dangers:</p>
  <ul><li><b>Missing a case</b>: your answer comes out too small.</li>
  <li><b>Counting something twice</b>: your answer comes out too big.</li></ul>
  <div class="ex"><b>Example:</b> How many two-digit numbers contain a 5? "Tens digit is 5" gives 10 numbers (50 to 59). "Ones digit is 5" gives 9 numbers (15, 25, …, 95). But 55 is on <b>both</b> lists! The answer is 10 + 9 − 1 = <b>18</b>, not 19.</div>
  <div class="why"><b>Today's tools:</b> ① casework by a key feature, ② inclusion–exclusion (the fix for double counting), ③ complementary counting (count the opposite), ④ choosing the best method, plus symmetry, ⑤ digit problems as casework practice.</div>` },

{ title: '1. Casework by a key feature',
  html: `<p>Pick <b>one feature</b> that splits the problem cleanly: the first digit, the longest side, or <b>how many</b> of something you use. Count each case, then <b>add</b>.</p>
  <div class="why"><b>Why adding works:</b> if every object lands in exactly one case, adding the cases counts every object exactly once. So check two things: the cases <b>cover everything</b> (nothing is missed) and they <b>don't overlap</b> (nothing is in two cases).</div>
  <div class="ex"><b>How many 3-digit numbers have digits that add up to 4?</b> Split by the first digit (it can't be 0):<br>
  First digit 1: the other two add to 3 → 03, 12, 21, 30 → 4<br>
  First digit 2: they add to 2 → 02, 11, 20 → 3<br>
  First digit 3: they add to 1 → 01, 10 → 2<br>
  First digit 4: they add to 0 → 00 → 1<br>
  Total: 4 + 3 + 2 + 1 = <b>10</b>.</div>
  <p>A good feature makes each case <b>easy</b>. If the cases are still hard, try a different feature.</p>`,
  check: { q: 'How many two-digit numbers have digits that differ by exactly 3? (Like 14 or 41.)', c: ['12', '13', '14', '7', '16'], a: 1,
    hint: 'Do cases by the tens digit. For example, tens digit 3 gives two numbers: 30 and 36.',
    why: 'Tens digits 1 to 9 give 1, 1, 2, 2, 2, 2, 1, 1, 1 numbers (tens 3 → 30 and 36; tens 7 → only 74). Total 13.' } },

{ title: '2. Inclusion–exclusion: fixing double counting',
  html: `<p>To count things in group A <b>or</b> group B: <b>|A or B| = |A| + |B| − |A and B|</b>.</p>
  <div class="why"><b>Why:</b> when you add |A| + |B|, everything in the overlap gets counted <b>twice</b>, once in each circle. Subtracting the overlap once leaves everything counted exactly once.</div>
  <div class="ex"><b>1 to 100, divisible by 3 or 5:</b> multiples of 3: 33; multiples of 5: 20; multiples of both (that is, of 15): 6. Answer: 33 + 20 − 6 = <b>47</b>.<br>
  <svg viewBox="0 0 240 125" width="240" height="125" role="img" aria-label="Two-circle Venn diagram: 27 divisible by 3 only, 6 by both, 14 by 5 only">
  <circle cx="90" cy="68" r="52" fill="#7a4fd8" fill-opacity="0.15" stroke="#7a4fd8" stroke-width="2"/>
  <circle cx="150" cy="68" r="52" fill="#2f8f6f" fill-opacity="0.15" stroke="#2f8f6f" stroke-width="2"/>
  <text x="70" y="12" text-anchor="middle" font-size="12" fill="currentColor">÷3 (33)</text>
  <text x="170" y="12" text-anchor="middle" font-size="12" fill="currentColor">÷5 (20)</text>
  <text x="62" y="74" text-anchor="middle" font-size="16" fill="currentColor">27</text>
  <text x="120" y="74" text-anchor="middle" font-size="16" fill="currentColor">6</text>
  <text x="178" y="74" text-anchor="middle" font-size="16" fill="currentColor">14</text></svg><br>
  The 6 in the middle sits inside both circles. 27 + 6 + 14 = 47 ✓</div>
  <p><b>Three groups:</b> add the singles, subtract the pairs, add back the triple.</p>
  <div class="ex"><b>1 to 100, divisible by 2, 3 or 5:</b> (50 + 33 + 20) − (16 + 10 + 6) + 3 = 103 − 32 + 3 = <b>74</b>.<br>
  (Pairs: multiples of 6, 10, 15. Triple: multiples of 30.)<br>
  <svg viewBox="0 0 230 175" width="230" height="175" role="img" aria-label="Three-circle Venn diagram for divisibility by 2, 3 and 5 from 1 to 100">
  <circle cx="90" cy="65" r="45" fill="#7a4fd8" fill-opacity="0.13" stroke="#7a4fd8" stroke-width="2"/>
  <circle cx="140" cy="65" r="45" fill="#2f8f6f" fill-opacity="0.13" stroke="#2f8f6f" stroke-width="2"/>
  <circle cx="115" cy="108" r="45" fill="#d8894f" fill-opacity="0.13" stroke="#d8894f" stroke-width="2"/>
  <text x="55" y="13" text-anchor="middle" font-size="12" fill="currentColor">÷2 (50)</text>
  <text x="175" y="13" text-anchor="middle" font-size="12" fill="currentColor">÷3 (33)</text>
  <text x="115" y="170" text-anchor="middle" font-size="12" fill="currentColor">÷5 (20)</text>
  <text x="65" y="60" text-anchor="middle" font-size="14" fill="currentColor">27</text>
  <text x="165" y="60" text-anchor="middle" font-size="14" fill="currentColor">14</text>
  <text x="115" y="145" text-anchor="middle" font-size="14" fill="currentColor">7</text>
  <text x="115" y="48" text-anchor="middle" font-size="14" fill="currentColor">13</text>
  <text x="88" y="105" text-anchor="middle" font-size="14" fill="currentColor">7</text>
  <text x="142" y="105" text-anchor="middle" font-size="14" fill="currentColor">3</text>
  <text x="115" y="84" text-anchor="middle" font-size="14" fill="currentColor"><tspan font-weight="bold">3</tspan></text></svg><br>
  All seven regions add up to 27 + 14 + 7 + 13 + 7 + 3 + 3 = 74 ✓</div>
  <div class="why"><b>Why add back?</b> A number in all three circles (like 30) is added 3 times in the singles and subtracted 3 times in the pairs, so it ends up counted 0 times. Adding the triple once puts it back.</div>`,
  check: { q: 'How many integers from 1 to 60 are divisible by 4 or by 6?', c: ['25', '30', '20', '15', '21'], a: 2,
    hint: 'Multiples of 4: 15. Multiples of 6: 10. "Both" means multiples of 12.',
    why: '15 + 10 − 5 = 20. The 5 multiples of 12 were counted twice, so subtract them once.' } },

{ title: '3. Complementary counting: count the opposite',
  html: `<p>When a problem says <b>"at least one"</b>, <b>"not all"</b> or <b>"some repeat"</b>, count the opposite and subtract: <b>wanted = total − unwanted</b>.</p>
  <div class="why"><b>Why:</b> every object is either wanted or unwanted, never both, so wanted + unwanted = total. "At least one 7" splits into lots of cases (one 7, two 7s, three 7s, in different places). Its opposite, "no 7 at all", is <b>one</b> easy case.</div>
  <div class="ex"><b>3-digit numbers with at least one 7:</b> total 900. No 7: the first digit has 8 choices (1 to 9, but not 7), then 9 and 9 → 8 × 9 × 9 = 648. Answer: 900 − 648 = <b>252</b>.<br>
  <b>3-digit numbers whose digits are not all the same:</b> the opposite is 111, 222, …, 999 (just 9 numbers), so 900 − 9 = <b>891</b>.</div>
  <div class="why"><b>Probability version:</b> P(at least one) = 1 − P(none). Roll two dice: P(at least one 6) = 1 − (5/6) × (5/6) = 1 − 25/36 = <b>11/36</b>.</div>`,
  check: { q: 'How many 3-digit numbers have at least one digit equal to 0?', c: ['171', '162', '180', '729', '81'], a: 0,
    hint: 'Opposite: no zeros at all. Then every digit is 1 to 9: 9 × 9 × 9.',
    why: '900 − 9 × 9 × 9 = 900 − 729 = 171.' } },

{ title: '4. Choosing the best method (and symmetry)',
  html: `<p>Before you count, ask: <b>which is simpler, what I want or its opposite?</b></p>
  <div class="ex"><b>Rules of thumb</b><br>
  • "Exactly …" → casework.<br>
  • "At least one", "not all", "some repeat" → complement.<br>
  • "A or B" → inclusion–exclusion.<br>
  • Two sides that look alike (first die vs second die) → symmetry.</div>
  <div class="ex"><b>Exactly one 7</b> (3-digit numbers): cases by where the 7 is. 7 first: 1 × 9 × 9 = 81. 7 second: 8 × 1 × 9 = 72. 7 third: 8 × 9 × 1 = 72. Total <b>225</b>.<br>
  Compare <b>at least one 7</b>: that was easier as 900 − 648 = 252.</div>
  <div class="why"><b>Symmetry:</b> roll two dice. What is P(first > second)? Swapping the two dice turns every "first bigger" outcome into a "second bigger" outcome, so those two counts are <b>equal</b>. There are 6 ties, so the other 30 outcomes split 15 and 15. P = 15/36 = <b>5/12</b>.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> if your list of cases keeps growing, stop and look at the opposite. When you can, check your answer with the other method: cases and complement must give the same number.</div>`,
  check: { q: 'A fair coin is flipped 5 times. What is the probability of getting more heads than tails?', c: ['5/16', '3/8', '11/32', '1/2', '1/4'], a: 3,
    hint: 'Swap every H with T. What happens to "more heads"? Can 5 flips end in a tie?',
    why: 'Swapping H and T turns each "more heads" outcome into a "more tails" one, and 5 flips can\'t tie. So the two halves are equal: 1/2.' } },

{ title: '5. Digit problems: casework practice',
  html: `<p>Digit problems are the AMC 8's favorite casework playground. Three patterns:</p>
  <div class="ex"><b>Digit sums:</b> do cases by the first digit (card 1). The first digit can't be 0, and no digit can be more than 9.<br>
  <b>Increasing digits:</b> once you choose <i>which</i> digits, the increasing order is forced. 3-digit numbers with strictly increasing digits = ways to choose 3 of the digits 1 to 9 = C(9, 3) = <b>84</b>. (0 can't be used: it would have to come first.)<br>
  <b>Palindromes:</b> the first half decides the rest. 4-digit palindromes ABBA: 9 × 10 = <b>90</b>. 5-digit palindromes ABCBA: 9 × 10 × 10 = 900.</div>
  <div class="why"><b>Why "choose the set" works for increasing digits:</b> each set of 3 digits, like {2, 5, 8}, can be written in increasing order in exactly <b>one</b> way (258). So numbers and sets match up one to one, and counting sets counts the numbers.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> digit questions love a trap at 0 (it can't lead) and at 9 (the biggest digit). Check both ends of every case.</div>`,
  check: { q: 'How many 3-digit numbers have digits that add up to 25?', c: ['3', '4', '9', '10', '6'], a: 4,
    hint: 'Each digit is at most 9, and 9 + 9 + 9 = 27. Together the digits must be 2 short of 27.',
    why: 'Cases: {9, 9, 7} in 3 orders (799, 979, 997) and {9, 8, 8} in 3 orders (988, 898, 889). Total 6.' } }
];

const Q = [
{ t:'CP', skill:'CP.case', q:`In how many ways can you make 75 cents using nickels (5¢), dimes (10¢) and quarters (25¢)? You don't have to use every kind of coin.`,
  c:['14','17','18','19','21'], a:2,
  h:[`Split into cases by the number of quarters: 0, 1, 2 or 3.`,
     `In each case the rest is dimes and nickels. Once you pick the number of dimes, the nickels are forced. Don't forget "0 dimes".`],
  steps:[
   `Key feature: the number of quarters (0, 1, 2 or 3). The cases don't overlap and cover every way.`,
   `0 quarters: 75¢ from dimes and nickels. Dimes can be 0, 1, …, 7 and nickels fill the rest → 8 ways.`,
   `1 quarter: 50¢ left → 0 to 5 dimes → 6 ways.`,
   `2 quarters: 25¢ left → 0 to 2 dimes → 3 ways.`,
   `3 quarters: nothing left → 1 way.`,
   `Total: 8 + 6 + 3 + 1 = <b>18</b>.`,
   `Common slips: missing the 3-quarter case gives 17; forgetting "0 dimes" in every case gives 7 + 5 + 2 = 14.` ] },

{ t:'CP', skill:'CP.case', q:`How many different triangles have whole-number side lengths and perimeter 17? (Triangles with the same three side lengths count as the same triangle.)`,
  c:['8','6','9','12','10'], a:0,
  h:[`Write the sides in order a ≤ b ≤ c and do cases by the longest side c.`,
     `Triangle rule: a + b > c. Since a + b = 17 − c, this means c ≤ 8. And c is the longest, so 3c ≥ 17, meaning c ≥ 6.`],
  steps:[
   `Write the sides in order a ≤ b ≤ c so each triangle is listed once. Casework by the longest side c.`,
   `Triangle inequality: a + b > c. Since a + b = 17 − c, we need 17 − c > c, so c ≤ 8. Since c is the biggest side, 3c ≥ 17, so c ≥ 6.`,
   `c = 6: a + b = 11 with b ≤ 6 → (5, 6). 1 triangle.`,
   `c = 7: a + b = 10 with b ≤ 7 → (3, 7), (4, 6), (5, 5). 3 triangles.`,
   `c = 8: a + b = 9 with b ≤ 8 → (1, 8), (2, 7), (3, 6), (4, 5). 4 triangles.`,
   `Total: 1 + 3 + 4 = <b>8</b>.`,
   `Check the skinniest one: 1, 8, 8 works because 1 + 8 = 9 > 8 ✓` ] },

{ t:'CP', skill:'CP.case', q:`How many integers from 1 to 300 are divisible by at least one of the numbers 3, 5 and 7?`,
  c:['202','160','138','164','162'], a:4,
  h:[`Count the multiples of 3, of 5 and of 7. Then subtract the overlaps: multiples of 15, 21 and 35.`,
     `Subtracting the pairs removes the multiples of 105 one time too many. Add them back.`],
  steps:[
   `Singles: multiples of 3: 300 ÷ 3 = 100. Multiples of 5: 60. Multiples of 7: 42 (7 × 42 = 294). Sum: 202.`,
   `Pairs: multiples of 15: 20. Multiples of 21: 14 (21 × 14 = 294). Multiples of 35: 8 (35 × 8 = 280). Sum: 42.`,
   `All three: multiples of 105: 2 (105 and 210).`,
   `Inclusion–exclusion: 202 − 42 + 2 = <b>162</b>.`,
   `Why add back the 2? A number like 105 was counted 3 times in the singles and removed 3 times in the pairs, so it vanished. Adding it once fixes that.`,
   `Slips: no subtracting gives 202; forgetting to add back gives 160; 138 is how many are divisible by <i>none</i> of them (300 − 162).` ] },

{ t:'CP', skill:'CP.case', q:`A club has 40 students. 20 like math, 18 like science and 15 like art. 7 like both math and science, 6 like both math and art, 5 like both science and art, and 3 like all three subjects. (The "both" counts include the students who like all three.) How many students like <b>exactly one</b> of the three subjects?`,
  c:['38','26','17','29','35'], a:1,
  h:[`Draw three circles. Fill in the center first (3), then the "exactly two" regions.`,
     `Math and science but not art: 7 − 3 = 4. Do the same for the other pairs, then find each "only" region.`],
  steps:[
   `Fill the Venn diagram from the inside out. Center (all three): 3.`,
   `Exactly two: math + science only: 7 − 3 = 4; math + art only: 6 − 3 = 3; science + art only: 5 − 3 = 2.`,
   `Math only: 20 − 4 − 3 − 3 = 10. Science only: 18 − 4 − 2 − 3 = 9. Art only: 15 − 3 − 2 − 3 = 7.`,
   `Exactly one: 10 + 9 + 7 = <b>26</b>.`,
   `Check: 26 + (4 + 3 + 2) + 3 = 38 like at least one, and inclusion–exclusion gives 53 − 18 + 3 = 38 ✓ (so 2 students like none).`,
   `Slips: 38 counts "at least one". Subtracting the full 7 and 6 from math without first removing the center gives 7 + 6 + 4 = 17.` ] },

{ t:'CP', skill:'CP.case', q:`How many 4-digit numbers (1000 to 9999) have at least one digit that appears more than once? (Examples: 1213, 5000, 7777.)`,
  c:['4536','3960','5040','4464','4500'], a:3,
  h:[`"At least one repeat" has lots of cases (one pair, two pairs, three of a kind, …). Count the opposite: all four digits different.`,
     `All different: 9 choices for the first digit (not 0), then 9, 8 and 7.`],
  steps:[
   `Total 4-digit numbers: 9999 − 1000 + 1 = 9000.`,
   `Opposite: all 4 digits different. First digit: 9 choices (1 to 9). Second: 9 (0 is allowed now, but not the first digit). Third: 8. Fourth: 7.`,
   `All different: 9 × 9 × 8 × 7 = 4536.`,
   `At least one repeat: 9000 − 4536 = <b>4464</b>.`,
   `Slips: 10 × 9 × 8 × 7 = 5040 lets 0 lead, and 9000 − 5040 = 3960 is wrong too. Choosing 4536 forgets to subtract.` ] },

{ t:'CP', skill:'CP.comb', q:`A committee of 4 people is chosen from 5 boys and 4 girls. How many different committees include at least one boy and at least one girl?`,
  c:['125','121','126','120','420'], a:3,
  h:[`Which committees are NOT allowed? Only all-boy and all-girl committees.`,
     `Total: C(9, 4) = 126. All-boy: C(5, 4). All-girl: C(4, 4).`],
  steps:[
   `Total committees with no rule: C(9, 4) = (9 × 8 × 7 × 6) ÷ (4 × 3 × 2 × 1) = 126.`,
   `Bad committees: all boys, C(5, 4) = 5; all girls, C(4, 4) = 1.`,
   `Good committees: 126 − 5 − 1 = <b>120</b>.`,
   `Trap: "pick one boy (5 ways), one girl (4 ways), then any 2 of the other 7 (21 ways)" gives 420. It counts the same committee many times: a committee with boys B1, B2 is counted once with B1 as "the chosen boy" and again with B2.`,
   `Check by cases on the number of boys: 1 boy + 3 girls: 5 × 4 = 20; 2 + 2: 10 × 6 = 60; 3 + 1: 10 × 4 = 40. Total 120 ✓` ] },

{ t:'CP', skill:'CP.case', q:`The letters A, B, C, D, E, F are arranged in a row in all 720 possible orders. In how many of these arrangements is A somewhere to the left of both B and C? (A doesn't have to be next to them.)`,
  c:['120','240','360','480','600'], a:1,
  h:[`Look only at the order of A, B and C. Which of the three comes first?`,
     `By symmetry, each of A, B and C is equally likely to be the first of the three.`],
  steps:[
   `Total arrangements: 6! = 720.`,
   `Look only at the order of A, B, C. Swapping the letters A and B turns every "A comes first of the three" arrangement into a "B comes first" one, and back again. So those counts are equal, and the same goes for C.`,
   `So "A comes first of A, B, C" happens in exactly 1/3 of the arrangements: 720 ÷ 3 = <b>240</b>.`,
   `Check by counting: choose the 3 spots for A, B, C (C(6, 3) = 20), put A in the leftmost of them, B and C in the other two (2 ways), and D, E, F in the rest (3! = 6 ways): 20 × 2 × 6 = 240 ✓`,
   `Slips: 360 is only "A before B"; 120 is "A before B before C".` ] },

{ t:'CP', skill:'CP.comb', q:`How many 4-digit numbers have digits that either strictly increase from left to right (like 1359) or strictly decrease from left to right (like 9520)?`,
  c:['252','420','210','126','336'], a:4,
  h:[`Choose the set of 4 digits first. There is only one way to write it in increasing order, and one way in decreasing order.`,
     `Increasing: 0 can't be used (it would have to come first). Decreasing: 0 can be used (it goes last).`],
  steps:[
   `Any 4 different digits can be written in increasing order in exactly one way, so counting numbers = counting digit sets. Same for decreasing.`,
   `Increasing: 0 would have to be first, which isn't allowed, so choose 4 digits from 1 to 9: C(9, 4) = 126.`,
   `Decreasing: 0 would sit last, which is fine, so choose 4 digits from 0 to 9: C(10, 4) = 210.`,
   `No number is both increasing and decreasing, so the cases don't overlap. Add: 126 + 210 = <b>336</b>.`,
   `Slips: treating both like the increasing case gives 252; treating both like the decreasing case gives 420.` ] }
];
[0,0,1,1,2,2,3,4].forEach((r, i) => { Q[i].ref = r + 1; });   // which lesson card each problem uses

// 📘 "Learn as you go" group: each problem carries a short lesson box (teach).
const P2 = [
{ t:'CP', skill:'CP.case',
  teach:{ title:'Casework by a key feature', html:`<p>Pick one feature that splits the problem into <b>clean cases</b>, like the first digit. Count each case, then add. The cases must cover everything and must not overlap.</p>
    <div class="ex">Two-digit numbers whose tens digit is bigger than the ones digit: tens 1 → 1 number (10), tens 2 → 2 numbers (20, 21), …, tens 9 → 9 numbers. Total 1 + 2 + … + 9 = <b>45</b>.</div>` },
  q:`How many 3-digit numbers have a middle digit that is larger than both the first digit and the last digit? (Like 152 or 390.)`,
  c:['240','285','204','330','120'], a:0,
  h:[`Do cases by the middle digit m.`, `If the middle digit is m, the first digit can be 1 to m − 1 (not 0!), and the last digit can be 0 to m − 1.`],
  steps:[
   `Key feature: the middle digit m. It must be at least 2, because the first digit is at least 1 and must be smaller.`,
   `For middle digit m: the first digit has m − 1 choices (1 to m − 1) and the last digit has m choices (0 to m − 1). That makes (m − 1) × m numbers.`,
   `m = 2 to 9: 2 + 6 + 12 + 20 + 30 + 42 + 56 + 72 = <b>240</b>.`,
   `Slips: letting the first digit be 0 gives 285; forgetting 0 for the last digit gives 204.` ] },

{ t:'CP', skill:'CP.case',
  teach:{ title:'Casework by "how many"', html:`<p>Sometimes the best split is <b>how many</b> of something you use. Each case then becomes a simpler problem.</p>
    <div class="ex">Pay 20¢ with nickels and dimes: 0 dimes (4 nickels), 1 dime (2 nickels), 2 dimes. <b>3</b> ways.</div>` },
  q:`You climb a staircase of 6 steps, taking either 1 step or 2 steps at a time. How many different sequences of moves get you to the top? (For example, 2, 1, 1, 2 is different from 1, 2, 2, 1.)`,
  c:['4','8','13','12','21'], a:2,
  h:[`Do cases by how many 2-steps you take: 0, 1, 2 or 3.`, `In each case, count the orders by choosing which moves are the 2-steps.`],
  steps:[
   `Cases by the number of 2-steps.`,
   `0 two-steps: 1, 1, 1, 1, 1, 1 → 1 way.`,
   `1 two-step: 5 moves (one 2 and four 1s). Choose where the 2 goes: 5 ways.`,
   `2 two-steps: 4 moves (two 2s and two 1s). Choose the spots for the 2s: C(4, 2) = 6 ways.`,
   `3 two-steps: 2, 2, 2 → 1 way.`,
   `Total: 1 + 5 + 6 + 1 = <b>13</b>. (4 is just the number of cases, not the number of ways.)` ] },

{ t:'CP', skill:'CP.case',
  teach:{ title:'Inclusion–exclusion', html:`<p>|A or B| = |A| + |B| − |A and B|. Things in both groups get counted twice when you add, so subtract them once.</p>
    <div class="ex">1 to 100, divisible by 3 or 5: 33 + 20 − 6 = <b>47</b> (the 6 multiples of 15 were counted twice).</div>` },
  q:`How many integers from 1 to 120 are divisible by 6 or by 8?`,
  c:['35','30','33','25','28'], a:1,
  h:[`Multiples of 6: 120 ÷ 6. Multiples of 8: 120 ÷ 8.`, `Numbers divisible by both 6 and 8 are the multiples of 24 (not 48!).`],
  steps:[
   `Multiples of 6: 120 ÷ 6 = 20. Multiples of 8: 120 ÷ 8 = 15.`,
   `Both: divisible by 6 and by 8 means divisible by their LCM, 24. 120 ÷ 24 = 5 (24, 48, 72, 96, 120).`,
   `Total: 20 + 15 − 5 = <b>30</b>.`,
   `Slips: no subtracting gives 35. Using 6 × 8 = 48 for "both" (only 2 multiples) gives 33, but 24 is divisible by both 6 and 8, and 48 misses it.` ] },

{ t:'CP', skill:'CP.case',
  teach:{ title:'At least one = total − none', html:`<p>"At least one" can happen in many ways, but "none" happens in just one simple way. So count everything and subtract the "none" outcomes.</p>
    <div class="ex">Flip 4 coins. P(at least one head) = 1 − P(no heads) = 1 − 1/16 = <b>15/16</b>.</div>` },
  q:`Three fair 6-sided dice are rolled. What is the probability that at least one die shows a 6?`,
  c:['1/2','125/216','75/216','1/6','91/216'], a:4,
  h:[`First find how many outcomes have NO 6 at all.`, `Each die then has 5 choices: 5 × 5 × 5 out of 6 × 6 × 6.`],
  steps:[
   `Total outcomes: 6 × 6 × 6 = 216.`,
   `No 6 at all: each die has 5 choices → 5 × 5 × 5 = 125.`,
   `At least one 6: 216 − 125 = 91 outcomes → <b>91/216</b>.`,
   `Slips: 1/6 + 1/6 + 1/6 = 1/2 double-counts the outcomes with two or three 6s. 75/216 is "exactly one 6", and 125/216 is "no 6".` ] },

{ t:'CP', skill:'CP.case',
  teach:{ title:'"Some repeat" = total − all different', html:`<p>"Not all the same" or "some digit repeats" has a complement that is one clean case. Count that and subtract.</p>
    <div class="ex">3-digit numbers whose digits are not all the same: 900 − 9 (111, 222, …, 999) = <b>891</b>.</div>` },
  q:`How many 3-digit numbers have at least two digits that are the same? (Like 112, 303 or 777.)`,
  c:['252','648','280','243','261'], a:0,
  h:[`Opposite: all three digits different.`, `All different: 9 × 9 × 8 (the first digit can't be 0).`],
  steps:[
   `Total: 900 three-digit numbers (100 to 999).`,
   `All different: first digit 9 choices (1 to 9), second 9 (anything except the first digit), third 8 → 9 × 9 × 8 = 648.`,
   `At least two the same: 900 − 648 = <b>252</b>.`,
   `Fun fact: that's also the number of 3-digit numbers with at least one 7, because both opposites happen to have 648 numbers.`,
   `Slip: 1000 − 10 × 9 × 8 = 280 forgets that a 3-digit number can't start with 0.` ] },

{ t:'CP', skill:'CP.case',
  teach:{ title:'Symmetry cuts the work in half', html:`<p>If swapping the two players turns every "first wins" outcome into a "second wins" outcome, those two counts are equal. Remove the ties, then split the rest in half.</p>
    <div class="ex">Two dice: 36 outcomes, 6 of them ties. The other 30 split evenly, so the first die is bigger in <b>15</b> outcomes.</div>` },
  q:`Two people each draw one card at random. One draws from a stack of cards numbered 1 to 10, and the other draws from a second, identical stack. What is the probability that the first person's card is higher?`,
  c:['1/2','11/20','9/10','9/20','1/10'], a:3,
  h:[`There are 10 × 10 = 100 equally likely pairs. How many are ties?`, `The non-ties split evenly between "first higher" and "second higher".`],
  steps:[
   `100 equally likely pairs. Ties: 10 (both 1, both 2, …, both 10).`,
   `Swapping the two people turns each "first higher" pair into a "second higher" pair, so the 90 non-ties split evenly: 45 each.`,
   `Probability: 45/100 = <b>9/20</b>.`,
   `Slips: 1/2 forgets the ties. 11/20 is "first higher or a tie".` ] },

{ t:'CP', skill:'CP.comb',
  teach:{ title:'Increasing digits: just choose the set', html:`<p>For digits that strictly increase, once you pick <b>which</b> digits, the order is forced. So count sets, not arrangements. (0 can't be used: it would have to come first.)</p>
    <div class="ex">3-digit numbers with strictly increasing digits: choose 3 of the digits 1 to 9: C(9, 3) = <b>84</b>.</div>` },
  q:`How many <b>even</b> 3-digit numbers have digits that strictly increase from left to right? (Like 136 or 478.)`,
  c:['42','31','34','21','40'], a:2,
  h:[`Do cases by the last digit, which must be even. Can it be 2?`, `If the last digit is d, choose the other two digits from 1 to d − 1.`],
  steps:[
   `Even means the last digit is 2, 4, 6 or 8. The last digit is the biggest, so the other two digits come from below it.`,
   `Last digit 2: choose 2 digits from {1} → 0 ways.`,
   `Last digit 4: choose 2 from {1, 2, 3} → 3. Last digit 6: choose 2 from 1 to 5 → C(5, 2) = 10. Last digit 8: choose 2 from 1 to 7 → C(7, 2) = 21.`,
   `Total: 0 + 3 + 10 + 21 = <b>34</b>.`,
   `Slip: "half of 84 = 42" assumes even and odd endings are equally common. They aren't: ending in 9 alone gives C(8, 2) = 28 numbers. Check: odd endings give 1 + 6 + 15 + 28 = 50, and 34 + 50 = 84 ✓` ] },

{ t:'CP', skill:'CP.mult',
  teach:{ title:'Palindromes: the first half decides everything', html:`<p>A palindrome reads the same forward and backward. Once you choose the digits in the first half (and the middle), the rest is forced.</p>
    <div class="ex">4-digit palindromes ABBA: A has 9 choices (not 0), B has 10. Total 9 × 10 = <b>90</b>.</div>` },
  q:`How many 5-digit palindromes are even? (A palindrome reads the same forward and backward, like 23432.)`,
  c:['450','400','500','900','360'], a:1,
  h:[`A 5-digit palindrome looks like ABCBA. Its last digit is A.`, `Even means A is even, but A is also the first digit, so A can't be 0.`],
  steps:[
   `Form ABCBA: choosing A, B and C decides the whole number.`,
   `Even → the last digit A is even. A is also the first digit, so A ≠ 0. A is 2, 4, 6 or 8: 4 choices.`,
   `B and C: 10 choices each.`,
   `Total: 4 × 10 × 10 = <b>400</b>.`,
   `Slip: 450 is half of all 900 five-digit palindromes, but the even endings lose the option 0 while the odd endings keep all five.` ] }
];

// Key ideas (one per lesson card, same order as lessonCards). Shown as a "💡 Key idea" box after each check.
const ASKS = [
 { q: 'What are the two dangers in casework?', model: 'Missing a case makes the answer too small, and counting something twice makes it too big, so the cases must cover everything and must not overlap.' },
 { q: 'When is it safe to add up the counts from your cases?', model: 'When every object falls into exactly one case: the cases cover everything and no two overlap, so adding counts each object exactly once.' },
 { q: 'Why do we subtract |A and B| in |A or B| = |A| + |B| − |A and B|?', model: 'Everything in the overlap was counted twice, once in A and once in B, so subtracting the overlap once leaves everything counted exactly once.' },
 { q: 'Why is "at least one" equal to total − none?', model: 'Every outcome has either at least one or none, never both, so the two counts add up to the total, and "none" is usually one easy case.' },
 { q: 'How do you decide between casework and the complement?', model: 'Count whichever side is simpler: "exactly" usually means cases, "at least one" or "not all" usually means total minus the opposite, and when two sides look alike, symmetry says their counts are equal.' },
 { q: 'Why is the number of 3-digit numbers with strictly increasing digits equal to C(9, 3)?', model: 'Each set of 3 different digits from 1 to 9 can be written in increasing order in exactly one way (0 is impossible because it would lead), so numbers and sets match one to one.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

registerSet({
  id: '2026-12-10-casework', kind: 'practice', warmupFrom: '2026-12-09-choosing', limitMin: 40, color: '#7a4fd8',
  titleText: 'Unit 2 Day 4: Casework & Complements', title: '🧩 Unit 2 · Day 4: Casework &amp; Complements',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Unit 2 · Counting &amp; Probability · Day 4. When one formula can't do it, split the problem into cases, or count the opposite. Reopen the lesson any time with 📘.</p>`,
  lessonCards, topics: TOPIC, questions: Q, practice2: P2, groups: true
});
})();
