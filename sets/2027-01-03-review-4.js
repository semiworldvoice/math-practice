// Daily set. Review week, Day 4: arrangements + remainders, aimed at the problems that were missed (or never reached) before.
// 6 short cards (C&P, NT, C&P, NT, C&P, NT); the 5 questions with lp = k come right after card k: 4 look-alikes of missed
// problems (the comment above each one says which) + 1 real AMC problem. Interleaved format (see CLAUDE.md).
// The remainder cards teach a little more than the others: the old remainders lesson (2026-12-03) was never done.
(function () {
const lessonCards = [
{ title: '1. Orders in a row, and filling only some spots',
  html: `<div class="ex"><b>5 kids run a race (no ties).</b><br>
  <b>All 5 places:</b> 5 choices for 1st, 4 left for 2nd, 3, 2, 1 → 5 × 4 × 3 × 2 × 1 = <b>120</b>.<br>
  <b>Only gold and silver:</b> 5 choices for gold, 4 left for silver. The spots are full, so stop → 5 × 4 = <b>20</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> adding (5 + 4 = 9), or multiplying all the way down to 1 when there are only 2 spots. Draw one blank for each spot first. The number of blanks = the number of numbers you multiply.</div>`,
  check: { q: `You have 6 different books. You will read one this week and a different one next week. How many ways can you choose which book to read first and which to read second?`,
    c: ['11', '36', '30', '15', '720'], a: 2,
    hint: `Draw 2 blanks: this week, next week. How many choices for the first blank? How many are left for the second?`,
    steps: [`This week: <b>6</b> choices.`,
      `Next week: a different book → <b>5</b> left.`,
      `2 spots → 2 numbers: 6 × 5 = <b>30</b>.`,
      `<b>Traps:</b> 11 = 6 + 5 adds. 36 = 6 × 6 lets you read the same book twice. 720 puts all 6 books in order.`],
    why: `2 spots: 6 × 5 = 30.` } },

{ title: '2. Remainders: what is left over',
  html: `<div class="ex"><b>What is the remainder when 50 is divided by 8?</b><br>
  Take out as many full 8s as you can: 8 × 6 = 48.<br>
  What is left: 50 − 48 = <b>2</b>. The remainder is <b>2</b>.<br>
  <b>All numbers with remainder 2:</b> start at 2 and keep adding 8 → 2, 10, 18, 26, 34, 42, 50, …</div>
  <div class="ex"><b>What is the remainder when 50 × 19 is divided by 8?</b><br>
  You don't need the big number. 50 leaves 2 and 19 leaves 3.<br>
  2 × 3 = <b>6</b> → the remainder is <b>6</b>. (Adding works the same way: 50 + 19 leaves 2 + 3 = 5.)</div>
  <div class="why"><b>⚠️ The usual mistake:</b> answering 6 (the number of groups) instead of 2 (what is left). If 8 or more are left, take out another 8.</div>`,
  check: { q: `What is the remainder when 45 is divided by 6?`,
    c: ['7', '3', '0', '5', '9'], a: 1,
    hint: `What is the biggest multiple of 6 that fits in 45? Then see what is left.`,
    steps: [`Multiples of 6: …, 36, 42, 48. The biggest one that fits in 45 is <b>42</b> = 6 × 7.`,
      `Left over: 45 − 42 = <b>3</b>.`,
      `<b>Traps:</b> 7 is the number of groups, not what is left. 9 = 45 − 36 is too big: another 6 still fits.`],
    why: `45 − 42 = 3.` } },

{ title: '3. Must be together (glue), or must NOT be together',
  html: `<div class="ex"><b>6 kids stand in a row. Two of them are Kim and Lee.</b><br>
  <b>Kim and Lee together:</b> glue them into one block → 5 things in a row: 5 × 4 × 3 × 2 × 1 = 120.<br>
  Inside the block: Kim-Lee or Lee-Kim → × 2. Total 120 × 2 = <b>240</b>.<br>
  <b>NOT together:</b> all rows − together rows: 720 − 240 = <b>480</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> stopping at 120. You must also count the orders <b>inside</b> the block: × 2 when 2 things are glued, × 6 (that's 3 × 2 × 1) when 3 things are glued.</div>`,
  check: { q: `Two cats and two dogs, all different, sit in a row for a photo. The two cats must sit next to each other. How many rows are possible?`,
    c: ['6', '24', '12', '18', '8'], a: 2,
    hint: `Glue the two cats into one block. How many things are in the row now? Then count the orders inside the block.`,
    steps: [`Glue the cats → the row has 3 things: [cats], dog, dog.`,
      `Arrange 3 things: 3 × 2 × 1 = <b>6</b>.`,
      `Inside the block the cats can swap → × 2: 6 × 2 = <b>12</b>.`,
      `<b>Traps:</b> 6 forgets the swap inside the block. 24 = 4 × 3 × 2 × 1 ignores the rule.`],
    why: `3 things in a row (6 ways) × 2 orders inside the block = 12.` } },

{ title: '4. The same remainder every time: LCM + remainder',
  html: `<div class="ex"><b>What is the smallest number greater than 3 that leaves remainder 3 when you divide it by 4, by 5 and by 6?</b><br>
  Take the 3 extra away. Now nothing is left over, so N − 3 is a multiple of 4, 5 <b>and</b> 6.<br>
  The smallest one is the LCM of 4, 5 and 6: <b>60</b>.<br>
  Put the 3 back: N = 60 + 3 = <b>63</b>.<br>
  Check: 63 = 4 × 15 + 3 = 5 × 12 + 3 = 6 × 10 + 3 ✓<br>
  <b>The next ones:</b> keep adding 60 → 123, 183, 243, …</div>
  <div class="why"><b>⚠️ The usual mistake:</b> answering 60. It leaves remainder 0, so put the 3 back. The other mistake is multiplying 4 × 5 × 6 = 120. Then you get 123, which works but isn't the smallest.</div>`,
  check: { q: `What is the smallest number greater than 1 that leaves remainder 1 when divided by 2 and when divided by 5?`,
    c: ['10', '11', '7', '21', '6'], a: 1,
    hint: `N − 1 is a multiple of 2 and of 5. What is the smallest one?`,
    steps: [`Take away the extra 1: N − 1 is a multiple of 2 and of 5.`,
      `The LCM of 2 and 5 is <b>10</b>.`,
      `Put the 1 back: 10 + 1 = <b>11</b>. Check: 11 = 2 × 5 + 1 ✓`,
      `<b>Traps:</b> 10 leaves remainder 0. 21 works, but it isn't the smallest. 6 leaves 1 when divided by 5, but 0 when divided by 2.`],
    why: `LCM + 1 = 10 + 1 = 11.` } },

{ title: '5. Repeated letters or digits: divide out the copies',
  html: `<div class="ex"><b>How many ways can you arrange the letters of COCOA?</b><br>
  Pretend all 5 letters are different: 5 × 4 × 3 × 2 × 1 = 120.<br>
  The 2 C's can swap and nothing changes → ÷ 2.<br>
  The 2 O's can swap and nothing changes → ÷ 2.<br>
  120 ÷ 2 ÷ 2 = <b>30</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> forgetting to divide, or dividing by the wrong number. For <b>3</b> copies, divide by 6 (3 × 2 × 1), not by 3, because 3 copies can swap in 6 ways. And if the digits make a <b>number</b>, 0 can't go first.</div>`,
  check: { q: `How many different 3-digit numbers can be made by using each of the digits 7, 7, 4 exactly once?`,
    c: ['6', '3', '2', '1', '9'], a: 1,
    hint: `Pretend the two 7s are different: 3 × 2 × 1. Then divide out the copies.`,
    steps: [`If all 3 digits were different: 3 × 2 × 1 = <b>6</b>.`,
      `The two 7s can swap and nothing changes → 6 ÷ 2 = <b>3</b>.`,
      `List to check: 477, 747, 774 ✓`,
      `<b>Trap:</b> 6 counts every number twice.`],
    why: `6 ÷ 2 = 3: the numbers 477, 747, 774.` } },

{ title: '6. "One short" remainders, and counting them',
  html: `<div class="ex"><b>N leaves remainder 3 when divided by 4 and remainder 5 when divided by 6. What can N be?</b><br>
  The remainders are different, so look at what is <b>missing</b>:<br>
  4 − 3 = 1 and 6 − 5 = 1. N is <b>1 short</b> both times.<br>
  So N + 1 is a multiple of 4 and of 6 → a multiple of the LCM, <b>12</b>.<br>
  N + 1 = 12, 24, 36, 48, 60, …<br>
  N = <b>11</b>, 23, 35, 47, 59, …<br>
  <b>How many are less than 60?</b> Count the list: <b>5</b>.</div>
  <div class="why"><b>⚠️ The usual mistake:</b> answering 12. That is N + 1, so take the 1 away again. If N were 2 short every time, you would use N + 2 and take away 2.</div>`,
  check: { q: `What is the smallest positive number that leaves remainder 1 when divided by 2 and remainder 4 when divided by 5?`,
    c: ['10', '11', '9', '19', '4'], a: 2,
    hint: `How much is missing each time? 2 − 1 = 1 and 5 − 4 = 1. So N + 1 is a multiple of 2 and of 5.`,
    steps: [`N is 1 short both times: 2 − 1 = 1 and 5 − 4 = 1.`,
      `N + 1 is a multiple of 2 and of 5. The smallest is the LCM, <b>10</b>.`,
      `N = 10 − 1 = <b>9</b>. Check: 9 = 2 × 4 + 1 and 9 = 5 + 4 ✓`,
      `<b>Traps:</b> 10 is N + 1. 11 adds 1 instead of taking it away. 19 works, but it isn't the smallest.`],
    why: `N + 1 = 10, so N = 9.` } }
];

const LP = [
// ---------- card 1: orders and filling some spots ----------
// like cp-arrangements #19 (three jobs), easier
{ lp:0, t:'CP', skill:'CP.perm', q:`A band needs one singer and one drummer. They must be two different kids, chosen from 7 kids. How many ways can the two jobs be given out?`,
  c:['13','42','49','21','14'], a:1,
  h:[`Draw 2 blanks: singer, drummer. Fill them one after the other.`, `Singer: 7 choices. The drummer must be a different kid, so how many are left?`],
  steps:[`Singer: <b>7</b> choices.`, `Drummer: a different kid → <b>6</b> left.`, `2 spots → 2 numbers: 7 × 6 = <b>42</b>.`, `<b>Traps:</b> 13 = 7 + 6 adds. 49 = 7 × 7 lets one kid do both jobs. 21 forgets that swapping the two jobs is a new way.`] },

// like cp-arrangements #19 (Sam must get one of the jobs): a job with a rule
{ lp:0, t:'CP', skill:'CP.perm', q:`A team of 6 players chooses a captain, a goalie and a scorekeeper: three different players. Zoe is on the team, and she can have any job <b>except</b> captain (or no job). How many ways can the three jobs be given out?`,
  c:['120','60','80','20','100'], a:4,
  h:[`The captain spot has a rule, so fill it first.`, `Captain: anyone but Zoe → 5 choices. Goalie: now Zoe is allowed again. How many players are left?`],
  steps:[`Captain first (the picky spot): anyone but Zoe → <b>5</b>.`, `Goalie: 6 players, 1 has a job already → <b>5</b> left (Zoe is allowed here).`, `Scorekeeper: <b>4</b> left.`, `5 × 5 × 4 = <b>100</b>.`, `<b>Traps:</b> 120 = 6 × 5 × 4 lets Zoe be captain. 60 = 5 × 4 × 3 leaves Zoe out of every job. 20 = 5 × 4 counts only the ways where Zoe IS captain.`] },

// like real 1990 #12 (numbers in order)
{ lp:0, t:'CP', skill:'CP.perm', q:`Each of the digits 1, 3, 6, 8 is used exactly once to make a 4-digit number. All of these numbers are listed from smallest to largest. Which number is 15th in the list?`,
  c:['6183','6138','6381','6318','3861'], a:3,
  h:[`Count in groups. How many of the numbers start with 1?`, `Start with 1: 3 × 2 × 1 = 6 numbers. Start with 3: 6 more. So numbers 1 to 12 start with 1 or 3.`],
  steps:[`Fix the first digit. The other 3 digits can go in 3 × 2 × 1 = <b>6</b> orders.`, `Start with 1: numbers 1 to 6. Start with 3: numbers 7 to 12.`, `Start with 6: number 13 is 6138, number 14 is 6183, number 15 is <b>6318</b>.`, `<b>Traps:</b> 3861 is number 12, the last one that starts with 3. 6138 and 6183 stop one or two numbers too early.`] },

// like cp-arrangements #21 (even numbers above 4000): two picky spots that share digits
{ lp:0, t:'CP', skill:'CP.case', q:`How many <b>odd</b> 3-digit numbers greater than 500 can be made from the digits 2, 3, 5, 6, 7 if no digit is used twice?`,
  c:['21','27','36','18','12'], a:0,
  h:[`Two picky spots: hundreds (5, 6 or 7) and ones (3, 5 or 7). They share the 5 and the 7, so split into cases by the hundreds digit.`, `Hundreds 6: ones can be 3, 5 or 7 → 3, and the tens has 3 digits left → 9. Now do hundreds 5 or 7.`],
  steps:[`<b>Case 1, hundreds 6:</b> ones 3, 5 or 7 → 3. Tens: 3 digits left. 3 × 3 = <b>9</b>.`, `<b>Case 2, hundreds 5 or 7</b> (2 choices): that digit is used up, so ones has only 2 choices. Tens: 3 left. 2 × 2 × 3 = <b>12</b>.`, `Add the cases: 9 + 12 = <b>21</b>.`, `<b>Traps:</b> 27 = 3 × 3 × 3 uses the 5 or the 7 twice. 36 = 3 × 4 × 3 forgets the word "odd". 12 forgets the numbers that start with 6.`] },

{ lp:0, realPr:'1990-12', skill:'CP.perm' },

// ---------- card 2: remainders ----------
// like the 2026-12-03 remainders lesson (what is left), first step for real 2016 #5
{ lp:1, t:'NT', skill:'NT.remainders', q:`A baker has 75 rolls and puts them into bags of 8. She fills as many bags as she can. How many rolls are left over?`,
  c:['9','5','3','8','0'], a:2,
  h:[`Take out as many full 8s as you can. What is the biggest multiple of 8 that fits in 75?`, `8 × 9 = 72. How much is left?`],
  steps:[`The biggest multiple of 8 that fits in 75: 8 × 9 = <b>72</b>. (8 × 10 = 80 is too big.)`, `Left over: 75 − 72 = <b>3</b>.`, `<b>Traps:</b> 9 is the number of full bags. 5 is how many more rolls she needs for another bag (80 − 75). 8 can't be left over, because 8 rolls make another full bag.`] },

// like nt-intro #6 (2 × 3 × 5 × 7 × 11 + 1 divided by 11)
{ lp:1, t:'NT', skill:'NT.remainders', q:`Let N = 2 × 3 × 5 × 7 + 4. What is the remainder when N is divided by 7?`,
  c:['0','1','3','4','5'], a:3,
  h:[`Don't multiply it all out. Look at 2 × 3 × 5 × 7: does 7 divide it?`, `7 divides 2 × 3 × 5 × 7 exactly, so that part leaves nothing. What is left?`],
  steps:[`2 × 3 × 5 × 7 has a 7 in it, so it is a multiple of 7. It leaves <b>0</b>.`, `Only the + 4 is left over → remainder <b>4</b>.`, `Check: N = 210 + 4 = 214, and 7 × 30 = 210, 214 − 210 = 4 ✓`, `<b>Trap:</b> 0 forgets the + 4. Seeing a 7 in the product only tells you about the product, not about N.`] },

// like the 2026-12-03 remainders lesson (37 × 59 divided by 5): multiply the remainders
{ lp:1, t:'NT', skill:'NT.remainders', q:`What is the remainder when 31 × 52 is divided by 9?`,
  c:['2','1','4','7','0'], a:1,
  h:[`Find each number's remainder first. What does 31 leave when divided by 9? What does 52 leave?`, `31 = 27 + 4 and 52 = 45 + 7. Multiply the remainders, 4 × 7, and divide by 9 again.`],
  steps:[`31 = 27 + 4 → leaves <b>4</b>. 52 = 45 + 7 → leaves <b>7</b>.`, `Multiply the remainders: 4 × 7 = 28.`, `28 is bigger than 9, so divide again: 28 = 27 + 1 → remainder <b>1</b>.`, `Check: 31 × 52 = 1612 = 9 × 179 + 1 ✓`, `<b>Traps:</b> 2 comes from adding 4 + 7 = 11 instead of multiplying. 4 and 7 are the remainders of the two numbers by themselves.`] },

// like real 2016 #5 (two clues, then a third remainder)
{ lp:1, t:'NT', skill:'NT.remainders', q:`A box holds between 10 and 99 stickers. If you make piles of 11, there are 6 left over. If you make piles of 8, there are 5 left over. How many are left over if you make piles of 7?`,
  c:['8','2','6','3','5'], a:4,
  h:[`Use the bigger pile first, because its list is shorter: start at 6 and keep adding 11.`, `17, 28, 39, 50, 61, 72, … Which one leaves 5 when divided by 8?`],
  steps:[`Piles of 11 with 6 left: 17, 28, 39, 50, 61, 72, 83, 94.`, `What does each one leave when divided by 8? 17 → 1, 28 → 4, 39 → 7, 50 → 2, <b>61 → 5 ✓</b>, 72 → 0, 83 → 3, 94 → 6.`, `So there are <b>61</b> stickers.`, `Piles of 7: 7 × 8 = 56, and 61 − 56 = <b>5</b> left over.`, `<b>Traps:</b> 8 is the number of piles, not what is left. 2 is how many more you need for another pile.`] },

{ lp:1, realPr:'2016-5', skill:'NT.remainders' },

// ---------- card 3: together / not together ----------
// like cp-arrangements #8 (two math books together)
{ lp:2, t:'CP', skill:'CP.perm', q:`Five different toy cars are put in a row. The red car and the blue car must be next to each other. How many rows are possible?`,
  c:['48','24','120','12','72'], a:0,
  h:[`Glue red and blue into one block. How many things are in the row now?`, `4 things: 4 × 3 × 2 × 1 = 24. Now count the orders inside the block.`],
  steps:[`Glue red and blue → 4 things in the row.`, `Arrange 4 things: 4 × 3 × 2 × 1 = <b>24</b>.`, `Inside the block: red-blue or blue-red → × 2. 24 × 2 = <b>48</b>.`, `<b>Traps:</b> 24 forgets the inside of the block. 120 ignores the rule. 72 counts the rows where they are NOT together.`] },

// like cp-arrangements #9 (A, B and C all together)
{ lp:2, t:'CP', skill:'CP.perm', q:`A playlist has 7 different songs. Three of them are slow songs, and the 3 slow songs must play one right after another (in any order). How many different orders can the playlist have?`,
  c:['120','240','720','5040','360'], a:2,
  h:[`Glue the 3 slow songs into one block. Count the things: 1 block + 4 other songs.`, `5 things: 5 × 4 × 3 × 2 × 1 = 120. Inside the block, 3 songs can go in 3 × 2 × 1 orders.`],
  steps:[`Glue the 3 slow songs → 1 block + 4 songs = <b>5</b> things.`, `Arrange 5 things: 5 × 4 × 3 × 2 × 1 = <b>120</b>.`, `Inside the block: 3 songs → 3 × 2 × 1 = <b>6</b> orders.`, `120 × 6 = <b>720</b>.`, `<b>Traps:</b> 120 forgets the inside. 240 uses × 2, but that is only for 2 glued things. 360 uses × 3, but 3 songs have 6 orders. 5040 ignores the rule.`] },

// like cp-arrangements #15 (two groups, each together)
{ lp:2, t:'CP', skill:'CP.perm', q:`Two red mugs and four blue mugs, all different, stand in a row on a shelf. The red mugs must all be next to each other, and the blue mugs must all be next to each other. How many rows are possible?`,
  c:['48','24','720','192','96'], a:4,
  h:[`Make two blocks: [red] and [blue]. Which block comes first?`, `2 orders for the blocks. Inside red: 2 orders. Inside blue: 4 × 3 × 2 × 1 = 24 orders. Multiply.`],
  steps:[`Two blocks: red first or blue first → <b>2</b> ways.`, `Inside the red block: 2 × 1 = <b>2</b>. Inside the blue block: 4 × 3 × 2 × 1 = <b>24</b>.`, `Blocks AND inside red AND inside blue: 2 × 2 × 24 = <b>96</b>.`, `<b>Traps:</b> 48 forgets that either color can come first. 24 counts only the inside of the blue block. 720 ignores the rules.`] },

// like cp-arrangements #16 (C first, A and B not together) and #20 (someone at an end)
{ lp:2, t:'CP', skill:'CP.perm', q:`Grandma and her 5 grandkids stand in a row for a photo. Grandma must stand at one of the two ends. Two of the grandkids, Mia and Noa, must NOT stand next to each other. How many rows are possible?`,
  c:['72','192','96','144','240'], a:3,
  h:[`Place Grandma first: left end or right end. Then the 5 kids fill 5 spots in a row.`, `For the 5 kids: all rows (120) − rows with Mia and Noa together. Together: 4 things → 24, × 2 inside = 48.`],
  steps:[`<b>Grandma first:</b> left end or right end → <b>2</b> ways.`, `<b>All rows of the 5 kids:</b> 5 × 4 × 3 × 2 × 1 = 120.`, `<b>Mia and Noa together:</b> glue them → 4 things → 24, × 2 inside = 48.`, `<b>Not together:</b> 120 − 48 = <b>72</b>.`, `Grandma AND the kids: 2 × 72 = <b>144</b>.`, `<b>Traps:</b> 72 puts Grandma at only one end. 192 = 2 × (120 − 24) forgets the inside of the block. 96 counts the rows where they ARE together.`] },

{ lp:2, realPr:'2008-14', skill:'CP.perm' },

// ---------- card 4: same remainder every time ----------
// like real 2012 #15, two divisors (also boss1: remainder 1 for 3, 4, 5)
{ lp:3, t:'NT', skill:'NT.remainders', q:`What is the smallest number greater than 2 that leaves remainder 2 when divided by 5 and when divided by 7?`,
  c:['35','37','12','72','33'], a:1,
  h:[`Take the 2 extra away: N − 2 is a multiple of 5 and of 7.`, `The LCM of 5 and 7 is 35. Now put the 2 back.`],
  steps:[`N − 2 is a multiple of 5 and of 7.`, `The smallest is the LCM: <b>35</b>.`, `Put the 2 back: 35 + 2 = <b>37</b>.`, `Check: 37 = 5 × 7 + 2 = 7 × 5 + 2 ✓`, `<b>Traps:</b> 35 leaves remainder 0. 33 takes 2 away instead of adding it. 72 works, but it isn't the smallest.`] },

// like real 2012 #15, three divisors in a story
{ lp:3, t:'NT', skill:'NT.remainders', q:`Kai has more than 4 shells. When he puts them in groups of 6, there are 4 left over. In groups of 8, there are 4 left over. In groups of 9, there are 4 left over. What is the smallest number of shells he can have?`,
  c:['72','436','148','76','68'], a:3,
  h:[`Same remainder every time → LCM + remainder. Find the LCM of 6, 8 and 9.`, `6 = 2 × 3, 8 = 2³, 9 = 3² → LCM = 2³ × 3² = 72.`],
  steps:[`Take the 4 extra shells away: what is left is a multiple of 6, 8 and 9.`, `6 = 2 × 3, 8 = 2³, 9 = 3² → LCM = 8 × 9 = <b>72</b>.`, `Put the 4 back: 72 + 4 = <b>76</b>.`, `Check: 76 = 6 × 12 + 4 = 8 × 9 + 4 = 9 × 8 + 4 ✓`, `<b>Traps:</b> 72 forgets the 4. 436 uses 6 × 8 × 9 = 432 instead of the LCM. 68 = 72 − 4 goes the wrong way.`] },

// like real 2012 #15, "keep adding the LCM"
{ lp:3, t:'NT', skill:'NT.remainders', q:`What is the <b>largest</b> number less than 200 that leaves remainder 3 when divided by 8 and when divided by 10?`,
  c:['163','197','160','83','123'], a:0,
  h:[`N − 3 is a multiple of 8 and of 10. Find the LCM.`, `The LCM is 40. The numbers are 40 + 3, 80 + 3, 120 + 3, … How far can you go below 200?`],
  steps:[`N − 3 is a multiple of the LCM of 8 and 10, which is <b>40</b>.`, `Multiples of 40, plus 3: 43, 83, 123, 163, 203, …`, `203 is too big, so the largest is <b>163</b>.`, `Check: 163 = 8 × 20 + 3 = 10 × 16 + 3 ✓`, `<b>Traps:</b> 160 forgets the 3. 83 and 123 work, but they aren't the largest. 197 = 200 − 3 leaves 5 when divided by 8.`] },

// like real 2012 #15 + remainders lesson card 6 (how many such numbers)
{ lp:3, t:'NT', skill:'NT.remainders', q:`How many 3-digit numbers leave remainder 1 when divided by 4, by 6 and by 9?`,
  c:['24','27','25','4','28'], a:2,
  h:[`N − 1 is a multiple of the LCM of 4, 6 and 9. That LCM is not 216.`, `The LCM is 36. First 3-digit one: 36 × 3 + 1 = 109. Last: 36 × 27 + 1 = 973.`],
  steps:[`4 = 2², 6 = 2 × 3, 9 = 3² → LCM = <b>36</b>. So N = (a multiple of 36) + 1.`, `First with 3 digits: 36 × 2 + 1 = 73 is too small, 36 × <b>3</b> + 1 = 109 ✓`, `Last: 36 × <b>27</b> + 1 = 973 ✓ (36 × 28 + 1 = 1009 is too big).`, `Count 3 to 27: 27 − 3 + 1 = <b>25</b>.`, `<b>Traps:</b> 24 forgets the + 1. 27 counts 37 and 73, which have only 2 digits. 4 uses 4 × 6 × 9 = 216 instead of the LCM.`] },

{ lp:3, realPr:'2012-15', skill:'NT.remainders' },

// ---------- card 5: repeated letters or digits ----------
// like cp-arrangements #17 (TATTOO), easier: one repeated letter
{ lp:4, t:'CP', skill:'CP.perm', q:`How many different arrangements are there of the letters in the word SHEEP?`,
  c:['120','60','24','30','20'], a:1,
  h:[`Pretend all 5 letters are different: 5 × 4 × 3 × 2 × 1.`, `That is 120. Which letter repeats, and how many copies are there?`],
  steps:[`If all 5 letters were different: 5 × 4 × 3 × 2 × 1 = <b>120</b>.`, `The 2 E's can swap and nothing changes → ÷ 2.`, `120 ÷ 2 = <b>60</b>.`, `<b>Traps:</b> 120 forgets that the two E's look the same. 20 = 120 ÷ 6 would be right for 3 copies.`] },

// like cp-arrangements #17 (TATTOO): two repeated letters
{ lp:4, t:'CP', skill:'CP.perm', q:`How many different arrangements are there of the letters in the word TOMATO?`,
  c:['360','720','180','90','120'], a:2,
  h:[`6 letters: pretend they are all different → 6 × 5 × 4 × 3 × 2 × 1 = 720. Then count the copies.`, `There are 2 T's and 2 O's. Divide for the T's AND for the O's.`],
  steps:[`TOMATO has 6 letters: 2 T's, 2 O's, 1 M, 1 A.`, `If all were different: 6 × 5 × 4 × 3 × 2 × 1 = <b>720</b>.`, `The T's can swap → 720 ÷ 2 = 360. The O's can swap → 360 ÷ 2 = <b>180</b>.`, `<b>Traps:</b> 360 divides for only one of the two letters. 720 forgets to divide. 120 = 720 ÷ 6 is for 3 copies of one letter.`] },

// like cp-arrangements #18 (even numbers from 1, 1, 2, 2, 3)
{ lp:4, t:'CP', skill:'CP.perm', q:`Each of the digits 4, 4, 4, 7, 9 is used exactly once to make a 5-digit number. How many of these numbers are <b>odd</b>?`,
  c:['20','48','4','8','16'], a:3,
  h:[`Picky spot first: an odd number must end in 7 or 9.`, `Say it ends in 7. The other 4 spots get 4, 4, 4, 9. In how many ways?`],
  steps:[`The ones digit must be 7 or 9 → <b>2</b> choices.`, `The other 4 spots get 4, 4, 4 and the odd digit that is left.`, `As if all different: 4 × 3 × 2 × 1 = 24. Three 4s can swap in 6 ways → 24 ÷ 6 = <b>4</b>. (The odd digit goes in any of the 4 spots.)`, `2 × 4 = <b>8</b>.`, `<b>Traps:</b> 20 counts all the numbers, even the ones that end in 4. 16 divides by 3 instead of 6. 48 forgets to divide. 4 uses only one of the endings.`] },

// like real 2004 #2 (rearranging digits with zeros)
{ lp:4, t:'CP', skill:'CP.perm', q:`How many different 5-digit numbers can be made by using each of the digits 2, 0, 2, 7, 0 exactly once? (A number can't start with 0.)`,
  c:['30','12','120','24','18'], a:4,
  h:[`Count all the rows first (two 2s and two 0s repeat). Then take away the rows that start with 0.`, `All rows: 120 ÷ 2 ÷ 2 = 30. If 0 is first, the other spots get 2, 2, 7, 0.`],
  steps:[`<b>All rows:</b> 5 × 4 × 3 × 2 × 1 = 120. Two 2s → ÷ 2, two 0s → ÷ 2: <b>30</b>.`, `<b>Rows that start with 0:</b> the other 4 spots get 2, 2, 7, 0 → 24 ÷ 2 = <b>12</b>.`, `Take them away: 30 − 12 = <b>18</b>.`, `Check: starts with 7 → 2, 2, 0, 0 in 6 ways. Starts with 2 → 2, 7, 0, 0 in 12 ways. 6 + 12 = 18 ✓`, `<b>Traps:</b> 30 lets 0 go first. 12 counts exactly the rows that are not allowed.`] },

{ lp:4, realPr:'2004-2', skill:'CP.perm' },

// ---------- card 6: one short ----------
// like the 2026-12-03 remainders lesson (remainders 2, 3, 4 for 3, 4, 5), two divisors
{ lp:5, t:'NT', skill:'NT.remainders', q:`What is the smallest positive number that leaves remainder 5 when divided by 6 and remainder 7 when divided by 8?`,
  c:['23','24','47','25','12'], a:0,
  h:[`Look at what is missing each time: 6 − 5 and 8 − 7.`, `N is 1 short both times, so N + 1 is a multiple of 6 and of 8. Find the LCM.`],
  steps:[`6 − 5 = 1 and 8 − 7 = 1 → N is <b>1 short</b> both times.`, `N + 1 is a multiple of 6 and of 8. The smallest is the LCM, <b>24</b>.`, `N = 24 − 1 = <b>23</b>.`, `Check: 23 = 6 × 3 + 5 = 8 × 2 + 7 ✓`, `<b>Traps:</b> 24 is N + 1. 25 adds 1 instead of taking it away. 12 = 5 + 7 just adds the remainders.`] },

// like the 2026-12-03 remainders lesson (one short of 3, 4 and 5), three divisors in a story
{ lp:5, t:'NT', skill:'NT.remainders', q:`You have some trading cards. In piles of 4, there are 3 left over. In piles of 6, there are 5 left over. In piles of 9, there are 8 left over. What is the smallest number of cards you can have?`,
  c:['36','71','35','37','215'], a:2,
  h:[`What if you had 1 more card? Then every pile size would work out with nothing left over.`, `N + 1 is a multiple of 4, 6 and 9. Their LCM is 36.`],
  steps:[`4 − 3 = 1, 6 − 5 = 1, 9 − 8 = 1 → you are always <b>1 card short</b>.`, `With 1 more card, the number is a multiple of 4, 6 and 9. LCM = 2² × 3² = <b>36</b>.`, `N = 36 − 1 = <b>35</b>.`, `Check: 35 = 4 × 8 + 3 = 6 × 5 + 5 = 9 × 3 + 8 ✓`, `<b>Traps:</b> 36 is N + 1. 215 uses 4 × 6 × 9 = 216 instead of the LCM. 71 works, but it isn't the smallest.`] },

// like real 2018 #21, "2 short" instead of 1 short
{ lp:5, t:'NT', skill:'NT.remainders', q:`What is the <b>largest</b> two-digit number that leaves remainder 3 when divided by 5 and remainder 4 when divided by 6?`,
  c:['88','98','90','28','58'], a:0,
  h:[`What is missing each time? 5 − 3 = 2 and 6 − 4 = 2.`, `N + 2 is a multiple of 5 and of 6, so a multiple of 30. List them: 30, 60, 90, 120. Take away 2 from each.`],
  steps:[`5 − 3 = 2 and 6 − 4 = 2 → N is <b>2 short</b> both times.`, `N + 2 is a multiple of the LCM of 5 and 6, which is <b>30</b>: 30, 60, 90, 120, …`, `N = 28, 58, 88, 118, … The largest with two digits is <b>88</b>.`, `Check: 88 = 5 × 17 + 3 = 6 × 14 + 4 ✓`, `<b>Traps:</b> 90 is N + 2. 98 leaves 3 when divided by 5, but it leaves 2 when divided by 6. 28 and 58 work, but they aren't the largest.`] },

// like real 2018 #21 (how many 3-digit numbers with three remainder clues)
{ lp:5, t:'NT', skill:'NT.remainders', q:`How many 3-digit numbers leave remainder 5 when divided by 8, remainder 7 when divided by 10, and remainder 12 when divided by 15?`,
  c:['7','8','9','4','0'], a:1,
  h:[`Find what is missing each time: 8 − 5, 10 − 7 and 15 − 12.`, `N + 3 is a multiple of 8, 10 and 15. Their LCM is 120. List the multiples of 120, then take away 3 from each.`],
  steps:[`8 − 5 = 3, 10 − 7 = 3, 15 − 12 = 3 → N is <b>3 short</b> every time.`, `N + 3 is a multiple of the LCM of 8, 10 and 15. LCM = 2³ × 3 × 5 = <b>120</b>.`, `First: 120 − 3 = 117 (3 digits ✓). Last: 120 × 8 − 3 = 957 ✓. The next one, 120 × 9 − 3 = 1077, is too big.`, `One number for each multiple 120 × 1 to 120 × 8 → <b>8</b> numbers.`, `<b>Traps:</b> 7 forgets one end of the list. 9 counts 1077. 0 comes from using 8 × 10 × 15 = 1200 instead of the LCM.`] },

{ lp:5, realPr:'2018-21', skill:'NT.remainders', key:'E' }
];
LP.forEach(p => { p.ref = p.lp; });                       // each practice problem's "📘 Review the lesson card" button
const Q = LP;

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'How do you count ways to fill spots in order?', model: 'Draw one blank for each spot. Multiply the choices, one fewer each time, and stop when the blanks are full.' },
 { q: 'What is a remainder, and how big can it be?', model: 'It is what is left after you take out as many full groups as you can. It is always smaller than the number you divide by.' },
 { q: 'How do you count rows where two things are together, or not together?', model: 'Together: glue them into one block, arrange the blocks, then multiply by the orders inside the block. Not together: all rows − together rows.' },
 { q: 'A number leaves the same remainder for several divisors. How do you find it?', model: 'Take the remainder away and you have a multiple of all the divisors. So the number is the LCM + the remainder, and the next ones come from adding the LCM again.' },
 { q: 'What do you do when letters or digits repeat?', model: 'Count as if they were all different, then divide by the swaps of each repeated letter: ÷ 2 for 2 copies, ÷ 6 for 3 copies.' },
 { q: 'The remainders are different, but the number is short by the same amount each time. What do you do?', model: 'Add the missing amount and you get a multiple of the LCM. So the number is a multiple of the LCM − the missing amount.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });
// ⚡ One-line rule at the top of each card, and how to change it for different questions.
const QUICK = [
 { rule: `Fill the spots in order, one fewer choice each time. Stop when the spots run out.`, vary: [`All n things in a row → n × (n − 1) × … × 1`, `Only 3 spots → multiply only 3 numbers`, `"Which number is tenth in the list?" → count how many start with each first digit`] },
 { rule: `Remainder = what is left after you take out as many full groups as you can.`, vary: [`Remainder 3 when divided by 10 → 3, 13, 23, … (keep adding 10)`, `Adding or multiplying big numbers → use their remainders instead`, `Two clues → list the numbers for one clue, then test the other`] },
 { rule: `Together: glue into one block, then (arrange the blocks) × (arrange inside). Not together: all − together.`, vary: [`2 glued → × 2 inside`, `3 glued → × 6 inside`, `Someone has a fixed spot → place that one first`] },
 { rule: `Same remainder every time → N = LCM + that remainder.`, vary: [`The next ones → keep adding the LCM`, `Largest one below a limit → biggest multiple of the LCM that fits, then add the remainder`, `Check → divide your answer by each number`] },
 { rule: `Arrange as if all different, then divide by the swaps of each repeated letter.`, vary: [`2 copies → ÷ 2`, `3 copies → ÷ 6, not ÷ 3`, `Digits with a 0 → take away the rows that start with 0`] },
 { rule: `Short by the same amount every time → N = (a multiple of the LCM) − that amount.`, vary: [`Missing amount = divisor − remainder`, `Short by 2 every time → N + 2 is a multiple of the LCM`, `How many? → count the multiples of the LCM that fit`] }
];
lessonCards.forEach((c, i) => { if (QUICK[i]) c.quick = QUICK[i]; });

registerSet({
  id: '2027-01-03-review-4', kind: 'practice', warmupFrom: '2027-01-02-review-3', limitMin: 40, color: '#b0457b',
  titleText: 'Review Day 4: Arrangements & Remainders', title: '🔁 Review Day 4: Arrangements &amp; Remainders',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Today you review putting things in order, plus remainders: what is left over when you divide. Every problem is like one that was tricky before, so read the ⚡ rule first, then try it.</p>`,
  lessonCards, topics: { CP: 'Counting & Probability', NT: 'Number Theory' }, questions: Q, interleave: true, realN: 0
});
})();
