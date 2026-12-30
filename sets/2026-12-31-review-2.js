// Daily set. Review week, Day 2: counting & probability + number theory, every problem is like an earlier one.
// Interleaved format: 6 short cards (C&P and NT take turns), then 5 problems per card: 4 look-alikes of earlier problems + 1 real AMC stub.
(function () {
const lessonCards = [
{ title: '1. Taking out without putting back',
  html: `<div class="ex"><b>Example:</b> a bag has 4 red and 5 blue marbles. Take out 2. What is P(both blue)?<br>
  <b>First blue:</b> 5 blue out of 9 → 5/9<br>
  <b>Now look in the bag:</b> 8 marbles left, 4 of them blue → 4/8<br>
  <b>AND → multiply:</b> 5/9 × 4/8 = 20/72 = <b>5/18</b></div>
  <div class="why"><b>⚠️ The usual mistake:</b> 5/9 × 5/9. That puts the first marble back. After each pick, the bottom number goes down by 1. The top number goes down too if you took one of that color.</div>`,
  check: { q: `A bag has 3 green marbles and 1 white marble. Two marbles are taken out without putting the first one back. What is the probability that both are green?`, c: ['9/16', '3/4', '1/4', '2/3', '1/2'], a: 4,
    hint: `First green: 3 out of 4. Now how many marbles are left, and how many are green?`,
    steps: [`First green: <b>3/4</b>.`,
      `Now 3 marbles are left and 2 are green: <b>2/3</b>.`,
      `Multiply: 3/4 × 2/3 = 6/12 = <b>1/2</b>.`,
      `<b>Traps:</b> 9/16 = 3/4 × 3/4 puts the first marble back. 3/4 is only the first pick.`],
    why: `3/4 × 2/3 = 6/12 = 1/2.` } },

{ title: '2. Rules for 3, 4, 9 and 11: the missing digit',
  html: `<div class="ex"><b>Example:</b> 8 ▢ 3 6 is divisible by 11. What digit goes in the box?<br>
  Start at the right, then take turns: subtract, add, subtract.<br>
  6 − 3 + ▢ − 8 = ▢ − 5<br>
  This must be 0 or a multiple of 11. So ▢ = <b>5</b>.<br>
  Check: 11 × 776 = 8536 ✓</div>
  <div class="why"><b>⚠️ The usual mistake:</b> mixing up the rules. Adding all the digits works for 3 and 9 only. For 11, take turns with − and +. For 4, look at the last <b>two</b> digits, not only the last one.</div>`,
  check: { q: `The three-digit number 5 ▢ 2 is divisible by 9. What digit goes in the box?`, c: ['7', '5', '2', '9', '4'], a: 2,
    hint: `Rule for 9: the digit sum must be a multiple of 9. You already have 5 + 2.`,
    steps: [`The digits you know: 5 + 2 = <b>7</b>.`,
      `The sum must be a multiple of 9. From 7, the next one is 9.`,
      `The box is 9 − 7 = <b>2</b>. Check: 9 × 58 = 522 ✓`,
      `<b>Traps:</b> 7 is the sum so far, not the box. 5 makes the sum 12, which works for 3 but not for 9.`],
    why: `5 + 2 + 2 = 9, so 522 is divisible by 9.` } },

{ title: '3. A random point: area ÷ area',
  html: `<div class="ex"><b>Example:</b> a dart lands at a random point on a 12 × 12 board. A 3 × 3 square is painted. What is P(painted)?<br>
  <b>All:</b> 12 × 12 = 144<br>
  <b>Wanted:</b> 3 × 3 = 9<br>
  <b>Divide:</b> 9/144 = <b>1/16</b></div>
  <p>On a stick or a line, do the same with lengths: wanted length ÷ whole length.</p>
  <div class="why"><b>⚠️ The usual mistake:</b> 3/12 = 1/4. That compares the sides. For a flat shape, compare the <b>areas</b>. Also check what is wanted: the inside part, or the part around it?</div>`,
  check: { q: `A dart lands at a random point on a 10 × 10 board. A 3 × 3 square on it is painted red. What is the probability that the dart lands on red?`, c: ['3/10', '9/100', '3/100', '91/100', '3/50'], a: 1,
    hint: `Find both areas: the red square and the whole board.`,
    steps: [`Whole board: 10 × 10 = <b>100</b>.`,
      `Red square: 3 × 3 = <b>9</b>.`,
      `Divide: <b>9/100</b>.`,
      `<b>Traps:</b> 3/10 compares the sides. 91/100 is the part that is not red.`],
    why: `Red area 9, whole area 100 → 9/100.` } },

{ title: '4. Combining rules: 6, 12 and 15',
  html: `<div class="ex"><b>Example:</b> 5 2 N is divisible by 6. What digits can N be?<br>
  6 = 2 × 3, so use both rules.<br>
  <b>Rule for 2:</b> N is 0, 2, 4, 6 or 8<br>
  <b>Rule for 3:</b> 5 + 2 + N = 7 + N → N is 2, 5 or 8<br>
  <b>On both lists:</b> N = <b>2 or 8</b></div>
  <div class="why"><b>⚠️ The usual mistake:</b> using only one rule. N = 5 passes the rule for 3, but 525 is odd, so 6 fails. Write both lists. Then keep only the digits that are on <b>both</b>.</div>`,
  check: { q: `Which of these numbers is divisible by 15?`, c: ['125', '130', '145', '135', '141'], a: 3,
    hint: `15 = 3 × 5. It must end in 0 or 5, and its digit sum must be a multiple of 3.`,
    steps: [`Rule for 5: 141 ends in 1 ✗. The others pass.`,
      `Rule for 3: 125 → 8 ✗. 130 → 4 ✗. 145 → 10 ✗. 135 → 9 ✓.`,
      `Only <b>135</b> passes both. Check: 15 × 9 = 135 ✓`,
      `<b>Trap:</b> 125, 130 and 145 pass only the rule for 5. 141 passes only the rule for 3.`],
    why: `135 ends in 5 and its digit sum is 9, so it passes both rules.` } },

{ title: '5. Random orders and matchings',
  html: `<div class="ex"><b>Example:</b> 5 letters go into 5 envelopes at random, one in each. What is P(every letter is in the right one)?<br>
  First letter: 5 choices. Then 4, 3, 2, 1.<br>
  <b>All:</b> 5 × 4 × 3 × 2 × 1 = 120 ways<br>
  <b>Wanted:</b> only 1 way is all right<br>
  So P = <b>1/120</b></div>
  <div class="why"><b>⚠️ The usual mistake:</b> saying 1/5. That is only the chance for <b>one</b> letter. The other mistake is adding: 5 + 4 + 3 + 2 + 1. You choose this AND that, so multiply.</div>`,
  check: { q: `The cards A, B, C, D are shuffled and put in a row. What is the probability that the row is exactly A B C D?`, c: ['1/24', '1/4', '1/10', '1/16', '1/256'], a: 0,
    hint: `How many rows are possible? The first spot has 4 choices, the next has 3.`,
    steps: [`All rows: 4 × 3 × 2 × 1 = <b>24</b>.`,
      `Wanted: only A B C D → <b>1</b> row.`,
      `P = <b>1/24</b>.`,
      `<b>Traps:</b> 1/4 only puts A in the right spot. 1/10 adds 4 + 3 + 2 + 1. 1/256 lets a card be used again.`],
    why: `4 × 3 × 2 × 1 = 24 rows, and only 1 is A B C D.` } },

{ title: '6. Digits: place value, products and sums',
  html: `<div class="ex"><b>Example:</b> what is the largest 4-digit number whose digits multiply to 48?<br>
  Biggest first digit: 9? 48 ÷ 9 doesn't work ✗. 8? 48 ÷ 8 = 6 ✓<br>
  Next digit as big as possible: 6. Then 6 ÷ 6 = 1.<br>
  Fill the other places with 1s: <b>8611</b><br>
  Check: 8 × 6 × 1 × 1 = 48 ✓</div>
  <div class="why"><b>⚠️ The usual mistake:</b> forgetting that <b>1</b> is a digit you can use, or using a "digit" like 12. A digit is only 0 to 9.</div>`,
  check: { q: `What is the largest two-digit number whose digits multiply to 12?`, c: ['43', '62', '34', '26', '52'], a: 1,
    hint: `Which two digits multiply to 12? Find every pair, then put the bigger digit first.`,
    steps: [`Pairs of digits: 2 × 6 = 12 and 3 × 4 = 12. (12 × 1 is out, because 12 is not a digit.)`,
      `The numbers are 26, 62, 34 and 43.`,
      `The largest is <b>62</b>.`,
      `<b>Traps:</b> 43 misses the pair 2 and 6. 26 has the digits in the wrong order.`],
    why: `26, 62, 34, 43 all work, and 62 is the largest.` } }
];

const LP = [
// ---------- card 1: taking out without putting back ----------
// like probability #10 (3 boys and 2 girls, both girls)
{ lp:0, t:'CP', skill:'CP.prob', q:`A box has 4 good pens and 2 broken pens. You take out 2 pens at random without putting the first one back. What is the probability that both are broken?`,
  c:['1/9','1/3','1/5','1/15','1/18'], a:3,
  h:[`Go one pen at a time. First pen broken: how many out of 6?`, `First broken: 2/6. Now 5 pens are left, and only 1 is broken.`],
  steps:[`First pen broken: 2/6 = <b>1/3</b>.`, `Now 5 pens are left and 1 is broken: <b>1/5</b>.`, `Multiply: 1/3 × 1/5 = <b>1/15</b>.`, `<b>Traps:</b> 1/9 = 1/3 × 1/3 puts the first pen back. 1/3 is only the first pick, and 1/5 is only the second.`] },

// like probability #10 and #19 (two picks, look at the colors): now one of each
{ lp:0, t:'CP', skill:'CP.prob', q:`A jar has 4 red beads and 6 blue beads. Two beads are taken out at random without putting the first one back. What is the probability of getting one red and one blue?`,
  c:['8/15','4/15','12/25','7/15','6/25'], a:0,
  h:[`There are two orders: red then blue, or blue then red. Find each one.`, `Red then blue: 4/10 × 6/9. Now do blue then red.`],
  steps:[`Red then blue: 4/10 × 6/9 = 24/90 = <b>4/15</b>.`, `Blue then red: 6/10 × 4/9 = 24/90 = <b>4/15</b>.`, `Two cases → add: 4/15 + 4/15 = <b>8/15</b>.`, `<b>Traps:</b> 4/15 is only one order. 12/25 puts the first bead back. 7/15 is "same color".`] },

// like probability #19 (4 red and 3 blue socks, same color)
{ lp:0, t:'CP', skill:'CP.prob', q:`A drawer has 5 black gloves and 3 white gloves. Two gloves are pulled out at random without putting the first one back. What is the probability that they are the same color?`,
  c:['17/32','5/14','13/28','3/28','15/28'], a:2,
  h:[`"Same color" is two cases: both black, or both white. Find each one, then add.`, `Both black: 5/8 × 4/7. Both white: 3/8 × 2/7.`],
  steps:[`Case 1, both black: 5/8 × 4/7 = <b>20/56</b>.`, `Case 2, both white: 3/8 × 2/7 = <b>6/56</b>.`, `Add: 20/56 + 6/56 = 26/56 = <b>13/28</b>.`, `<b>Traps:</b> 17/32 puts the first glove back. 5/14 = 20/56 is only both black. 15/28 is "different colors".`] },

// like probability #20 (committee of 3, at least one girl and at least one boy)
{ lp:0, t:'CP', skill:'CP.prob', q:`A team has 4 girls and 3 boys. Three of them are chosen at random. What is the probability that at least one girl AND at least one boy are chosen?`,
  c:['1/7','6/7','31/35','34/35','18/35'], a:1,
  h:[`Find the opposite: all girls, or all boys. Go one pick at a time.`, `All girls: 4/7 × 3/6 × 2/5. All boys: 3/7 × 2/6 × 1/5.`],
  steps:[`Opposite: all three are girls, or all three are boys.`, `All girls: 4/7 × 3/6 × 2/5 = 24/210 = <b>4/35</b>.`, `All boys: 3/7 × 2/6 × 1/5 = 6/210 = <b>1/35</b>.`, `Opposite: 4/35 + 1/35 = 5/35 = <b>1/7</b>.`, `Wanted: 1 − 1/7 = <b>6/7</b>.`, `<b>Traps:</b> 31/35 forgets "all boys". 34/35 forgets "all girls". 1/7 is the opposite.`] },

{ lp:0, realPr:'2018-11', skill:'CP.prob', key:'C' },

// ---------- card 2: rules for 3, 4, 9 and 11 ----------
// like primes #6 (which number is divisible by 11?)
{ lp:1, t:'NT', skill:'NT.divrules', q:`Which of these numbers is divisible by 11?`,
  c:['437','546','681','829','473'], a:4,
  h:[`Rule for 11: start at the right, subtract the next digit, add the next one.`, `For 437: 7 − 3 + 4 = 8, not 0 or 11. Try the others the same way.`],
  steps:[`We need 0 or a multiple of 11.`, `437: 7 − 3 + 4 = 8 ✗. 546: 6 − 4 + 5 = 7 ✗.`, `681: 1 − 8 + 6 = −1 ✗. 829: 9 − 2 + 8 = 15 ✗.`, `473: 3 − 7 + 4 = <b>0</b> ✓. Check: 11 × 43 = 473.`, `<b>Trap:</b> 437 has the same digits as 473, but for 11 the <b>order</b> of the digits matters.`] },

// like fix-it #6 (7 ▢ 4 2 is divisible by 11)
{ lp:1, t:'NT', skill:'NT.divrules', q:`The four-digit number 8 2 ▢ 1 is divisible by 11. What digit goes in the box?`,
  c:['5','7','1','6','0'], a:3,
  h:[`Start at the right: 1 − ▢ + 2 − 8. This must be 0 or a multiple of 11 (−11 is allowed too).`, `1 + 2 − 8 = −5, so you have −5 − ▢. It can't be 0. Can it be −11?`],
  steps:[`From the right: 1 − ▢ + 2 − 8 = −5 − ▢.`, `It can't be 0, because the box can't be negative.`, `Make it −11: the box is <b>6</b>, because −5 − 6 = −11.`, `Check: 11 × 751 = 8261 ✓`, `<b>Traps:</b> 5 comes from losing the minus sign. 7 makes the digit sum 18: that is the rule for 9, not 11.`] },

// like primes #9 (sum of all the digits that work), now with the rule for 4
{ lp:1, t:'NT', skill:'NT.divrules', q:`The four-digit number 5 3 ▢ 2 is divisible by 4. What is the sum of all the digits that can go in the box?`,
  c:['25','5','24','20','45'], a:0,
  h:[`Rule for 4: only the last two digits matter. So ▢2 must be a multiple of 4.`, `Try each digit: 02 no, 12 yes, 22 no, 32 yes. Keep going to 92.`],
  steps:[`Rule for 4: look only at the last two digits, ▢2.`, `Multiples of 4 that end in 2: 12, 32, 52, 72, 92.`, `So the box can be 1, 3, 5, 7 or 9.`, `Add them: 1 + 3 + 5 + 7 + 9 = <b>25</b>.`, `<b>Traps:</b> 5 is how many digits work, not their sum. 20 adds the even digits, but 22 and 42 are not multiples of 4. 45 adds all ten digits.`] },

// like primes #9 (all possible digits), as a two-box puzzle like the real problem that follows
{ lp:1, t:'NT', skill:'NT.divrules', q:`The five-digit number 4 <i>A</i> 6 <i>B</i> 3 is divisible by 9. What is the sum of all possible values of <i>A</i> + <i>B</i>?`,
  c:['5','14','19','27','42'], a:2,
  h:[`Rule for 9: the digit sum must be a multiple of 9. Add the digits you know first.`, `4 + 6 + 3 = 13. So 13 + (A + B) can be 18 or 27. How big can A + B be?`],
  steps:[`The digits you know: 4 + 6 + 3 = <b>13</b>.`, `13 + (A + B) must be a multiple of 9: 18, 27, 36, …`, `18 → A + B = 5. 27 → A + B = 14. 36 → A + B = 23, but two digits add to 18 at most ✗.`, `Add the possible values: 5 + 14 = <b>19</b>.`, `<b>Traps:</b> 5 stops at the first one that works, and 14 forgets the first one. 42 also uses 23.`] },

{ lp:1, realPr:'2014-21', skill:'NT.divrules' },

// ---------- card 3: area ÷ area ----------
// like probability #13 (a random point on a segment)
{ lp:2, t:'CP', skill:'CP.prob', q:`A bug lands at a random point on a 15 cm ruler. What is the probability that it lands between the 4 cm mark and the 9 cm mark?`,
  c:['2/5','1/3','4/15','3/5','2/3'], a:1,
  h:[`It is a line, so use length ÷ length. How long is the part from 4 to 9?`, `From 4 to 9 is 9 − 4 cm. The whole ruler is 15 cm.`],
  steps:[`Whole length: <b>15</b>.`, `Wanted length: 9 − 4 = <b>5</b>.`, `Divide: 5/15 = <b>1/3</b>.`, `<b>Traps:</b> 2/5 = 6/15 counts the marks 4, 5, 6, 7, 8, 9. Count the length, not the marks. 3/5 = 9/15 starts at 0, not at 4.`] },

// like probability #13 (near one of the two ends), turned around
{ lp:2, t:'CP', skill:'CP.prob', q:`A point is picked at random on a 20 cm stick. What is the probability that it is more than 4 cm away from <b>both</b> ends?`,
  c:['2/5','4/5','1/5','3/5','1/2'], a:3,
  h:[`Draw the stick from 0 to 20. Cross out the parts that are too close to an end.`, `Too close: 0 to 4, and 16 to 20. What length is left?`],
  steps:[`Draw the stick from 0 to 20.`, `Too close to the left end: 0 to 4. Too close to the right end: 16 to 20.`, `Left over: 4 to 16 → 16 − 4 = <b>12</b> cm.`, `Divide: 12/20 = <b>3/5</b>.`, `<b>Traps:</b> 4/5 crosses out only one end. 2/5 is the part near the ends, which is the opposite.`] },

// like real 2009 AMC 8 #10 (inside or edge of a board) and probability #13
{ lp:2, t:'CP', skill:'CP.prob', q:`A rug is 10 feet by 8 feet. It has a blue border that is 2 feet wide all the way around, and the middle is white. A coin lands at a random point on the rug. What is the probability that it lands on blue?`,
  c:['3/10','2/5','3/5','9/20','7/10'], a:4,
  h:[`Blue = whole rug − white middle. How big is the white middle?`, `The border takes 2 feet from each side, so the middle is 10 − 4 by 8 − 4.`],
  steps:[`Whole rug: 10 × 8 = <b>80</b>.`, `White middle: the border takes 2 feet on both sides, so it is 6 by 4 → 6 × 4 = <b>24</b>.`, `Blue: 80 − 24 = <b>56</b>.`, `Divide: 56/80 = <b>7/10</b>.`, `<b>Traps:</b> 3/10 is the white part. 2/5 takes away 2 feet only once, making the middle 8 by 6.`] },

// like probability #21 (x and y from 0 to 2, x + y less than 1)
{ lp:2, t:'CP', skill:'CP.prob', q:`Two numbers <i>x</i> and <i>y</i> are each chosen at random from 0 to 3 (any numbers, not just whole numbers). What is the probability that <i>x</i> + <i>y</i> is less than 2?`,
  c:['2/9','4/9','1/9','2/3','1/3'], a:0,
  h:[`Draw a 3 × 3 square: x goes across and y goes up. Shade the part where x + y is less than 2.`, `The shaded part is a corner triangle with corners (0,0), (2,0) and (0,2). Find its area.`],
  steps:[`All pairs fill a 3 × 3 square: area <b>9</b>.`, `x + y = 2 is a slanted line from (2,0) to (0,2). "Less than 2" is the corner under it.`, `That corner is a triangle with two sides of 2: area = 2 × 2 ÷ 2 = <b>2</b>.`, `Area ÷ area = <b>2/9</b>.`, `<b>Traps:</b> 4/9 forgets the "÷ 2" for a triangle. 2/3 compares lengths, not areas.`] },

{ lp:2, realPr:'2009-10', skill:'CP.prob' },

// ---------- card 4: combining rules for 6, 12, 15 ----------
// like fix-it #8 (two-digit numbers with digit sum 9, divisible by 6)
{ lp:3, t:'NT', skill:'NT.divrules', q:`How many two-digit numbers have digit sum 12 <b>and</b> are divisible by 6?`,
  c:['7','4','3','2','5'], a:2,
  h:[`List the two-digit numbers with digit sum 12, starting with 39. Then use the rules for 6.`, `The list: 39, 48, 57, 66, 75, 84, 93. They all pass the rule for 3. Which ones are even?`],
  steps:[`Digit sum 12: 39, 48, 57, 66, 75, 84, 93.`, `12 is a multiple of 3, so they all pass the rule for 3.`, `For 6 they must also be even: 48, 66, 84.`, `That is <b>3</b> numbers.`, `<b>Traps:</b> 7 uses only the rule for 3. 4 counts the odd ones. 2 often means 66 was forgotten.`] },

// like primes #9 (1 3 5 7 9 N is divisible by 6)
{ lp:3, t:'NT', skill:'NT.divrules', q:`The five-digit number 1 7 3 4 <i>N</i> is divisible by 6. What is the sum of all possible values of the digit <i>N</i>?`,
  c:['18','6','20','2','12'], a:1,
  h:[`6 = 2 × 3, so use both rules. Make a list of digits for each rule.`, `Rule for 3: 1 + 7 + 3 + 4 = 15, so N is 0, 3, 6 or 9. Now use the rule for 2.`],
  steps:[`Rule for 3: 1 + 7 + 3 + 4 = 15, so 15 + N works for N = 0, 3, 6, 9.`, `Rule for 2: N must be even: 0, 2, 4, 6, 8.`, `On both lists: N = <b>0</b> and N = <b>6</b>.`, `Add: 0 + 6 = <b>6</b>.`, `<b>Traps:</b> 18 uses only the rule for 3. 20 uses only the rule for 2. 2 is how many digits work, not their sum.`] },

// like primes #9 (a missing last digit and two rules), now with 12
{ lp:3, t:'NT', skill:'NT.divrules', q:`The four-digit number 5 8 3 <i>N</i> is divisible by 12. What is the digit <i>N</i>?`,
  c:['2','0','6','5','8'], a:0,
  h:[`12 = 3 × 4, so use the rules for 3 and 4. For 4, look at the last two digits.`, `Rule for 4: 3N must be 32 or 36. Now test both with the rule for 3.`],
  steps:[`Rule for 4: the last two digits must be 32 or 36, so N = 2 or 6.`, `Rule for 3: 5 + 8 + 3 = 16, so 16 + N must be a multiple of 3. N = 2 gives 18 ✓. N = 6 gives 22 ✗.`, `So N = <b>2</b>. Check: 12 × 486 = 5832 ✓`, `<b>Traps:</b> 6 passes only the rule for 4. 8 is even and passes the rule for 3, but 38 is not a multiple of 4.`] },

// like primes #9 and fix-it #8 (two rules, count them all), now with 15
{ lp:3, t:'NT', skill:'NT.divrules', q:`The four-digit number 6 <i>A</i> 3 <i>B</i> is divisible by 15. How many different four-digit numbers can it be?`,
  c:['4','3','8','20','7'], a:4,
  h:[`15 = 3 × 5. Start with the rule for 5: B is 0 or 5. Do one case for each.`, `Case B = 0: the digit sum is 9 + A, so A is 0, 3, 6 or 9. Now do the case B = 5.`],
  steps:[`Rule for 5: B = 0 or B = 5. Two cases.`, `B = 0: 6 + 3 + 0 = 9, so 9 + A must be a multiple of 3 → A = 0, 3, 6, 9 → <b>4</b> numbers.`, `B = 5: 6 + 3 + 5 = 14, so 14 + A must be a multiple of 3 → A = 1, 4, 7 → <b>3</b> numbers.`, `Add the cases: 4 + 3 = <b>7</b>.`, `<b>Traps:</b> 4 forgets B = 5. 8 thinks both cases have the same size. 20 uses only the rule for 5.`] },

{ lp:3, realPr:'2016-24', skill:'NT.divrules' },

// ---------- card 5: random orders and matchings ----------
// like arrangements #19 (filling spots in order), as a probability
{ lp:4, t:'CP', skill:'CP.prob', q:`Seven kids stand in a line in random order. Zoe is one of them. What is the probability that Zoe is last?`,
  c:['1/2','6/7','1/49','1/7','1/14'], a:3,
  h:[`Only Zoe matters here. How many spots could she be in?`, `She is equally likely to be in any of the 7 spots. How many of them are "last"?`],
  steps:[`Zoe can be in any of <b>7</b> spots, and each spot is equally likely.`, `Only <b>1</b> of them is last.`, `P = <b>1/7</b>.`, `<b>Traps:</b> 1/2 says "she is last or she isn't", but those two are not equally likely. 6/7 is the opposite.`] },

// like arrangements #19 (jobs for some of the kids), as a probability
{ lp:4, t:'CP', skill:'CP.prob', q:`Five runners, A, B, C, D and E, finish a race in random order with no ties. What is the probability that A is first and B is second?`,
  c:['1/5','1/20','1/25','1/10','2/5'], a:1,
  h:[`Go spot by spot. First spot: what is the chance that it is A?`, `First is A: 1/5. Now 4 runners are left for second place.`],
  steps:[`First place is A: 1 out of 5 → <b>1/5</b>.`, `Now 4 runners are left. Second place is B: <b>1/4</b>.`, `AND → multiply: 1/5 × 1/4 = <b>1/20</b>.`, `<b>Traps:</b> 1/25 = 1/5 × 1/5 forgets that A is already used. 1/10 lets A and B finish in either order. 1/5 checks only first place.`] },

// like arrangements #8 (two math books must be together), as a probability
{ lp:4, t:'CP', skill:'CP.prob', q:`Five different books are put on a shelf in random order. Two of them are math books. What is the probability that the two math books are next to each other?`,
  c:['1/5','3/5','1/10','4/5','2/5'], a:4,
  h:[`Wanted ÷ all. For "wanted", glue the two math books into one block.`, `All: 5 × 4 × 3 × 2 × 1 = 120. With glue there are 4 things to order. The 2 math books can also swap.`],
  steps:[`All orders: 5 × 4 × 3 × 2 × 1 = <b>120</b>.`, `Glue the math books: 4 things → 4 × 3 × 2 × 1 = <b>24</b> orders.`, `Inside the glue, the two books can swap: 24 × 2 = <b>48</b>.`, `Divide: 48/120 = <b>2/5</b>.`, `<b>Traps:</b> 1/5 = 24/120 forgets the swap. 3/5 is "not next to each other".`] },

// like arrangements #15 (count the orders), as a matching puzzle like the real problem that follows
{ lp:4, t:'CP', skill:'CP.prob', q:`Four friends put their hats in a box. Then each one takes a hat at random. What is the probability that exactly 2 of them get their own hat?`,
  c:['1/2','1/24','1/4','1/12','1/3'], a:2,
  h:[`All: 4 × 3 × 2 × 1 ways to give out the hats. Now choose which 2 friends are right.`, `If friends 1 and 2 are right, then 3 and 4 must have swapped: 1 way. How many pairs of friends can be the right ones?`],
  steps:[`All: 4 × 3 × 2 × 1 = <b>24</b> ways.`, `Pick the 2 friends who are right: 12, 13, 14, 23, 24, 34 → <b>6</b> pairs.`, `The other two must be wrong, so they swapped hats: only <b>1</b> way.`, `Wanted: 6 × 1 = 6. Divide: 6/24 = <b>1/4</b>.`, `<b>Traps:</b> 1/2 is just "2 out of 4 friends". 1/24 is "everyone is right". 1/12 lets the other two be right or wrong, for only one pair.`] },

{ lp:4, realPr:'2014-12', skill:'CP.prob' },

// ---------- card 6: digits and place value ----------
// like counting #1 (two-digit numbers with digit sum 6), now with a product
{ lp:5, t:'NT', skill:'NT.digits', q:`How many two-digit numbers have digits that multiply to 24?`,
  c:['2','3','4','6','8'], a:2,
  h:[`Find the pairs of digits that multiply to 24. A digit is 9 or less.`, `3 × 8 = 24 and 4 × 6 = 24. Each pair makes how many numbers?`],
  steps:[`Pairs of digits: 3 × 8 = 24 and 4 × 6 = 24.`, `2 × 12 and 1 × 24 are out, because 12 and 24 are not digits.`, `Each pair makes 2 numbers: 38, 83, 46, 64.`, `That is <b>4</b> numbers.`, `<b>Traps:</b> 2 forgets to switch the digits. 8 counts all the divisors of 24, even 12 and 24.`] },

// like casework #18 (3-digit numbers with digit sum 7)
{ lp:5, t:'NT', skill:'NT.digits', q:`What is the smallest three-digit number whose digits add up to 20?`,
  c:['389','488','992','209','299'], a:4,
  h:[`Smallest number → make the first digit as small as you can. Can it be 1?`, `First digit 1: the other two would have to add to 19. The most they can add to is 18. Try 2.`],
  steps:[`First digit 1? The other two must add to 19, but 9 + 9 = 18 ✗.`, `First digit 2? The other two must add to 18: 9 and 9 ✓.`, `The number is <b>299</b>.`, `<b>Traps:</b> 389 and 488 work, but they are bigger. 992 is the largest one, not the smallest. 209 has digit sum 11.`] },

// like casework #11 (comparing the ones digit and the tens digit)
{ lp:5, t:'NT', skill:'NT.digits', q:`The digits of a two-digit number add up to 11. When you switch the two digits, the new number is 27 more than the old one. What is the old number?`,
  c:['74','38','56','47','29'], a:3,
  h:[`List the numbers with digit sum 11: 29, 38, 47, 56, … Then switch the digits and compare.`, `Try 29: 92 − 29 = 63, too much. Try the next one on the list.`],
  steps:[`The new number is bigger, so the ones digit is bigger than the tens digit: 29, 38, 47 or 56.`, `29 → 92: 92 − 29 = 63 ✗. 38 → 83: 83 − 38 = 45 ✗.`, `47 → 74: 74 − 47 = <b>27</b> ✓. 56 → 65: 65 − 56 = 9 ✗.`, `The old number is <b>47</b>.`, `<b>Trap:</b> 74 is the new number. Read which one the question wants.`] },

// like real 2018 AMC 8 #14 (digit product), with fewer digits
{ lp:5, t:'NT', skill:'NT.digits', q:`<i>N</i> is the largest four-digit number whose digits multiply to 84. What is the sum of the digits of <i>N</i>?`,
  c:['12','16','15','14','19'], a:1,
  h:[`Make the first digit as big as possible: test 9, then 8, then 7. Which one divides 84?`, `84 ÷ 7 = 12. Now the other three digits must multiply to 12. Make the next one as big as you can.`],
  steps:[`First digit: 9 and 8 don't divide 84. 7 does: 84 ÷ 7 = <b>12</b>.`, `Next digit, as big as possible: 6, because 12 ÷ 6 = <b>2</b>.`, `Next digit: 2. The last digit must be 1. So N = <b>7621</b>.`, `Digit sum: 7 + 6 + 2 + 1 = <b>16</b>.`, `<b>Traps:</b> 15 forgets the digit 1, or uses 7431, which is smaller. 14 uses 7322, which is smaller too. 19 uses 12 as a digit.`] },

{ lp:5, realPr:'2018-14', skill:'NT.digits', key:'D' }
];
LP.forEach(p => { p.ref = p.lp; });                       // each practice problem's "📘 Review the lesson card" button
const Q = LP;

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'What changes after you take one out and keep it out?', model: 'There is one fewer left in the bag. So the second fraction uses only what is left.' },
 { q: 'How is the rule for 11 different from the rule for 9?', model: 'For 9 you add all the digits. For 11 you start at the right and take turns: subtract, add, subtract.' },
 { q: 'For a random point, what do you divide?', model: 'The area you want by the whole area. On a line, the length you want by the whole length.' },
 { q: 'How do you test a number for 12?', model: 'Use the rule for 3 and the rule for 4. The number must pass both.' },
 { q: 'How do you count all the random orders of some things?', model: 'Multiply down: with 5 things, 5 × 4 × 3 × 2 × 1. One exact order is 1 of those.' },
 { q: 'You know the product of the digits. How do you make the largest number?', model: 'Put the biggest digit that divides the product first, do it again, and fill the other places with 1s.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });
// ⚡ One-line rule at the top of each card, and how to change it for different questions.
const QUICK = [
 { rule: `Nothing goes back, so each new fraction uses what is LEFT. Then multiply.`, vary: [`Both red from 2 red + 7 blue → 2/9 × 1/8`, `Same color → (both red) + (both blue)`, `One of each color → (red, blue) + (blue, red)`] },
 { rule: `3 or 9: add the digits. 4: last two digits. 11: from the right, take turns − and +, and get 0 or a multiple of 11.`, vary: [`Is 627 divisible by 11? → 7 − 2 + 6 = 11, yes`, `Missing digit, rule for 9 → make the digit sum 9, 18 or 27`, `Missing digit, rule for 4 → try digits in the last two places`] },
 { rule: `P = area you want ÷ whole area. On a line: length you want ÷ whole length.`, vary: [`5 × 5 target on a 15 × 15 board → 25/225`, `Border → whole area − middle area`, `Two random numbers x and y → draw a square and shade the part that works`] },
 { rule: `6 = rules for 2 and 3. 12 = rules for 3 and 4. 15 = rules for 3 and 5. It must pass BOTH.`, vary: [`18 → rules for 2 and 9`, `Missing digit → write a list for each rule, keep what is on both lists`, `For 12, don't use 2 and 6: 18 passes both, but 12 doesn't divide 18`] },
 { rule: `n things in random order: n × (n − 1) × … × 1 orders. One exact order → 1 ÷ (number of orders).`, vary: [`6 cards in one exact order → 1/720`, `Only 1st and 2nd place, 10 runners → 1/10 × 1/9`, `Two things must be together → glue them, count, then divide by all orders`] },
 { rule: `Largest number → biggest digit first. Smallest number → smallest first digit. A digit is only 0 to 9.`, vary: [`Digit product given → split it into digits, fill the empty places with 1s`, `Two-digit number with digits a, b → its value is 10 × a + b`, `Digits switched → list the numbers, switch each one, compare`] }
];
lessonCards.forEach((c, i) => { if (QUICK[i]) c.quick = QUICK[i]; });

registerSet({
  id: '2026-12-31-review-2', kind: 'practice', warmupFrom: '2026-12-30-review-1', limitMin: 40, color: '#b0457b',
  titleText: 'Review Day 2', title: '🔁 Review Day 2: Picking, Areas & Digit Rules',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Today reviews picking without putting back, random points and random orders, plus the divisibility rules and digit puzzles. Every problem is like one that was tricky before, so read the ⚡ rule first, then solve before you pick a letter.</p>`,
  lessonCards, topics: { CP: 'Counting & Probability', NT: 'Number Theory' }, questions: Q, interleave: true, realN: 0
});
})();
