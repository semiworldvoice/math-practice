// Daily set. Unit 2 (Counting & Probability), Day 3: combinations ("n choose k"), handshakes, conditions, grid paths, Pascal's triangle.
// Targets: counting & probability on the 2019 mock (1 of 5 right). Theory first: every rule comes with WHY it works.
(function () {
const TOPIC = { CP: 'Counting & Probability' };

const lessonCards = [
{ title: '🗺 Big picture: arrange or choose?',
  html: `<p>Yesterday you <b>arranged</b>: order mattered, so you multiplied the choices for 1st spot, 2nd spot, and so on. Today you <b>choose</b>: you just pick a group, and order does <b>not</b> matter.</p>
  <div class="ex"><b>A ranking:</b> from 5 friends, pick a president and a vice-president: 5 × 4 = <b>20</b> ways. (A president, B vice-president) is different from (B president, A vice-president).<br>
  <b>A team:</b> from the same 5 friends, pick 2 to carry a table: only <b>10</b> ways. The pair {A, B} is the same pair as {B, A}.</div>
  <div class="why"><b>Why the team count is smaller:</b> every pair, like {A, B}, shows up <b>twice</b> in the ranking list: once as (A, B) and once as (B, A). So 20 ÷ 2 = 10.<br>
  In every problem ask: <b>"If I swap two of the chosen people, is it a different result?"</b> Yes → order matters (arrange). No → order doesn't matter (choose).</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> the most common counting mistake is treating a team like a ranking (answer too big) or a ranking like a team (answer too small). Decide which one it is <b>before</b> you calculate.</div>` },

{ title: '1. Combinations: "n choose k"',
  html: `<p>The number of ways to choose k things from n things, when order does not matter, is written <b>C(n, k)</b> and read "<b>n choose k</b>".</p>
  <p><b>C(n, k) = (number of ordered lists of k from n) ÷ k!</b></p>
  <div class="ex"><b>Choose 3 of 5 students for a team:</b><br>
  Ordered lists: 5 × 4 × 3 = 60.<br>
  Each team of 3 shows up 3! = 3 × 2 × 1 = 6 times in that list.<br>
  Teams: 60 ÷ 6 = <b>10</b>. So C(5, 3) = 10.</div>
  <div class="why"><b>Why divide by k!:</b> take one team, {A, B, C}. In the ordered list it appears as ABC, ACB, BAC, BCA, CAB, CBA: that's 3! = 6 times, because 3 people can be lined up in 3! ways. <b>Every</b> team is counted exactly 6 times, so dividing by 6 counts each team once.</div>
  <div class="ex"><b>Values worth knowing:</b> C(n, 1) = n &nbsp;·&nbsp; C(n, n) = 1 &nbsp;·&nbsp; C(4, 2) = (4 × 3)/2 = 6 &nbsp;·&nbsp; C(5, 2) = 10 &nbsp;·&nbsp; C(7, 3) = (7 × 6 × 5)/6 = 35 &nbsp;·&nbsp; C(8, 2) = 28.<br>
  Recipe: multiply k numbers counting down from n, then divide by k!.</div>`,
  check: { q: 'How many ways can you choose 3 books from a shelf of 6 to take on a trip?', c: ['120', '20', '18', '216', '15'], a: 1,
    hint: 'Ordered lists: 6 × 5 × 4 = 120. Each group of 3 was counted 3! = 6 times.', why: '120 ÷ 6 = 20, so C(6, 3) = 20.' } },

{ title: '2. Handshakes and pairs: C(n, 2)',
  html: `<p>Whenever something happens once for every <b>pair</b> (a handshake, a game, a line segment), the count is <b>C(n, 2) = n(n − 1) / 2</b>.</p>
  <div class="why"><b>Why:</b> each of the n people shakes hands with the n − 1 others, which gives n(n − 1). But each handshake was counted <b>twice</b>, once by each of the two people. So divide by 2.</div>
  <div class="ex"><b>10 people, everyone shakes hands once:</b> 10 × 9 / 2 = <b>45</b> handshakes.</div>
  <div class="ex"><b>Twist: diagonals.</b> A hexagon has 6 corners, so C(6, 2) = 15 segments join pairs of corners. But 6 of those segments are the sides. Diagonals: 15 − 6 = <b>9</b>.<br>
  In general an n-sided polygon has <b>n(n − 3) / 2</b> diagonals. Why: each corner has a diagonal to every corner except itself and its 2 neighbors, so n − 3 of them. That's n(n − 3), and each diagonal was counted from both ends, so ÷ 2.</div>`,
  check: { q: 'How many diagonals does an octagon (8 sides) have?', c: ['28', '16', '40', '20', '24'], a: 3,
    hint: 'Segments joining pairs of corners: C(8, 2) = 28. Which of those are sides, not diagonals?', why: '28 − 8 sides = 20. Or 8 × 5 / 2 = 20.' } },

{ title: '3. Choosing with conditions',
  html: `<p>Handle the condition <b>first</b>, then choose freely from whoever is left.</p>
  <div class="ex"><b>Required:</b> a 4-person committee from 9 people, and the captain <b>must</b> be on it. Put the captain in, then choose the other 3 from the remaining 8: C(8, 3) = <b>56</b>.<br>
  <b>Forbidden:</b> if instead one person must be left out, choose all 4 from the other 8: C(8, 4) = <b>70</b>.</div>
  <div class="ex"><b>Two groups (AND → multiply):</b> choose 2 of 5 boys <b>and</b> 3 of 4 girls: C(5, 2) × C(4, 3) = 10 × 4 = <b>40</b>.</div>
  <div class="why"><b>Why multiply:</b> each of the 10 boy-pairs can go with each of the 4 girl-trios, just like outfits (shirts × pants).<br>
  <b>Why the rule goes first:</b> a required person fills a seat without giving you any choice, and a forbidden person just leaves the pool.<br>
  <b>"At least" problems:</b> split into cases (exactly 2, exactly 3, …) and add them, or count all − bad.</div>
  <div class="amc"><b>🧭 Trap:</b> for "at least 1 girl", don't pick 1 girl "to be safe" and then pick the rest from anyone. A team with 2 girls gets counted twice that way. Use cases, or all − bad.</div>`,
  check: { q: 'A 3-person team is chosen from 7 students, and one particular student must be on it. How many teams are possible?', c: ['35', '20', '15', '21', '6'], a: 2,
    hint: 'Put that student in. Then choose 2 more from the other 6.', why: 'C(6, 2) = 6 × 5 / 2 = 15.' } },

{ title: '4. Grid paths: a path is a word',
  html: `<p>Walk on a street grid from the bottom-left corner to the top-right corner, moving only <b>R</b>ight or <b>U</b>p one block at a time. Every such shortest path can be written as a word, like RRURUR.</p>
  <div class="ex"><b>4 blocks right and 2 blocks up:</b> every path has exactly 6 steps: 4 R's and 2 U's (for example RRURUR or UURRRR). A path is fixed once you know <b>which 2 of the 6 steps are U</b>. So there are C(6, 2) = <b>15</b> paths.</div>
  <div class="why"><b>Why it's choosing:</b> number the steps 1 to 6. Once you pick the spots for the U's, every other spot must be R, so the whole path is decided. Different picks give different paths. So<br>
  <b>paths = C(R + U, U) = C(R + U, R)</b> (picking the R spots works just as well).</div>
  <div class="ex">Label each corner (blocks right, blocks up), so the start is (0, 0).<br>
  <b>Must pass through a point:</b> paths from (0, 0) to (4, 2) through (2, 1). Getting to (2, 1) takes 2 R and 1 U: C(3, 1) = 3 ways. From (2, 1) to (4, 2) takes 2 R and 1 U: 3 ways. Total 3 × 3 = <b>9</b>, because each first half can go with each second half.<br>
  <b>Must avoid a point:</b> all paths − paths through it = 15 − 9 = <b>6</b>.</div>`,
  check: { q: 'How many shortest paths go from one corner of a 3-block by 3-block grid to the opposite corner (3 right, 3 up)?', c: ['20', '6', '9', '64', '15'], a: 0,
    hint: 'Each path has 6 steps. Choose which 3 of them are R.', why: 'C(6, 3) = (6 × 5 × 4)/6 = 20.' } },

{ title: '5. Pascal\'s triangle',
  html: `<div class="ex" style="text-align:center">1<br>1 &nbsp; 1<br>1 &nbsp; 2 &nbsp; 1<br>1 &nbsp; 3 &nbsp; 3 &nbsp; 1<br>1 &nbsp; 4 &nbsp; 6 &nbsp; 4 &nbsp; 1<br>1 &nbsp; 5 &nbsp; 10 &nbsp; 10 &nbsp; 5 &nbsp; 1<br>1 &nbsp; 6 &nbsp; 15 &nbsp; 20 &nbsp; 15 &nbsp; 6 &nbsp; 1</div>
  <p>Call the top row "row 0". Row n lists C(n, 0), C(n, 1), …, C(n, n). Each entry is the <b>sum of the two entries just above it</b>.</p>
  <div class="why"><b>Why the sum rule:</b> think of grid paths. The last step into a corner came <b>either</b> from the corner on its left (a final R) <b>or</b> from the corner below it (a final U). Every path does exactly one of these, so<br>
  paths(here) = paths(left) + paths(below).<br>
  That is exactly "add the two above" in the triangle. For example C(6, 2) = C(5, 1) + C(5, 2) = 5 + 10 = 15.<br>
  <b>Why each row is symmetric:</b> choosing which k things to take is the same as choosing which n − k to leave behind. So C(n, k) = C(n, n − k). Example: C(20, 18) = C(20, 2) = 20 × 19 / 2 = 190.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> when some corners of a grid are blocked, the formula breaks, but the sum rule doesn't. Write the number of paths at each corner, adding left + below, with 0 at a blocked corner.</div>`,
  check: { q: 'What is C(12, 10)?', c: ['132', '12', '120', '45', '66'], a: 4,
    hint: 'Choosing 10 to take is the same as choosing 2 to leave out.', why: 'C(12, 10) = C(12, 2) = 12 × 11 / 2 = 66.' } }
];

const Q = [
{ t:'CP', skill:'CP.perm', q:`A club has 9 members. First they choose a president and a vice-president. Then they choose a 3-person planning committee from the <b>other</b> 7 members. How many different results are possible?`,
  c:['15120','1260','2520','107','126'], a:2,
  h:[`The two officers are a ranking (different jobs, so order matters). The committee is a team (order does not matter).`,
     `Officers: 9 × 8. Committee: C(7, 3). Each officer choice goes with each committee.`],
  steps:[
   `President and vice-president are different jobs, so order matters: 9 × 8 = 72 ways.`,
   `The committee is a team chosen from the remaining 7, so order does not matter: C(7, 3) = (7 × 6 × 5) ÷ 3! = 210 ÷ 6 = 35.`,
   `Every officer pair can go with every committee, so multiply: 72 × 35 = <b>2520</b>.`,
   `Trap check: 15120 = 9 × 8 × 7 × 6 × 5 treats the committee as ordered. 1260 = C(9, 2) × 35 forgets that president and vice-president are different jobs. 107 adds instead of multiplying.` ] },

{ t:'CP', skill:'CP.comb', q:`A pizza shop offers 8 different toppings. A "super pizza" must have <b>at least 6</b> different toppings (no topping used twice). How many different super pizzas can be made?`,
  c:['37','36','28','29','64'], a:0,
  h:[`"At least 6" means exactly 6, exactly 7, or exactly 8 toppings. Count each case.`,
     `Choosing 6 toppings to use is the same as choosing 2 to leave off: C(8, 6) = C(8, 2).`],
  steps:[
   `Split into cases: exactly 6, 7 or 8 toppings, then add.`,
   `Exactly 6: C(8, 6) = C(8, 2) = 8 × 7 / 2 = 28 (choose the 2 toppings to leave off).`,
   `Exactly 7: C(8, 7) = 8 (choose the 1 topping to leave off).`,
   `Exactly 8: just 1 pizza (everything on it).`,
   `Total: 28 + 8 + 1 = <b>37</b>.`,
   `Common slips: 28 counts only "exactly 6", 36 forgets the all-8 pizza, and 29 forgets the 7-topping case.` ] },

{ t:'CP', skill:'CP.comb', q:`Six couples come to a party, so there are 12 people. Everyone shakes hands exactly once with every other person, <b>except</b> that nobody shakes hands with their own partner. How many handshakes are there?`,
  c:['66','54','120','60','132'], a:3,
  h:[`First count the handshakes if everyone shook hands with everyone: C(12, 2).`,
     `Then remove the handshakes that don't happen. How many couples are there?`],
  steps:[
   `If all 12 people shook hands with each other: C(12, 2) = 12 × 11 / 2 = 66.`,
   `The 6 handshakes inside couples don't happen: 66 − 6 = <b>60</b>.`,
   `Check another way: each person shakes 12 − 2 = 10 hands (not themselves, not their partner). 12 × 10 = 120 counts every handshake twice, so 120 ÷ 2 = 60 ✓.`,
   `Traps: 120 forgets to divide by 2. 54 subtracts 12, counting each couple twice.` ] },

{ t:'CP', skill:'CP.case', q:`A committee of 4 is chosen from 6 boys and 5 girls. The committee must include <b>at least 2 girls</b>. How many different committees are possible?`,
  c:['150','215','210','330','360'], a:1,
  h:[`Split into cases: exactly 2 girls, exactly 3 girls, exactly 4 girls. In each case multiply (girls) × (boys).`,
     `Exactly 2 girls: C(5, 2) × C(6, 2). Exactly 3 girls: C(5, 3) × C(6, 1). Exactly 4 girls: C(5, 4).`],
  steps:[
   `Exactly 2 girls and 2 boys: C(5, 2) × C(6, 2) = 10 × 15 = 150.`,
   `Exactly 3 girls and 1 boy: C(5, 3) × C(6, 1) = 10 × 6 = 60.`,
   `Exactly 4 girls: C(5, 4) = 5.`,
   `Add the cases: 150 + 60 + 5 = <b>215</b>.`,
   `Check with all − bad: all committees C(11, 4) = 330. Bad ones have 0 girls (C(6, 4) = 15) or 1 girl (5 × C(6, 3) = 5 × 20 = 100). 330 − 115 = 215 ✓.`,
   `Trap: "choose 2 girls, then any 2 of the other 9" gives 10 × 36 = 360. That's too big, because a committee with 3 girls gets counted 3 times (once for each pair of its girls).` ] },

{ t:'CP', skill:'CP.comb', q:`A 4-person team is chosen from 10 students. Two of the students (call them X and Y) refuse to be on the team <b>together</b>. How many teams are possible?`,
  c:['210','126','70','154','182'], a:4,
  h:[`Count all teams, then subtract the "bad" teams that contain both X and Y.`,
     `Bad teams: put X and Y in, then choose 2 more from the other 8.`],
  steps:[
   `All teams, ignoring the rule: C(10, 4) = (10 × 9 × 8 × 7) ÷ 24 = 210.`,
   `Bad teams contain both X and Y. Put them in, then choose the other 2 from the remaining 8: C(8, 2) = 28.`,
   `Good teams: 210 − 28 = <b>182</b>.`,
   `Check by cases: neither X nor Y: C(8, 4) = 70. X but not Y: C(8, 3) = 56. Y but not X: 56. Total 70 + 56 + 56 = 182 ✓.`,
   `Traps: 126 = 70 + 56 forgets one of the "only one of them" cases. 154 = 210 − 56 subtracts the wrong group.` ] },

{ t:'CP', skill:'CP.comb', q:`On a street grid you walk from corner (0, 0) to corner (4, 4), moving 1 block right or 1 block up each step. (Corner (a, b) is a blocks right and b blocks up from the start.) Your path must go <b>through</b> corner (1, 1) but must <b>avoid</b> corner (3, 3). How many paths are possible?`,
  c:['40','24','16','34','20'], a:2,
  h:[`First count paths through (1, 1). Then subtract the ones among them that also go through (3, 3).`,
     `Through (1, 1): 2 × C(6, 3). Through (1, 1) and (3, 3): 2 × C(4, 2) × 2.`],
  steps:[
   `Paths through (1, 1): to (1, 1) there are C(2, 1) = 2 ways; from (1, 1) to (4, 4) is 3 R and 3 U, so C(6, 3) = 20 ways. Total 2 × 20 = 40.`,
   `Of those, the ones that also pass (3, 3): (0, 0)→(1, 1): 2 ways; (1, 1)→(3, 3): 2 R and 2 U, C(4, 2) = 6 ways; (3, 3)→(4, 4): 2 ways. Total 2 × 6 × 2 = 24.`,
   `Through (1, 1) but not (3, 3): 40 − 24 = <b>16</b>.`,
   `Check another way: every path to (4, 4) passes exactly one of the corners (2, 4), (3, 3), (4, 2), since these are all 6 steps from the start. Avoiding (3, 3) means passing (2, 4) or (4, 2). Via (2, 4): 2 × C(4, 1) × 1 = 8. Via (4, 2): 2 × C(4, 1) × 1 = 8. Total 16 ✓.` ] },

{ t:'CP', skill:'CP.comb', q:`A delivery drone must fly from its base to a window that is 2 blocks east, 2 blocks north, and 2 floors up. Each move is exactly 1 unit east, 1 unit north, or 1 unit up (never west, south or down). How many different routes can it take?`,
  c:['90','20','720','15','216'], a:0,
  h:[`Each route is a 6-letter word with two E's, two N's and two U's, like ENUUNE.`,
     `Choose which 2 of the 6 moves are E. Then choose which 2 of the remaining 4 are N. The rest are U.`],
  steps:[
   `Each route has 6 moves: two E, two N, two U. So a route is a 6-letter word such as ENUUNE.`,
   `Choose which 2 of the 6 spots are E: C(6, 2) = 15.`,
   `From the 4 spots left, choose which 2 are N: C(4, 2) = 6. The last 2 spots must be U: 1 way.`,
   `Total: 15 × 6 × 1 = <b>90</b>.`,
   `Check: 6! = 720 orders if all six letters were different. Swapping the two E's (or the two N's, or the two U's) gives the same word, so divide by 2 × 2 × 2 = 8: 720 ÷ 8 = 90 ✓.`,
   `Traps: 720 treats the two E's as different. 20 = C(6, 3) is the answer for a flat grid with 3 and 3.` ] },

{ t:'CP', skill:'CP.comb', q:`You walk from corner (0, 0) to corner (4, 3) on a street grid, moving only 1 block right or 1 block up each step. Corners (1, 1) and (3, 2) are closed for repairs, so your path cannot pass through either of them. How many paths are possible?`,
  c:['35','15','12','7','10'], a:3,
  h:[`Use Pascal's rule: the number of paths to a corner = (paths to the corner on its left) + (paths to the corner below it). A closed corner gets 0.`,
     `The bottom row and the left column are all 1s. Fill row 1, then row 2, then row 3, from left to right.`],
  steps:[
   `Row 0 (the bottom row) and column 0 (the left side): every corner gets 1, since there's only one straight way to reach it.`,
   `Row 1: (1, 1) is closed → 0. (2, 1) = 0 + 1 = 1. (3, 1) = 1 + 1 = 2. (4, 1) = 2 + 1 = 3.`,
   `Row 2: (1, 2) = 1 + 0 = 1. (2, 2) = 1 + 1 = 2. (3, 2) is closed → 0. (4, 2) = 0 + 3 = 3.`,
   `Row 3: (1, 3) = 1 + 1 = 2. (2, 3) = 2 + 2 = 4. (3, 3) = 4 + 0 = 4. (4, 3) = 4 + 3 = <b>7</b>.`,
   `Check with all − bad: 35 paths in total; 2 × 10 = 20 go through (1, 1); 10 × 2 = 20 go through (3, 2); 2 × 3 × 2 = 12 go through both and were subtracted twice. 35 − 20 − 20 + 12 = 7 ✓.`,
   `Trap: 15 = 35 − 20 subtracts only one closed corner.` ] }
];

// 📘 "Learn as you go" group: each problem carries a short lesson box (teach).
const P2 = [
{ t:'CP', skill:'CP.perm',
  teach:{ title:'Team or ranking?', html:`<p>Ask: <b>"If I swap two of the chosen people, is it a different result?"</b> If yes, order matters: multiply the choices for each spot. If no, it's a team: every group was counted once per order, so divide those repeats out.</p>
    <div class="ex">From 5 friends: president + vice-president = 5 × 4 = <b>20</b> (different jobs). A pair to carry a table = 20 ÷ 2 = <b>10</b> (same job, so (A, B) and (B, A) are one pair).</div>` },
  q:`A teacher picks 2 of 6 helpers. In plan 1, one helper is the line leader and the other is the door holder. In plan 2, both helpers just wipe the board together. How many <b>more</b> ways are there to pick for plan 1 than for plan 2?`,
  c:['30','15','0','2','45'], a:1,
  h:[`Plan 1 has two different jobs, so order matters: 6 × 5.`, `Plan 2 is the same job, so each pair was counted twice in plan 1's count.`],
  steps:[`Plan 1: different jobs, so order matters: 6 × 5 = 30.`, `Plan 2: the same job, so (A, B) and (B, A) are the same pick: 30 ÷ 2 = 15.`, `Difference: 30 − 15 = <b>15</b>.`] },

{ t:'CP', skill:'CP.comb',
  teach:{ title:'"n choose k"', html:`<p>C(n, k), read "n choose k", counts groups of k from n when order doesn't matter. Multiply k numbers counting down from n, then divide by k!. We divide because every group shows up once for each of its k! orders.</p>
    <div class="ex">C(5, 3) = (5 × 4 × 3) ÷ (3 × 2 × 1) = 60 ÷ 6 = <b>10</b>.</div>` },
  q:`Nine students try out, and 4 of them will be chosen to represent the class at a math fair (no special roles). How many different groups of 4 are possible?`,
  c:['3024','36','84','6561','126'], a:4,
  h:[`Ordered lists of 4 from 9: 9 × 8 × 7 × 6.`, `Each group of 4 appears 4! = 24 times in that list.`],
  steps:[`Ordered lists: 9 × 8 × 7 × 6 = 3024.`, `Each group of 4 was listed 4! = 24 times.`, `Groups: 3024 ÷ 24 = <b>126</b>.`, `Traps: 3024 forgets to divide. 84 = C(9, 3) chooses one student too few.`] },

{ t:'CP', skill:'CP.comb',
  teach:{ title:'Every pair: C(n, 2)', html:`<p>If something happens once for every <b>pair</b> (handshake, game, segment), the count is C(n, 2) = n(n − 1)/2: each of n things pairs with n − 1 others, but that counts every pair twice. If some pairs shouldn't count, subtract them.</p>
    <div class="ex">8 points on a circle: segments joining pairs of points = 8 × 7 / 2 = <b>28</b>.</div>` },
  q:`A decagon has 10 corners. A <b>diagonal</b> joins two corners that are not next to each other. How many diagonals does a decagon have?`,
  c:['45','90','35','25','80'], a:2,
  h:[`Segments joining pairs of corners: C(10, 2).`, `Some of those segments are sides, not diagonals. How many sides?`],
  steps:[`Segments joining any two corners: C(10, 2) = 10 × 9 / 2 = 45.`, `10 of those segments are the sides.`, `Diagonals: 45 − 10 = <b>35</b>.`, `Check: each corner has diagonals to 10 − 3 = 7 corners. 10 × 7 / 2 = 35 ✓.`] },

{ t:'CP', skill:'CP.comb',
  teach:{ title:'Required and forbidden members', html:`<p>Deal with the rule first. A <b>required</b> person takes a seat without any choice. A <b>forbidden</b> person is simply removed from the pool. Then choose the remaining seats from whoever is left.</p>
    <div class="ex">4 people from 9, captain required: C(8, 3) = <b>56</b>. 4 people from 9, one person forbidden: C(8, 4) = <b>70</b>.</div>` },
  q:`A 5-person team is chosen from 10 players. Two particular players must be on the team, and one other particular player can't play. How many teams are possible?`,
  c:['35','56','252','21','120'], a:0,
  h:[`The 2 required players fill 2 of the 5 seats. How many seats are left?`, `Who is left in the pool after removing the 2 required players and the forbidden one?`],
  steps:[`The 2 required players take 2 seats, leaving 3 seats.`, `Pool: 10 − 2 (already in) − 1 (forbidden) = 7 players.`, `Choose 3 of 7: C(7, 3) = (7 × 6 × 5) ÷ 6 = <b>35</b>.`, `Traps: 56 = C(8, 3) forgets to remove the forbidden player. 252 = C(10, 5) ignores both rules.`] },

{ t:'CP', skill:'CP.comb',
  teach:{ title:'Two groups: multiply', html:`<p>When you choose some from one group <b>and</b> some from another, multiply the two counts: every choice from the first group can go with every choice from the second.</p>
    <div class="ex">2 of 5 boys and 3 of 4 girls: C(5, 2) × C(4, 3) = 10 × 4 = <b>40</b>.</div>` },
  q:`A band needs 2 guitarists and 2 drummers. There are 6 guitarists and 4 drummers trying out. How many different line-ups of 2 guitarists and 2 drummers are possible?`,
  c:['21','210','360','90','45'], a:3,
  h:[`Guitarists: C(6, 2). Drummers: C(4, 2).`, `Each guitar pair can go with each drum pair, so multiply.`],
  steps:[`Guitarists: C(6, 2) = 6 × 5 / 2 = 15.`, `Drummers: C(4, 2) = 4 × 3 / 2 = 6.`, `Line-ups: 15 × 6 = <b>90</b>.`, `Traps: 21 adds instead of multiplying. 210 = C(10, 4) ignores the 2 + 2 rule. 360 = 30 × 12 treats each pair as ordered.`] },

{ t:'CP', skill:'CP.comb',
  teach:{ title:'Paths are words', html:`<p>A shortest grid path with R steps right and U steps up is a word made of R's and U's. Choosing which spots hold the U's decides the whole word, so there are C(R + U, U) paths.</p>
    <div class="ex">3 right and 2 up: 5 steps; choose the 2 spots for U: C(5, 2) = <b>10</b> paths.</div>` },
  q:`How many different 7-letter strings use exactly four X's and three O's? (For example, XOXXOOX.)`,
  c:['5040','35','12','70','144'], a:1,
  h:[`This is just like a grid path with 4 R's and 3 U's.`, `Choose which 3 of the 7 spots hold an O.`],
  steps:[`A string is decided by which 3 of the 7 spots hold the O's (the other 4 are X).`, `C(7, 3) = (7 × 6 × 5) ÷ 6 = <b>35</b>.`, `Same count as grid paths with 4 right and 3 up.`, `Traps: 5040 = 7! treats the four X's as different letters. 70 = C(8, 4) uses 8 spots instead of 7.`] },

{ t:'CP', skill:'CP.comb',
  teach:{ title:'Through a point, or avoiding it', html:`<p><b>Through</b> a point: (paths to the point) × (paths from the point to the end), since each first half can go with each second half. <b>Avoiding</b> a point: all paths − paths through it.</p>
    <div class="ex">(0, 0) to (4, 2) through (2, 1): 3 × 3 = 9. All paths: C(6, 2) = 15. Avoiding (2, 1): 15 − 9 = <b>6</b>.</div>` },
  q:`You walk from corner (0, 0) to corner (3, 3), moving 1 block right or 1 block up each step. Corner (1, 1) is closed. How many paths avoid it?`,
  c:['20','12','18','6','8'], a:4,
  h:[`All paths: C(6, 3).`, `Paths through (1, 1): (ways to reach it) × (ways from it to (3, 3)).`],
  steps:[`All paths: 3 R and 3 U, so C(6, 3) = 20.`, `Through (1, 1): 2 ways to reach it, then 2 R and 2 U: C(4, 2) = 6 ways. 2 × 6 = 12.`, `Avoiding (1, 1): 20 − 12 = <b>8</b>.`, `Check: a path avoiding (1, 1) must start RR or UU. Starting RR, it then needs 1 R and 3 U: 4 ways. Starting UU: 4 ways. Total 8 ✓.`] },

{ t:'CP', skill:'CP.comb',
  teach:{ title:'Pascal\'s triangle', html:`<p>Row n of Pascal's triangle lists C(n, 0), C(n, 1), …, C(n, n), and each entry is the <b>sum of the two just above it</b>. Why: the last step of a path came either from the left or from below. Rows are symmetric: C(n, k) = C(n, n − k).</p>
    <div class="ex">Row 5: 1, 5, 10, 10, 5, 1. Row 6: 1, 1+5, 5+10, 10+10, … = 1, 6, 15, 20, 15, 6, 1.</div>` },
  q:`Row 7 of Pascal's triangle is 1, 7, 21, 35, 35, 21, 7, 1. What is C(8, 3), the 4th number in row 8?`,
  c:['35','70','56','28','42'], a:2,
  h:[`Row 8 starts 1, 1 + 7, 7 + 21, … Keep going one more.`, `C(8, 3) sits just below 21 and 35.`],
  steps:[`Row 8 begins: 1, then 1 + 7 = 8, then 7 + 21 = 28, then 21 + 35 = 56.`, `So C(8, 3) = <b>56</b>.`, `Check with the formula: (8 × 7 × 6) ÷ 6 = 56 ✓.`] }
];
[0,1,2,3,3,4,4,5].forEach((r, i) => { Q[i].ref = r + 1; });   // which lesson card each problem uses

// Key-idea questions (one per lesson card, same order as lessonCards), shown as a "💡 Key idea" box after the check.
const ASKS = [
 { q: 'How can you tell whether order matters in a counting problem?', model: 'Swap two of the chosen people: if that gives a different result (like president vs vice-president), order matters and you arrange; if it gives the same result (like a team), you choose.' },
 { q: 'Why does C(n, k) divide the number of ordered lists by k!?', model: 'Every group of k shows up k! times in the ordered list, once for each way to line those k up, so dividing by k! counts each group exactly once.' },
 { q: 'Why is the number of handshakes among n people n(n − 1)/2?', model: 'Each of the n people shakes n − 1 hands, but that counts every handshake twice (once from each person), so you divide by 2.' },
 { q: 'How do you count committees with a required member, or with people from two groups?', model: 'Put required people in first and remove forbidden ones, then choose the rest from who is left; when choosing from two groups, multiply the two counts.' },
 { q: 'Why does a grid with R steps right and U steps up have C(R + U, R) shortest paths?', model: 'Every path is a word of R + U letters, and choosing which spots are R decides the whole word, so the paths are the same as the ways to choose those spots.' },
 { q: 'Why is each number in Pascal\'s triangle the sum of the two above it?', model: 'The numbers count grid paths, and every path into a corner arrives either from the left or from below, so its count is the sum of those two counts.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

registerSet({
  id: '2026-12-09-choosing', kind: 'practice', warmupFrom: '2026-12-08-arrangements', limitMin: 40, color: '#7a4fd8',
  titleText: 'Unit 2 Day 3: Choosing & Paths', title: '🤝 Unit 2 · Day 3: Choosing &amp; Paths',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Unit 2 · Counting &amp; Probability · Day 3. When order does NOT matter, you are choosing. Reopen the lesson any time with 📘.</p>`,
  lessonCards, topics: TOPIC, questions: Q, practice2: P2, groups: true
});
})();
