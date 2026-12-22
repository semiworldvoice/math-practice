// Daily set. Counting & Probability, Day 2: counting choices (OR means add, AND means multiply). Written 2026-12-21 in the
// interleaved format (see CLAUDE.md "Interleaved lesson format"), after his feedback on the old counting lessons (3/16 and 5/16):
// simpler explanations, a hint and step-by-step solution for each card's question, practice right after each card.
// Questions with lp = k are the practice problems shown right after card k; the rest are the 8 harder problems; the engine adds 8 real AMC.
(function () {
const TOPIC = { CP: 'Counting & Probability' };
const cell = 'border:1px solid #c9d3e6;padding:3px 9px;text-align:center';
const mono = 'white-space:pre;font-family:Consolas,Menlo,monospace;font-size:15px;line-height:1.5;overflow-x:auto';

// Card 1: the ice-cream tree, written out in full.
const tree = [
  'cup  ──┬── vanilla     → cup + vanilla',
  '       ├── chocolate   → cup + chocolate',
  '       └── strawberry  → cup + strawberry',
  'cone ──┬── vanilla     → cone + vanilla',
  '       ├── chocolate   → cone + chocolate',
  '       └── strawberry  → cone + strawberry'
].join('\n');

// Card 4: every 2-digit even number, one row per tens digit (9 rows of 5).
const evenTable = (() => {
  let h = `<table style="border-collapse:collapse;margin:8px 0;font-size:16px"><tr><th style="${cell}">tens digit</th><th style="${cell}" colspan="5">even numbers</th></tr>`;
  for (let t = 1; t <= 9; t++) {
    h += `<tr><th style="${cell}">${t}</th>`;
    for (const u of [0, 2, 4, 6, 8]) h += `<td style="${cell}">${t * 10 + u}</td>`;
    h += '</tr>';
  }
  return h + '</table>';
})();

const lessonCards = [
{ title: '🗺 Big picture: "how many ways?" Make an organized list',
  html: `<p>A counting problem asks <b>"how many ways?"</b> How many outfits, how many codes, how many numbers. The answer is always a whole number.</p>
  <p>The safest way to start: make an <b>organized list</b>. Organized means you follow a rule, so you never <b>miss</b> one and never <b>count one twice</b>.</p>
  <div class="ex"><b>Example 1:</b> how many ways can you pay exactly 20¢ with nickels (5¢) and dimes (10¢)?<br>
  Go in order by the number of dimes:<br>
  • 0 dimes → 4 nickels<br>
  • 1 dime → 2 nickels<br>
  • 2 dimes → 0 nickels<br>
  3 dimes would be 30¢, too much. So there are <b>3 ways</b>.</div>
  <div class="ex"><b>Example 2:</b> four friends, A, B, C and D. How many different pairs can play a game of checkers?<br>
  Pair A with everyone after A: AB, AC, AD.<br>
  Pair B with everyone after B: BC, BD.<br>
  Pair C with everyone after C: CD.<br>
  Total: 3 + 2 + 1 = <b>6 pairs</b>. We never write BA, because BA is the same pair as AB.</div>
  <div class="why"><b>Why organized?</b> A messy list like "AB, CD, BC, AC, …" makes it easy to skip one or write one twice. When you follow a rule (fewest dimes first, A first), you can SEE that the list is complete.</div>
  <div class="amc"><b>🧭 Today's two tools:</b> lists get very long. The cards today show two shortcuts: <b>AND → multiply</b> and <b>OR → add</b>. A small list is always a good way to check them.</div>`,
  check: { q: 'How many ways can you pay exactly 40¢ using only nickels (5¢) and dimes (10¢)? (You don\'t have to use both kinds.)',
    c: ['3', '4', '5', '6', '8'], a: 2,
    hint: 'Make an organized list by the number of dimes: 0 dimes, 1 dime, 2 dimes, … How many dimes is too many?',
    steps: ['Go in order by the number of dimes. Each dime is 10¢, so at most <b>4</b> dimes (4 × 10 = 40).',
      '0 dimes → 8 nickels. 1 dime → 6 nickels. 2 dimes → 4 nickels.',
      '3 dimes → 2 nickels. 4 dimes → 0 nickels.',
      'That is <b>5</b> ways (0, 1, 2, 3 or 4 dimes).',
      '<b>Trap:</b> 4 or 3 forget "all nickels" (0 dimes) or "all dimes" (0 nickels). Those count too!'],
    why: 'The number of dimes can be 0, 1, 2, 3 or 4, and nickels fill the rest each way → 5 ways.' } },

{ title: '1. AND → multiply (draw the tree)',
  html: `<p>An ice-cream shop has <b>2 holders</b> (cup or cone) and <b>3 flavors</b> (vanilla, chocolate, strawberry). You pick a holder <b>AND</b> a flavor. How many different ice creams?</p>
  <p>Draw a <b>tree</b>. The first branches are the holders. From EACH holder, branch again for the flavors:</p>
  <div class="ex" style="${mono}">${tree}</div>
  <p>Count the ends of the tree: <b>6</b> ice creams. That's 2 groups of 3: 3 + 3 = 2 × 3 = 6.</p>
  <p class="big">Choice 1 AND choice 2 AND … → multiply the numbers of options.</p>
  <div class="why"><b>Why multiply?</b> Every holder gets the SAME 3 flavor branches. So you have 2 equal groups of 3. Adding equal groups is multiplying.</div>
  <div class="ex"><b>Add a third choice:</b> now you also pick one topping, sprinkles or fudge. Each of the 6 ice creams splits into 2 more branches → 6 × 2 = <b>12</b>.<br>
  In one line: 2 × 3 × 2 = <b>12</b>.</div>
  <div class="amc"><b>🧭 Signal words:</b> "a shirt <b>and</b> a pair of pants", "first … then …", "each one has …" → multiply. Every step happens, one after another.</div>`,
  check: { q: 'A café makes breakfast boxes. Each box has 1 bagel (4 kinds), 1 spread (3 kinds) and 1 drink (2 kinds). How many different boxes are possible?',
    c: ['9', '12', '14', '24', '48'], a: 3,
    hint: 'A box has a bagel AND a spread AND a drink. AND means multiply.',
    steps: ['Every box makes all 3 choices: bagel AND spread AND drink.',
      'Bagel AND spread: each of the 4 bagels goes with each of the 3 spreads → 4 × 3 = <b>12</b> pairs.',
      'Each of those 12 pairs goes with each of the 2 drinks → 12 × 2 = <b>24</b>.',
      '<b>Traps:</b> 9 = 4 + 3 + 2 adds. Adding is for OR (pick just one thing), but here you get all three. 12 forgets the drink.'],
    why: 'Bagel AND spread AND drink → 4 × 3 × 2 = 24.' } },

{ title: '2. OR → add (pick just ONE thing)',
  html: `<p>You want to read <b>one</b> book. The shelf has 4 mystery books (M1, M2, M3, M4) and 3 comic books (C1, C2, C3). How many choices do you have?</p>
  <p class="big">M1 &nbsp; M2 &nbsp; M3 &nbsp; M4 &nbsp; C1 &nbsp; C2 &nbsp; C3 &nbsp; → 4 + 3 = 7</p>
  <p>You make only <b>ONE</b> choice: a mystery <b>OR</b> a comic. So put the two groups together and count: <b>add</b>.</p>
  <p class="big">Pick ONE thing from group A OR group B → add.</p>
  <div class="why"><b>AND or OR? Ask: "How many things do I end up with?"</b><br>
  • A mystery AND a comic (you take 2 books): 4 × 3 = <b>12</b> pairs.<br>
  • A mystery OR a comic (you take 1 book): 4 + 3 = <b>7</b> choices.</div>
  <div class="ex"><b>⚠️ Watch for overlap.</b> How many numbers from 1 to 10 are even OR a multiple of 3?<br>
  Even: 2, 4, 6, 8, 10 → 5. Multiples of 3: 3, 6, 9 → 3.<br>
  But 6 is in <b>both</b> lists! 5 + 3 = 8 counts it twice.<br>
  One list: 2, 3, 4, 6, 8, 9, 10 → <b>7</b> = 5 + 3 − 1.</div>
  <div class="amc"><b>🧭 Rule:</b> adding works when nothing is in both groups. If something is in both groups, subtract it once.</div>`,
  check: { q: 'A snack stand sells 5 kinds of chips, 4 kinds of fruit and 3 kinds of cookies. Mia buys exactly ONE snack. How many different choices does she have?',
    c: ['60', '12', '20', '9', '3'], a: 1,
    hint: 'Mia ends up with one snack. Is that AND or OR?',
    steps: ['Mia ends up with only <b>one</b> snack: chips OR fruit OR cookies.',
      'The groups don\'t overlap (a chip is not a fruit), so add.',
      '5 + 4 + 3 = <b>12</b>.',
      '<b>Trap:</b> 60 = 5 × 4 × 3 would mean buying a chip AND a fruit AND a cookie (3 snacks).'],
    why: 'One snack from three separate groups → 5 + 4 + 3 = 12.' } },

{ title: '3. Mixing AND and OR: work in steps',
  html: `<p>Real problems mix both. Work in <b>steps</b>: inside each step, OR → add. Then join the steps with AND → multiply.</p>
  <div class="ex"><b>Example 1:</b> a lunch is one main dish AND one drink. The main dish is one of 3 pizzas OR one of 2 pastas. There are 4 drinks.<br>
  Step 1, main dish: 3 + 2 = <b>5</b> choices (OR → add).<br>
  Step 2, drink: <b>4</b> choices.<br>
  Main AND drink: 5 × 4 = <b>20</b> lunches.</div>
  <div class="why"><b>Why add first?</b> Step 1 has 5 options in all. It doesn't matter that some are pizzas and some are pastas: each of the 5 gets the same 4 drinks. Tree: 5 branches, each splitting into 4 → 20.</div>
  <div class="ex"><b>Example 2 (two different plans):</b> to get from Ant Town to Cat City you can drive through Bee Village (2 roads from Ant Town to Bee Village, then 3 roads from Bee Village to Cat City), OR take one of 2 boats straight to Cat City.<br>
  Plan 1, through Bee Village: 2 roads AND 3 roads → 2 × 3 = <b>6</b> routes.<br>
  Plan 2, by boat: <b>2</b> routes.<br>
  Plan 1 OR plan 2: 6 + 2 = <b>8</b> routes.</div>
  <div class="ex"><b>"Or nothing" is a choice too.</b> "Dessert: one of 2 pies, or no dessert" → 2 + 1 = <b>3</b> choices for that step.</div>
  <div class="amc"><b>🧭 Tip:</b> write each step on its own line with its number of choices. Then multiply the lines.</div>`,
  check: { q: 'A team T-shirt comes in 4 colors. On the front you print EITHER one of 3 pictures OR one of 5 words (not both). How many different T-shirts are possible?',
    c: ['12', '60', '17', '19', '32'], a: 4,
    hint: 'Step 1: the color. Step 2: the front, a picture OR a word. How many choices does step 2 have?',
    steps: ['Step 1, color: <b>4</b> choices.',
      'Step 2, the front: a picture OR a word → 3 + 5 = <b>8</b> choices.',
      'Color AND front → multiply: 4 × 8 = <b>32</b>.',
      '<b>Traps:</b> 60 = 4 × 3 × 5 prints a picture AND a word. 12 = 4 + 3 + 5 adds everything.'],
    why: '4 colors × (3 + 5) fronts = 4 × 8 = 32.' } },

{ title: '4. Rules: fill the pickiest spot first',
  html: `<p>Some spots have <b>rules</b>. Fill the spot with the strictest rule first (the "pickiest" spot), then fill the free spots. For numbers, the big rule is: <b>the first digit can't be 0</b> (045 is really 45, a 2-digit number).</p>
  <div class="ex"><b>Example 1: how many 3-digit numbers are there?</b><br>
  Hundreds digit (picky, not 0): 1 to 9 → <b>9</b>. Tens: 0 to 9 → <b>10</b>. Units: 0 to 9 → <b>10</b>.<br>
  9 × 10 × 10 = <b>900</b>. Check: 100 to 999 → 999 − 100 + 1 = 900 ✓</div>
  <div class="ex"><b>Example 2: how many 2-digit numbers are even?</b><br>
  Units digit (picky, must be even): 0, 2, 4, 6, 8 → <b>5</b>. Tens digit (picky, not 0): 1 to 9 → <b>9</b>.<br>
  9 × 5 = <b>45</b>. Here is the whole list, one row per tens digit. Count it: 9 rows of 5.
  ${evenTable}</div>
  <div class="ex"><b>Example 3: 3-digit odd numbers less than 500.</b><br>
  Hundreds: 1, 2, 3, 4 → <b>4</b>. Units (odd): 1, 3, 5, 7, 9 → <b>5</b>. Tens (free): <b>10</b>.<br>
  4 × 10 × 5 = <b>200</b>.</div>
  <div class="why"><b>Why pickiest first?</b> A picky spot's number of choices comes from its rule. If you write "10" under every digit without thinking, you forget the rules. Doing the rules first makes you look at each one.</div>
  <div class="amc"><b>🧭 Tip:</b> draw one blank per digit: __ __ __. Write the number of choices under each blank, picky blanks first. Then multiply.</div>`,
  check: { q: 'How many 3-digit numbers are multiples of 5?',
    c: ['180', '200', '90', '162', '100'], a: 0,
    hint: 'A multiple of 5 ends in 0 or 5. And the first digit can\'t be 0.',
    steps: ['Draw 3 blanks: hundreds, tens, units.',
      'Units (pickiest): a multiple of 5 ends in 0 or 5 → <b>2</b> choices.',
      'Hundreds: 1 to 9 (not 0) → <b>9</b>. Tens: free → <b>10</b>.',
      'Multiply: 9 × 10 × 2 = <b>180</b>.',
      '<b>Traps:</b> 200 = 10 × 10 × 2 lets the first digit be 0. 90 forgets the numbers that end in 0.'],
    why: 'Hundreds 9 × tens 10 × units 2 (0 or 5) = 180.' } },

{ title: '5. Counting a list of numbers: n − m + 1',
  html: `<p>How many numbers are in the list 23, 24, 25, …, 31? Write them out and count:</p>
  <p class="big">23 &nbsp; 24 &nbsp; 25 &nbsp; 26 &nbsp; 27 &nbsp; 28 &nbsp; 29 &nbsp; 30 &nbsp; 31 &nbsp; → 9 numbers</p>
  <p>But 31 − 23 = 8, not 9! Subtracting counts the <b>gaps</b> (the steps between the numbers). There is always <b>one more number than gaps</b>.</p>
  <p class="big">Whole numbers from m to n (both ends included): n − m + 1</p>
  <div class="why"><b>Fence posts:</b> a fence 50 feet long has a post every 10 feet, including both ends. Posts at 0, 10, 20, 30, 40, 50 → <b>6</b> posts, but only 5 gaps. The posts are like the numbers; the gaps are like n − m.</div>
  <div class="ex"><b>Multiples of 7 from 1 to 100:</b> 7 × 1 = 7, 7 × 2 = 14, …, 7 × 14 = 98. (7 × 15 = 105 is too big.)<br>
  The list is 7 × 1, 7 × 2, …, 7 × 14, so there are <b>14</b> multiples. Shortcut: 100 ÷ 7 = 14 remainder 2 → 14.</div>
  <div class="ex"><b>Multiples of 6 from 40 to 100:</b> the first one is 42 = 6 × 7, the last one is 96 = 6 × 16.<br>
  The list is 6 × 7, 6 × 8, …, 6 × 16. Count 7, 8, …, 16: 16 − 7 + 1 = <b>10</b>.<br>
  Check: 42, 48, 54, 60, 66, 72, 78, 84, 90, 96 → 10 ✓</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> the choices often include n − m and n − m + 2 as traps. When in doubt, test a tiny list: from 5 to 7 is 5, 6, 7 → 3 numbers, and 7 − 5 + 1 = 3 ✓</div>`,
  check: { q: 'How many multiples of 8 are between 50 and 150?',
    c: ['11', '18', '12', '13', '6'], a: 2,
    hint: 'Find the first multiple of 8 above 50 and the last one below 150. Write each one as 8 × something.',
    steps: ['First multiple of 8 above 50: 8 × 6 = 48 is too small, 8 × 7 = <b>56</b> ✓.',
      'Last multiple below 150: 8 × 19 = 152 is too big, 8 × 18 = <b>144</b> ✓.',
      'The list is 8 × 7, 8 × 8, …, 8 × 18. Count 7 to 18: 18 − 7 + 1 = <b>12</b>.',
      '<b>Traps:</b> 11 = 18 − 7 forgets the +1. 18 counts all the multiples from 1 to 150, even the ones below 50.'],
    why: '56 = 8 × 7 up to 144 = 8 × 18 → 18 − 7 + 1 = 12.' } }
];

// ✏️ practice right after each card (lp = the card's index). Same idea as the card, with hints and a full explanation.
const LP = [
{ lp:0, t:'CP', skill:'CP.mult', q:`How many two-digit numbers have digits that add up to 6? (For example, 24: 2 + 4 = 6.)`,
  c:['5','6','7','3','4'], a:1,
  h:[`Make an organized list by the tens digit: 1, 2, 3, … What must the units digit be for each one?`, `Tens 1 → 15. Tens 2 → 24. Keep going. Can the units digit be 0?`],
  steps:[`Go in order by the tens digit. The units digit must make the sum 6.`, `Tens 1 → 15, tens 2 → 24, tens 3 → 33, tens 4 → 42, tens 5 → 51, tens 6 → 60.`, `Tens 7 or more is too big (7 is already more than 6).`, `That is <b>6</b> numbers.`, `<b>Traps:</b> 5 forgets 60 (0 is a fine units digit). 7 counts 06, but 06 is just 6, a one-digit number.`] },

{ lp:1, t:'CP', skill:'CP.mult', q:`A locker label is one letter (A, B or C) followed by one digit from 1 to 5, like B4. How many different labels are possible?`,
  c:['8','3','10','30','15'], a:4,
  h:[`A label has a letter AND a digit: multiply.`, `Think of the tree: A splits into A1, A2, A3, A4, A5. B and C do the same.`],
  steps:[`Letter: <b>3</b> choices. Digit: <b>5</b> choices (1, 2, 3, 4, 5).`, `Each letter gets all 5 digits: A1–A5, B1–B5, C1–C5.`, `That is 3 groups of 5: 3 × 5 = <b>15</b>.`, `<b>Trap:</b> 8 = 3 + 5 adds. But a label has a letter AND a digit.`] },

{ lp:1, t:'CP', skill:'CP.mult', q:`There are 3 light switches in a row. Each one can be up (U) or down (D). How many different up/down patterns are possible?`,
  c:['8','6','3','9','4'], a:0,
  h:[`Each switch is a choice with 2 options. Switch 1 AND switch 2 AND switch 3.`, `2 × 2 × 2. Or list them in order: UUU, UUD, UDU, …`],
  steps:[`Each switch has 2 choices (U or D), and every switch gets set: AND → multiply.`, `2 × 2 × 2 = <b>8</b>.`, `List to check: UUU, UUD, UDU, UDD, DUU, DUD, DDU, DDD → 8 ✓`, `<b>Trap:</b> 6 = 2 + 2 + 2 adds the choices instead of multiplying.`] },

{ lp:2, t:'CP', skill:'CP.mult', q:`For a class trip, the class will visit ONE place: one of 4 museums, one of 3 parks or one of 2 zoos. How many choices of place are there?`,
  c:['24','3','12','9','7'], a:3,
  h:[`How many places will they visit? Just one. So is it AND or OR?`, `One place from three separate groups: add the group sizes.`],
  steps:[`They visit just <b>one</b> place: a museum OR a park OR a zoo.`, `No place is in two groups, so add: 4 + 3 + 2 = <b>9</b>.`, `<b>Traps:</b> 24 = 4 × 3 × 2 would mean visiting 3 places. 3 counts the kinds of places, not the places. 7 forgets the zoos.`] },

{ lp:2, t:'CP', skill:'CP.mult', q:`How many whole numbers from 1 to 20 are a multiple of 4 OR a multiple of 5?`,
  c:['9','20','8','7','5'], a:2,
  h:[`List the multiples of 4, then the multiples of 5. Is any number in both lists?`, `20 is a multiple of 4 AND of 5. Count it only once.`],
  steps:[`Multiples of 4: 4, 8, 12, 16, 20 → <b>5</b>.`, `Multiples of 5: 5, 10, 15, 20 → <b>4</b>.`, `20 is in <b>both</b> lists, so 5 + 4 = 9 counts it twice.`, `One list: 4, 5, 8, 10, 12, 15, 16, 20 → <b>8</b> = 5 + 4 − 1.`, `<b>Trap:</b> 9 forgets the overlap.`] },

{ lp:3, t:'CP', skill:'CP.mult', q:`Jo goes from home to the park. She can walk to the library first (3 paths from home to the library, then 2 paths from the library to the park), OR she can ride one of 4 bike trails straight to the park. How many different ways can she get to the park?`,
  c:['24','10','9','6','20'], a:1,
  h:[`Two plans: through the library, or by bike. Count each plan, then add (OR).`, `Through the library: 3 paths AND 2 paths → 3 × 2.`],
  steps:[`Plan 1, through the library: home → library (3) AND library → park (2) → 3 × 2 = <b>6</b>.`, `Plan 2, a bike trail: <b>4</b>.`, `Plan 1 OR plan 2 → add: 6 + 4 = <b>10</b>.`, `<b>Traps:</b> 24 = 3 × 2 × 4 uses a bike trail AND the walk. 9 = 3 + 2 + 4 adds the library paths instead of multiplying them.`] },

{ lp:3, t:'CP', skill:'CP.mult', q:`A dinner has three steps: (1) a starter: one of 2 soups OR one of 3 salads; (2) one of 4 main dishes; (3) dessert: one of 2 pies, OR no dessert. How many different dinners are possible?`,
  c:['40','11','48','72','60'], a:4,
  h:[`Find the number of choices for each step. Step (3) has the pies AND the "no dessert" option.`, `Step 1: 2 + 3 = 5. Step 2: 4. Step 3: 2 + 1 = 3. Then multiply.`],
  steps:[`Step 1, starter: soup OR salad → 2 + 3 = <b>5</b>.`, `Step 2, main dish: <b>4</b>.`, `Step 3, dessert: pie 1, pie 2 or nothing → 2 + 1 = <b>3</b>.`, `All three steps happen (AND) → 5 × 4 × 3 = <b>60</b>.`, `<b>Traps:</b> 40 forgets "no dessert". 72 = 2 × 3 × 4 × 3 multiplies soups by salads, but you get only one starter.`] },

{ lp:4, t:'CP', skill:'CP.mult', q:`How many 2-digit numbers have an odd tens digit and an even units digit? (Like 52 or 70.)`,
  c:['25','20','45','50','10'], a:0,
  h:[`Tens digit: odd → which digits? Units digit: even → which digits? Don't forget 0.`, `Tens: 1, 3, 5, 7, 9. Units: 0, 2, 4, 6, 8.`],
  steps:[`Tens (odd): 1, 3, 5, 7, 9 → <b>5</b>. (0 isn't odd, so the first digit is never 0 here.)`, `Units (even): 0, 2, 4, 6, 8 → <b>5</b>.`, `Tens AND units → 5 × 5 = <b>25</b>.`, `<b>Traps:</b> 20 forgets that 0 is even (70 counts!). 10 adds 5 + 5.`] },

{ lp:4, t:'CP', skill:'CP.mult', q:`How many 4-digit numbers use only the digits 0, 1 and 2? (Digits may repeat, like 2010 or 1111.)`,
  c:['81','27','12','54','18'], a:3,
  h:[`Draw four blanks. The first blank is picky: it can't be 0.`, `First digit: 1 or 2 → 2 choices. The other three digits: 0, 1 or 2 → 3 choices each.`],
  steps:[`Draw 4 blanks: __ __ __ __.`, `First digit (pickiest, not 0): 1 or 2 → <b>2</b>.`, `Each other digit: 0, 1 or 2 → <b>3</b> choices each.`, `Multiply: 2 × 3 × 3 × 3 = <b>54</b>.`, `<b>Trap:</b> 81 = 3 × 3 × 3 × 3 lets the first digit be 0, but 0121 is really 121, a 3-digit number.`] },

{ lp:5, t:'CP', skill:'CP.mult', q:`The tickets for a school play are numbered 47 through 112. Every ticket was sold. How many tickets were sold?`,
  c:['65','67','66','112','159'], a:2,
  h:[`From m to n there are n − m + 1 numbers.`, `112 − 47 = 65 counts the gaps. How many numbers?`],
  steps:[`The tickets are 47, 48, …, 112.`, `Count: 112 − 47 + 1 = <b>66</b>.`, `Tiny test: tickets 47, 48, 49 → 49 − 47 + 1 = 3 ✓`, `<b>Trap:</b> 65 = 112 − 47 counts the gaps, not the tickets.`] },

{ lp:5, t:'CP', skill:'CP.mult', q:`How many multiples of 5 are there from 32 to 147?`,
  c:['22','24','29','115','23'], a:4,
  h:[`What is the first multiple of 5 that is at least 32? The last one that is at most 147?`, `First: 35 = 5 × 7. Last: 145 = 5 × 29. Count 7, 8, …, 29.`],
  steps:[`First multiple: 35 = 5 × <b>7</b>.`, `Last multiple: 145 = 5 × <b>29</b>.`, `Count 7 to 29: 29 − 7 + 1 = <b>23</b>.`, `<b>Traps:</b> 22 forgets the +1. 29 counts from 5 instead of from 35.`] }
];

// 💪 8 harder problems (AMC 8 #8–14 level), each with a detailed step-by-step explanation
const HARD = [
{ t:'CP', skill:'CP.mult', ref:1, q:`A pizza shop makes pizzas in 3 sizes and 2 crusts. There are 4 toppings (cheese, ham, peppers, olives), and a pizza can have any of them: all four, some of them, or none at all. How many different pizzas can the shop make?`,
  c:['96','24','90','48','9'], a:0,
  h:[`For each topping, the choice is yes or no: 2 options.`, `Toppings: 2 × 2 × 2 × 2 = 16 ways (this includes no toppings). Then size AND crust.`],
  steps:[
   `<b>Name the idea:</b> a pizza is a size AND a crust AND a set of toppings → multiply (card: AND → multiply).`,
   `Size: <b>3</b> choices. Crust: <b>2</b> choices.`,
   `<b>Toppings:</b> don't count the toppings, count the <b>decisions</b>. For each topping you decide yes or no → 2 options.`,
   `Four yes/no decisions in a row (AND): 2 × 2 × 2 × 2 = <b>16</b> topping sets. This includes "no toppings at all" (no, no, no, no).`,
   `Multiply everything: 3 × 2 × 16 = <b>96</b>.`,
   `<b>Traps:</b> 24 = 3 × 2 × 4 counts only one-topping pizzas. 90 = 3 × 2 × 15 forgets the plain pizza. 9 = 3 + 2 + 4 adds.` ] },

{ t:'CP', skill:'CP.mult', ref:2, q:`How many whole numbers from 1 to 60 are multiples of 4 OR multiples of 6?`,
  c:['25','15','5','20','10'], a:3,
  h:[`Count the multiples of 4 and the multiples of 6. Which numbers are in both lists?`, `A number in both lists is a multiple of 12. Subtract those once.`],
  steps:[
   `<b>Name the idea:</b> OR → add, but watch for overlap (card: OR → add). Count each list with the multiples trick (card: counting a list).`,
   `Multiples of 4 up to 60: 60 ÷ 4 = <b>15</b> (4, 8, …, 60).`,
   `Multiples of 6 up to 60: 60 ÷ 6 = <b>10</b> (6, 12, …, 60).`,
   `<b>Overlap:</b> numbers in both lists: 12, 24, 36, 48, 60 → <b>5</b>. These are the multiples of 12 (not 24: 12 is already in both lists).`,
   `Each of these 5 was counted twice, so subtract them once: 15 + 10 − 5 = <b>20</b>.`,
   `<b>Check with a list:</b> 4, 6, 8, 12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 44, 48, 52, 54, 56, 60 → 20 ✓`,
   `<b>Trap:</b> 25 = 15 + 10 counts 12, 24, 36, 48 and 60 twice.` ] },

{ t:'CP', skill:'CP.mult', ref:3, q:`From Town A to Town B there are 3 roads, and from Town B to Town C there are 4 roads. There are also 2 roads that go straight from Town A to Town C. Lee drives from A to C, and then drives back from C to A. He may use any roads, even the same ones again. How many different round trips are possible?`,
  c:['28','196','144','14','182'], a:1,
  h:[`First count the one-way trips from A to C: through B, OR straight.`, `One way: 3 × 4 + 2 = 14. The trip back is another step with the same number of choices (AND).`],
  steps:[
   `<b>Name the idea:</b> mixing AND and OR (card: work in steps). Count one way first, then the round trip.`,
   `<b>A to C through B:</b> a road A → B (3) AND a road B → C (4) → 3 × 4 = <b>12</b> routes.`,
   `<b>A to C straight:</b> <b>2</b> routes.`,
   `One way, A to C: through B OR straight → 12 + 2 = <b>14</b> routes.`,
   `<b>Back, C to A:</b> the same roads work backwards → also <b>14</b> routes.`,
   `Going AND coming back → multiply: 14 × 14 = <b>196</b>.`,
   `<b>Traps:</b> 28 = 14 + 14 adds the two trips, but Lee makes both trips (AND). 144 = 12 × 12 forgets the straight roads. 182 = 14 × 13 forbids using the same route again, but the problem allows it.` ] },

{ t:'CP', skill:'CP.mult', ref:3, q:`A "meal deal" has three parts: (1) a main: one of 4 sandwiches, one of 3 salads or one of 2 soups; (2) one of 3 drinks; (3) a side: one of 2 cookies, one of 3 fruits, or no side at all. How many different meal deals are possible?`,
  c:['135','432','162','18','54'], a:2,
  h:[`Inside each part, use OR (add). Then join the parts with AND (multiply).`, `Main: 4 + 3 + 2 = 9. Drink: 3. Side: 2 + 3 + 1 = 6.`],
  steps:[
   `<b>Name the idea:</b> OR inside each part, AND between the parts (card: work in steps).`,
   `<b>Main:</b> a sandwich OR a salad OR a soup → 4 + 3 + 2 = <b>9</b>.`,
   `<b>Drink:</b> <b>3</b>.`,
   `<b>Side:</b> a cookie OR a fruit OR nothing → 2 + 3 + 1 = <b>6</b>. "No side" is one more choice.`,
   `Every meal deal makes all three choices (AND) → 9 × 3 × 6 = <b>162</b>.`,
   `<b>Traps:</b> 135 = 9 × 3 × 5 forgets "no side". 432 = 4 × 3 × 2 × 3 × 2 × 3 multiplies everything, as if you got a sandwich AND a salad AND a soup. 54 = 9 × 6 forgets the drink.` ] },

{ t:'CP', skill:'CP.mult', ref:4, q:`How many 4-digit numbers are odd and have only prime digits? (The prime digits are 2, 3, 5 and 7.)`,
  c:['256','144','64','81','192'], a:4,
  h:[`Pickiest spot first: the units digit must be prime AND odd.`, `Units: 3, 5 or 7. The other three digits: any of 2, 3, 5, 7.`],
  steps:[
   `<b>Name the idea:</b> rules, fill the pickiest spot first (card: pickiest spot first). Draw 4 blanks: __ __ __ __.`,
   `<b>Units digit (pickiest):</b> prime AND odd. Of 2, 3, 5, 7, only 2 is even → 3, 5, 7 → <b>3</b> choices.`,
   `<b>Thousands digit:</b> any prime digit → <b>4</b>. (0 isn't prime, so the "first digit can't be 0" rule is already taken care of.)`,
   `<b>Hundreds and tens:</b> any prime digit → <b>4</b> each.`,
   `Multiply: 4 × 4 × 4 × 3 = <b>192</b>.`,
   `<b>Traps:</b> 256 = 4 × 4 × 4 × 4 forgets "odd". 81 = 3 × 3 × 3 × 3 makes every digit odd, but only the last digit decides if a number is odd. 64 uses only 3 blanks.` ] },

{ t:'CP', skill:'CP.case', ref:4, q:`How many 3-digit numbers have a units digit that is at least twice the hundreds digit? (For example, 316 counts because 6 is at least 2 × 3, but 425 does not.)`,
  c:['20','200','160','300','180'], a:1,
  h:[`Split into cases by the hundreds digit: 1, 2, 3, … For each one, which units digits work?`, `Hundreds 1: units 2 to 9 (8 choices). Hundreds 2: units 4 to 9. Keep going until no units digit works. The tens digit is free.`],
  steps:[
   `<b>Name the idea:</b> the units digit's choices <b>depend</b> on the hundreds digit (the pickiest spot), so split into cases, one case per hundreds digit. Count each case, then add (OR).`,
   `Hundreds 1: units at least 2 → 2 to 9 → <b>8</b>. Hundreds 2: units at least 4 → 4 to 9 → <b>6</b>.`,
   `Hundreds 3: units at least 6 → 6 to 9 → <b>4</b>. Hundreds 4: units at least 8 → 8, 9 → <b>2</b>.`,
   `Hundreds 5 or more: the units digit would need to be 10 or more → <b>0</b>. (And the hundreds digit can't be 0.)`,
   `(hundreds, units) pairs: 8 + 6 + 4 + 2 = <b>20</b>.`,
   `The tens digit is free → each pair goes with 10 tens digits: 20 × 10 = <b>200</b>.`,
   `<b>Traps:</b> 20 forgets the tens digit. 160 reads "at least twice" as "more than twice". 180 forgets the hundreds-4 case. 300 lets the hundreds digit be 0.` ] },

{ t:'CP', skill:'CP.mult', ref:5, q:`How many whole numbers from 1 to 300 are multiples of 3 but NOT multiples of 5?`,
  c:['100','40','20','80','60'], a:3,
  h:[`Count the multiples of 3 first. Then take away the ones that are also multiples of 5.`, `A multiple of 3 that is also a multiple of 5 is a multiple of 15.`],
  steps:[
   `<b>Name the idea:</b> counting multiples (card: counting a list), then removing the ones we don't want.`,
   `Multiples of 3 from 1 to 300: 300 ÷ 3 = <b>100</b>.`,
   `Which of these are also multiples of 5? A number that is a multiple of 3 AND of 5 is a multiple of 15: 15, 30, 45, …`,
   `Multiples of 15 from 1 to 300: 300 ÷ 15 = <b>20</b>.`,
   `Take them away: 100 − 20 = <b>80</b>.`,
   `<b>Check small:</b> from 1 to 15, the multiples of 3 are 3, 6, 9, 12, 15; take away 15 → 4 left. Formula: 15 ÷ 3 − 15 ÷ 15 = 5 − 1 = 4 ✓`,
   `<b>Traps:</b> 40 = 100 − 60 takes away ALL 60 multiples of 5, but most of them (like 10, 20, 25) were never in the multiples-of-3 list. 20 is the number to take away, not the answer.` ] },

{ t:'CP', skill:'CP.mult', ref:5, q:`How many 3-digit numbers are multiples of both 4 and 6?`,
  c:['75','37','74','150','83'], a:0,
  h:[`A multiple of both 4 and 6 is a multiple of their smallest common multiple. Is that 24 or 12?`, `Multiples of 12. The first 3-digit one is 108 = 12 × 9. The last is 996 = 12 × 83.`],
  steps:[
   `<b>Name the idea:</b> counting multiples in a range (card: counting a list). First find which multiples we need.`,
   `<b>Multiples of both 4 and 6:</b> they are 12, 24, 36, … The smallest is 12, not 24 (12 = 4 × 3 = 6 × 2). So we need the <b>multiples of 12</b>.`,
   `<b>First 3-digit multiple of 12:</b> 12 × 8 = 96 is too small, 12 × 9 = <b>108</b> ✓.`,
   `<b>Last:</b> 12 × 84 = 1008 is too big, 12 × 83 = <b>996</b> ✓.`,
   `The list is 12 × 9, 12 × 10, …, 12 × 83. Count 9 to 83: 83 − 9 + 1 = <b>75</b>.`,
   `<b>Traps:</b> 37 counts multiples of 24 (4 × 6), but 12 is already a multiple of both. 74 forgets the +1. 83 counts from 12 instead of from 108. 150 counts the multiples of 6 only.` ] }
];
LP.forEach(p => { p.ref = p.lp; });                       // each practice problem's "📘 Review the lesson card" button
const Q = LP.concat(HARD);                                // lesson practice first (in card order), then the harder problems

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'Why make an organized list?', model: 'Following a rule (like "fewest dimes first" or "A first") makes sure you don\'t miss any and don\'t count any twice.' },
 { q: 'When do you multiply?', model: 'When you make one choice AND another, and every choice gets made. Each branch of the tree splits into the same number of new branches, so you are adding equal groups.' },
 { q: 'When do you add?', model: 'When you pick just ONE thing from group A OR group B. If something is in both groups, subtract it once.' },
 { q: 'How do you count when a problem mixes AND and OR?', model: 'Split it into steps. Inside a step, add the OR options (and count "nothing" if it is allowed). Then multiply the steps. Different whole plans get added.' },
 { q: 'Which spot do you fill first?', model: 'The pickiest one: the spot with a rule, like "even" or "can\'t be 0". The first digit of a number is never 0.' },
 { q: 'How many whole numbers are there from m to n?', model: 'n − m + 1. Subtracting counts the gaps, and there is one more number than gaps. For multiples, write the first and last as k × something and count the somethings.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });
// ⚡ One-line summary at the top of each card (parent, 2026-12-21: "the explanation is too long; add one sentence or the equation at the top, and how to change it for different questions"). Added only; nothing above was changed.
const QUICK = [
 { rule: `To count ways, make an organized list: fix the first choice, then go through the rest in order.`, vary: [`Coins for 30¢ → start with the most dimes, then one fewer each row`, `2-digit numbers with digit sum 5 → tens digit 1, then 2, then 3, …`, `Too many to list → use the rules on the next cards`] },
 { rule: `Choose one thing AND another → multiply: ways = a × b × c.`, vary: [`3 shirts AND 2 pants AND 2 hats → 3 × 2 × 2`, `Each light on or off → one 2 for each light: 2 × 2 × …`, `Each topping in or out → 2 choices per topping`] },
 { rule: `Pick just ONE thing from this group OR that group → add: a + b.`, vary: [`6 apples or 2 pears → 6 + 2`, `Something in both groups → subtract it once: a + b − both`, `Multiples of 2 OR 5 up to 10 → 5 + 2 − 1 = 6`] },
 { rule: `Work in steps: add inside a step (OR), then multiply the steps (AND).`, vary: [`A color AND (a picture OR a word) → colors × (pictures + words)`, `Main (sandwich OR salad) AND a drink → (a + b) × c`, `"Or skip it" → add 1 for the empty choice`] },
 { rule: `Fill the spot with the most rules first, then the others.`, vary: [`3-digit numbers → the first digit can't be 0: 9 choices`, `Even numbers → choose the last digit first`, `Multiples of 5 → the last digit is 0 or 5`] },
 { rule: `Whole numbers from m to n: n − m + 1 of them.`, vary: [`Pages 15 to 40 → 40 − 15 + 1 = 26`, `Multiples of 6 up to 100 → 100 ÷ 6 = 16 (round down)`, `Multiples of 3 from 20 to 50 → first 21, last 48 → (48 − 21) ÷ 3 + 1 = 10`] }
];
lessonCards.forEach((c, i) => { if (QUICK[i]) c.quick = QUICK[i]; });

registerSet({
  id: '2026-12-22-cp-counting', kind: 'practice', warmupFrom: '2026-12-11-probability', limitMin: 40, color: '#7a4fd8',
  titleText: 'Counting & Probability Day 2: Counting Choices', title: '🎲 Counting & Probability · Day 2: Counting Choices',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Counting choices, step by step: OR means add, AND means multiply. After each lesson card you practice that idea right away. Every "Your turn" question has a 💡 hint and a 🪜 step-by-step solution if you need them.</p>
    <p>After the lesson: 8 harder problems (each with a full explanation) and 8 real AMC problems.</p>`,
  lessonCards, topics: TOPIC, questions: Q, interleave: true, realN: 8, realStretch: 0
});
})();
