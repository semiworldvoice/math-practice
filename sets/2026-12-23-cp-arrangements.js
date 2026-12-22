// Daily set. Counting & Probability restart, Day 3: arrangements (order matters). Interleaved format (see CLAUDE.md):
// each card's check has a hint + step-by-step solution; questions with lp = k are the practice problems shown right after card k;
// the rest are the 8 harder problems (AMC #8–14 level, his C&P level is about #9); the engine adds 8 real AMC.
// Written 2026-12-21 to replace the old 2026-12-08-arrangements lesson (5/16, hint on almost every problem): simpler words,
// full lists for small cases, one idea per card. Builds on Day 2 ("AND means multiply", "fill the pickiest spot first").
(function () {
const TOPIC = { CP: 'Counting & Probability' };

const lessonCards = [
{ title: '🗺 Big picture: arranging = putting things in order',
  html: `<p><b>Arranging</b> means putting things in <b>order</b>: kids in a line, runners on a podium, letters in a code.</p>
  <p>Order matters when <b>swapping two things gives something new</b>. "Ann gold, Ben silver" is not the same result as "Ben gold, Ann silver".</p>
  <div class="ex"><b>Example:</b> Ann, Ben and Cal race. How many ways can the <b>gold</b> and <b>silver</b> medals go?<br>
  Gold = Ann: silver is Ben or Cal → AB, AC<br>
  Gold = Ben: silver is Ann or Cal → BA, BC<br>
  Gold = Cal: silver is Ann or Ben → CA, CB<br>
  That's <b>6</b> results. Count them with the AND rule: gold (<b>3</b> choices) AND silver (<b>2</b> choices left) → 3 × 2 = <b>6</b> ✓</div>
  <p class="big">Arranging = fill spot 1 AND spot 2 AND spot 3 … → multiply the choices.</p>
  <div class="why"><b>Why does silver have only 2 choices?</b> The gold winner can't also win silver. Each spot uses up one person, so the next spot has one fewer choice.</div>
  <div class="amc"><b>🧭 Ask first:</b> "If I swap two of them, is it a different answer?" Yes → order matters → you are arranging. Every card today uses this AND rule, plus one small fix.</div>`,
  check: { q: `Lily has 4 different flags. She hangs one flag at the top of a pole and a different flag under it. How many different ways can she do this?`,
    c: ['7', '12', '16', '24', '6'], a: 1,
    hint: `Two spots: top AND bottom. How many flags can go on top? After that, how many are left for the bottom?`,
    steps: [`Two spots, in order: <b>top</b> and <b>bottom</b>. Swapping the flags gives a different pole, so order matters.`,
      `Top: any of the <b>4</b> flags.`,
      `Bottom: a <b>different</b> flag, so only <b>3</b> are left.`,
      `Top AND bottom → multiply: 4 × 3 = <b>12</b>.`,
      `<b>Trap:</b> 4 + 3 = 7 adds. "AND" means multiply. (16 = 4 × 4 would let the same flag be used twice.)`],
    why: `Top: 4 choices. Bottom: 3 left. 4 × 3 = 12.` } },

{ title: '1. Everything in a row: n! ("n factorial")',
  html: `<p>How many ways can you put <b>A, B, C</b> in a row? Here is the full list, grouped by the first letter:</p>
  <p class="big">A first: ABC, ACB &nbsp;·&nbsp; B first: BAC, BCA &nbsp;·&nbsp; C first: CAB, CBA</p>
  <div class="ex">Count it with the AND rule:<br>
  Spot 1: <b>3</b> choices (A, B or C).<br>
  Spot 2: <b>2</b> choices (the letters not used yet).<br>
  Spot 3: <b>1</b> choice (the last letter).<br>
  3 × 2 × 1 = <b>6</b> ✓ (the list has 6)</div>
  <p class="big">n different things in a row: n × (n − 1) × … × 2 × 1 = n!</p>
  <div class="ex"><b>4 kids in a line for a photo:</b> 4 × 3 × 2 × 1 = <b>24</b>.<br>
  Good to know: 2! = 2, 3! = 6, 4! = 24, 5! = 120, 6! = 720.</div>
  <div class="why"><b>Why it goes down by 1 each spot:</b> each thing can be used only once. Every spot you fill uses one up.</div>
  <div class="amc"><b>⚠️ Multiply, don't add:</b> 3 + 2 + 1 = 6 only by luck. For 4 kids, 4 + 3 + 2 + 1 = 10, but the real answer is 24.</div>`,
  check: { q: `In how many different orders can 5 friends line up at a water fountain?`,
    c: ['15', '25', '60', '3125', '120'], a: 4,
    hint: `Spot 1 (the front of the line): 5 choices. Spot 2: how many friends are left? Keep going down to 1.`,
    steps: [`Fill the line one spot after another.`,
      `Front: <b>5</b> choices. Next: <b>4</b> left. Then <b>3</b>, then <b>2</b>, then <b>1</b>.`,
      `Multiply (spot 1 AND spot 2 AND …): 5 × 4 × 3 × 2 × 1 = 5! = <b>120</b>.`,
      `<b>Trap:</b> 5 + 4 + 3 + 2 + 1 = 15 adds instead of multiplying. 60 stops one spot too early.`],
    why: `5 × 4 × 3 × 2 × 1 = 5! = 120.` } },

{ title: '2. Filling only some spots: count down, stop when the spots run out',
  html: `<p>Sometimes there are <b>more things than spots</b>. Example: 4 kids (A, B, C, D) race, but there are only <b>gold</b> and <b>silver</b> medals.</p>
  <div class="ex">All the (gold, silver) results:<br>
  AB, AC, AD &nbsp;·&nbsp; BA, BC, BD &nbsp;·&nbsp; CA, CB, CD &nbsp;·&nbsp; DA, DB, DC → <b>12</b><br>
  AND rule: gold <b>4</b> choices, silver <b>3</b> left → 4 × 3 = <b>12</b> ✓</div>
  <p class="big">k spots from n things: n × (n − 1) × (n − 2) × … → stop after k numbers</p>
  <div class="ex"><b>Gold, silver, bronze among 6 runners:</b> 3 spots, so 3 numbers: 6 × 5 × 4 = <b>120</b>.<br>
  <b>President and vice-president from 10 students:</b> 2 spots: 10 × 9 = <b>90</b>.</div>
  <div class="why"><b>Why stop?</b> Once every spot is filled, you are done. The kids without a medal don't get a place, so they don't need an order.</div>
  <div class="amc"><b>🧭 Check:</b> the number of factors you multiply = the number of spots.</div>`,
  check: { q: `A club with 7 members picks a president, a vice-president and a secretary. They must be three different people. How many ways can this be done?`,
    c: ['18', '35', '210', '343', '5040'], a: 2,
    hint: `Three different jobs = three spots, and order matters (swapping two people changes who has which job). President: 7 choices. Then?`,
    steps: [`There are <b>3 spots</b> (president, vice-president, secretary) and 7 people.`,
      `President: <b>7</b> choices. Vice-president: <b>6</b> left. Secretary: <b>5</b> left.`,
      `3 spots → 3 numbers: 7 × 6 × 5 = <b>210</b>.`,
      `<b>Traps:</b> 7 + 6 + 5 = 18 adds. 5040 = 7! fills 7 spots, but there are only 3 jobs. 343 = 7 × 7 × 7 lets one person hold two jobs.`],
    why: `3 jobs: 7 × 6 × 5 = 210.` } },

{ title: '3. A picky spot? Fill it FIRST',
  html: `<p>Sometimes one spot has a rule: "Ann must stand at an end" or "the number must be even". Fill that <b>picky spot first</b>, then fill the others.</p>
  <div class="ex"><b>A, B, C, D in a row, and A must be at one of the two ends.</b><br>
  A at the left end: ABCD, ABDC, ACBD, ACDB, ADBC, ADCB → 6<br>
  A at the right end: BCDA, BDCA, CBDA, CDBA, DBCA, DCBA → 6<br>
  Total <b>12</b>.<br>
  AND rule: A's spot first: <b>2</b> choices (left end or right end). Then B, C, D fill the other 3 spots: 3 × 2 × 1 = <b>6</b>. 2 × 6 = <b>12</b> ✓</div>
  <div class="ex"><b>Even 3-digit numbers using 1, 2, 3, 4 (no digit twice).</b><br>
  Picky spot = the <b>ones digit</b>: it must be 2 or 4 → <b>2</b> choices.<br>
  Then the hundreds digit: <b>3</b> digits left. Tens digit: <b>2</b> left. 2 × 3 × 2 = <b>12</b>.<br>
  The list: 132, 142, 312, 342, 412, 432 (end in 2) and 124, 134, 214, 234, 314, 324 (end in 4) → 12 ✓</div>
  <div class="why"><b>Why first?</b> If you fill the easy spots first, you can't tell how many choices are left for the picky spot (did you already use up the 2 and the 4?). Picky first, and every later spot just takes "whatever is left".</div>`,
  check: { q: `How many odd 3-digit numbers can be made from the digits 1, 2, 3, 4, 5 if no digit is used twice?`,
    c: ['36', '24', '60', '12', '48'], a: 0,
    hint: `The picky spot is the ones digit: an odd number must end in 1, 3 or 5. Fill it first.`,
    steps: [`Picky spot first: the <b>ones digit</b> must be odd: 1, 3 or 5 → <b>3</b> choices.`,
      `Hundreds digit: any of the <b>4</b> digits not used yet.`,
      `Tens digit: <b>3</b> digits left.`,
      `Multiply: 3 × 4 × 3 = <b>36</b>.`,
      `<b>Traps:</b> 60 = 5 × 4 × 3 ignores the "odd" rule. 24 counts the even numbers (2 choices for the ones digit) instead.`],
    why: `Ones digit odd: 3 choices. Then 4 and 3 for the other digits. 3 × 4 × 3 = 36.` } },

{ title: '4. "Must be together": glue them into one block',
  html: `<p>A, B, C in a row, and A and B must be <b>next to each other</b>. Look at the full list of 6 and circle the good ones:</p>
  <p class="big">✅ ABC &nbsp; ❌ ACB &nbsp; ✅ BAC &nbsp; ❌ BCA &nbsp; ✅ CAB &nbsp; ✅ CBA → 4 good</p>
  <div class="ex"><b>The glue trick:</b> tape A and B together into one block [AB].<br>
  Step 1: now there are only <b>2</b> things to arrange: [AB] and C → 2! = <b>2</b> ways ([AB] C or C [AB]).<br>
  Step 2: inside the block, A and B can be <b>AB or BA</b> → <b>2</b> ways.<br>
  Step 1 AND step 2: 2 × 2 = <b>4</b> ✓</div>
  <p class="big">Together = (arrange the blocks and the others) × (arrange the inside of the block)</p>
  <div class="ex"><b>A, B, C, D in a row, A and B together:</b> things to arrange: [AB], C, D → 3! = 6. Inside: 2. Total 6 × 2 = <b>12</b>.</div>
  <div class="why"><b>⚠️ The #1 mistake:</b> forgetting step 2. The block [AB] and the block [BA] make different rows. If 3 things are glued, the inside has 3! = 6 orders.</div>`,
  check: { q: `Six kids stand in a line for lunch. Two of them are twins, and the twins must stand next to each other. How many different lines are possible?`,
    c: ['120', '60', '480', '720', '240'], a: 4,
    hint: `Glue the twins into one block. How many "things" are in the line now? Don't forget the inside of the block.`,
    steps: [`Glue the twins into one block. Now the line has <b>5</b> things: the block + the 4 other kids.`,
      `Arrange 5 things: 5! = 5 × 4 × 3 × 2 × 1 = <b>120</b>.`,
      `Inside the block: twin 1 first or twin 2 first → <b>2</b> ways.`,
      `Multiply: 120 × 2 = <b>240</b>.`,
      `<b>Trap:</b> 120 forgets the 2 orders inside the block.`],
    why: `Block + 4 kids = 5 things → 5! = 120, and 2 orders inside → 240.` } },

{ title: '5. "Must NOT be together": all rows minus the together rows',
  html: `<p>Every row either has A and B <b>together</b>, or <b>not together</b>. Never both. So:</p>
  <p class="big">not together = all − together</p>
  <div class="ex"><b>A, B, C:</b> all = 3! = 6. Together = 4 (from the last card). Not together = 6 − 4 = <b>2</b>.<br>
  Check the list: the only rows with A and B apart are <b>ACB</b> and <b>BCA</b> → 2 ✓</div>
  <div class="ex"><b>A, B, C, D, with A and B NOT next to each other:</b><br>
  All rows: 4! = <b>24</b>.<br>
  Together: [AB], C, D → 3! × 2 = <b>12</b>.<br>
  Not together: 24 − 12 = <b>12</b>.</div>
  <div class="why"><b>Why not count "apart" directly?</b> You'd have to list where A could be and where B is allowed for each spot. That's messy. "Together" is easy with the glue trick, so count that and subtract.</div>
  <div class="amc"><b>🧭 Signal words:</b> "not next to", "never together", "not adjacent" → all − together.</div>`,
  check: { q: `Five kids stand in a row. Sam and Tia do NOT want to stand next to each other. How many rows are possible?`,
    c: ['24', '96', '48', '72', '120'], a: 3,
    hint: `First count ALL rows of 5 kids. Then count the rows where Sam and Tia ARE together (glue them). Subtract.`,
    steps: [`All rows: 5! = <b>120</b>.`,
      `Together: glue [Sam Tia] → 4 things → 4! = 24. Inside: 2 orders. 24 × 2 = <b>48</b>.`,
      `Not together: 120 − 48 = <b>72</b>.`,
      `<b>Traps:</b> 96 = 120 − 24 forgets the 2 orders inside the block. 48 is the "together" count, the opposite of what was asked.`],
    why: `All 120 − together 48 = 72.` } },

{ title: '6. Letters that repeat: divide out the copies',
  html: `<p>How many different "words" can you make from <b>A, A, B</b>? Pretend for a moment the two A's are different: A₁ and A₂. Then there are 3! = 6 rows:</p>
  <div class="ex">A₁A₂B and A₂A₁B → both look like <b>AAB</b><br>
  A₁BA₂ and A₂BA₁ → both look like <b>ABA</b><br>
  BA₁A₂ and BA₂A₁ → both look like <b>BAA</b><br>
  Every real word showed up <b>twice</b>, so: 6 ÷ 2 = <b>3</b> words ✓</div>
  <p class="big">Arrange as if all different (n!), then divide by (copies)! for each repeated letter</p>
  <div class="ex"><b>TOOT</b> (2 T's, 2 O's): 4! ÷ (2! × 2!) = 24 ÷ 4 = <b>6</b>.<br>
  The list: TTOO, TOTO, TOOT, OTTO, OTOT, OOTT → 6 ✓</div>
  <div class="why"><b>Why divide by 2! for 2 copies and 3! for 3 copies?</b> The copies can swap among themselves without changing the word. 2 copies can swap 2! = 2 ways. 3 copies can swap 3! = 6 ways. So each word was counted that many extra ways.</div>
  <div class="amc"><b>⚠️ Trap:</b> with 3 copies, divide by 3! = 6, not by 3.</div>`,
  check: { q: `How many different arrangements are there of the letters in the word DADDY?`,
    c: ['120', '60', '20', '40', '10'], a: 2,
    hint: `DADDY has 5 letters. Which letter repeats, and how many copies are there?`,
    steps: [`DADDY = D, A, D, D, Y → 5 letters, with <b>3 D's</b>.`,
      `If all 5 letters were different: 5! = <b>120</b>.`,
      `The 3 D's can swap among themselves in 3! = <b>6</b> ways without changing the word, so each word was counted 6 ways.`,
      `120 ÷ 6 = <b>20</b>.`,
      `<b>Traps:</b> 40 = 120 ÷ 3 divides by 3 instead of 3!. 120 forgets to divide.`],
    why: `5! ÷ 3! = 120 ÷ 6 = 20.` } }
];

// ✏️ practice right after each card (lp = the card's index). Same idea as the card, with hints and a full explanation.
const LP = [
{ lp:0, t:'CP', skill:'CP.perm', q:`Two different prizes, a book and a ball, are given to 2 of 5 kids. Each of those 2 kids gets one prize. How many ways can the prizes be given out?`,
  c:['9','10','25','20','120'], a:3,
  h:[`Two spots: "who gets the book" AND "who gets the ball".`, `Book: 5 choices. Ball: a different kid, so 4 choices.`],
  steps:[`Order matters: "Ann gets the book, Ben gets the ball" is different from "Ben gets the book, Ann gets the ball".`, `Book: <b>5</b> choices.`, `Ball: a different kid → <b>4</b> choices.`, `Book AND ball → 5 × 4 = <b>20</b>.`, `<b>Trap:</b> 5 + 4 = 9 adds. 25 = 5 × 5 would let one kid get both prizes.`] },

{ lp:1, t:'CP', skill:'CP.perm', q:`How many different 4-letter "words" (they don't have to be real words) can be made by using each of the letters M, A, T, H exactly once?`,
  c:['24','10','16','4','256'], a:0,
  h:[`Spot 1 has 4 choices. How many letters are left for spot 2?`, `4 × 3 × 2 × 1.`],
  steps:[`4 different letters in 4 spots → 4!.`, `Spot 1: <b>4</b>, spot 2: <b>3</b>, spot 3: <b>2</b>, spot 4: <b>1</b>.`, `4 × 3 × 2 × 1 = <b>24</b>.`, `<b>Trap:</b> 4 + 3 + 2 + 1 = 10 adds. 256 = 4 × 4 × 4 × 4 lets letters repeat.`] },

{ lp:1, t:'CP', skill:'CP.perm', q:`Six dogs walk across the stage at a dog show, one after another. In how many different orders can they walk?`,
  c:['21','360','720','36','120'], a:2,
  h:[`This is 6 different things in a row: 6!.`, `6 × 5 × 4 × 3 × 2 × 1. Multiply step by step: 6 × 5 = 30, × 4 = 120, …`],
  steps:[`6 different dogs in 6 spots → 6!.`, `6 × 5 = 30. 30 × 4 = 120. 120 × 3 = 360. 360 × 2 = 720. 720 × 1 = 720.`, `Answer: <b>720</b>.`, `<b>Traps:</b> 21 = 6 + 5 + 4 + 3 + 2 + 1 adds. 360 forgets the "× 2". 36 = 6 × 6.`] },

{ lp:2, t:'CP', skill:'CP.perm', q:`Eight horses run a race (no ties). How many different ways can 1st place and 2nd place turn out?`,
  c:['15','56','28','64','40320'], a:1,
  h:[`Only 2 spots: 1st AND 2nd. Count down from 8 and stop after 2 numbers.`, `1st: 8 choices. 2nd: 7 left.`],
  steps:[`2 spots (1st and 2nd), 8 horses.`, `1st: <b>8</b> choices. 2nd: <b>7</b> left.`, `2 spots → 2 numbers: 8 × 7 = <b>56</b>.`, `<b>Traps:</b> 8 + 7 = 15 adds. 40320 = 8! puts all 8 horses in order, but we only care about 2 places. 64 = 8 × 8 lets one horse take both places.`] },

{ lp:2, t:'CP', skill:'CP.perm', q:`A lock code uses 3 different digits chosen from 1 to 9, and the order of the digits matters. How many codes are possible?`,
  c:['24','84','729','3024','504'], a:4,
  h:[`3 spots, 9 digits, no repeats.`, `Count down from 9 and stop after 3 numbers: 9 × 8 × 7.`],
  steps:[`3 spots, 9 digits to choose from, no digit twice.`, `First digit: <b>9</b>. Second: <b>8</b>. Third: <b>7</b>.`, `9 × 8 × 7 = 72 × 7 = <b>504</b>.`, `<b>Traps:</b> 729 = 9 × 9 × 9 allows repeats. 3024 = 9 × 8 × 7 × 6 uses 4 numbers, but there are only 3 spots.`] },

{ lp:3, t:'CP', skill:'CP.perm', q:`Five kids line up for a photo. Zoe must stand at one of the two ends of the line. How many different lines are possible?`,
  c:['24','72','120','48','96'], a:3,
  h:[`Picky spot first: where can Zoe go? Then the other 4 kids fill the other 4 spots.`, `Zoe: 2 choices. The others: 4!.`],
  steps:[`Picky first: Zoe goes at the <b>left end</b> or the <b>right end</b> → <b>2</b> choices.`, `The other 4 kids fill the 4 spots that are left, in any order: 4! = <b>24</b>.`, `Zoe AND the others: 2 × 24 = <b>48</b>.`, `<b>Traps:</b> 24 only counts Zoe at one end. 120 ignores the rule. 72 = 120 − 48 counts the lines where Zoe is NOT at an end.`] },

{ lp:3, t:'CP', skill:'CP.perm', q:`Each of the digits 2, 3, 5, 6 is used exactly once to make a 4-digit number. How many of these numbers are greater than 5000?`,
  c:['6','12','18','24','48'], a:1,
  h:[`The picky spot is the thousands digit. Which digits make the number bigger than 5000?`, `Thousands digit: 5 or 6 (2 choices). The other 3 digits fill the other 3 spots: 3!.`],
  steps:[`Picky spot first: the <b>thousands digit</b> must be 5 or 6 → <b>2</b> choices.`, `The 3 digits left fill the hundreds, tens and ones: 3 × 2 × 1 = <b>6</b>.`, `2 × 6 = <b>12</b>.`, `<b>Traps:</b> 24 = 4! counts all the numbers, even 2356. 6 only counts the numbers starting with 5 (or only 6).`] },

{ lp:4, t:'CP', skill:'CP.perm', q:`Four different books go on a shelf. Two of them are math books, and the two math books must be next to each other. How many ways can the books be arranged?`,
  c:['12','6','24','8','48'], a:0,
  h:[`Glue the 2 math books into one block. How many things are on the shelf now?`, `3 things → 3! = 6. Then the inside of the block: 2 ways.`],
  steps:[`Glue the 2 math books into a block → things to arrange: [math block], book 3, book 4 → <b>3</b> things.`, `Arrange 3 things: 3! = <b>6</b>.`, `Inside the block: the math books can swap → <b>2</b> ways.`, `6 × 2 = <b>12</b>.`, `<b>Trap:</b> 6 forgets the inside of the block. 24 = 4! ignores the rule.`] },

{ lp:4, t:'CP', skill:'CP.perm', q:`The letters A, B, C, D, E are put in a row. How many rows have A, B and C all next to each other (in any order)?`,
  c:['6','18','36','12','120'], a:2,
  h:[`Glue A, B, C into one block. Then you arrange the block, D and E.`, `Outside: 3 things → 3!. Inside the block: 3 letters → 3!.`],
  steps:[`Glue A, B, C into one block → things to arrange: [ABC], D, E → <b>3</b> things → 3! = <b>6</b>.`, `Inside the block, A, B, C can be in any order: 3! = <b>6</b> (ABC, ACB, BAC, BCA, CAB, CBA).`, `6 × 6 = <b>36</b>.`, `<b>Traps:</b> 6 forgets the inside. 12 uses only 2 inside orders, but 3 letters have 3! = 6 orders.`] },

{ lp:5, t:'CP', skill:'CP.perm', q:`A red cup, a blue cup, a green cup and a yellow cup are put in a row. The red cup and the blue cup must NOT be next to each other. How many rows are possible?`,
  c:['6','18','24','36','12'], a:4,
  h:[`All rows: 4!. Then count the rows where red and blue ARE together.`, `Together: glue [red blue] → 3 things → 3! × 2 = 12.`],
  steps:[`All rows: 4! = <b>24</b>.`, `Together: [red blue], green, yellow → 3! = 6, × 2 inside orders = <b>12</b>.`, `Not together: 24 − 12 = <b>12</b>.`, `Check by listing with R, B, G, Y: R and B apart means they sit in spots 1 and 3, 1 and 4, or 2 and 4 → 3 pairs of spots × 2 (which one is red) × 2 (G and Y in the other 2 spots) = 12 ✓`, `<b>Trap:</b> 18 = 24 − 6 forgets the inside of the block.`] },

{ lp:5, t:'CP', skill:'CP.perm', q:`Six people stand in a row. Two of them, Alex and Ben, must not stand next to each other. How many rows are possible?`,
  c:['240','480','600','720','360'], a:1,
  h:[`All rows: 6! = 720.`, `Together: glue [Alex Ben] → 5 things → 5! × 2 = 240. Subtract.`],
  steps:[`All rows: 6! = <b>720</b>.`, `Together: glue [Alex Ben] → 5 things → 5! = 120, × 2 inside orders = <b>240</b>.`, `Not together: 720 − 240 = <b>480</b>.`, `<b>Traps:</b> 600 = 720 − 120 forgets the inside of the block. 240 is the "together" count, the opposite.`] },

{ lp:6, t:'CP', skill:'CP.perm', q:`How many different arrangements are there of the letters in the word LOOP?`,
  c:['6','24','4','12','18'], a:3,
  h:[`LOOP has 4 letters, and the O repeats. Pretend the O's are different first.`, `4! = 24, then divide by 2! for the two O's.`],
  steps:[`LOOP = L, O, O, P → 4 letters with <b>2 O's</b>.`, `If the O's were different: 4! = <b>24</b>.`, `The 2 O's can swap without changing the word → each word was counted <b>2</b> ways.`, `24 ÷ 2 = <b>12</b>.`, `<b>Trap:</b> 24 forgets that the two O's look the same.`] },

{ lp:6, t:'CP', skill:'CP.perm', q:`How many different arrangements are there of the letters in the word ELEVEN?`,
  c:['120','720','360','240','60'], a:0,
  h:[`ELEVEN has 6 letters. Count the E's.`, `3 E's → divide 6! by 3! = 6.`],
  steps:[`ELEVEN = E, L, E, V, E, N → 6 letters with <b>3 E's</b> (L, V, N appear once).`, `If all were different: 6! = <b>720</b>.`, `The 3 E's can swap among themselves in 3! = <b>6</b> ways.`, `720 ÷ 6 = <b>120</b>.`, `<b>Traps:</b> 240 = 720 ÷ 3 divides by 3, not 3!. 360 = 720 ÷ 2 divides as if there were only 2 E's.`] }
];

// 💪 8 harder problems (AMC #8–14 level), each with a detailed step-by-step explanation
const HARD = [
{ t:'CP', skill:'CP.case', ref:3, q:`How many even 3-digit numbers can be made from the digits 0, 1, 2, 3, 4 if no digit is used twice?`,
  c:['36','30','18','48','60'], a:1,
  h:[`Two picky spots: the ones digit must be even (0, 2 or 4), and the hundreds digit can't be 0. They fight over the 0!`, `Split into cases: ones digit = 0, or ones digit = 2 or 4.`],
  steps:[
   `<b>Name the idea:</b> picky spots first (card 3). Here there are TWO picky spots: the <b>ones digit</b> (must be 0, 2 or 4) and the <b>hundreds digit</b> (can't be 0).`,
   `<b>Why cases?</b> How many choices the hundreds digit has depends on whether the 0 is already used in the ones spot. So split into two cases.`,
   `<b>Case 1: ones digit is 0.</b> Hundreds: any of 1, 2, 3, 4 → <b>4</b>. Tens: <b>3</b> digits left. 4 × 3 = <b>12</b>.`,
   `<b>Case 2: ones digit is 2 or 4</b> (<b>2</b> choices). Hundreds: not 0 and not the ones digit → <b>3</b> choices. Tens: 3 digits left (0 is allowed here) → <b>3</b>. 2 × 3 × 3 = <b>18</b>.`,
   `The cases can't overlap (the ones digit is either 0 or not), so add: 12 + 18 = <b>30</b>.`,
   `<b>Check by listing case 1:</b> 120, 130, 140, 210, 230, 240, 310, 320, 340, 410, 420, 430 → 12 ✓`,
   `<b>Traps:</b> 36 = 3 × 4 × 3 forgets that the 0 can't go first. 18 forgets the numbers that end in 0. 60 = 5 × 4 × 3 lets a number start with 0.` ] },

{ t:'CP', skill:'CP.perm', ref:4, q:`Three different math books and two different science books go on a shelf. All the math books must be next to each other, and the two science books must be next to each other. How many arrangements are possible?`,
  c:['12','6','24','48','120'], a:2,
  h:[`Glue the math books into one block and the science books into another block.`, `How many orders for the 2 blocks? How many orders inside each block?`],
  steps:[
   `<b>Name the idea:</b> "together" → glue them into blocks (card 4).`,
   `Glue the 3 math books into block M and the 2 science books into block S. Now the shelf has just <b>2</b> things.`,
   `Arrange the 2 blocks: M then S, or S then M → 2! = <b>2</b> ways.`,
   `Inside block M: 3 different math books → 3! = <b>6</b> ways. Inside block S: 2 books → 2! = <b>2</b> ways.`,
   `Blocks AND inside M AND inside S → multiply: 2 × 6 × 2 = <b>24</b>.`,
   `<b>Traps:</b> 12 = 6 × 2 forgets that the science block can come first. 120 = 5! ignores the rules.` ] },

{ t:'CP', skill:'CP.perm', ref:5, q:`The letters A, B, C, D, E, F are put in a row. C must be first, and A and B must NOT be next to each other. How many rows are possible?`,
  c:['96','48','120','72','480'], a:3,
  h:[`Put C first (only 1 way). Now A, B, D, E, F fill the other 5 spots, which are 5 spots in a row.`, `For those 5 spots: all 5! rows minus the rows with A and B glued together.`],
  steps:[
   `<b>Name the ideas:</b> picky spot first (card 3), then "not together" = all − together (card 5).`,
   `<b>Picky first:</b> C goes in spot 1 → <b>1</b> way. Spots 2 to 6 are 5 spots in a row for A, B, D, E, F.`,
   `<b>All rows of those 5:</b> 5! = <b>120</b>.`,
   `<b>A and B together:</b> glue [AB] → 4 things → 4! = 24, × 2 inside orders = <b>48</b>.`,
   `<b>Not together:</b> 120 − 48 = <b>72</b>.`,
   `<b>Why C can't sit between A and B:</b> C is in spot 1, at the far left, so it never separates them. That's why "5 spots in a row" works.`,
   `<b>Traps:</b> 96 = 120 − 24 forgets the inside of the block. 480 = 720 − 240 ignores the "C first" rule.` ] },

{ t:'CP', skill:'CP.perm', ref:6, q:`How many different arrangements are there of the letters in the word TATTOO?`,
  c:['720','360','120','30','60'], a:4,
  h:[`TATTOO has 6 letters. Count the copies of each letter: T, A, O.`, `3 T's and 2 O's → 6! ÷ (3! × 2!).`],
  steps:[
   `<b>Name the idea:</b> repeated letters → divide out the copies (card 6).`,
   `TATTOO = T, A, T, T, O, O → 6 letters: <b>3 T's</b>, 1 A, <b>2 O's</b>.`,
   `If all 6 letters were different: 6! = <b>720</b>.`,
   `The 3 T's can swap among themselves in 3! = <b>6</b> ways, and the 2 O's in 2! = <b>2</b> ways, without changing the word. So each word was counted 6 × 2 = <b>12</b> ways.`,
   `720 ÷ 12 = <b>60</b>.`,
   `<b>Traps:</b> 120 = 720 ÷ 6 only divides out the T's. 360 = 720 ÷ 2 only divides out the O's. You must divide by BOTH.` ] },

{ t:'CP', skill:'CP.perm', ref:6, q:`Each of the five digits 1, 1, 2, 2, 3 is used exactly once to make a 5-digit number. How many of these numbers are even?`,
  c:['12','6','30','24','48'], a:0,
  h:[`Picky spot first: an even number must end in 2.`, `Put a 2 in the ones spot. Then arrange the other four digits 1, 1, 2, 3, remembering the two 1's are the same.`],
  steps:[
   `<b>Name the ideas:</b> picky spot first (card 3) + repeated digits (card 6).`,
   `<b>Picky first:</b> the number is even only if the ones digit is <b>2</b>. (The two 2's look the same, so this is just 1 way.)`,
   `<b>The other 4 spots</b> get the digits left over: 1, 1, 2, 3.`,
   `Arrange them as if all different: 4! = <b>24</b>. The two 1's can swap without changing anything, so divide by 2! = 2: 24 ÷ 2 = <b>12</b>.`,
   `<b>Check:</b> all arrangements of 1, 1, 2, 2, 3 are 5! ÷ (2! × 2!) = 30. The ones digit is 1, 2 or 3 in 12, 12 and 6 of them. 12 + 12 + 6 = 30 ✓`,
   `<b>Traps:</b> 24 forgets that the two 1's are the same. 6 = 4! ÷ (2! × 2!) still divides for two 2's, but one 2 is already in the ones spot.` ] },

{ t:'CP', skill:'CP.perm', ref:2, q:`A teacher gives three different jobs (line leader, door holder and paper passer) to 3 of her 8 students, one job each. Sam must get one of the three jobs. How many ways can the jobs be given out?`,
  c:['42','210','126','336','56'], a:2,
  h:[`Picky one first: which job does Sam get? Then fill the other 2 jobs from the 7 other students.`, `Sam: 3 choices of job. The other two jobs: 7 × 6.`],
  steps:[
   `<b>Name the ideas:</b> filling some spots (card 2) + the picky one first (card 3).`,
   `<b>Sam first:</b> he gets one of the 3 jobs → <b>3</b> choices.`,
   `<b>The other 2 jobs</b> go to 2 of the other 7 students, in order: 7 × 6 = <b>42</b>.`,
   `Multiply: 3 × 42 = <b>126</b>.`,
   `<b>Check another way:</b> all ways with no rule: 8 × 7 × 6 = 336. Ways with NO job for Sam: 7 × 6 × 5 = 210. Sam has a job: 336 − 210 = 126 ✓`,
   `<b>Traps:</b> 42 forgets that Sam can have any of the 3 jobs. 210 counts the ways where Sam gets NO job.` ] },

{ t:'CP', skill:'CP.perm', ref:4, q:`Mom, Dad and their three kids line up in a row for a photo. Mom and Dad must stand next to each other, and the youngest kid must stand at one of the two ends. How many different lines are possible?`,
  c:['12','24','48','6','96'], a:1,
  h:[`Picky one first: the youngest goes at the left end or the right end (2 ways).`, `The other 4 people fill 4 spots in a row. Glue Mom and Dad: 3 things → 3! × 2.`],
  steps:[
   `<b>Name the ideas:</b> picky spot first (card 3) + glue the "together" pair (card 4).`,
   `<b>Youngest first:</b> left end or right end → <b>2</b> ways.`,
   `Either way, the other 4 spots are 4 spots in a row, for Mom, Dad and the 2 other kids.`,
   `<b>Glue Mom and Dad</b> → things to arrange: [Mom Dad], kid, kid → 3! = <b>6</b>. Inside the block: 2 orders → 6 × 2 = <b>12</b>.`,
   `Youngest AND the rest: 2 × 12 = <b>24</b>.`,
   `<b>Traps:</b> 12 only puts the youngest at one end. 48 = 4! × 2 counts every line with Mom and Dad together, even when the youngest is in the middle. 6 forgets both the inside order and the second end.` ] },

{ t:'CP', skill:'CP.case', ref:3, q:`How many even 4-digit numbers greater than 4000 can be made from the digits 1, 2, 3, 4, 5, 6 if no digit is used twice?`,
  c:['108','180','60','84','120'], a:3,
  h:[`Two picky spots: the thousands digit (4, 5 or 6) and the ones digit (2, 4 or 6). They share the 4 and the 6!`, `Split into cases: thousands digit 5, or thousands digit 4 or 6.`],
  steps:[
   `<b>Name the idea:</b> picky spots first (card 3). Thousands digit: 4, 5 or 6 (to be greater than 4000). Ones digit: 2, 4 or 6 (to be even).`,
   `<b>Why cases?</b> If the thousands digit is 4 or 6, that digit can't also be the ones digit, so the ones spot loses a choice. Split by the thousands digit.`,
   `<b>Case 1: thousands digit 5.</b> Ones digit: 2, 4 or 6 → <b>3</b>. Middle two spots: 4 digits left, then 3 → 4 × 3 = 12. Total 3 × 12 = <b>36</b>.`,
   `<b>Case 2: thousands digit 4 or 6</b> (<b>2</b> choices). Ones digit: the 2 even digits not used yet → <b>2</b>. Middle: 4 × 3 = 12. Total 2 × 2 × 12 = <b>48</b>.`,
   `Add the cases: 36 + 48 = <b>84</b>.`,
   `<b>Traps:</b> 108 = 3 × 3 × 12 lets the 4 or 6 be used in both picky spots. 180 = 3 × 5 × 4 × 3 counts all numbers above 4000, even the odd ones.` ] }
];
LP.forEach(p => { p.ref = p.lp; });                       // each practice problem's "📘 Review the lesson card" button
const Q = LP.concat(HARD);                                // lesson practice first (in card order), then the harder problems

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'How do you know you are arranging (order matters)?', model: 'Swap two of the things. If you get a different answer, order matters. Then fill spot 1 AND spot 2 AND … and multiply the choices.' },
 { q: 'How many ways can n different things go in a row?', model: 'n! = n × (n − 1) × … × 1, because each spot uses up one thing. A, B, C: 3 × 2 × 1 = 6.' },
 { q: 'How do you fill k spots from n different things?', model: 'Count down from n and stop after k numbers. Gold, silver, bronze from 6 runners: 6 × 5 × 4 = 120.' },
 { q: 'What do you do when one spot has a rule?', model: 'Fill the picky spot first, then let every other spot take whatever is left.' },
 { q: 'How do you count rows where two things must be together?', model: 'Glue them into one block, arrange the block with the others, then multiply by the orders inside the block (2 for a pair).' },
 { q: 'How do you count rows where two things must NOT be together?', model: 'Count all the rows, then subtract the rows where they are together (from the glue trick).' },
 { q: 'How do you count arrangements of letters that repeat?', model: 'Arrange as if all different (n!), then divide by (copies)! for each repeated letter: 2 copies ÷ 2, 3 copies ÷ 6.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });
// ⚡ One-line summary at the top of each card (parent, 2026-12-21: "the explanation is too long; add one sentence or the equation at the top, and how to change it for different questions"). Added only; nothing above was changed.
const QUICK = [
 { rule: `Arranging = filling spots in order: multiply the choices for each spot.`, vary: [`Gold and silver medals for 6 runners → 6 × 5`, `A pen and a pencil to 2 of 4 kids → 4 × 3`, `Order doesn't matter (a team) → that's choosing (Day 4)`] },
 { rule: `n different things in a row: n! = n × (n − 1) × … × 1.`, vary: [`Shortcut: n! = n × (n − 1)!, so 4! = 4 × 3! = 4 × 6`, `7 books on a shelf → 7!`, `Someone stays in a fixed spot → arrange only the others`] },
 { rule: `Fill k spots from n things: n × (n − 1) × … (stop after k numbers).`, vary: [`1st and 2nd place of 10 runners → 10 × 9`, `Captain, goalie and coach from 6 → 6 × 5 × 4`, `2-letter codes with different letters from A–F → 6 × 5`] },
 { rule: `Place the one with a rule first, then arrange everyone else.`, vary: [`Max at an end (4 kids) → 2 × 3!`, `Odd numbers → choose the last digit first`, `Numbers above a limit → choose the first digit first`] },
 { rule: `Together → glue into one block: (number of blocks)! × (orders inside the block).`, vary: [`2 friends together in a row of 5 → 4! × 2!`, `3 red books together among 6 books → 4! × 3!`, `Two groups each together → 2! × (each group's inside orders)`] },
 { rule: `NOT together = all arrangements − together arrangements.`, vary: [`7 people, two must be apart → 7! − 6! × 2`, `With a fixed spot too → fix it first, then all − together`, `Check: together + apart = all`] },
 { rule: `Repeated letters: (total)! ÷ (repeats)! for each repeated letter.`, vary: [`SEES (two S's, two E's) → 4! ÷ (2! × 2!) = 6`, `LEVEL (two L's, two E's) → 5! ÷ (2! × 2!) = 30`, `Three of one letter → divide by 3! = 6`] }
];
lessonCards.forEach((c, i) => { if (QUICK[i]) c.quick = QUICK[i]; });

registerSet({
  id: '2026-12-23-cp-arrangements', kind: 'practice', warmupFrom: '2026-12-22-cp-counting', limitMin: 40, color: '#7a4fd8',
  titleText: 'Counting & Probability Day 3: Arrangements', title: '🔀 Counting & Probability · Day 3: Arrangements (Order Matters)',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Arrangements: counting when order matters. After each lesson card you practice that idea right away. Every "Your turn" question has a 💡 hint and a 🪜 step-by-step solution if you need them.</p>
    <p>After the lesson: 8 harder problems (each with a full explanation) and 8 real AMC problems.</p>`,
  lessonCards, topics: TOPIC, questions: Q, interleave: true, realN: 8, realStretch: 0
});
})();
