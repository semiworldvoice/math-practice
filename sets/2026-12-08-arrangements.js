// Daily set. Unit 2 (Counting & Probability), Day 2: arrangements (permutations).
// Builds on Day 1 (multiplication principle). Factorials, k of n, identical items, restrictions, circular bonus.
(function () {
const TOPIC = { CP: 'Counting & Probability' };

const lessonCards = [
{ title: '🗺 Big picture: arranging = counting when order matters',
  html: `<p>Yesterday's big tool was the <b>multiplication principle</b>: if one choice can be made in <i>a</i> ways and the next in <i>b</i> ways, together they can be made in <i>a</i> × <i>b</i> ways.</p>
  <p>Today we use it for <b>arrangements</b>: putting things in order. Order matters when swapping two things gives a <i>different</i> result. ABC and CBA are different arrangements of the same three letters, and "Ana gold, Ben silver" is not the same as "Ben gold, Ana silver".</p>
  <div class="why"><b>The one question to ask first:</b> "If I swap two of the things, do I get a new answer?" If yes, order matters and you are arranging. Every idea today (factorials, choosing k of n, repeated letters, "must be together", round tables) is the multiplication principle plus one careful fix for a special situation.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> counting problems are where careful thinkers win. The three classic mistakes are <b>forgetting that order matters</b>, <b>counting the same arrangement twice</b>, and <b>filling a restricted spot last instead of first</b>. Each card below fixes one of them.</div>` },

{ title: '1. Arranging everything: n! (n factorial)',
  html: `<p>The number of ways to put <b>n different things in a row</b> is n! = n × (n − 1) × … × 2 × 1. We say "n factorial".</p>
  <div class="why"><b>Why:</b> fill the spots one at a time. The first spot can hold any of the n things. Once that is used, only n − 1 are left for the second spot, then n − 2 for the third, and so on, until 1 thing is left for the last spot. The multiplication principle multiplies these choices together.</div>
  <div class="ex"><b>5 different books on a shelf:</b> 5 choices for the 1st spot, 4 for the 2nd, 3, 2, 1 → 5! = 5 × 4 × 3 × 2 × 1 = <b>120</b>.<br>
  Handy values: 3! = 6, 4! = 24, 5! = 120, 6! = 720, 7! = 5040.</div>`,
  check: { q: 'In how many different orders can 6 runners finish a race (no ties)?', c: ['36', '120', '360', '720', '46656'], a: 3,
    hint: 'First place: 6 choices. Second place: 5 choices left. Keep going down to 1.', why: '6 × 5 × 4 × 3 × 2 × 1 = 6! = 720.' } },

{ title: '2. Arranging only k of the n things',
  html: `<p>If only <b>k</b> spots are filled from <b>n</b> different things, multiply <b>k</b> numbers counting down from n: n × (n − 1) × (n − 2) × … (stop after k factors).</p>
  <div class="why"><b>Why:</b> it is the same "fill the spots one at a time" idea as n!, but you simply run out of spots after k of them. The things that are never chosen do not need an order.</div>
  <div class="ex"><b>Gold, silver and bronze among 8 runners:</b> gold 8 choices, silver 7, bronze 6 → 8 × 7 × 6 = <b>336</b>.<br>
  (Same answer as 8! ÷ 5!: the 5 runners without a medal would have 5! orders that we must not count.)</div>`,
  check: { q: 'A club with 9 members chooses a president, a vice-president and a treasurer (three different people). How many ways?', c: ['27', '84', '504', '729', '362880'], a: 2,
    hint: 'Three different jobs, so order matters: 9 choices, then 8, then 7.', why: '9 × 8 × 7 = 504.' } },

{ title: '3. Identical items: divide out the repeats',
  html: `<p>To arrange letters (or objects) when some are <b>identical</b>, count as if they were all different, then <b>divide</b> by the number of ways to arrange each group of repeats.</p>
  <div class="why"><b>Why:</b> label the repeats to make them different: B O₁ O₂ K. Now there are 4! = 24 arrangements. But the words B O₁ O₂ K and B O₂ O₁ K look exactly the same once the labels are erased. Every real word was counted <b>2! = 2</b> times (once for each order of the two O's), so the true count is 24 ÷ 2 = <b>12</b>.
  If a letter appears k times, each real word gets counted k! times, so divide by k!.</div>
  <div class="ex"><b>BANANA</b> (3 A's, 2 N's, 1 B): 6! ÷ (3! × 2!) = 720 ÷ 12 = <b>60</b>.</div>`,
  check: { q: 'How many different arrangements are there of the letters of the word LETTER?', c: ['720', '180', '360', '90', '120'], a: 1,
    hint: 'LETTER has 6 letters: two E\'s and two T\'s. Divide 6! by 2! for each pair.', why: '6! ÷ (2! × 2!) = 720 ÷ 4 = 180.' } },

{ title: '4. "Must be together" and "must NOT be together"',
  html: `<p><b>Together:</b> glue the things that must touch into <b>one block</b>. Arrange the block with the other things, then multiply by the ways to arrange the inside of the block.<br>
  <b>Not together:</b> count <b>all</b> arrangements, then subtract the "together" ones.</p>
  <div class="why"><b>Why gluing works:</b> every row where A and B touch looks like a row of 4 "units" ([AB], C, D, E) with the block in some order inside, and every such choice gives exactly one row. Nothing is missed and nothing is counted twice.<br>
  <b>Why subtracting works:</b> every arrangement is either "together" or "not together", never both. So not together = total − together. This is much easier than counting the "not" cases directly.</div>
  <div class="ex"><b>5 friends A, B, C, D, E in a row.</b><br>
  A and B together: 4 units → 4! = 24, and inside the block AB or BA → 24 × 2 = <b>48</b>.<br>
  A and B apart: 5! − 48 = 120 − 48 = <b>72</b>.</div>`,
  check: { q: 'Six people stand in a row. Two of them do not want to stand next to each other. How many rows are possible?', c: ['480', '240', '720', '600', '120'], a: 0,
    hint: 'Total is 6! = 720. Glue the two into a block to count the rows where they ARE together, then subtract.', why: 'Together: 5! × 2 = 240. Apart: 720 − 240 = 480.' } },

{ title: '5. Fixed spots: place the picky ones first',
  html: `<p>When someone (or some digit) must go in a particular spot, like "at an end" or "in the units place", <b>fill the restricted spots first</b>, then arrange everything else freely.</p>
  <div class="why"><b>Why:</b> the multiplication principle only works if each step has the <b>same number of choices no matter what happened before</b>. If you fill the free spots first, the number of choices left for the picky spot depends on what you already used, and the simple product breaks. Placing the picky ones first keeps every later step clean.</div>
  <div class="ex"><b>6 people in a photo row, and the 2 tallest must be at the two ends.</b> Ends first: 2 ways (which tall person goes left). Then the other 4 people fill the middle: 4! = 24. Total 2 × 24 = <b>48</b>.<br>
  <b>Even 3-digit numbers from the digits 1–5, no repeats:</b> units digit first (2 or 4): 2 ways, then 4 × 3 for the rest → <b>24</b>.</div>`,
  check: { q: 'Five people stand in a line. The oldest must stand at one of the two ends, and the youngest must stand in the middle spot. How many lines are possible?', c: ['24', '6', '48', '12', '120'], a: 3,
    hint: 'Place the picky ones first: the oldest has 2 spots, the youngest has 1. Then arrange the other 3.', why: '2 × 1 × 3! = 2 × 6 = 12.' } },

{ title: '6. Bonus: round tables, (n − 1)!',
  html: `<p>Seating <b>n</b> people around a round table, where only who sits next to whom matters (turning everyone one seat over looks the same), gives <b>(n − 1)!</b> seatings.</p>
  <div class="why"><b>Why:</b> in a row there are n! orders. But around a table, each seating can be rotated into n positions that all look the same (everyone keeps the same neighbors). So each real seating was counted n times: n! ÷ n = (n − 1)!.<br>
  Another way to see it: seat one person anywhere first, just to mark a starting point. The other n − 1 people then fill the seats around in order: (n − 1)! ways.</div>
  <div class="ex"><b>4 people at a round table:</b> 3! = <b>6</b>. <b>5 people:</b> 4! = <b>24</b>.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> read carefully whether rotations count as the same. If the seats are numbered or the table is against a wall, it is just a row: n!.</div>`,
  check: { q: 'In how many ways can 6 people sit around a round table, if rotations of a seating count as the same?', c: ['720', '60', '120', '24', '360'], a: 2,
    hint: 'Seat one person first to fix the starting point, then arrange the other 5.', why: '(6 − 1)! = 5! = 120.' } }
];

const Q = [
{ t:'CP', skill:'CP.perm', q:`Seven different books are placed in a row on a shelf, one of them a math book and one a science book. In how many of the arrangements is the math book somewhere to the <b>left</b> of the science book (not necessarily right next to it)?`,
  c:['5040','2520','1260','720','42'], a:1,
  h:[`Count all arrangements first: 7! = 5040.`,
     `Pair each arrangement with the one you get by swapping the math and science books. In each pair, exactly one has math on the left.`],
  steps:[
   `All arrangements: 7! = 7 × 6 × 5 × 4 × 3 × 2 × 1 = 5040.`,
   `Take any arrangement and swap just the math and science books. You get a different arrangement, and swapping again brings you back. So all 5040 arrangements split into pairs.`,
   `In every pair, the math book is on the left in exactly one of the two.`,
   `So exactly half have math on the left: 5040 ÷ 2 = <b>2520</b>.`,
   `Check with 3 books M, S, X: the 6 orders are MSX, MXS, XMS (M left) and SMX, SXM, XSM (S left). Half of 6 is 3 ✓` ] },

{ t:'CP', skill:'CP.perm', q:`Eight runners, including Runner A and Runner B, race for gold, silver and bronze medals (no ties). In how many of the possible medal results does Runner A <b>or</b> Runner B (or both) win a medal?`,
  c:['336','252','120','216','126'], a:3,
  h:[`Count ALL medal results, then subtract the ones where neither A nor B gets a medal.`,
     `All: 8 × 7 × 6. Neither A nor B: only 6 runners can medal, so 6 × 5 × 4.`],
  steps:[
   `All medal results: gold 8 choices, silver 7, bronze 6 → 8 × 7 × 6 = 336.`,
   `Results where neither A nor B medals: the medals go to the other 6 runners → 6 × 5 × 4 = 120.`,
   `Every other result has A or B (or both) on the podium: 336 − 120 = <b>216</b>.`,
   `Trap: "A medals" is 3 × 7 × 6 = 126, and the same for B, but 126 + 126 = 252 counts the results with BOTH A and B twice. Those are 3 × 2 × 6 = 36, and 252 − 36 = 216 ✓` ] },

{ t:'CP', skill:'CP.perm', q:`How many different 6-digit numbers can be made by using each of the digits 1, 1, 2, 2, 2, 0 exactly once? (A number cannot start with 0.)`,
  c:['50','60','10','600','720'], a:0,
  h:[`First count all arrangements of the six digits, dividing out the repeated 1's and 2's.`,
     `Then subtract the arrangements that start with 0: the other five digits 1, 1, 2, 2, 2 can be arranged in 5! ÷ (2! × 3!) ways.`],
  steps:[
   `All arrangements of 1, 1, 2, 2, 2, 0: 6! ÷ (2! × 3!) = 720 ÷ 12 = 60. (Divide by 2! for the two 1's and 3! for the three 2's.)`,
   `Bad ones start with 0. Then 1, 1, 2, 2, 2 fill the other five places: 5! ÷ (2! × 3!) = 120 ÷ 12 = 10.`,
   `Good numbers: 60 − 10 = <b>50</b>.`,
   `Check by first digit: starting with 1, arrange 1, 2, 2, 2, 0 → 5! ÷ 3! = 20. Starting with 2, arrange 1, 1, 2, 2, 0 → 5! ÷ (2! × 2!) = 30. 20 + 30 = 50 ✓` ] },

{ t:'CP', skill:'CP.perm', q:`Four boys and three girls stand in a row for a photo. All the boys must stand next to each other, and all the girls must stand next to each other. How many different rows are possible?`,
  c:['144','5040','720','576','288'], a:4,
  h:[`Glue the boys into one block and the girls into another block.`,
     `How many orders for the 2 blocks? How many orders inside each block?`],
  steps:[
   `Glue the 4 boys into a block and the 3 girls into a block. Now there are only 2 units.`,
   `The 2 blocks can be in 2! = 2 orders (boys first or girls first).`,
   `Inside the boys' block: 4! = 24 orders. Inside the girls' block: 3! = 6 orders.`,
   `Total: 2 × 24 × 6 = <b>288</b>.`,
   `Common mistake: 4! × 3! = 144 forgets that the girls' block can come first.` ] },

{ t:'CP', skill:'CP.perm', q:`Six people A, B, C, D, E, F sit in a row of 6 chairs. C must sit in one of the two end chairs, and A and B refuse to sit next to each other. How many seatings are possible?`,
  c:['240','96','144','480','192'], a:2,
  h:[`Place C first (2 choices), then the other 5 people fill the 5 chairs next to each other.`,
     `For those 5 chairs: all orders minus the orders with A and B glued together.`],
  steps:[
   `Picky one first: C takes the left end or the right end → 2 ways.`,
   `Either way, the other 5 chairs are 5 chairs in a row. All orders of A, B, D, E, F there: 5! = 120.`,
   `Orders with A and B together: glue [AB] → 4 units → 4! = 24, times 2 for AB or BA → 48.`,
   `So A and B apart: 120 − 48 = 72 for each position of C.`,
   `Total: 2 × 72 = <b>144</b>.`,
   `Check another way: C at an end gives 2 × 5! = 240 seatings, of which 2 × 48 = 96 have A and B together, and 240 − 96 = 144 ✓` ] },

{ t:'CP', skill:'CP.perm', q:`How many odd 3-digit numbers have three different digits?`,
  c:['360','320','280','324','405'], a:1,
  h:[`Fill the picky places first: the units digit must be odd, and the hundreds digit can't be 0.`,
     `Units: 5 choices. Hundreds: not 0 and not the units digit. Tens: anything not already used.`],
  steps:[
   `Units digit first (the most picky): 1, 3, 5, 7 or 9 → 5 choices.`,
   `Hundreds digit next: not 0 and not the digit already used → 10 − 2 = 8 choices.`,
   `Tens digit last: any digit not already used → 10 − 2 = 8 choices.`,
   `Total: 5 × 8 × 8 = <b>320</b>.`,
   `Check by cases on the hundreds digit: odd hundreds (5 ways) → units 4, tens 8 → 160; even nonzero hundreds (2, 4, 6, 8) → units 5, tens 8 → 160. 160 + 160 = 320 ✓` ] },

{ t:'CP', skill:'CP.perm', q:`Four married couples sit around a round table with 8 seats. Each person must sit next to their partner. If rotations of a seating count as the same, how many seatings are possible?`,
  c:['6','384','24','96','5040'], a:3,
  h:[`Glue each couple into a block. Now arrange 4 blocks around a round table.`,
     `4 blocks in a circle: (4 − 1)! ways. Each couple can sit in 2 orders.`],
  steps:[
   `Glue each couple into one block → 4 blocks.`,
   `4 blocks around a round table: (4 − 1)! = 3! = 6 ways.`,
   `Each couple can sit as (partner 1, partner 2) or the other way: 2 × 2 × 2 × 2 = 16.`,
   `Total: 6 × 16 = <b>96</b>.`,
   `Check another way: seat one person to fix the rotation. Their partner sits on their left or right (2 ways). The other 3 couples fill the remaining 6 seats like a row of 3 blocks: 3! × 2³ = 48. 2 × 48 = 96 ✓` ] },

{ t:'CP', skill:'CP.case', q:`How many even 4-digit numbers greater than 5000 have four different digits?`,
  c:['1400','1120','1288','1260','2520'], a:2,
  h:[`Two picky places: the thousands digit (5, 6, 7, 8 or 9) and the units digit (0, 2, 4, 6 or 8). They can clash on 6 and 8!`,
     `Split into cases: thousands digit odd (5, 7, 9) or thousands digit even (6, 8).`],
  steps:[
   `Picky places: thousands digit from {5, 6, 7, 8, 9}, units digit from {0, 2, 4, 6, 8}. They overlap on 6 and 8, so split into cases.`,
   `Case 1: thousands digit odd (5, 7 or 9) → 3 ways. Units: any of the 5 even digits. Middle two places: 8 × 7 = 56 from the remaining digits. → 3 × 5 × 56 = 840.`,
   `Case 2: thousands digit even (6 or 8) → 2 ways. Units: even but not the one already used → 4 ways. Middle: 8 × 7 = 56. → 2 × 4 × 56 = 448.`,
   `Total: 840 + 448 = <b>1288</b>.`,
   `Trap: 5 × 5 × 8 × 7 = 1400 lets 6 or 8 be used in both places. Another trap: "half of the 2520 numbers above 5000 with different digits are even" gives 1260, but the digit rules make even and odd not split evenly.` ] }
];

// 📘 "Learn as you go" group: each problem carries a short lesson box (teach).
const P2 = [
{ t:'CP', skill:'CP.perm',
  teach:{ title:'Arranging everything: n!', html:`<p>To put <b>n different things</b> in a row, fill the spots one at a time: n choices, then n − 1, then n − 2, … down to 1. That product is <b>n!</b> ("n factorial").</p>
    <div class="ex">5 different books on a shelf: 5 × 4 × 3 × 2 × 1 = 5! = <b>120</b>.</div>` },
  q:`You will visit 5 different stores today, each exactly once. In how many orders can you visit them if the bakery must <b>not</b> be the first store?`,
  c:['120','24','100','25','96'], a:4,
  h:[`All orders: 5! = 120. How many of them start with the bakery?`, `If the bakery is first, the other 4 stores can be in 4! = 24 orders.`],
  steps:[`All orders: 5! = 120.`, `Orders starting with the bakery: the other 4 stores in 4! = 24 orders.`, `Not first: 120 − 24 = <b>96</b>.`, `Check: first store has 4 choices (not the bakery), then 4 × 3 × 2 × 1 for the rest → 4 × 24 = 96 ✓`] },

{ t:'CP', skill:'CP.perm',
  teach:{ title:'Arranging only k of the n things', html:`<p>If only <b>k</b> spots get filled from n different things, count down from n and stop after <b>k</b> factors. The unused things don't need an order.</p>
    <div class="ex">Gold, silver, bronze among 8 runners: 8 × 7 × 6 = <b>336</b>.</div>` },
  q:`A secret code is 3 letters long, uses only the letters A, B, C, D, E, F, and no letter can be used twice. How many codes are possible?`,
  c:['120','216','20','720','18'], a:0,
  h:[`Order matters: ABC and CBA are different codes.`, `1st letter: 6 choices, 2nd: 5, 3rd: 4.`],
  steps:[`1st letter: 6 choices.`, `2nd letter: 5 choices (no repeats).`, `3rd letter: 4 choices.`, `Total: 6 × 5 × 4 = <b>120</b>.`, `(216 = 6 × 6 × 6 would allow repeats.)`] },

{ t:'CP', skill:'CP.perm',
  teach:{ title:'Repeated letters: divide by k!', html:`<p>Pretend the repeated letters are different, count with n!, then divide. If a letter appears <b>k</b> times, every real word was counted <b>k!</b> times (once for each order of those copies).</p>
    <div class="ex">BOOK: 4! = 24 if the O's were different, but each word appears 2! = 2 times → 24 ÷ 2 = <b>12</b>.</div>` },
  q:`How many different arrangements are there of the letters of the word ALABAMA?`,
  c:['5040','840','210','35','1260'], a:2,
  h:[`ALABAMA has 7 letters. How many A's?`, `There are 4 A's, so divide 7! by 4!.`],
  steps:[`ALABAMA has 7 letters: A, A, A, A, L, B, M (4 A's).`, `If all were different: 7! = 5040.`, `Each real word was counted 4! = 24 times (the orders of the 4 A's).`, `5040 ÷ 24 = <b>210</b>.`, `Check: choose spots for L, B, M among 7 places in order (7 × 6 × 5 = 210), and the A's fill the rest ✓`] },

{ t:'CP', skill:'CP.perm',
  teach:{ title:'Several kinds of repeats', html:`<p>With several groups of identical things, divide by the factorial of <b>each</b> group's size: n! ÷ (a! × b! × …). It works for anything made of a few kinds of identical pieces, not just letters.</p>
    <div class="ex">Rows of the letters A, A, B, B, B: 5! ÷ (2! × 3!) = 120 ÷ 12 = <b>10</b>.</div>` },
  q:`A bug walks along the lines of a grid from the bottom-left corner to a point 4 blocks right and 3 blocks up. Each step goes one block Right or one block Up. How many different paths can it take?`,
  c:['12','70','7','35','5040'], a:3,
  h:[`Every path is a list of 7 steps: 4 R's and 3 U's, like RRUURUR.`, `So count the arrangements of R, R, R, R, U, U, U.`],
  steps:[`Every path uses exactly 4 Right steps and 3 Up steps: 7 steps in all.`, `Each path matches exactly one "word" like RURRUUR, and each word gives one path.`, `Arrangements of R, R, R, R, U, U, U: 7! ÷ (4! × 3!) = 5040 ÷ 144 = <b>35</b>.`] },

{ t:'CP', skill:'CP.perm',
  teach:{ title:'"Must be together": glue them', html:`<p>Glue the things that must touch into <b>one block</b>, arrange the block with everything else, then multiply by the orders <b>inside</b> the block.</p>
    <div class="ex">5 friends, A and B together: units [AB], C, D, E → 4! = 24; inside AB or BA → 24 × 2 = <b>48</b>.</div>` },
  q:`Six different books, 3 of them math books, go on a shelf. The 3 math books must be next to each other. How many arrangements are possible?`,
  c:['24','144','720','36','288'], a:1,
  h:[`Glue the 3 math books into one block. How many units are there now?`, `4 units → 4! ways. Inside the block: 3! ways.`],
  steps:[`Glue the 3 math books into a block. Units: [MMM] + 3 other books = 4 units.`, `Arrange 4 units: 4! = 24.`, `Arrange the math books inside the block: 3! = 6.`, `Total: 24 × 6 = <b>144</b>.`] },

{ t:'CP', skill:'CP.perm',
  teach:{ title:'"Must NOT be together": total minus together', html:`<p>Every arrangement either has them together or not, never both. So <b>not together = total − together</b>.</p>
    <div class="ex">5 friends, A and B apart: 5! − 48 = 120 − 48 = <b>72</b>.</div>` },
  q:`Seven different cars park in a row of 7 spaces. The red car and the blue car must <b>not</b> be next to each other. How many ways can the cars park?`,
  c:['1440','2520','5040','4320','3600'], a:4,
  h:[`Total: 7! = 5040.`, `Together: glue red and blue → 6 units → 6! × 2.`],
  steps:[`Total: 7! = 5040.`, `Red and blue together: 6 units → 6! = 720, times 2 for the order inside → 1440.`, `Not together: 5040 − 1440 = <b>3600</b>.`] },

{ t:'CP', skill:'CP.perm',
  teach:{ title:'Fixed spots: place the picky ones first', html:`<p>Fill the <b>restricted</b> spots first, then arrange the rest freely. That way every step has the same number of choices no matter what came before.</p>
    <div class="ex">6 people, the 2 tallest at the two ends: ends 2 ways, middle 4! = 24 → <b>48</b>.</div>` },
  q:`How many 4-digit numbers greater than 5000 can be made from the digits 1, 2, 3, 4, 5, 6, 7 if no digit is used twice?`,
  c:['360','840','480','120','210'], a:0,
  h:[`The picky place is the thousands digit: it must be 5, 6 or 7.`, `Then the other 3 places use the 6 digits left: 6 × 5 × 4.`],
  steps:[`Thousands digit first: 5, 6 or 7 → 3 choices.`, `Hundreds: 6 digits left. Tens: 5. Units: 4.`, `Total: 3 × 6 × 5 × 4 = <b>360</b>.`, `(840 = 7 × 6 × 5 × 4 counts all such 4-digit numbers, including those below 5000.)`] },

{ t:'CP', skill:'CP.perm',
  teach:{ title:'Bonus: round tables, (n − 1)!', html:`<p>Around a round table where rotations look the same, seat one person first to mark a starting point. The other n − 1 people then fill the seats in order: <b>(n − 1)!</b> ways.</p>
    <div class="ex">5 people at a round table: (5 − 1)! = 4! = <b>24</b>.</div>` },
  q:`Six friends sit around a round table (rotations count as the same). Two of them, who are best friends, must sit next to each other. How many seatings are possible?`,
  c:['120','48','240','24','96'], a:1,
  h:[`Glue the best friends into a block. Now there are 5 units around the table.`, `5 units around a table: (5 − 1)! ways. The block has 2 inside orders.`],
  steps:[`Glue the best friends into one block → 5 units.`, `5 units around a round table: (5 − 1)! = 4! = 24.`, `The two best friends can sit in 2 orders.`, `Total: 24 × 2 = <b>48</b>.`] }
];
[0,1,2,3,3,4,5,4].forEach((r, i) => { Q[i].ref = r + 1; });   // which lesson card each problem uses

// Key-idea questions (one per lesson card, same order as lessonCards), shown as a "Key idea" box after the check.
const ASKS = [
 { q: 'How do you know whether you are counting arrangements?', model: 'Ask whether swapping two of the things gives a new result: if it does, order matters and you are arranging, using the multiplication principle.' },
 { q: 'Why are there n! ways to put n different things in a row?', model: 'The first spot has n choices, the next has n − 1 because one thing is used up, and so on down to 1, and the multiplication principle multiplies these choices: n × (n − 1) × … × 1.' },
 { q: 'How do you count the ways to fill k ordered spots from n different things?', model: 'Multiply k numbers counting down from n, like 8 × 7 × 6 for gold, silver and bronze among 8 runners, because the things never chosen need no order.' },
 { q: 'Why do you divide by k! when a letter repeats k times?', model: 'If you pretend the k copies are different, every real word gets counted once for each of the k! orders of those copies, so dividing by k! removes the extra copies.' },
 { q: 'How do you count arrangements where two things must be together, or must not be together?', model: 'For together, glue them into one block, arrange the block with the rest, and multiply by the orders inside the block; for not together, subtract the together count from the total.' },
 { q: 'Why should you place the restricted items first?', model: 'The multiplication principle needs each step to have the same number of choices whatever happened before, and filling the picky spots first keeps the later steps free of surprises.' },
 { q: 'Why are there (n − 1)! ways to seat n people around a round table?', model: 'Each seating can be rotated into n positions that look the same, so the n! row orders count each seating n times, and n! ÷ n = (n − 1)!.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

registerSet({
  id: '2026-12-08-arrangements', kind: 'practice', warmupFrom: '2026-12-07-counting', limitMin: 40, color: '#7a4fd8',
  titleText: 'Unit 2 Day 2: Arrangements', title: '🔀 Unit 2 · Day 2: Arrangements',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Unit 2 · Counting &amp; Probability · Day 2. When order matters, you are arranging. Reopen the lesson any time with 📘.</p>`,
  lessonCards, topics: TOPIC, questions: Q, practice2: P2, groups: true
});
})();
