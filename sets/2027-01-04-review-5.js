// Daily set. Review week, Day 5: counting & probability + number theory, alternating. Interleaved format: 6 short cards,
// 5 problems per card (4 look-alikes of missed problems + 1 real AMC problem). Written 2026-12-29.
(function () {
const TOPIC = { CP: 'Counting & Probability', NT: 'Number Theory' };

const lessonCards = [
{ title: '1. Choose 2: handshakes, games, diagonals',
  html: `<p>"Every pair once" means <b>choose 2</b>.</p>
  <div class="ex"><b>4 friends (A, B, C, D) all shake hands.</b><br>
  Each of the 4 shakes 3 hands: 4 × 3 = 12.<br>
  But A–B and B–A are the same handshake: 12 ÷ 2 = <b>6</b>.<br>
  List: AB, AC, AD, BC, BD, CD ✓<br>
  <b>Diagonals of a square:</b> 6 pairs of corners − 4 sides = <b>2</b> ✓</div>
  <div class="why"><b>⚠️ The usual mistake:</b> forgetting to divide by 2. For diagonals, the other mistake is forgetting to take away the sides.</div>`,
  check: { q: `Seven kids are on a team. Every kid gives every other kid one high-five (one high-five for each pair). How many high-fives is that?`, c: ['42', '21', '14', '49', '13'], a: 1,
    hint: `Each of the 7 kids has 6 partners. Then fix the double counting.`,
    steps: [`Each of the 7 kids high-fives 6 others: 7 × 6 = <b>42</b>.`,
      `Each high-five was counted twice, once for each kid: 42 ÷ 2 = <b>21</b>.`,
      `<b>Trap:</b> 42 forgets to divide by 2.`],
    why: `7 × 6 ÷ 2 = 21.` } },

{ title: '2. Units digits: find the cycle',
  html: `<p>The units digits of powers <b>repeat</b>. Write the cycle, then divide the exponent by its length.</p>
  <div class="ex"><b>Powers of 7:</b> 7, 49, 343, 2401, 16807, …<br>
  Units digits: 7, 9, 3, 1, then 7 again → length <b>4</b>.<br>
  <b>7<sup>30</sup>:</b> 30 ÷ 4 leaves 2 → 2nd in the cycle → <b>9</b>.<br>
  <b>7<sup>32</sup>:</b> 32 ÷ 4 leaves 0 → <b>last</b> in the cycle → <b>1</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> when the remainder is 0, picking the first number of the cycle. Remainder 0 means the cycle just <b>finished</b>, so pick the last one.</div>`,
  check: { q: `What is the units digit of 3<sup>6</sup>?`, c: ['7', '1', '9', '3', '8'], a: 2,
    hint: `Units digits of powers of 3: 3, 9, 7, 1, then they repeat. Which spot is the 6th?`,
    steps: [`The cycle is 3, 9, 7, 1 → length <b>4</b>.`,
      `6 ÷ 4 leaves <b>2</b> → the 2nd number in the cycle → <b>9</b>.`,
      `Check: 3<sup>6</sup> = 729 ✓`,
      `<b>Trap:</b> 8 comes from 3 × 6 = 18. A power is not base times exponent.`],
    why: `6 ÷ 4 leaves 2, and the 2nd number in 3, 9, 7, 1 is 9.` } },

{ title: '3. Two groups, and "at least one"',
  html: `<div class="ex"><b>Pick 1 of 2 hats AND 2 of 4 scarves.</b><br>
  Hats: <b>2</b> ways. Scarves: 4 × 3 ÷ 2 = <b>6</b> ways.<br>
  AND → multiply: 2 × 6 = <b>12</b>.</div>
  <div class="ex"><b>Pick 2 of 5 fruits (2 are red, 3 are green). At least one red?</b><br>
  All pairs: 5 × 4 ÷ 2 = <b>10</b>.<br>
  No red (both green): 3 × 2 ÷ 2 = <b>3</b>.<br>
  At least one red: 10 − 3 = <b>7</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> adding the two groups instead of multiplying, or finding "none" and forgetting to subtract it from all.</div>`,
  check: { q: `A snack box has 1 juice and 2 different snacks. There are 4 kinds of juice and 4 kinds of snacks. How many different boxes are possible?`, c: ['10', '48', '16', '24', '8'], a: 3,
    hint: `Count the pairs of snacks first: choose 2 of 4. Then multiply by the juices.`,
    steps: [`Juice: <b>4</b> ways.`,
      `Snacks, choose 2 of 4: 4 × 3 ÷ 2 = <b>6</b> ways.`,
      `Juice AND snacks → multiply: 4 × 6 = <b>24</b>.`,
      `<b>Traps:</b> 10 adds 4 + 6. 48 forgets to divide by 2 for the pair of snacks.`],
    why: `4 juices × 6 pairs of snacks = 24.` } },

{ title: '4. Repeating patterns: the 2027th thing',
  html: `<p>Divide the position by the length of the pattern. The <b>remainder</b> tells you the spot.</p>
  <div class="ex"><b>MATHMATHMATH…</b> The pattern has length 4.<br>
  <b>30th letter:</b> 30 = 4 × 7 + 2 → remainder 2 → 2nd letter → <b>A</b>.<br>
  <b>32nd letter:</b> 32 = 4 × 8 + 0 → remainder 0 → last letter → <b>H</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> using the answer of the division (7) instead of what is <b>left over</b> (2). Another one: thinking remainder 0 means the first letter. It means the last.</div>`,
  check: { q: `The word SMILE is written again and again: SMILESMILESMILE… What is the 45th letter?`, c: ['S', 'M', 'I', 'L', 'E'], a: 4,
    hint: `The pattern has 5 letters. What is left over when you divide 45 by 5?`,
    steps: [`The pattern has length <b>5</b>.`,
      `45 = 5 × 9 + 0 → remainder <b>0</b>.`,
      `Remainder 0 → a pattern just finished → the last letter, <b>E</b>.`,
      `<b>Trap:</b> S is the next letter, the 46th.`],
    why: `45 ÷ 5 leaves 0, so it is the last letter of SMILE: E.` } },

{ title: '5. Grid paths',
  html: `<p>A path is a list of R's and U's. Just choose <b>which steps go up</b>.</p>
  <div class="ex"><b>2 blocks right and 2 blocks up:</b> 4 steps, choose which 2 are U.<br>
  4 × 3 ÷ 2 = <b>6</b>: UURR, URUR, URRU, RUUR, RURU, RRUU ✓</div>
  <div class="ex"><b>Must pass a corner?</b> If there are 2 paths to it and 3 paths from it: 2 × 3 = <b>6</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> multiplying the sides (2 × 2) or adding them (2 + 2). Those count blocks, not paths. And "to the corner, <b>then</b> on" is AND: multiply, don't add.</div>`,
  check: { q: `A robot moves 6 squares right and 2 squares up, one square at a time, only right or up. How many different paths can it take?`, c: ['28', '12', '8', '56', '64'], a: 0,
    hint: `There are 6 + 2 = 8 steps. Choose which 2 of them go up.`,
    steps: [`Total steps: 6 + 2 = <b>8</b>.`,
      `Choose which 2 of the 8 steps go up: 8 × 7 ÷ 2 = <b>28</b>.`,
      `<b>Traps:</b> 12 is 6 × 2. 8 is the number of steps. 56 forgets to divide by 2.`],
    why: `Choose 2 of 8 steps to go up: 8 × 7 ÷ 2 = 28.` } },

{ title: '6. Even and odd',
  html: `<p>Odd numbers make <b>pairs</b>: odd + odd = even. So count how many odd numbers you are adding.</p>
  <div class="ex"><b>Is 35 + 48 + 17 + 21 even or odd?</b><br>
  Odd numbers: 35, 17, 21 → <b>three</b> of them.<br>
  Two make a pair, one is left over → the sum is <b>odd</b>. (It is 121 ✓)<br>
  <b>Is 35 × 48 × 17 even or odd?</b> There is an even number in it → <b>even</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> thinking "odd + odd + odd… it could be anything". It is never a guess: only the <b>number of odd numbers</b> matters.</div>`,
  check: { q: `Which of these is odd? (You don't need to work out the totals.)`, c: ['23 + 45', '16 + 38 + 52', '11 + 13 + 15', '17 + 19 + 24', '9 × 14'], a: 2,
    hint: `In each sum, count the odd numbers. One odd number left without a partner makes the sum odd.`,
    steps: [`23 + 45 and 17 + 19 + 24 each have <b>two</b> odd numbers → even.`,
      `16 + 38 + 52 has no odd numbers → even. 9 × 14 has an even number in the product → even.`,
      `11 + 13 + 15 has <b>three</b> odd numbers → odd (it is 39 ✓).`,
      `<b>Trap:</b> in 9 × 14 you see an odd number, but one even number makes the whole product even.`],
    why: `Three odd numbers: two pair up, one is left, so 11 + 13 + 15 is odd.` } }
];

const LP = [
// ---- card 1: choose 2 ----
// like choosing #3 (8 stickers, give 2)
{ lp:0, t:'CP', skill:'CP.comb', q:`Nia has 9 different postcards. She will hang 2 of them on her wall. How many different pairs of postcards could she choose?`,
  c:['72','17','18','36','81'], a:3,
  h:[`This is "choose 2". Multiply first, then divide by 2, because the order of the pair doesn't matter.`, `First pick: 9 ways. Second pick: 8 ways. 9 × 8 = 72. Now fix the double counting.`],
  steps:[`First postcard 9 ways, second postcard 8 ways: 9 × 8 = <b>72</b>.`, `"Cat then dog" and "dog then cat" are the same pair, so divide by 2.`, `72 ÷ 2 = <b>36</b>.`, `<b>Trap:</b> 72 counts every pair twice.`] },
// like choosing #7 (diagonals of a hexagon)
{ lp:0, t:'CP', skill:'CP.comb', q:`A stop sign is an octagon: it has 8 corners. A diagonal joins two corners that are not next to each other. How many diagonals does an octagon have?`,
  c:['20','28','40','56','12'], a:0,
  h:[`Choose 2 corners in every possible way. Then take away the pairs that are sides, not diagonals.`, `Pairs of corners: 8 × 7 ÷ 2 = 28. How many of those are sides?`],
  steps:[`All pairs of corners: 8 × 7 ÷ 2 = <b>28</b>.`, `8 of those pairs are next to each other. They make the <b>8 sides</b>.`, `Diagonals: 28 − 8 = <b>20</b>.`, `<b>Traps:</b> 28 forgets to take away the sides. 40 is 8 × 5 without dividing by 2.`] },
// like choosing #16 (28 chess games, how many players)
{ lp:0, t:'CP', skill:'CP.comb', q:`At a club meeting, every person shook hands exactly once with every other person. There were 55 handshakes in all. How many people were at the meeting?`,
  c:['10','12','11','22','110'], a:2,
  h:[`Run "choose 2" backwards: n × (n − 1) ÷ 2 = 55. What must n × (n − 1) be?`, `n × (n − 1) = 110. Find two numbers in a row that multiply to 110.`],
  steps:[`With n people there are n × (n − 1) ÷ 2 handshakes, so n × (n − 1) ÷ 2 = 55.`, `Double both sides: n × (n − 1) = <b>110</b>.`, `Two numbers in a row that multiply to 110: 11 × 10. The bigger one is n = <b>11</b>.`, `Check: 11 × 10 ÷ 2 = 55 ✓`, `<b>Trap:</b> 10 is how many hands each person shakes, not how many people there are.`] },
// like choosing #17 (dots on two parallel lines, count triangles)
{ lp:0, t:'CP', skill:'CP.comb', q:`Five dots are on a straight line, and two more dots are on a second straight line parallel to the first. How many triangles have all three corners at these dots?`,
  c:['20','35','10','50','25'], a:4,
  h:[`A triangle can't have 3 dots on one line. So it uses 2 dots from one line and 1 from the other: two cases.`, `Case 1: 2 dots from the line of five, 1 from the line of two → (5 × 4 ÷ 2) × 2.`],
  steps:[`Three dots on one line don't make a triangle, so every triangle takes 2 dots from one line and 1 from the other.`, `<b>Case 1:</b> 2 of the five, 1 of the two: (5 × 4 ÷ 2) × 2 = 10 × 2 = <b>20</b>.`, `<b>Case 2:</b> 1 of the five, both of the two: 5 × 1 = <b>5</b>.`, `Add the cases: 20 + 5 = <b>25</b>.`, `<b>Traps:</b> 20 forgets case 2. 35 is every group of 3 dots, even 3 in a line.`] },
{ lp: 0, realPr: '2012-14', skill: 'CP.comb' },

// ---- card 2: units digits ----
// like units #4 (4 to a big power)
{ lp:1, t:'NT', skill:'NT.units', q:`What is the units digit of 4<sup>50</sup>?`,
  c:['4','6','0','2','8'], a:1,
  h:[`Write the units digits of 4, 4 × 4, 4 × 4 × 4, … until they repeat.`, `4, 16, 64, 256 → units digits 4, 6, 4, 6. Is 50 an odd or an even exponent?`],
  steps:[`Units digits of the powers of 4: 4, 6, 4, 6, … → the cycle is 4, 6 (length <b>2</b>).`, `50 ÷ 2 leaves <b>0</b> → the last number in the cycle.`, `The last number is <b>6</b>.`, `<b>Traps:</b> 4 is for odd exponents. 0 comes from 4 × 50 = 200, but a power is not a times problem.`] },
// like units #5 (sum of two powers, exponent a multiple of 4)
{ lp:1, t:'NT', skill:'NT.units', q:`What is the units digit of 2<sup>8</sup> + 3<sup>8</sup>?`,
  c:['7','5','1','6','0'], a:0,
  h:[`Find the units digit of each power by itself, using its cycle. Then add.`, `The cycle of 2 is 2, 4, 8, 6. Since 8 ÷ 4 leaves 0, take the last one: 6.`],
  steps:[`Powers of 2: cycle 2, 4, 8, 6. 8 ÷ 4 leaves 0 → last → <b>6</b>.`, `Powers of 3: cycle 3, 9, 7, 1. 8 ÷ 4 leaves 0 → last → <b>1</b>.`, `Add: 6 + 1 = <b>7</b>.`, `Check: 256 + 6561 = 6817 ✓`, `<b>Trap:</b> 5 = 2 + 3 takes the first number of each cycle. Remainder 0 means the last.`] },
// like units #4, with a bigger base (only the last digit of the base matters)
{ lp:1, t:'NT', skill:'NT.units', q:`What is the units digit of 18<sup>2027</sup>?`,
  c:['8','4','6','2','0'], a:3,
  h:[`Only the 8 in 18 matters. Find the cycle of units digits for powers of 8.`, `8, then 8 × 8 = 64 → 4, then 4 × 8 = 32 → 2, then 2 × 8 = 16 → 6. Now divide 2027 by 4.`],
  steps:[`Only the last digit of 18 matters, so use powers of 8.`, `Keep multiplying the units digit by 8: 8, 4, 2, 6, then 8 again → length <b>4</b>.`, `2027 = 4 × 506 + 3 → remainder <b>3</b>.`, `The 3rd number in 8, 4, 2, 6 is <b>2</b>.`, `<b>Trap:</b> 6 is the 4th number in the cycle. It would need remainder 0.`] },
// like units #5, with big exponents
{ lp:1, t:'NT', skill:'NT.units', q:`What is the units digit of 7<sup>2026</sup> + 2<sup>2028</sup>?`,
  c:['6','9','1','7','5'], a:4,
  h:[`Do the two powers one at a time. Each cycle has length 4. For ÷ 4, you only need the last two digits of the exponent.`, `2026 ÷ 4 leaves 2, and the cycle of 7 is 7, 9, 3, 1 → 9. Now do 2 to the 2028.`],
  steps:[`Powers of 7: cycle 7, 9, 3, 1. 2026 ÷ 4 leaves <b>2</b> → 2nd → <b>9</b>.`, `Powers of 2: cycle 2, 4, 8, 6. 2028 ÷ 4 leaves <b>0</b> → last → <b>6</b>.`, `Add: 9 + 6 = 15 → units digit <b>5</b>.`, `<b>Traps:</b> 1 comes from 9 + 2 = 11, using the first number when the remainder is 0. 9 and 6 are only one of the two parts.`] },
{ lp: 1, realPr: '2000-14', skill: 'NT.units' },

// ---- card 3: two groups, at least one ----
// like choosing #9 (1 bread and 2 fillings)
{ lp:2, t:'CP', skill:'CP.comb', q:`For the first day of school, Ben buys 1 notebook and 2 different pens. The store has 5 kinds of notebooks and 4 kinds of pens. How many different ways can he choose?`,
  c:['60','11','20','9','30'], a:4,
  h:[`Two groups: count the notebooks, count the pairs of pens, then multiply (AND).`, `Pairs of pens: choose 2 of 4 → 4 × 3 ÷ 2 = 6.`],
  steps:[`Notebook: <b>5</b> ways.`, `Pens, choose 2 of 4: 4 × 3 ÷ 2 = <b>6</b> ways.`, `Notebook AND pens → multiply: 5 × 6 = <b>30</b>.`, `<b>Traps:</b> 11 adds 5 + 6. 60 forgets to divide by 2 for the pens. 20 picks only one pen.`] },
// like choosing #11 (3 toppings, at least one veggie)
{ lp:2, t:'CP', skill:'CP.comb', q:`A plate has 8 different cookies: 3 have nuts and 5 have no nuts. You take 3 cookies. How many of the choices have at least one cookie with nuts?`,
  c:['56','10','46','30','63'], a:2,
  h:[`"At least one" → count the opposite: no nuts at all. Then subtract from all the choices.`, `All choices: choose 3 of 8 → 8 × 7 × 6 ÷ 6 = 56. No nuts: choose 3 of the 5 others.`],
  steps:[`All choices, 3 of 8: 8 × 7 × 6 ÷ (3 × 2 × 1) = <b>56</b>.`, `The opposite, no nuts, 3 of 5: 5 × 4 × 3 ÷ 6 = <b>10</b>.`, `At least one with nuts: 56 − 10 = <b>46</b>.`, `<b>Traps:</b> 10 is the opposite. 30 is <b>exactly</b> one with nuts. 63 = 3 × 21 picks a nut cookie first, then any 2, and counts some plates more than once.`] },
// like choosing (teachers + students committee, one person must be on it) and #9
{ lp:2, t:'CP', skill:'CP.comb', q:`A show needs 2 singers and 2 dancers. There are 5 singers and 4 dancers to choose from. Mia, one of the singers, must be in the show. How many different groups are possible?`,
  c:['60','24','10','48','16'], a:1,
  h:[`Put Mia in first. Now how many more singers do you need, and from how many?`, `1 more singer from the other 4: 4 ways. Then choose 2 of the 4 dancers.`],
  steps:[`Mia is in, so only 1 more singer is needed, from the other 4: <b>4</b> ways.`, `Dancers, choose 2 of 4: 4 × 3 ÷ 2 = <b>6</b> ways.`, `Singers AND dancers → multiply: 4 × 6 = <b>24</b>.`, `<b>Traps:</b> 60 = 10 × 6 forgets that Mia must be in. 10 adds 4 + 6. 48 forgets to divide by 2 for the dancers.`] },
// like choosing #21 (team of 3, more girls than boys)
{ lp:2, t:'CP', skill:'CP.case', q:`A chess club has 5 boys and 4 girls. A team of 3 is chosen, and it must have more girls than boys. How many teams are possible?`,
  c:['34','30','50','84','64'], a:0,
  h:[`Which teams of 3 have more girls than boys? List the cases: 2 girls and 1 boy, or 3 girls.`, `2 girls and 1 boy: choose 2 of 4 girls (6 ways), then 1 of 5 boys.`],
  steps:[`More girls than boys: <b>2 girls + 1 boy</b>, or <b>3 girls</b>.`, `2 girls + 1 boy: (4 × 3 ÷ 2) × 5 = 6 × 5 = <b>30</b>.`, `3 girls: choose 3 of 4, the same as leaving 1 out → <b>4</b>.`, `Add the cases: 30 + 4 = <b>34</b>.`, `<b>Traps:</b> 30 forgets the all-girl teams. 50 is teams with more boys. 84 is every team.`] },
{ lp: 2, realPr: '2014-16', skill: 'CP.mult' },

// ---- card 4: repeating patterns ----
// like the day-of-the-week problems in the remainders lesson
{ lp:3, t:'NT', skill:'NT.remainders', q:`Today is Tuesday. What day of the week will it be 75 days from today?`,
  c:['Saturday','Tuesday','Monday','Sunday','Friday'], a:3,
  h:[`Days repeat every 7. Divide 75 by 7 and keep only what is left over.`, `75 = 7 × 10 + 5. So move 5 days forward from Tuesday.`],
  steps:[`Every 7 days it is Tuesday again.`, `75 = 7 × 10 + 5 → remainder <b>5</b>.`, `5 days after Tuesday: Wed, Thu, Fri, Sat, <b>Sunday</b>.`, `<b>Traps:</b> Saturday counts Tuesday as day 1. Friday moves by 10 (the answer of the division) instead of the remainder.`] },
// like remainders lesson (the 2026th bead)
{ lp:3, t:'NT', skill:'NT.remainders', q:`The digits 3, 8, 1, 6, 2, 9 are written over and over: 381629381629… What is the 2027th digit?`,
  c:['2','6','9','3','8'], a:0,
  h:[`The pattern has 6 digits. Divide 2027 by 6 and look at the remainder.`, `6 × 337 = 2022, so 2022 digits are full patterns. How many more to reach 2027?`],
  steps:[`The pattern has length <b>6</b>.`, `2027 = 6 × 337 + 5 → remainder <b>5</b>.`, `The 5th digit of 3, 8, 1, 6, 2, 9 is <b>2</b>.`, `<b>Traps:</b> 6 is the 4th digit (one too early). 9 is the last digit, which needs remainder 0.`] },
// like the bead pattern, but counting how many of one color
{ lp:3, t:'NT', skill:'NT.remainders', q:`Flags hang on a long rope in this repeating pattern of 7: red, blue, blue, white, blue, green, white. There are 100 flags. How many of them are blue?`,
  c:['42','45','14','44','43'], a:4,
  h:[`Find how many full patterns fit in 100. Each full pattern has 3 blue flags.`, `100 = 7 × 14 + 2. So 14 full patterns, and then the first 2 flags of the pattern again.`],
  steps:[`100 = 7 × 14 + 2 → <b>14</b> full patterns and <b>2</b> extra flags.`, `Each full pattern has 3 blue flags: 14 × 3 = <b>42</b>.`, `The 2 extra flags are red, blue → <b>1</b> more blue.`, `42 + 1 = <b>43</b>.`, `<b>Traps:</b> 42 forgets the extra flags. 45 counts a 15th full pattern. 44 counts both extra flags as blue.`] },
// like the bead pattern and units cycles: you must find the pattern length yourself
{ lp:3, t:'NT', skill:'NT.remainders', q:`Ana counts up to 5 and back down, again and again: 1, 2, 3, 4, 5, 4, 3, 2, 1, 2, 3, 4, 5, 4, 3, 2, 1, … What is the 2040th number she says?`,
  c:['1','2','3','4','5'], a:1,
  h:[`Find the part that repeats. Careful: stop just before the second 1, because that 1 starts the next round.`, `The repeating part is 1, 2, 3, 4, 5, 4, 3, 2. That is 8 numbers. Divide 2040 by 8.`],
  steps:[`The repeating part is 1, 2, 3, 4, 5, 4, 3, 2 → length <b>8</b>.`, `2040 = 8 × 255 + 0 → remainder <b>0</b>.`, `Remainder 0 → the last number of the repeating part → <b>2</b>.`, `<b>Traps:</b> 1 is the next number (the 2041st). 5 uses length 5. 4 uses length 9, which counts the 1 twice.`] },
{ lp: 3, realPr: '1999-24', skill: 'NT.remainders' },

// ---- card 5: grid paths ----
// like choosing #13 (3 right, 3 up)
{ lp:4, t:'CP', skill:'CP.comb', q:`A snail crawls along grid lines, 2 blocks right and 5 blocks up in all. Each step is one block, right or up. How many different paths can it take?`,
  c:['10','21','42','7','49'], a:1,
  h:[`Count the steps: 2 + 5 = 7. Now choose which steps go right.`, `Choose 2 of the 7 steps to be R: 7 × 6 ÷ 2.`],
  steps:[`Total steps: 2 + 5 = <b>7</b>.`, `Choose which 2 of the 7 steps go right. The other 5 must go up.`, `7 × 6 ÷ 2 = <b>21</b>.`, `<b>Traps:</b> 10 is 2 × 5. 7 is the number of steps. 42 forgets to divide by 2.`] },
// like choosing #13 (3 right, 3 up), one size bigger
{ lp:4, t:'CP', skill:'CP.comb', q:`A path goes 4 blocks right and 4 blocks up on a grid, one block per step, only right or up. How many different paths are there?`,
  c:['16','8','70','1680','35'], a:2,
  h:[`There are 8 steps. Choose which 4 of them go up.`, `8 × 7 × 6 × 5 counts orders. Divide by 4 × 3 × 2 × 1.`],
  steps:[`Total steps: 4 + 4 = <b>8</b>. Choose which 4 go up.`, `8 × 7 × 6 × 5 = <b>1680</b>, but the order we pick the steps doesn't matter.`, `Divide by 4 × 3 × 2 × 1 = 24: 1680 ÷ 24 = <b>70</b>.`, `<b>Traps:</b> 16 is 4 × 4. 1680 forgets to divide. 35 cuts the answer in half, but starting right and starting up are both allowed.`] },
// like choosing #20 (Max must stop at the library)
{ lp:4, t:'CP', skill:'CP.comb', q:`Tara bikes from corner (0, 0) to corner (5, 3), one block right or one block up at a time. (Corner (a, b) is a blocks right and b blocks up.) She must stop at the bakery at corner (2, 2). How many different paths can she take?`,
  c:['10','56','32','18','24'], a:4,
  h:[`Two parts: start to bakery, AND bakery to end. Count each part, then multiply.`, `Start to (2, 2): 2 right and 2 up → 4 × 3 ÷ 2 = 6 paths. From (2, 2) to (5, 3): 3 right and 1 up.`],
  steps:[`Start to bakery: 2 right, 2 up → choose 2 of 4 steps → <b>6</b>.`, `Bakery to end: 5 − 2 = 3 right and 3 − 2 = 1 up → choose 1 of 4 steps → <b>4</b>.`, `First part AND second part → multiply: 6 × 4 = <b>24</b>.`, `<b>Traps:</b> 10 adds 6 + 4. 56 is all the paths, even ones that miss the bakery. 32 is the paths that miss it.`] },
// like the closed-corner paths; same tool as choosing #20, then subtract
{ lp:4, t:'CP', skill:'CP.comb', q:`A cart goes from corner (0, 0) to corner (3, 4), one block right or one block up at a time. (Corner (a, b) is a blocks right and b blocks up.) Corner (2, 2) is closed. How many paths do not go through the closed corner?`,
  c:['17','18','35','26','53'], a:0,
  h:[`Count the opposite: the paths that DO go through (2, 2). Then subtract from all paths.`, `All paths: choose 3 of 7 steps → 7 × 6 × 5 ÷ 6 = 35. Through (2, 2): (paths to it) × (paths from it).`],
  steps:[`All paths: 3 right, 4 up → choose 3 of 7 → 7 × 6 × 5 ÷ 6 = <b>35</b>.`, `To (2, 2): 2 right, 2 up → <b>6</b>. From (2, 2) to (3, 4): 1 right, 2 up → <b>3</b>.`, `Through the closed corner: 6 × 3 = <b>18</b>.`, `Not through it: 35 − 18 = <b>17</b>.`, `<b>Traps:</b> 18 is the opposite. 26 = 35 − 9 adds 6 + 3 instead of multiplying.`] },
{ lp: 4, realPr: '2014-11', skill: 'CP.comb' },

// ---- card 6: even and odd ----
// like nt-intro #5 (sum of three odd numbers)
{ lp:5, t:'NT', skill:'NT.parity', q:`You add four odd numbers. What can you say for sure about the sum?`,
  c:['It is always odd','It is always a multiple of 4','It is always a multiple of 8','It is always even','It can be odd or even'], a:3,
  h:[`Pair up the odd numbers. What is odd + odd?`, `odd + odd = even. So four odd numbers make even + even.`],
  steps:[`Make two pairs: (odd + odd) + (odd + odd).`, `Each pair is even, so the sum is even + even = <b>even</b>.`, `Is it always a multiple of 4? Test 1 + 1 + 1 + 3 = 6. No.`, `<b>Trap:</b> "always a multiple of 4" works for 1 + 1 + 1 + 1, but one example is not enough.`] },
// like nt-intro #5, with a letter
{ lp:5, t:'NT', skill:'NT.parity', q:`The number n is odd. Which of these must be even?`,
  c:['n + 2','3n','5n + 1','n × n','2n + 3'], a:2,
  h:[`Go through the choices one by one. odd × odd = odd, and 2 × anything = even.`, `5n is odd × odd = odd. What happens when you add 1?`],
  steps:[`n + 2: odd + even = odd. 3n and n × n: odd × odd = odd.`, `2n + 3: even + odd = odd.`, `5n + 1: odd + odd = <b>even</b> ✓`, `Check with n = 7: 9, 21, <b>36</b>, 49, 17. Only 36 is even.`, `<b>Trap:</b> 2n + 3 has a 2 in it, but adding 3 makes it odd again.`] },
// gets ready for sums of two primes; same idea as nt-intro #5
{ lp:5, t:'NT', skill:'NT.parity', q:`Two prime numbers add up to 45. What is their product?`,
  c:['126','86','43','164','506'], a:1,
  h:[`45 is odd. So one of the two numbers is odd and the other is even.`, `There is only one even prime number. Which one? Then find its partner.`],
  steps:[`The sum 45 is odd, so one number is even and one is odd.`, `The only even prime is <b>2</b>.`, `The other one is 45 − 2 = <b>43</b>. It is prime ✓ (2, 3 and 5 don't divide it, and 7 × 7 is already bigger).`, `Product: 2 × 43 = <b>86</b>.`, `<b>Traps:</b> 43 is one of the primes, not the product. 126 = 3 × 42 and 164 = 4 × 41 use a number that isn't prime.`] },
// like nt-intro #5, mixed with choosing 2
{ lp:5, t:'NT', skill:'NT.parity', q:`Nine cards are numbered 1 to 9. You pick 2 cards. How many different pairs have an even sum?`,
  c:['10','6','18','16','20'], a:3,
  h:[`When is a sum of two numbers even? Both odd, or both even. That is two cases.`, `Odd cards: 1, 3, 5, 7, 9 (five of them). Even cards: 2, 4, 6, 8 (four of them). Choose 2 in each case.`],
  steps:[`Even sum → <b>both odd</b> or <b>both even</b>.`, `Both odd, 2 of 5 cards: 5 × 4 ÷ 2 = <b>10</b>.`, `Both even, 2 of 4 cards: 4 × 3 ÷ 2 = <b>6</b>.`, `Add the cases: 10 + 6 = <b>16</b>.`, `<b>Traps:</b> 10 and 6 are only one case each. 20 = 5 × 4 is one odd and one even, so an odd sum. 18 guesses half of all 36 pairs.`] },
{ lp: 5, realPr: '2011-24', skill: 'NT.parity' }
];
LP.forEach(p => { p.ref = p.lp; });                       // each practice problem's "📘 Review the lesson card" button
const Q = LP;

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'How do you count handshakes, games or diagonals?', model: 'Choose 2: n × (n − 1) ÷ 2, because each pair was counted twice. For diagonals, also take away the sides.' },
 { q: 'How do you find the units digit of a big power?', model: 'Write the cycle of units digits, divide the exponent by the cycle length, and use the remainder as the spot. Remainder 0 means the last number in the cycle.' },
 { q: 'What do you do with two groups? What about "at least one"?', model: 'Two groups: choose from each one, then multiply. At least one: all the groups minus the groups with none.' },
 { q: 'How do you find the 2027th thing in a repeating pattern?', model: 'Divide 2027 by the length of the pattern. The remainder is the spot in the pattern. Remainder 0 means the last one.' },
 { q: 'How do you count grid paths?', model: 'Add the right steps and the up steps, then choose which steps go up. If the path must pass a corner, multiply (paths to it) × (paths from it).' },
 { q: 'How do you know if a sum is even or odd?', model: 'Count the odd numbers. If there is an even number of them, they all pair up and the sum is even. If one is left over, the sum is odd.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });
// ⚡ One-line rule at the top of each card, and how to change it for different questions.
const QUICK = [
 { rule: `Every pair once = n × (n − 1) ÷ 2.`, vary: [`10 people shake hands → 10 × 9 ÷ 2 = 45`, `Diagonals → all pairs of corners − the sides`, `Know the total, want n → double the total, then find two numbers in a row that multiply to it`] },
 { rule: `Write the cycle of units digits. Exponent ÷ cycle length: the remainder is the spot (remainder 0 → last spot).`, vary: [`Big base → only its last digit matters`, `Ends in 0, 1, 5 or 6 → the units digit never changes`, `A sum of powers → find each units digit, then add`] },
 { rule: `Two groups (AND) → choose from each, then multiply. At least one → all − none.`, vary: [`1 of 3 drinks and 2 of 6 snacks → 3 × 15`, `Someone must be in → put them in first, then choose the rest`, `"More girls than boys" → list the cases, then add`] },
 { rule: `Position ÷ pattern length: the remainder is the spot (remainder 0 → last one).`, vary: [`Days of the week → divide by 7, then move forward by the remainder`, `How many of one kind → (full patterns × how many in each) + the ones in the leftover part`] },
 { rule: `Paths = choose which steps go up, out of all the steps.`, vary: [`4 right, 2 up → choose 2 of 6 steps → 6 × 5 ÷ 2 = 15`, `Must pass a corner → (paths to it) × (paths from it)`, `A corner is closed → all paths − paths through it`] },
 { rule: `Sum: count the odd numbers. Even count → even sum; odd count → odd sum. Product: one even number makes it even.`, vary: [`Sum of 10 odd numbers → even`, `A product is odd → every number in it is odd`, `Two numbers add to an odd number → one is even, one is odd`] }
];
lessonCards.forEach((c, i) => { if (QUICK[i]) c.quick = QUICK[i]; });

registerSet({
  id: '2027-01-04-review-5', kind: 'practice', warmupFrom: '2027-01-03-review-4', limitMin: 40, color: '#b0457b',
  titleText: 'Review Day 5', title: '🔁 Review Day 5',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Today you review choosing, groups and grid paths, plus units digits, repeating patterns, and even and odd. Every problem is like one that was tricky before, and each card starts with the rule in one line.</p>`,
  lessonCards, topics: TOPIC, questions: Q, interleave: true, realN: 0
});
})();
