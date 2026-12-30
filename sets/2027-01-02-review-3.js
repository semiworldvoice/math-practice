// Daily set. Review week, Day 3: counting & probability + number theory, aimed at the problems that were missed before.
// 6 short cards (C&P, NT, C&P, NT, C&P, NT); the 5 questions with lp = k come right after card k: 4 look-alikes of missed
// problems (the comment above each one says which) + 1 real AMC problem. Interleaved format (see CLAUDE.md).
(function () {
const lessonCards = [
{ title: '1. AND → multiply, OR → add, and mixing both',
  html: `<div class="ex"><b>Movie night:</b> pick 1 of 4 movies AND 1 snack. The snack is one of 2 popcorns OR one of 3 candies. How many different movie nights?<br>
  <b>Step 1, movie:</b> 4 choices.<br>
  <b>Step 2, snack:</b> popcorn OR candy → 2 + 3 = 5 choices.<br>
  <b>Movie AND snack:</b> 4 × 5 = <b>20</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> multiplying everything: 4 × 2 × 3 = 24. That would give you a popcorn AND a candy, but you get only one snack. Ask: "Do I get both things, or just one of them?"</div>`,
  check: { q: `You make a birthday card. Pick 1 of 3 paper colors. Then add EITHER one of 2 stickers OR one of 4 stamps (not both). How many different cards can you make?`,
    c: ['9', '24', '18', '10', '6'], a: 2,
    hint: `Step 1: the color. Step 2: a sticker OR a stamp. How many choices does step 2 have?`,
    steps: [`Color: <b>3</b> choices.`,
      `Sticker OR stamp: you get just one → add: 2 + 4 = <b>6</b> choices.`,
      `Color AND decoration → multiply: 3 × 6 = <b>18</b>.`,
      `<b>Traps:</b> 24 = 3 × 2 × 4 uses a sticker AND a stamp. 9 = 3 + 2 + 4 adds everything.`],
    why: `3 colors × (2 + 4) decorations = 18.` } },

{ title: '2. GCD and LCM from factor trees',
  html: `<div class="ex"><b>Find the GCD and the LCM of 28 and 70.</b><br>
  28 = 2² × 7<br>
  70 = 2 × 5 × 7<br>
  <b>GCD</b> (shared primes, smaller powers): 2 × 7 = <b>14</b>.<br>
  <b>LCM</b> (every prime, bigger powers): 2² × 5 × 7 = <b>140</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> mixing the two up, or just multiplying 28 × 70 = 1960. Check the size: the GCD can't be bigger than 28, and the LCM can't be smaller than 70. 1960 is a common multiple, but not the smallest one.</div>`,
  check: { q: `What is the greatest common divisor (GCD) of 20 and 30?`,
    c: ['5', '10', '60', '2', '15'], a: 1,
    hint: `20 = 2² × 5 and 30 = 2 × 3 × 5. Which primes do they share?`,
    steps: [`20 = 2² × 5 and 30 = 2 × 3 × 5.`,
      `They share 2 and 5. Smaller powers: one 2 and one 5.`,
      `GCD = 2 × 5 = <b>10</b>. (20 ÷ 10 = 2 and 30 ÷ 10 = 3 ✓)`,
      `<b>Traps:</b> 60 is the LCM. 5 and 2 divide both, but they are not the greatest. 15 doesn't divide 20.`],
    why: `They share one 2 and one 5: 2 × 5 = 10.` } },

{ title: '3. Fill the pickiest spot first',
  html: `<div class="ex"><b>How many 3-digit numbers can you make from 0, 3, 6, 8 with no digit used twice?</b><br>
  <b>Hundreds first (picky, not 0):</b> 3, 6 or 8 → 3 choices.<br>
  <b>Tens:</b> one digit is used up, but now 0 is allowed → 3 choices.<br>
  <b>Ones:</b> 2 digits left → 2 choices.<br>
  3 × 3 × 2 = <b>18</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> 4 × 3 × 2 = 24 lets 0 go first, but 036 is really 36. The other mistake is forgetting that 0 comes back as a choice after the first spot.</div>`,
  check: { q: `How many 2-digit numbers use only the digits 0, 4 and 7? (Digits may repeat, like 44.)`,
    c: ['9', '4', '6', '5', '3'], a: 2,
    hint: `Fill the tens digit first. Can it be 0?`,
    steps: [`Tens digit (picky, not 0): 4 or 7 → <b>2</b> choices.`,
      `Ones digit: 0, 4 or 7 → <b>3</b> choices.`,
      `2 × 3 = <b>6</b>: 40, 44, 47, 70, 74, 77.`,
      `<b>Traps:</b> 9 = 3 × 3 lets 0 go first. 4 forgets that digits may repeat.`],
    why: `Tens digit 2 choices × ones digit 3 choices = 6.` } },

{ title: '4. LCM stories: "together again" and "divisible by all of them"',
  html: `<div class="ex"><b>A red light blinks every 10 seconds and a blue one every 15 seconds. They just blinked together. When is the next time?</b><br>
  List multiples of the bigger number: 15, 30, 45, …<br>
  Stop at the first one that 10 divides too: <b>30</b>. That is the LCM.<br>
  They blink together after <b>30</b> seconds, then 60, 90, 120, … (all the multiples of 30).</div>
  <div class="why"><b>⚠️ The usual mistake:</b> multiplying 10 × 15 = 150. They do blink together then, but it isn't the first time. Always look for a smaller common multiple.</div>`,
  check: { q: `Ana swims every 4 days. Bo swims every 6 days. They both swim today. In how many days will they next swim on the same day?`,
    c: ['24', '10', '2', '12', '6'], a: 3,
    hint: `"Same day again" → LCM. List multiples of 6 and stop at the first one that 4 divides.`,
    steps: [`Multiples of 6: 6, 12, 18, … Does 4 divide 6? No. Does 4 divide 12? <b>Yes</b>.`,
      `So the LCM of 4 and 6 is <b>12</b>.`,
      `They swim on the same day again in <b>12</b> days.`,
      `<b>Traps:</b> 24 = 4 × 6 also works, but it isn't the next time. 10 = 4 + 6 adds. 2 is the GCD.`],
    why: `The LCM of 4 and 6 is 12.` } },

{ title: '5. Counting a list: n − m + 1, and "this but not that"',
  html: `<div class="ex"><b>How many numbers from 1 to 48 are multiples of 3 but NOT multiples of 4?</b><br>
  <b>Multiples of 3:</b> 48 ÷ 3 = 16.<br>
  <b>On both lists</b> (multiples of 12): 12, 24, 36, 48 → 4.<br>
  <b>Take away only those:</b> 16 − 4 = <b>12</b>.</div>
  <div class="why"><b>⚠️ The usual mistakes:</b> taking away ALL 12 multiples of 4. Numbers like 4 and 8 were never on the "multiples of 3" list! And in a list like 12, 13, …, 30, forgetting the + 1: there are 30 − 12 + 1 = 19 numbers, not 18.</div>`,
  check: { q: `You read a book from page 25 to page 60, including both of those pages. How many pages did you read?`,
    c: ['35', '36', '37', '60', '34'], a: 1,
    hint: `From m to n there are n − m + 1 numbers.`,
    steps: [`The pages are 25, 26, …, 60.`,
      `n − m + 1 = 60 − 25 + 1 = <b>36</b>.`,
      `Tiny test: pages 25, 26, 27 → 27 − 25 + 1 = 3 ✓`,
      `<b>Trap:</b> 35 = 60 − 25 forgets to count page 25 itself.`],
    why: `60 − 25 + 1 = 36.` } },

{ title: '6. Perfect squares and cubes: look at the exponents',
  html: `<div class="ex"><b>What is the smallest number you can multiply 24 by to get a perfect square? A perfect cube?</b><br>
  24 = 2³ × 3<br>
  <b>Square:</b> each exponent must be even. The 2 needs one more, the 3 needs one more → 2 × 3 = <b>6</b>. (24 × 6 = 144 = 12² ✓)<br>
  <b>Cube:</b> each exponent must be a multiple of 3. 2³ is fine, the 3 needs two more → 3² = <b>9</b>. (24 × 9 = 216 = 6³ ✓)</div>
  <div class="why"><b>⚠️ The usual mistake:</b> multiplying by 24 itself. 24 × 24 is a square, but it isn't the smallest one. Fix only the exponents that need it.</div>`,
  check: { q: `What is the smallest positive whole number you can multiply 12 by to get a perfect square?`,
    c: ['2', '12', '4', '6', '3'], a: 4,
    hint: `12 = 2² × 3. Which exponent is not even?`,
    steps: [`12 = 2² × 3.`,
      `The 2 has exponent 2 (even, fine). The 3 has exponent 1 (odd), so it needs one more 3.`,
      `Multiply by <b>3</b>: 12 × 3 = 36 = 6² ✓`,
      `<b>Trap:</b> 12 × 12 = 144 is a square too, but 12 isn't the smallest number that works.`],
    why: `12 = 2² × 3 needs one more 3: 12 × 3 = 36 = 6².` } }
];

const LP = [
// ---------- card 1: AND / OR ----------
// like cp-counting #3 (3 light switches)
{ lp:0, t:'CP', skill:'CP.mult', q:`A quiz has 5 true/false questions. You answer every question with T or F. How many different answer patterns are possible (like TTFTF)?`,
  c:['10','25','16','32','64'], a:3,
  h:[`AND → multiply. Question 1 has 2 choices AND question 2 has 2 choices AND …`, `Write one 2 for each question: 2 × 2 × 2 × 2 × 2.`],
  steps:[`Each question has <b>2</b> choices: T or F.`, `You answer all 5 questions (AND) → multiply: 2 × 2 × 2 × 2 × 2 = <b>32</b>.`, `<b>Traps:</b> 10 = 2 × 5 adds the 2s. 25 = 5 × 5 mixes up the choices and the questions. 16 is only 4 questions.`] },

// like cp-counting #6 (Jo: library or bike trail)
{ lp:0, t:'CP', skill:'CP.mult', q:`You want to go from the beach to the campsite. You can walk past the lighthouse (4 trails from the beach to the lighthouse, then 3 trails from the lighthouse to the campsite), OR you can take one of 5 boats straight to the campsite. How many different ways can you go?`,
  c:['17','60','12','35','20'], a:0,
  h:[`There are two plans: walk OR boat. Count each plan by itself, then add.`, `Walking: 4 trails AND then 3 trails → 4 × 3 = 12.`],
  steps:[`<b>Plan 1, walk:</b> 4 trails AND 3 trails → 4 × 3 = <b>12</b>.`, `<b>Plan 2, boat:</b> <b>5</b> ways.`, `You use plan 1 OR plan 2 → add: 12 + 5 = <b>17</b>.`, `<b>Traps:</b> 60 = 4 × 3 × 5 walks AND takes a boat. 12 forgets the boats (or adds 4 + 3 + 5).`] },

// like cp-counting #12 (pizza: each topping yes or no)
{ lp:0, t:'CP', skill:'CP.mult', q:`At a salad bar you pick one of 2 kinds of lettuce and one of 3 dressings. Then you can add any of 3 extras (nuts, cheese, croutons): all of them, some of them, or none. How many different salads can you make?`,
  c:['18','42','8','36','48'], a:4,
  h:[`Each extra is its own yes/no choice, so each extra gives a 2.`, `Extras: 2 × 2 × 2 = 8 ways. Now put in the lettuce AND the dressing.`],
  steps:[`Lettuce: <b>2</b>. Dressing: <b>3</b>.`, `Extras: nuts yes/no, cheese yes/no, croutons yes/no → 2 × 2 × 2 = <b>8</b> ways. (No extras at all is one of the 8.)`, `Lettuce AND dressing AND extras → 2 × 3 × 8 = <b>48</b>.`, `<b>Traps:</b> 18 = 2 × 3 × 3 allows exactly one extra. 42 = 2 × 3 × 7 forgets the salad with no extras.`] },

// like cp-counting #14 (round trip A to C and back)
{ lp:0, t:'CP', skill:'CP.mult', q:`To go from Riverside to Hilltop, you can take one of 2 buses to Midtown and then one of 3 trains to Hilltop, OR you can take one of 4 vans straight to Hilltop. Going back, you can use the same buses, trains and vans the other way. You go to Hilltop and come back, and you come back by any route <b>except</b> the exact route you used to get there. How many different round trips are possible?`,
  c:['19','90','100','20','30'], a:1,
  h:[`First count the one-way routes: (bus AND train) OR van.`, `One way: 2 × 3 + 4 = 10 routes. Coming back, one route is not allowed.`],
  steps:[`<b>One way:</b> bus AND train → 2 × 3 = 6. OR a van → 4. Total 6 + 4 = <b>10</b> routes.`, `<b>Coming back:</b> any route except the one you used → 10 − 1 = <b>9</b> routes.`, `Going AND coming back → multiply: 10 × 9 = <b>90</b>.`, `<b>Traps:</b> 100 = 10 × 10 lets you repeat the route. 19 = 10 + 9 adds, but you make both trips. 30 = 6 × 5 forgets the vans.`] },

{ lp:0, realPr:'2001-14', skill:'CP.mult' },

// ---------- card 2: GCD and LCM ----------
// like divisors #3 (GCD of 84 and 126)
{ lp:1, t:'NT', skill:'NT.divisors', q:`What is the greatest common divisor (GCD) of 56 and 84?`,
  c:['7','14','168','28','4'], a:3,
  h:[`Make a factor tree for each number: 56 = 8 × 7 and 84 = 4 × 21.`, `56 = 2³ × 7 and 84 = 2² × 3 × 7. Take the shared primes with the smaller powers.`],
  steps:[`56 = 2³ × 7 and 84 = 2² × 3 × 7.`, `Shared primes: 2 and 7. Smaller power of 2: <b>2²</b>. Smaller power of 7: <b>7</b>.`, `GCD = 4 × 7 = <b>28</b>. (56 ÷ 28 = 2 and 84 ÷ 28 = 3 ✓)`, `<b>Traps:</b> 168 is the LCM. 7, 14 and 4 divide both numbers, but they leave out something that is shared.`] },

// like divisors #4 (LCM of 12, 18, 30)
{ lp:1, t:'NT', skill:'NT.divisors', q:`What is the least common multiple (LCM) of 8, 12 and 15?`,
  c:['1440','60','120','240','360'], a:2,
  h:[`Write each number as primes. The LCM needs every prime, with its bigger power.`, `8 = 2³, 12 = 2² × 3, 15 = 3 × 5. What is the biggest power of 2? Of 3? Of 5?`],
  steps:[`8 = 2³, 12 = 2² × 3, 15 = 3 × 5.`, `Biggest powers: 2³ (from 8), 3 (from 12 or 15), 5 (from 15).`, `LCM = 8 × 3 × 5 = <b>120</b>.`, `Check: 120 ÷ 8 = 15, 120 ÷ 12 = 10, 120 ÷ 15 = 8 ✓`, `<b>Traps:</b> 60 isn't a multiple of 8 (it has only two 2s). 1440 = 8 × 12 × 15 is a common multiple, but not the least one.`] },

// like divisors #8 (GCD 6, LCM 180, one number is 36)
{ lp:1, t:'NT', skill:'NT.divisors', q:`Two whole numbers have GCD 4 and LCM 120. One of the numbers is 24. What is the other number?`,
  c:['5','60','30','96','20'], a:4,
  h:[`Use the fact: GCD × LCM = first number × second number.`, `4 × 120 = 480, so 24 × (other number) = 480.`],
  steps:[`GCD × LCM = the product of the two numbers.`, `4 × 120 = <b>480</b>.`, `24 × (other) = 480 → other = 480 ÷ 24 = <b>20</b>.`, `Check: 24 = 2³ × 3 and 20 = 2² × 5 → GCD 4 ✓, LCM 2³ × 3 × 5 = 120 ✓`, `<b>Traps:</b> 5 = 120 ÷ 24 forgets the GCD. 60 divides 120, but the GCD of 24 and 60 is 12, not 4.`] },

// like divisors #5 (kits) and boss1 paper squares: "largest number of equal groups"
{ lp:1, t:'NT', skill:'NT.divisors', q:`A bakery has 54 cookies, 72 muffins and 90 brownies. It packs them into identical boxes with nothing left over, using the <b>largest</b> possible number of boxes. How many treats (cookies, muffins and brownies together) are in each box?`,
  c:['12','18','24','36','216'], a:0,
  h:[`Identical boxes, nothing left over, largest number → GCD. Find the GCD of 54, 72 and 90.`, `54 = 2 × 3³, 72 = 2³ × 3², 90 = 2 × 3² × 5 → GCD = 2 × 3² = 18 boxes. What goes in one box?`],
  steps:[`The number of boxes must divide 54, 72 and 90. The largest one is the GCD.`, `54 = 2 × 3³, 72 = 2³ × 3², 90 = 2 × 3² × 5 → GCD = 2 × 3² = <b>18</b> boxes.`, `One box: 54 ÷ 18 = 3 cookies, 72 ÷ 18 = 4 muffins, 90 ÷ 18 = 5 brownies.`, `3 + 4 + 5 = <b>12</b> treats in each box.`, `<b>Traps:</b> 18 is the number of boxes, not what is in a box. 24 uses only 9 boxes, and 36 uses only 6 boxes.`] },

{ lp:1, realPr:'2013-10', skill:'NT.divisors' },

// ---------- card 3: pickiest spot first ----------
// like cp-counting #9 (4-digit numbers from 0, 1, 2)
{ lp:2, t:'CP', skill:'CP.mult', q:`How many 3-digit numbers use only the digits 0, 5, 8 and 9? (Digits may repeat, like 505 or 888.)`,
  c:['64','48','27','36','18'], a:1,
  h:[`Draw 3 blanks. Fill the hundreds digit first: it can't be 0.`, `Hundreds: 5, 8 or 9 → 3 choices. Tens and ones: how many choices each?`],
  steps:[`Hundreds (picky, not 0): 5, 8 or 9 → <b>3</b>.`, `Tens: 0, 5, 8 or 9 → <b>4</b>. Ones: also <b>4</b> (repeats are allowed).`, `3 × 4 × 4 = <b>48</b>.`, `<b>Traps:</b> 64 = 4 × 4 × 4 lets 0 go first. 27 = 3 × 3 × 3 never uses 0. 18 = 3 × 3 × 2 doesn't let digits repeat.`] },

// like real 2015 #10 (four different digits)
{ lp:2, t:'CP', skill:'CP.mult', q:`How many 4-digit numbers can be made from the digits 0, 1, 2, 3, 4, 5 if no digit is used twice?`,
  c:['360','120','1080','300','625'], a:3,
  h:[`The pickiest spot is the thousands digit: not 0. Fill it first.`, `Thousands: 5 choices. For the hundreds digit, one digit is used up, but 0 is allowed now.`],
  steps:[`Thousands (not 0): 1, 2, 3, 4 or 5 → <b>5</b>.`, `Hundreds: 6 digits, 1 is used up → <b>5</b> (0 is allowed here).`, `Tens: <b>4</b> digits left. Ones: <b>3</b> left.`, `5 × 5 × 4 × 3 = <b>300</b>.`, `<b>Traps:</b> 360 = 6 × 5 × 4 × 3 lets 0 go first. 120 = 5 × 4 × 3 × 2 never uses 0 at all.`] },

// like cp-arrangements #14 (even 3-digit numbers from 0 to 4)
{ lp:2, t:'CP', skill:'CP.case', q:`How many 3-digit multiples of 5 can be made from the digits 0, 1, 3, 5, 8 if no digit is used twice?`,
  c:['24','12','9','60','21'], a:4,
  h:[`A multiple of 5 ends in 0 or 5. The first digit can't be 0. Two picky spots → split into cases by the ones digit.`, `Ends in 0: hundreds 4 choices, tens 3 choices → 12. Now do "ends in 5".`],
  steps:[`<b>Case 1, ends in 0:</b> hundreds 1, 3, 5 or 8 → 4. Tens → 3 left. 4 × 3 = <b>12</b>.`, `<b>Case 2, ends in 5:</b> hundreds can't be 0 or 5 → 1, 3 or 8 → 3. Tens → 3 left (0 is allowed). 3 × 3 = <b>9</b>.`, `One case OR the other → add: 12 + 9 = <b>21</b>.`, `<b>Traps:</b> 24 = 2 × 4 × 3 lets 0 go first (like 035). 12 forgets the numbers that end in 5.`] },

// like cp-counting #17 (units digit at least twice the hundreds digit)
{ lp:2, t:'CP', skill:'CP.case', q:`How many 3-digit numbers have a hundreds digit that is <b>more than twice</b> the ones digit? (For example, 742 counts because 7 is more than 2 × 2, but 634 does not.)`,
  c:['250','25','160','290','240'], a:0,
  h:[`The hundreds digit depends on the ones digit. Go case by case: ones digit 0, 1, 2, 3, …`, `Ones 0: hundreds 1 to 9 (9 choices). Ones 1: hundreds 3 to 9 (7 choices). Keep going. The tens digit is free.`],
  steps:[`Ones 0: hundreds 1 to 9 → <b>9</b>. Ones 1: more than 2 → 3 to 9 → <b>7</b>.`, `Ones 2: more than 4 → 5 to 9 → <b>5</b>. Ones 3: more than 6 → 7 to 9 → <b>3</b>. Ones 4: more than 8 → only 9 → <b>1</b>.`, `Ones 5 or more: the hundreds digit would have to be more than 10 → none.`, `Add the cases: 9 + 7 + 5 + 3 + 1 = 25 pairs.`, `The tens digit can be anything (10 choices) → 25 × 10 = <b>250</b>.`, `<b>Traps:</b> 25 forgets the tens digit. 160 forgets the case "ones digit 0". 290 counts "exactly twice" too.`] },

{ lp:2, realPr:'2015-10', skill:'CP.mult' },

// ---------- card 4: LCM stories ----------
// like divisors #6 (Bus A and Bus B)
{ lp:3, t:'NT', skill:'NT.divisors', q:`A small ferry leaves the dock every 15 minutes and a big ferry leaves every 25 minutes. Both leave at 10:00 AM. When is the next time they leave together?`,
  c:['10:40 AM','11:00 AM','11:15 AM','4:15 PM','10:05 AM'], a:2,
  h:[`"Together again" → LCM of 15 and 25.`, `List multiples of 25: 25, 50, 75, … Which is the first one that 15 divides?`],
  steps:[`Multiples of 25: 25 (no), 50 (no), 75 → 75 ÷ 15 = 5 ✓`, `The LCM is <b>75</b> minutes = 1 hour and 15 minutes.`, `10:00 AM + 1 hour 15 minutes = <b>11:15 AM</b>.`, `<b>Traps:</b> 4:15 PM uses 15 × 25 = 375 minutes, which isn't the first time. 10:40 AM adds 15 + 25. At 11:00 AM only the small ferry leaves.`] },

// like divisors #4 and cp-counting #19 (numbers divisible by several numbers)
{ lp:3, t:'NT', skill:'NT.divisors', q:`What is the smallest <b>3-digit</b> number that is divisible by 4, by 6 and by 9?`,
  c:['216','108','144','180','120'], a:1,
  h:[`Divisible by all of them → a multiple of the LCM. Find the LCM of 4, 6 and 9.`, `The LCM is 36. List its multiples: 36, 72, … until you reach 3 digits.`],
  steps:[`4 = 2², 6 = 2 × 3, 9 = 3² → LCM = 2² × 3² = <b>36</b>.`, `Multiples of 36: 36, 72, <b>108</b>, 144, …`, `The first one with 3 digits is <b>108</b>.`, `<b>Traps:</b> 216 = 4 × 6 × 9 works, but it isn't the smallest. 120 is divisible by 4 and 6, but not by 9.`] },

// like divisors #6 (buses), with counting how many times
{ lp:3, t:'NT', skill:'NT.divisors', q:`Three bells all ring together at noon. After that, the first bell rings every 6 minutes, the second every 8 minutes and the third every 12 minutes. How many <b>more</b> times do all three ring together after noon, up to and including 4:00 PM?`,
  c:['11','5','9','10','24'], a:3,
  h:[`All three together → the LCM of 6, 8 and 12.`, `The LCM is 24 minutes. From noon to 4:00 PM is 4 × 60 = 240 minutes.`],
  steps:[`Multiples of 12: 12 (8 doesn't divide it), <b>24</b> (6 and 8 both divide it ✓). They ring together every 24 minutes.`, `Noon to 4:00 PM is 4 × 60 = <b>240</b> minutes.`, `240 ÷ 24 = <b>10</b> more times. The last one is exactly at 4:00 PM.`, `<b>Traps:</b> 11 counts noon too, but the question says "more times after noon". 5 uses 48 instead of 24. 9 leaves out 4:00 PM.`] },

// like real 2003 #19 and cp-counting #19 (common multiples in a range)
{ lp:3, t:'NT', skill:'NT.divisors', q:`How many whole numbers between 200 and 1000 are divisible by 8, by 10 and by 12?`,
  c:['8','6','1','4','7'], a:4,
  h:[`Divisible by all three → multiples of the LCM. Find the LCM of 8, 10 and 12.`, `8 = 2³, 10 = 2 × 5, 12 = 2² × 3 → LCM = 2³ × 3 × 5 = 120. List its multiples between 200 and 1000.`],
  steps:[`8 = 2³, 10 = 2 × 5, 12 = 2² × 3 → LCM = 2³ × 3 × 5 = <b>120</b>.`, `First multiple above 200: 120 × 2 = <b>240</b>. Last one below 1000: 120 × 8 = <b>960</b>.`, `Count 2 to 8: 8 − 2 + 1 = <b>7</b>: 240, 360, 480, 600, 720, 840, 960.`, `<b>Traps:</b> 8 counts 120 too, but 120 is less than 200. 6 = 8 − 2 forgets the + 1. 1 uses 8 × 10 × 12 = 960 instead of the LCM.`] },

{ lp:3, realPr:'2003-19', skill:'NT.divisors' },

// ---------- card 5: counting a list ----------
// like cp-counting #19 (multiples in a range), easier
{ lp:4, t:'CP', skill:'CP.mult', q:`How many multiples of 4 are there from 50 to 120 (including 120)?`,
  c:['17','30','71','18','19'], a:3,
  h:[`Find the first and the last multiple of 4. Write each one as 4 × something.`, `First: 52 = 4 × 13. Last: 120 = 4 × 30. Count 13, 14, …, 30.`],
  steps:[`First multiple of 4 that is at least 50: 52 = 4 × <b>13</b>.`, `Last one: 120 = 4 × <b>30</b>.`, `Count 13 to 30: 30 − 13 + 1 = <b>18</b>.`, `<b>Traps:</b> 17 = 30 − 13 forgets the + 1. 30 counts all the multiples from 4, even the ones below 50. 71 counts every number from 50 to 120.`] },

// like cp-counting #18 (multiples of 3 but not 5)
{ lp:4, t:'CP', skill:'CP.mult', q:`How many whole numbers from 1 to 200 are multiples of 4 but NOT multiples of 5?`,
  c:['10','50','40','80','30'], a:2,
  h:[`Count the multiples of 4. Then take away only the ones that are also multiples of 5.`, `Multiples of 4: 200 ÷ 4 = 50. On both lists: multiples of 20.`],
  steps:[`Multiples of 4: 200 ÷ 4 = <b>50</b>.`, `On both lists (multiples of 20): 200 ÷ 20 = <b>10</b>.`, `4 but not 5: 50 − 10 = <b>40</b>.`, `<b>Traps:</b> 10 = 50 − 40 takes away ALL the multiples of 5, but numbers like 5 and 15 were never on the list. 80 counts "4 or 5".`] },

// like cp-counting #19 (3-digit multiples of both 4 and 6)
{ lp:4, t:'CP', skill:'CP.mult', q:`How many 3-digit numbers are multiples of both 6 and 10?`,
  c:['30','15','29','33','150'], a:0,
  h:[`A multiple of both is a multiple of the LCM. Is the LCM of 6 and 10 equal to 60, or is it smaller?`, `The LCM is 30. First 3-digit multiple: 120 = 30 × 4. Last: 990 = 30 × 33.`],
  steps:[`LCM of 6 and 10: multiples of 10 → 10, 20, <b>30</b> (6 divides 30 ✓).`, `First 3-digit multiple of 30: 30 × <b>4</b> = 120. Last: 30 × <b>33</b> = 990.`, `Count 4 to 33: 33 − 4 + 1 = <b>30</b>.`, `<b>Traps:</b> 15 uses 6 × 10 = 60 instead of the LCM. 29 forgets the + 1. 33 also counts 30, 60 and 90, which have only 2 digits.`] },

// like real 2018 #25 (powers in a range: count the roots)
{ lp:4, t:'CP', skill:'CP.mult', q:`How many perfect squares are there from 150 to 2<sup>10</sup>, including both ends? (2<sup>10</sup> = 1024)`,
  c:['19','20','32','21','10'], a:1,
  h:[`Don't list the squares. Count the roots: which number is squared first, and which one last?`, `12² = 144 is too small, so the first one is 13² = 169. The last: 2¹⁰ = 2⁵ × 2⁵ = 32².`],
  steps:[`First square that is at least 150: 12² = 144 is too small, <b>13</b>² = 169 ✓`, `Last one: 2¹⁰ = 2⁵ × 2⁵ = 32 × 32 = <b>32</b>². It counts, because both ends are included.`, `The squares are 13², 14², …, 32². Count the roots: 32 − 13 + 1 = <b>20</b>.`, `<b>Traps:</b> 19 = 32 − 13 forgets the + 1. 32 counts the small squares from 1² too. 21 counts 144, which is below 150.`] },

{ lp:4, realPr:'2018-25', skill:'CP.mult', key:'E' },

// ---------- card 6: squares and cubes ----------
// like nt-intro #7 (which number is a perfect square?)
{ lp:5, t:'NT', skill:'NT.primes', q:`Which of these numbers is a perfect square?`,
  c:['2³ × 3²','2⁴ × 5³','2² × 3⁴','3⁹','2 × 3 × 5²'], a:2,
  h:[`Perfect square → every exponent is even. Look only at the exponents.`, `2³ × 3²: the 3 on top of the 2 is odd, so it's out. Check the next one the same way.`],
  steps:[`In a perfect square, every prime can be split into two equal halves, so every exponent is <b>even</b>.`, `<b>2² × 3⁴</b>: 2 and 4 are both even ✓`, `It is (2 × 3²)² = 18² = 324.`, `<b>Trap:</b> 3⁹ looks good because 9 is a square, but the exponent 9 is <b>odd</b>. In 2 × 3 × 5², the 2 and the 3 have the hidden exponent 1.`] },

// like real 2009 #17 (multiply to get a square)
{ lp:5, t:'NT', skill:'NT.primes', q:`What is the smallest positive whole number <i>n</i> so that 90 × <i>n</i> is a perfect square?`,
  c:['10','90','5','2','30'], a:0,
  h:[`Write 90 as primes. Which exponents are odd?`, `90 = 2 × 3² × 5. The 2 and the 5 each need a partner.`],
  steps:[`90 = 2 × 3² × 5.`, `3² is already even. The 2 and the 5 have exponent 1 (odd), so each needs one more.`, `<i>n</i> = 2 × 5 = <b>10</b>. Check: 90 × 10 = 900 = 30² ✓`, `<b>Traps:</b> 90 works (90 × 90), but it isn't the smallest. 2 fixes only the 2, and 5 fixes only the 5. 30 is the root, not <i>n</i>.`] },

// like real 2009 #17 (multiply to get a cube)
{ lp:5, t:'NT', skill:'NT.primes', q:`What is the smallest positive whole number <i>n</i> so that 150 × <i>n</i> is a perfect <b>cube</b>?`,
  c:['6','30','22500','150','180'], a:4,
  h:[`Cube → every exponent must be a multiple of 3. Write 150 as primes.`, `150 = 2 × 3 × 5². How many more 2s, 3s and 5s do you need to have three of each?`],
  steps:[`150 = 2 × 3 × 5².`, `To get 2³ you need two more 2s. To get 3³ you need two more 3s. To get 5³ you need one more 5.`, `<i>n</i> = 2² × 3² × 5 = 4 × 9 × 5 = <b>180</b>.`, `Check: 150 × 180 = 27000 = 30³ ✓`, `<b>Traps:</b> 6 makes a perfect <b>square</b> (900 = 30²), not a cube. 30 is the cube root. 22500 = 150 × 150 works, but it isn't the smallest.`] },

// like divisors #2 (divisors of 240) mixed with real 2009 #17
{ lp:5, t:'NT', skill:'NT.divisors', q:`720 = 2⁴ × 3² × 5. How many of the positive divisors of 720 are perfect squares? (1 is a perfect square.)`,
  c:['30','6','5','4','12'], a:1,
  h:[`Build a divisor that is a square: choose an even number of 2s, of 3s and of 5s.`, `2s: 0, 2 or 4 → 3 choices. Now the 3s: 0 or 2. And the 5s?`],
  steps:[`A divisor of 720 uses up to four 2s, up to two 3s and up to one 5. For a square, every exponent must be even.`, `2s: 0, 2 or 4 → <b>3</b> choices. 3s: 0 or 2 → <b>2</b> choices. 5s: only 0 → <b>1</b> choice.`, `3 × 2 × 1 = <b>6</b>: 1, 4, 16, 9, 36, 144.`, `<b>Traps:</b> 30 = 5 × 3 × 2 counts all the divisors. 5 forgets the number 1. 12 lets the 5 be used once, but then its exponent is odd.`] },

{ lp:5, realPr:'2009-17', skill:'NT.primes' }
];
LP.forEach(p => { p.ref = p.lp; });                       // each practice problem's "📘 Review the lesson card" button
const Q = LP;

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'How do you know whether to multiply or add?', model: 'If you get this AND that, multiply. If you get just one of them (this OR that), add. When a problem mixes both, add inside a step first, then multiply the steps.' },
 { q: 'How do you get the GCD and the LCM from factor trees?', model: 'GCD: only the shared primes, with the smaller powers. LCM: every prime, with the bigger powers.' },
 { q: 'Which spot do you fill first, and why?', model: 'The one with a rule, like "can\'t be 0" or "must be even". Then the other spots just take whatever is left.' },
 { q: 'What do "together again" and "divisible by all of them" tell you?', model: 'Look for multiples of the LCM. The first time is the LCM itself. Multiplying the numbers often gives a common multiple that is too big.' },
 { q: 'How do you count "multiples of this but not that"?', model: 'Count the multiples of this, then take away only the numbers on both lists (the multiples of the LCM), not all the multiples of that.' },
 { q: 'How can you see from the exponents that a number is a square or a cube?', model: 'Square: every exponent is even. Cube: every exponent is a multiple of 3.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });
// ⚡ One-line rule at the top of each card, and how to change it for different questions.
const QUICK = [
 { rule: `AND → multiply. OR → add. Do the OR inside a step first, then multiply the steps.`, vary: [`A hat AND a scarf → hats × scarves`, `"Or none" → add 1 to that step`, `Two different plans (bus OR walk) → count each plan, then add`] },
 { rule: `Write the numbers as primes. GCD: shared primes, smaller powers. LCM: every prime, bigger powers.`, vary: [`Equal groups, nothing left over, largest → GCD`, `Know the GCD, the LCM and one number → GCD × LCM = first number × second number`, `Three numbers → same rule, just compare all three`] },
 { rule: `Fill the spot with a rule first, then the others.`, vary: [`First digit of a number → never 0`, `Even, odd or a multiple of 5 → the ones digit has the rule`, `No digit twice → one fewer choice each time`] },
 { rule: `"Together again" or "divisible by all of them" → multiples of the LCM.`, vary: [`Find the LCM → list multiples of the biggest number until the others divide it too`, `How many times? → total ÷ LCM, round down`, `In a range → find the first and the last multiple of the LCM`] },
 { rule: `From m to n there are n − m + 1 numbers. This but not that = (this) − (on both lists).`, vary: [`From 5 to 9 → 9 − 5 + 1 = 5 numbers`, `Multiples in a range → write them as k × something, count the somethings`, `Squares or cubes in a range → count the roots, first to last`] },
 { rule: `Square: every exponent is even. Cube: every exponent is a multiple of 3.`, vary: [`Multiply to make a square → one more of each prime with an odd exponent`, `Multiply to make a cube → fill each prime up to 3 (or 6) copies`, `Root of a square → cut each exponent in half`] }
];
lessonCards.forEach((c, i) => { if (QUICK[i]) c.quick = QUICK[i]; });

registerSet({
  id: '2027-01-02-review-3', kind: 'practice', warmupFrom: '2026-12-31-review-2', limitMin: 40, color: '#b0457b',
  titleText: 'Review Day 3: AND/OR, Picky Spots, GCD & LCM, Squares', title: '🔁 Review Day 3: AND/OR, Picky Spots, GCD &amp; LCM, Squares',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Today you review counting choices and lists, plus GCD, LCM, squares and cubes. Every problem is like one that was tricky before, so read the ⚡ rule first, then try it.</p>`,
  lessonCards, topics: { CP: 'Counting & Probability', NT: 'Number Theory' }, questions: Q, interleave: true, realN: 0
});
})();
