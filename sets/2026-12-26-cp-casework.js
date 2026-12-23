// Daily set. Counting & Probability restart, Day 5: casework and counting the opposite. Interleaved format (see CLAUDE.md
// "Interleaved lesson format"): each card's check has a hint + step-by-step solution; questions with lp = k are the practice
// problems shown right after card k; the rest are the 8 harder problems (AMC #8–14 level); the engine adds 8 real AMC.
// Written 2026-12-22 to replace the old 2026-12-10-casework lesson (he never did it): new, simpler problems, full lists for
// small cases, one idea per card. Builds on Days 1–4 ("at least one = all − none", AND multiply / OR add, n − m + 1, C(n, k)).
(function () {
const TOPIC = { CP: 'Counting & Probability' };

const boardSVG = `<svg width="150" height="150" viewBox="-5 -5 160 160" style="display:block;margin:8px 0">
  <rect x="0" y="0" width="100" height="100" fill="#7a4fd8" fill-opacity="0.18"/>
  <g stroke="#9aa7c2" stroke-width="2" fill="none">
    <rect x="0" y="0" width="150" height="150"/>
    <line x1="50" y1="0" x2="50" y2="150"/><line x1="100" y1="0" x2="100" y2="150"/>
    <line x1="0" y1="50" x2="150" y2="50"/><line x1="0" y1="100" x2="150" y2="100"/>
  </g>
  <rect x="0" y="0" width="100" height="100" fill="none" stroke="#7a4fd8" stroke-width="5"/>
</svg>`;

const vennSVG = `<svg viewBox="0 0 240 130" width="240" height="130" role="img" aria-label="Two circles: 5 kids like only cats, 3 like both, 3 like only dogs" style="display:block;margin:8px 0">
  <circle cx="90" cy="72" r="52" fill="#7a4fd8" fill-opacity="0.15" stroke="#7a4fd8" stroke-width="2"/>
  <circle cx="150" cy="72" r="52" fill="#2f8f6f" fill-opacity="0.15" stroke="#2f8f6f" stroke-width="2"/>
  <text x="70" y="13" text-anchor="middle" font-size="13" fill="currentColor">🐱 cats (8)</text>
  <text x="172" y="13" text-anchor="middle" font-size="13" fill="currentColor">🐶 dogs (6)</text>
  <text x="62" y="78" text-anchor="middle" font-size="17" fill="currentColor">5</text>
  <text x="120" y="78" text-anchor="middle" font-size="17" font-weight="bold" fill="currentColor">3</text>
  <text x="178" y="78" text-anchor="middle" font-size="17" fill="currentColor">3</text>
</svg>`;

const lessonCards = [
{ title: '🗺 Big picture: split it into cases, and watch for two dangers',
  html: `<p>Sometimes one rule doesn't fit the whole problem. Then you <b>split it into cases</b>, count each case, and put them together.</p>
  <p>Casework has exactly <b>two dangers</b>:</p>
  <ul><li>😬 <b>Missing a case</b> → your answer is too <b>small</b>.</li>
  <li>😬 <b>Counting something twice</b> → your answer is too <b>big</b>.</li></ul>
  <div class="ex"><b>Example:</b> how many of the numbers from 1 to 20 have at least one digit 1?<br>
  <b>List 1, ones digit is 1:</b> 1, 11 → <b>2</b><br>
  <b>List 2, tens digit is 1:</b> 10, 11, 12, 13, 14, 15, 16, 17, 18, 19 → <b>10</b><br>
  2 + 10 = 12? ❌ Look: <b>11</b> is on <b>both</b> lists. It got counted twice.<br>
  Fix: 2 + 10 − 1 = <b>11</b> ✓ (1, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19)</div>
  <div class="why"><b>The other danger:</b> if you only thought about "10 to 19", you'd get 10 and miss the number <b>1</b> by itself. That's a missing case.</div>
  <p class="big">Every thing gets counted exactly once: no case missing, nothing counted twice.</p>
  <div class="amc"><b>🧭 Today's tools:</b> ① split by one key feature, ② fix the overlap, ③ count the opposite, ④ pick the easier way, ⑤ digit problems.</div>`,
  check: { q: `How many of the numbers from 1 to 40 have at least one digit 3?`, c: ['12', '13', '14', '10', '4'], a: 1,
    hint: `Make two lists: numbers whose ones digit is 3, and numbers whose tens digit is 3. Is any number on both lists?`,
    steps: [`<b>List 1, ones digit 3:</b> 3, 13, 23, 33 → <b>4</b>.`,
      `<b>List 2, tens digit 3:</b> 30, 31, 32, 33, 34, 35, 36, 37, 38, 39 → <b>10</b>.`,
      `<b>33</b> is on both lists, so it was counted twice. Take it away once: 4 + 10 − 1 = <b>13</b>.`,
      `<b>Traps:</b> 14 counts 33 twice. 12 misses the number 3 by itself. 10 forgets the ones-digit list.`],
    why: `4 (ones digit 3) + 10 (thirties) − 1 (33 was on both) = 13.` } },

{ title: '1. Split by ONE key feature, then add the cases',
  html: `<p>Pick <b>one feature</b> that sorts everything into cases: the size, the first digit, or <b>how many</b> of something you use. Count each case, then <b>add</b>.</p>
  <div class="ex"><b>Pay 30¢ using dimes (10¢) and nickels (5¢).</b> Split by the number of dimes:<br>
  0 dimes → 6 nickels<br>
  1 dime → 4 nickels<br>
  2 dimes → 2 nickels<br>
  3 dimes → 0 nickels<br>
  Once you pick the dimes, the nickels are decided. Total: <b>4</b> ways.</div>
  <div class="ex"><b>How many squares of any size are on a 3 × 3 board?</b> Split by size:<br>
  ${boardSVG}
  1 × 1 squares: <b>9</b><br>
  2 × 2 squares (one is shaded): it can start in 3 − 2 + 1 = 2 columns and 2 rows → 2 × 2 = <b>4</b><br>
  3 × 3 squares: the whole board → <b>1</b><br>
  Total: 9 + 4 + 1 = <b>14</b>.</div>
  <p class="big">Cases by one feature: count each case, then add (OR → add).</p>
  <div class="why"><b>Why adding works:</b> every square has exactly <b>one</b> size, so it lands in exactly one case. Nothing is missed and nothing is in two cases.</div>
  <div class="amc"><b>🧭 Check your cases:</b> start at the smallest case and go up to the biggest. Don't forget the "0" case (0 dimes) or the "everything" case (the whole board).</div>`,
  check: { q: `How many squares of any size are on a 4 × 4 board (4 rows of 4 small squares)?`, c: ['16', '29', '30', '26', '25'], a: 2,
    hint: `Split by size: 1 × 1, 2 × 2, 3 × 3 and 4 × 4. A k × k square can start in 4 − k + 1 columns and the same number of rows.`,
    steps: [`<b>1 × 1:</b> 4 × 4 = <b>16</b>.`,
      `<b>2 × 2:</b> it can start in 4 − 2 + 1 = 3 columns and 3 rows → 3 × 3 = <b>9</b>.`,
      `<b>3 × 3:</b> 4 − 3 + 1 = 2 columns and 2 rows → 2 × 2 = <b>4</b>. <b>4 × 4:</b> the whole board → <b>1</b>.`,
      `Add the cases: 16 + 9 + 4 + 1 = <b>30</b>.`,
      `<b>Traps:</b> 16 counts only the small squares. 29 forgets the whole board. 26 forgets the 3 × 3 squares.`],
    why: `By size: 16 + 9 + 4 + 1 = 30.` } },

{ title: '2. Two lists that overlap: A or B = A + B − both',
  html: `<p>In a class, <b>8</b> kids like cats 🐱, <b>6</b> like dogs 🐶, and <b>3</b> of them like <b>both</b>. How many kids like cats or dogs?</p>
  ${vennSVG}
  <div class="ex"><b>Read the picture:</b> the 3 in the middle are inside <b>both</b> circles.<br>
  Only cats: 8 − 3 = <b>5</b>. &nbsp; Both: <b>3</b>. &nbsp; Only dogs: 6 − 3 = <b>3</b>.<br>
  Cats or dogs: 5 + 3 + 3 = <b>11</b>.<br>
  Shortcut: 8 + 6 − 3 = <b>11</b> ✓</div>
  <p class="big">A or B = A + B − both</p>
  <div class="why"><b>Why subtract:</b> when you add 8 + 6 = 14, the 3 kids in the middle are counted twice (once as cat kids, once as dog kids). Subtract them once, and everyone is counted once.</div>
  <div class="ex"><b>With numbers:</b> from 1 to 20, how many are even <b>or</b> a multiple of 3?<br>
  Even: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20 → <b>10</b><br>
  Multiples of 3: 3, 6, 9, 12, 15, 18 → <b>6</b><br>
  Both (multiples of 6): 6, 12, 18 → <b>3</b><br>
  10 + 6 − 3 = <b>13</b>. The list: 2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20 ✓</div>
  <div class="amc"><b>🧭 "Neither":</b> kids who like neither = (all the kids) − (cats or dogs). If the class has 15 kids: 15 − 11 = 4 like neither.</div>`,
  check: { q: `In a class of 25 kids, 14 have a dog, 9 have a cat, and 4 have both a dog and a cat. How many kids have a dog or a cat (or both)?`, c: ['19', '23', '15', '6', '10'], a: 0,
    hint: `Adding 14 + 9 counts the 4 kids with both pets twice.`,
    steps: [`Add the two lists: 14 + 9 = <b>23</b>.`,
      `The 4 kids with both pets are in that 23 <b>twice</b>.`,
      `Subtract them once: 23 − 4 = <b>19</b>.`,
      `Picture check: only dog 14 − 4 = 10, both 4, only cat 9 − 4 = 5 → 10 + 4 + 5 = 19 ✓`,
      `<b>Traps:</b> 23 counts the 4 twice. 15 subtracts them twice. 6 is the kids with neither pet (25 − 19). 10 is "dog only".`],
    why: `14 + 9 − 4 = 19.` } },

{ title: '3. Count the opposite: wanted = all − opposite',
  html: `<p>Some questions have lots of cases, but their <b>opposite</b> has just one easy case. Count the opposite and subtract.</p>
  <div class="ex"><b>Flip 3 coins. How many outcomes have at least one head?</b><br>
  All 8 outcomes: HHH, HHT, HTH, HTT, THH, THT, TTH, TTT<br>
  The opposite of "at least one head" is "<b>no</b> heads": only TTT.<br>
  8 − 1 = <b>7</b> ✓</div>
  <div class="ex"><b>Two-digit numbers whose two digits are different:</b><br>
  All two-digit numbers: 10 to 99 → <b>90</b> (not 100: a two-digit number can't start with 0).<br>
  Opposite, both digits the same: 11, 22, 33, 44, 55, 66, 77, 88, 99 → <b>9</b>.<br>
  90 − 9 = <b>81</b>.</div>
  <div class="ex"><b>3-digit numbers made from the digits 1, 2, 3 (a digit may repeat) that have a repeated digit:</b><br>
  All: 3 × 3 × 3 = <b>27</b>.<br>
  Opposite, all digits different: 123, 132, 213, 231, 312, 321 → <b>6</b>.<br>
  27 − 6 = <b>21</b>.</div>
  <p class="big">Wanted = all − opposite</p>
  <div class="why"><b>Opposite pairs to know:</b> "at least one" ↔ "none". "Not all the same" ↔ "all the same". "Has a repeated digit" ↔ "all digits different".<br>
  <b>Why it works:</b> every outcome is either wanted or not, never both. So wanted + opposite = all.</div>
  <div class="amc"><b>⚠️ Count "all" carefully:</b> the leading-zero rule applies to "all" AND to the opposite.</div>`,
  check: { q: `How many two-digit numbers (10 to 99) have at least one odd digit?`, c: ['20', '65', '75', '50', '70'], a: 4,
    hint: `Opposite: NO odd digit, so both digits are even. Careful: the tens digit can't be 0.`,
    steps: [`All two-digit numbers: 10 to 99 → <b>90</b>.`,
      `Opposite: both digits even. Tens digit: 2, 4, 6 or 8 (<b>not 0</b>) → <b>4</b>. Ones digit: 0, 2, 4, 6 or 8 → <b>5</b>. 4 × 5 = <b>20</b>.`,
      `At least one odd digit: 90 − 20 = <b>70</b>.`,
      `<b>Traps:</b> 65 = 90 − 25 lets the tens digit be 0 in the opposite. 75 = 100 − 25 counts 00 to 99. 20 is the opposite. 50 counts only the odd tens digits and misses numbers like 21.`],
    why: `90 − (4 × 5) = 90 − 20 = 70.` } },

{ title: '4. Pick the easier way: cases or the opposite?',
  html: `<p>Before you count, ask: <b>which side has fewer cases, what I want or its opposite?</b></p>
  <div class="ex"><b>Flip 4 coins (16 outcomes). How many have at least one head?</b><br>
  <b>Way 1, cases:</b><br>
  exactly 1 head: HTTT, THTT, TTHT, TTTH → 4<br>
  exactly 2 heads: HHTT, HTHT, HTTH, THHT, THTH, TTHH → 6<br>
  exactly 3 heads: HHHT, HHTH, HTHH, THHH → 4<br>
  exactly 4 heads: HHHH → 1<br>
  4 + 6 + 4 + 1 = <b>15</b> (four cases)<br>
  <b>Way 2, the opposite:</b> no heads is just TTTT. 16 − 1 = <b>15</b> ✓ (one step!)</div>
  <div class="ex"><b>But "exactly 2 heads"?</b> Now the direct way is easier: it's just the one case above → <b>6</b>. The opposite would need 0, 1, 3 and 4 heads.</div>
  <div class="ex"><b>"At least 2 heads" with 3 coins:</b> the opposite is "0 heads OR 1 head" (two cases).<br>
  All 8 − (0 heads: 1) − (1 head: 3) = <b>4</b>. Check: HHT, HTH, THH, HHH → 4 ✓</div>
  <p class="big">"Exactly …" → count directly. "At least one", "not all" → all − opposite.</p>
  <div class="why"><b>Why check both ways:</b> counting a problem the other way catches a missing case or a double count. Both ways must give the same number.</div>`,
  check: { q: `A coin is flipped 5 times. Of the 32 possible outcomes (like HHTHT), how many have at least 2 heads?`, c: ['31', '27', '10', '26', '16'], a: 3,
    hint: `The opposite of "at least 2 heads" is "0 heads or exactly 1 head". Count both and subtract them.`,
    steps: [`All outcomes: <b>32</b>.`,
      `Opposite, case 1: 0 heads → TTTTT → <b>1</b>.`,
      `Opposite, case 2: exactly 1 head → the H can be in any of the 5 spots → <b>5</b>.`,
      `At least 2 heads: 32 − 1 − 5 = <b>26</b>.`,
      `<b>Traps:</b> 31 only takes away "0 heads". 27 only takes away "1 head". 10 is "exactly 2 heads". 16 is just half of 32.`],
    why: `32 − (0 heads: 1) − (1 head: 5) = 26.` } },

{ title: '5. Digit problems: go case by case on the first digit',
  html: `<p>Digit problems are casework playgrounds. Go case by case on the <b>first digit</b>, and remember: <b>the first digit can't be 0</b>, and no digit is bigger than 9.</p>
  <div class="ex"><b>Digit sums:</b> 3-digit numbers whose digits add up to 3.<br>
  First digit 1 → the other two add to 2: 102, 111, 120 → <b>3</b><br>
  First digit 2 → the other two add to 1: 201, 210 → <b>2</b><br>
  First digit 3 → the other two add to 0: 300 → <b>1</b><br>
  Total: 3 + 2 + 1 = <b>6</b>.</div>
  <div class="ex"><b>Palindromes</b> (read the same both ways, like 373): a 3-digit palindrome looks like ABA. The first half decides it.<br>
  A = 1: 101, 111, 121, …, 191 → 10. Same for A = 2 to 9.<br>
  A: <b>9</b> choices (not 0). B: <b>10</b> choices. 9 × 10 = <b>90</b>.</div>
  <div class="ex"><b>Increasing digits</b> using only 1 to 5 (2-digit numbers like 24, where the second digit is bigger):<br>
  Tens 1: 12, 13, 14, 15 → 4 &nbsp;·&nbsp; Tens 2: 23, 24, 25 → 3 &nbsp;·&nbsp; Tens 3: 34, 35 → 2 &nbsp;·&nbsp; Tens 4: 45 → 1<br>
  4 + 3 + 2 + 1 = <b>10</b>. (Same as choosing 2 of the 5 digits: once you pick them, the order is forced.)</div>
  <p class="big">Digit problems: cases by the first digit (it can't be 0), then add.</p>
  <div class="amc"><b>🧭 Two traps at the edges:</b> 0 can't lead, and the last case (like 300) is easy to forget. Check both ends.</div>`,
  check: { q: `How many 3-digit numbers have digits that add up to 5? (Like 230 or 113.)`, c: ['21', '15', '14', '10', '5'], a: 1,
    hint: `Go case by case on the first digit: 1, 2, 3, 4 or 5. If the first digit is 1, the other two digits add to 4: 04, 13, 22, 31, 40.`,
    steps: [`First digit 1: the other two add to 4 → 04, 13, 22, 31, 40 → <b>5</b>.`,
      `First digit 2: they add to 3 → 03, 12, 21, 30 → <b>4</b>. First digit 3: add to 2 → <b>3</b>. First digit 4: add to 1 → <b>2</b>. First digit 5: 500 → <b>1</b>.`,
      `Add the cases: 5 + 4 + 3 + 2 + 1 = <b>15</b>.`,
      `<b>Traps:</b> 21 lets the first digit be 0 (like 050). 14 forgets 500. 10 is the count for digit sum 4.`],
    why: `First digit 1, 2, 3, 4, 5 gives 5 + 4 + 3 + 2 + 1 = 15.` } }
];

// ✏️ practice right after each card (lp = the card's index). Same idea as the card, with hints and a full explanation.
const LP = [
{ lp:0, t:'CP', skill:'CP.case', q:`A book has pages numbered 1 to 60. How many page numbers have at least one digit 5?`,
  c:['16','6','14','15','10'], a:3,
  h:[`Two lists: ones digit 5 (5, 15, 25, …) and tens digit 5 (50 to 59).`, `One page is on both lists. Which one?`],
  steps:[`<b>Ones digit 5:</b> 5, 15, 25, 35, 45, 55 → <b>6</b>.`, `<b>Tens digit 5:</b> 50, 51, …, 59 → <b>10</b>.`, `<b>55</b> is on both lists, so subtract it once: 6 + 10 − 1 = <b>15</b>.`, `<b>Traps:</b> 16 counts 55 twice. 14 misses page 5. 10 only counts the fifties.`] },

{ lp:1, t:'CP', skill:'CP.case', q:`In how many ways can you make 35¢ using nickels (5¢), dimes (10¢) and quarters (25¢)? You don't have to use every kind of coin.`,
  c:['6','4','5','7','8'], a:0,
  h:[`Split by the number of quarters: 0 or 1. (2 quarters is already 50¢, too much.)`, `In each case, split by the number of dimes. The nickels fill the rest. Don't forget "0 dimes".`],
  steps:[`Key feature: the number of quarters. 2 quarters = 50¢ is too much, so the cases are <b>0</b> or <b>1</b> quarter.`, `<b>0 quarters:</b> 35¢ from dimes and nickels. Dimes can be 0, 1, 2 or 3 (then 7, 5, 3 or 1 nickels) → <b>4</b> ways.`, `<b>1 quarter:</b> 10¢ left. 1 dime, or 0 dimes and 2 nickels → <b>2</b> ways.`, `Add the cases: 4 + 2 = <b>6</b>.`, `<b>Traps:</b> 4 forgets the 1-quarter case. 5 misses one "0 dimes" way.`] },

{ lp:1, t:'CP', skill:'CP.case', q:`A strip of paper has 5 squares in a row. How many rectangles can you find in it? (A rectangle is 1 or more whole squares next to each other; a single square counts.)`,
  c:['5','14','25','10','15'], a:4,
  h:[`Split by length: 1 square long, 2 long, 3, 4 or 5.`, `A rectangle k squares long can start in 5 − k + 1 places.`],
  steps:[`Split by length. A rectangle k squares long can start in 5 − k + 1 places (the n − m + 1 rule).`, `Length 1: <b>5</b>. Length 2: <b>4</b>. Length 3: <b>3</b>. Length 4: <b>2</b>. Length 5: <b>1</b> (the whole strip).`, `Add the cases: 5 + 4 + 3 + 2 + 1 = <b>15</b>.`, `<b>Traps:</b> 5 counts only single squares. 14 forgets the whole strip. 10 forgets the single squares.`] },

{ lp:2, t:'CP', skill:'CP.case', q:`How many numbers from 1 to 30 are multiples of 2 or multiples of 5 (or both)?`,
  c:['21','15','18','12','3'], a:2,
  h:[`Multiples of 2: 30 ÷ 2. Multiples of 5: 30 ÷ 5. Which numbers are on both lists?`, `Both = multiples of 10: 10, 20, 30.`],
  steps:[`Multiples of 2: 2, 4, …, 30 → <b>15</b>.`, `Multiples of 5: 5, 10, 15, 20, 25, 30 → <b>6</b>.`, `Both (multiples of 10): 10, 20, 30 → <b>3</b>. They were counted twice.`, `15 + 6 − 3 = <b>18</b>.`, `<b>Traps:</b> 21 forgets to subtract the overlap. 12 is the numbers that are neither (30 − 18). 15 counts only the even numbers.`] },

{ lp:2, t:'CP', skill:'CP.case', q:`A camp has 30 kids. 17 kids swim, 12 kids play tennis, and 5 kids do both. How many kids do neither?`,
  c:['1','6','24','12','7'], a:1,
  h:[`First find how many kids swim or play tennis: 17 + 12 − 5.`, `Neither = all 30 kids − (swim or tennis).`],
  steps:[`Swim or tennis: 17 + 12 − 5 = <b>24</b>. (The 5 were counted twice.)`, `Neither: 30 − 24 = <b>6</b>.`, `Picture check: swim only 12, both 5, tennis only 7, neither 6 → 12 + 5 + 7 + 6 = 30 ✓`, `<b>Traps:</b> 1 = 30 − 29 forgets to subtract the 5 who do both. 24 is "swim or tennis", not "neither". 12 is "swim only" and 7 is "tennis only".`] },

{ lp:3, t:'CP', skill:'CP.case', q:`A secret code has 3 letters. Each letter is A, B or C, and letters may repeat (like ABA or CCC). How many codes have at least one A?`,
  c:['12','27','8','19','9'], a:3,
  h:[`All codes: 3 × 3 × 3. Opposite of "at least one A": no A at all.`, `No A: each letter is B or C → 2 × 2 × 2.`],
  steps:[`All codes: 3 × 3 × 3 = <b>27</b>.`, `Opposite, no A: each of the 3 letters is B or C → 2 × 2 × 2 = <b>8</b>.`, `At least one A: 27 − 8 = <b>19</b>.`, `<b>Traps:</b> 12 counts only "exactly one A" and misses codes like AAB and AAA. 8 is the opposite. 27 forgets to subtract. 9 counts only codes that start with A.`] },

{ lp:3, t:'CP', skill:'CP.case', q:`Using only the digits 1, 2, 3 and 4 (a digit may be used more than once), how many 3-digit numbers have at least one digit that repeats (like 121 or 444)?`,
  c:['40','24','64','36','60'], a:0,
  h:[`All: 4 × 4 × 4. Opposite of "has a repeat": all 3 digits different.`, `All different: 4 × 3 × 2.`],
  steps:[`All numbers: 4 × 4 × 4 = <b>64</b>.`, `Opposite, all digits different: 4 × 3 × 2 = <b>24</b>.`, `Has a repeat: 64 − 24 = <b>40</b>.`, `<b>Traps:</b> 36 counts only "exactly two the same" and misses 111, 222, 333, 444. 60 = 64 − 4 subtracts "all the same", which is the wrong opposite. 24 is the opposite.`] },

{ lp:4, t:'CP', skill:'CP.case', q:`A coin is flipped 4 times. Of the 16 possible outcomes, how many have at least 2 tails?`,
  c:['15','12','6','5','11'], a:4,
  h:[`The opposite of "at least 2 tails" is "0 tails or exactly 1 tail".`, `0 tails: HHHH. Exactly 1 tail: the T can be in any of 4 spots.`],
  steps:[`All outcomes: <b>16</b>.`, `Opposite: 0 tails (HHHH) → <b>1</b>. Exactly 1 tail (THHH, HTHH, HHTH, HHHT) → <b>4</b>.`, `At least 2 tails: 16 − 1 − 4 = <b>11</b>.`, `Direct check: 2 tails 6 + 3 tails 4 + 4 tails 1 = 11 ✓`, `<b>Traps:</b> 15 only takes away "0 tails". 12 only takes away "1 tail". 6 is "exactly 2 tails". 5 misses the "exactly 2 tails" case.`] },

{ lp:4, t:'CP', skill:'CP.case', q:`Two dice (6 sides each) are rolled. Of the 36 possible outcomes, how many have a sum of at least 4?`,
  c:['34','35','33','3','9'], a:2,
  h:[`Sums from 4 to 12 are lots of cases. The opposite is a sum of 2 or 3.`, `Sum 2: (1, 1). Sum 3: (1, 2) and (2, 1).`],
  steps:[`Pick the easier way: "at least 4" is 9 different sums. The opposite (sum 2 or 3) is tiny.`, `Sum 2: (1, 1) → <b>1</b>. Sum 3: (1, 2) and (2, 1) → <b>2</b>. Opposite: <b>3</b> outcomes.`, `Sum at least 4: 36 − 3 = <b>33</b>.`, `<b>Traps:</b> 34 counts sum 3 only once, but (1, 2) and (2, 1) are different outcomes. 35 forgets sum 3. 3 is the opposite. 9 counts the possible sums (4 to 12), not the outcomes.`] },

{ lp:5, t:'CP', skill:'CP.case', q:`A palindrome reads the same forwards and backwards, like 343. How many 3-digit palindromes are even?`,
  c:['45','40','50','90','20'], a:1,
  h:[`A 3-digit palindrome is ABA. Its last digit is A, and so is its first digit.`, `Even → A is even. First digit → A is not 0. B is anything.`],
  steps:[`A 3-digit palindrome looks like ABA.`, `Even → the last digit A is even. But A is also the first digit, so A can't be 0. A is 2, 4, 6 or 8 → <b>4</b> choices.`, `B: any digit 0 to 9 → <b>10</b> choices.`, `4 × 10 = <b>40</b>.`, `<b>Traps:</b> 45 is half of all 90 palindromes, but the even ones lose the choice A = 0. 50 lets A be 0. 20 makes B even too, but B can be anything.`] },

{ lp:5, t:'CP', skill:'CP.case', q:`How many two-digit numbers have a ones digit that is bigger than the tens digit (like 27 or 59)?`,
  c:['45','72','9','36','81'], a:3,
  h:[`Go case by case on the tens digit. Tens digit 1: the ones digit is 2 to 9.`, `Tens 1 → 8 numbers, tens 2 → 7, … tens 8 → 1 (89), tens 9 → 0.`],
  steps:[`Cases by the tens digit (1 to 9; it can't be 0).`, `Tens 1: 12 to 19 → <b>8</b>. Tens 2: 23 to 29 → <b>7</b>. Tens 3 → <b>6</b>, … tens 8: 89 → <b>1</b>. Tens 9: none → <b>0</b>.`, `8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = <b>36</b>.`, `Check: it's choosing 2 different digits from 1 to 9 (0 can't be used, it would have to go first): 9 × 8 ÷ 2 = 36 ✓`, `<b>Traps:</b> 45 lets the tens digit be 0 (like 05). 81 counts every number with two different digits. 72 counts each pair of digits twice.`] }
];

// 💪 8 harder problems (AMC #8–14 level), each with a detailed step-by-step explanation
const HARD = [
{ t:'CP', skill:'CP.case', ref:0, q:`A book has pages numbered 1 to 120. How many page numbers have at least one digit 1?`,
  c:['40','41','19','21','39'], a:0,
  h:[`Split the pages into two parts: 1 to 99, and 100 to 120.`, `For 1 to 99: ones digit 1 (1, 11, …, 91) and tens digit 1 (10 to 19). One number is on both lists. For 100 to 120: every page starts with 1.`],
  steps:[
   `<b>Idea (card 0):</b> split into cases, then make sure no case is missing and nothing is counted twice.`,
   `<b>Why split at 100?</b> Pages 100 to 120 all start with 1, so they are easy. Pages 1 to 99 need the two-list method.`,
   `<b>Pages 1 to 99, ones digit 1:</b> 1, 11, 21, 31, 41, 51, 61, 71, 81, 91 → <b>10</b>.`,
   `<b>Pages 1 to 99, tens digit 1:</b> 10 to 19 → <b>10</b>. Page 11 is on both lists → 10 + 10 − 1 = <b>19</b>.`,
   `<b>Pages 100 to 120:</b> each one has a 1 in front → 120 − 100 + 1 = <b>21</b> pages.`,
   `The two parts don't overlap, so add: 19 + 21 = <b>40</b>.`,
   `<b>Traps:</b> 41 counts page 11 twice. 39 misses page 1. 19 forgets pages 100 to 120. 21 counts only pages 100 to 120.` ] },

{ t:'CP', skill:'CP.case', ref:1, q:`A chocolate bar is a rectangle made of 2 rows with 3 small squares in each row (6 small squares). How many rectangles of any size can you find in it? (Squares count as rectangles, and every rectangle is made of whole small squares.)`,
  c:['6','8','17','12','18'], a:4,
  h:[`Split by size: how many squares wide (1, 2 or 3) and how many tall (1 or 2).`, `A rectangle w squares wide can start in 3 − w + 1 columns. One h squares tall can start in 2 − h + 1 rows. Multiply, then add up all the sizes.`],
  steps:[
   `<b>Idea (card 1):</b> split by one key feature, the <b>size</b> (width × height), count each size, then add.`,
   `<b>How to count one size:</b> a rectangle w wide fits in 3 − w + 1 spots across, and h tall fits in 2 − h + 1 spots down (the n − m + 1 rule). Across AND down → multiply.`,
   `<b>1 row tall</b> (2 spots down): 1 wide: 3 × 2 = <b>6</b>. 2 wide: 2 × 2 = <b>4</b>. 3 wide: 1 × 2 = <b>2</b>. Subtotal 12.`,
   `<b>2 rows tall</b> (1 spot down): 1 wide: 3 × 1 = <b>3</b>. 2 wide: 2 × 1 = <b>2</b>. 3 wide (the whole bar): <b>1</b>. Subtotal 6.`,
   `Add all the cases: 12 + 6 = <b>18</b>.`,
   `<b>Check with choosing:</b> a rectangle is decided by 2 of the 4 up-and-down lines (C(4, 2) = 6) and 2 of the 3 side-to-side lines (C(3, 2) = 3). 6 × 3 = 18 ✓`,
   `<b>Traps:</b> 6 counts only the small squares. 8 counts only the squares (6 small + 2 big). 12 forgets the 2-row-tall rectangles. 17 forgets the whole bar.` ] },

{ t:'CP', skill:'CP.case', ref:2, q:`In a class of 30 students, 18 play the piano, 15 play the guitar, and 4 play neither. How many students play both the piano and the guitar?`,
  c:['3','11','7','26','33'], a:2,
  h:[`First: how many students play at least one of the two? Take away the 4 who play neither.`, `Piano + guitar = 18 + 15 counts the "both" students twice. Compare it with the number who play at least one.`],
  steps:[
   `<b>Idea (card 2):</b> A or B = A + B − both. Here we know "A or B" and want "both", so we run the rule backwards.`,
   `<b>Play at least one:</b> 30 − 4 (neither) = <b>26</b>.`,
   `<b>Add the two lists:</b> 18 + 15 = <b>33</b>. That is 7 more than 26, because every "both" student was counted twice.`,
   `<b>Both:</b> 33 − 26 = <b>7</b>.`,
   `<b>Picture check:</b> piano only 18 − 7 = 11, both 7, guitar only 15 − 7 = 8, neither 4 → 11 + 7 + 8 + 4 = 30 ✓`,
   `<b>Traps:</b> 3 = 33 − 30 forgets the 4 who play neither. 11 is "piano only". 26 is "at least one". 33 is the two lists added with no fix.` ] },

{ t:'CP', skill:'CP.case', ref:3, q:`How many 3-digit numbers have at least one even digit? (0 counts as even.)`,
  c:['875','125','450','775','350'], a:3,
  h:[`"At least one even" has lots of cases. The opposite is "all three digits odd".`, `All 3-digit numbers: 100 to 999 → 900. All odd: each digit is 1, 3, 5, 7 or 9.`],
  steps:[
   `<b>Idea (card 3):</b> "at least one" → count the opposite and subtract.`,
   `<b>All 3-digit numbers:</b> 100 to 999 → 999 − 100 + 1 = <b>900</b>.`,
   `<b>Opposite, all digits odd:</b> each digit is 1, 3, 5, 7 or 9 → 5 × 5 × 5 = <b>125</b>. (No 0 here, so the first digit is fine.)`,
   `<b>At least one even:</b> 900 − 125 = <b>775</b>.`,
   `<b>Why not cases?</b> The even digit could be in spot 1, 2 or 3, and there could be 1, 2 or 3 of them. That's a lot of cases. The opposite is one multiplication.`,
   `<b>Traps:</b> 875 = 1000 − 125 counts 000 to 999 as "all". 125 is the opposite. 350 counts only "exactly one even digit". 450 guesses half of 900.` ] },

{ t:'CP', skill:'CP.case', ref:3, q:`Three dice (6 sides each) are rolled. Of the 216 possible outcomes, how many have at least two dice showing the same number?`,
  c:['90','96','120','6','216'], a:1,
  h:[`The opposite of "at least two the same" is "all three different".`, `All different: the first die 6 choices, the second 5, the third 4.`],
  steps:[
   `<b>Idea (card 3):</b> "has a repeat" ↔ "all different". Count the opposite and subtract.`,
   `<b>All outcomes:</b> 6 × 6 × 6 = <b>216</b>.`,
   `<b>Opposite, all three different:</b> 6 × 5 × 4 = <b>120</b>. (Each die must avoid the numbers already used.)`,
   `<b>At least two the same:</b> 216 − 120 = <b>96</b>.`,
   `<b>Check by cases:</b> all three the same: 6 (1-1-1 to 6-6-6). Exactly two the same: pick the pair's number (6), the odd one's number (5), and which die is the odd one (3) → 6 × 5 × 3 = 90. Total 90 + 6 = 96 ✓`,
   `<b>Traps:</b> 90 is only "exactly two the same" and misses triples like 4-4-4. 6 is only the triples. 120 is the opposite. 216 forgets to subtract.` ] },

{ t:'CP', skill:'CP.comb', ref:4, q:`A club has 5 boys and 4 girls. A team of 3 is chosen. How many teams have at least one boy and at least one girl?`,
  c:['84','74','80','140','70'], a:4,
  h:[`Which teams are NOT allowed? Only all-boy teams and all-girl teams.`, `All teams: choose 3 of 9. All boys: choose 3 of 5. All girls: choose 3 of 4.`],
  steps:[
   `<b>Idea (card 4):</b> pick the easier way. Directly, there are two cases (2 boys + 1 girl, 1 boy + 2 girls). The opposite has two cases too, but they are very small.`,
   `<b>All teams:</b> choose 3 of 9 → (9 × 8 × 7) ÷ (3 × 2 × 1) = 504 ÷ 6 = <b>84</b>.`,
   `<b>Bad teams:</b> all boys, choose 3 of 5 → (5 × 4 × 3) ÷ 6 = <b>10</b>. All girls, choose 3 of 4 → <b>4</b>.`,
   `<b>Good teams:</b> 84 − 10 − 4 = <b>70</b>.`,
   `<b>Check the direct way:</b> 2 boys + 1 girl: 10 × 4 = 40. 1 boy + 2 girls: 5 × 6 = 30. 40 + 30 = 70 ✓`,
   `<b>Traps:</b> 74 forgets the all-girl teams. 80 forgets the all-boy teams. 84 forgets to subtract. 140 = 5 × 4 × 7 picks a "safe" boy and a "safe" girl and then anyone, so the same team gets counted more than once.` ] },

{ t:'CP', skill:'CP.case', ref:5, q:`How many 3-digit numbers have digits that add up to 7?`,
  c:['28','36','27','15','21'], a:0,
  h:[`Go case by case on the first digit: 1 to 7.`, `First digit 1: the other two digits add to 6 → 06, 15, 24, 33, 42, 51, 60 → 7 ways. Then first digit 2: they add to 5 …`],
  steps:[
   `<b>Idea (card 5):</b> digit problem → cases by the first digit, which can't be 0.`,
   `<b>How each case works:</b> if the last two digits must add to s (s is 9 or less), the tens digit can be 0, 1, …, s and then the ones digit is decided → <b>s + 1</b> ways.`,
   `First digit 1 → the rest add to 6 → <b>7</b>. First digit 2 → add to 5 → <b>6</b>. First digit 3 → <b>5</b>. First digit 4 → <b>4</b>.`,
   `First digit 5 → <b>3</b>. First digit 6 → <b>2</b>. First digit 7 → only 700 → <b>1</b>.`,
   `Add the cases: 7 + 6 + 5 + 4 + 3 + 2 + 1 = <b>28</b>.`,
   `<b>Traps:</b> 36 lets the first digit be 0 (adds 8 more, like 016). 27 forgets 700. 21 misses the first-digit-1 case. 15 doesn't allow 0 in any spot (so 106 and 160 are missed).` ] },

{ t:'CP', skill:'CP.case', ref:5, q:`How many whole numbers from 100 to 300 have digits that strictly increase from left to right (like 147 or 259)?`,
  c:['28','84','49','56','21'], a:2,
  h:[`The first digit is 1 or 2 (300 doesn't increase). Do one case for each.`, `First digit 1: choose the other 2 digits from 2 to 9; the order is forced. First digit 2: choose 2 from 3 to 9.`],
  steps:[
   `<b>Idea (card 5):</b> cases by the first digit. Inside each case, use choosing (Day 4): once you pick the digits, the increasing order is forced.`,
   `<b>Which first digits?</b> From 100 to 300 the first digit is 1, 2 or 3, and 300 doesn't increase. So the cases are <b>1</b> and <b>2</b>.`,
   `<b>First digit 1:</b> the other two digits are bigger than 1, so choose 2 of the 8 digits 2 to 9 → 8 × 7 ÷ 2 = <b>28</b>.`,
   `<b>First digit 2:</b> choose 2 of the 7 digits 3 to 9 → 7 × 6 ÷ 2 = <b>21</b>.`,
   `The cases don't overlap, so add: 28 + 21 = <b>49</b>.`,
   `<b>Traps:</b> 28 forgets the numbers starting with 2. 21 forgets the numbers starting with 1. 56 = 2 × 28 assumes both cases are the same size, but first digit 2 leaves fewer bigger digits. 84 counts every increasing 3-digit number, even 789.` ] }
];
LP.forEach(p => { p.ref = p.lp; });                       // each practice problem's "📘 Review the lesson card" button
const Q = LP.concat(HARD);                                // lesson practice first (in card order), then the harder problems

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'What are the two dangers in casework?', model: 'Missing a case (the answer comes out too small) and counting something twice (too big). Every thing must be counted exactly once.' },
 { q: 'When can you just add up your cases?', model: 'When every thing lands in exactly one case: the cases cover everything (nothing missed) and don\'t overlap (nothing in two cases).' },
 { q: 'How do you count A or B when the two lists overlap?', model: 'A + B − both. Adding A and B counts the overlap twice, so subtract it once. Neither = total − (A or B).' },
 { q: 'When do you count the opposite?', model: 'When the question says "at least one", "not all the same" or "has a repeat". Count the opposite (none, all the same, all different) and subtract it from all.' },
 { q: 'How do you choose between cases and the opposite?', model: 'Count whichever side has fewer cases. "Exactly …" is usually direct; "at least one" or "not all" is usually all − opposite. "At least 2" = all − none − exactly 1.' },
 { q: 'How do you count digit problems?', model: 'Go case by case on the first digit (it can\'t be 0), count each case, and add. For increasing digits, choose the digits; the order is forced.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });
// ⚡ One-line summary at the top of each card (parent, 2026-12-21: "the explanation is too long; add one sentence or the equation at the top, and how to change it for different questions").
const QUICK = [
 { rule: `Count every thing exactly once: no case missing, nothing counted twice.`, vary: [`"Has a digit d" → (ones-digit list) + (tens-digit list) − (numbers on both lists)`, `Split into cases → check the smallest and the biggest case are both there`, `Not sure? → count it a second way and compare`] },
 { rule: `Split by one feature (size, first digit, how many coins), count each case, then add.`, vary: [`Squares on a 3 × 3 board → by size: 9 + 4 + 1 = 14`, `Pay 25¢ with dimes and nickels → by number of dimes (0, 1, 2) → 3 ways`, `Rectangles in a strip of 4 squares → by length: 4 + 3 + 2 + 1 = 10`] },
 { rule: `A or B = A + B − both. Neither = total − (A or B).`, vary: [`1 to 50, multiples of 2 or 3 → 25 + 16 − 8 = 33`, `Know "A or B", want "both" → both = A + B − (A or B)`, `Know "neither" → A or B = total − neither`] },
 { rule: `Wanted = all − opposite.`, vary: [`2 dice, at least one even → 36 − 9 = 27`, `3-digit numbers, digits not all the same → 900 − 9 = 891`, `Has a repeated digit → all − (all digits different)`] },
 { rule: `"Exactly …" → count directly; "at least one" / "not all" → all − opposite; "at least 2" → all − none − exactly 1.`, vary: [`Flip 6 coins, at least one head → 64 − 1 = 63`, `"Exactly 2 heads" → count that one case directly`, `At least one boy AND one girl → all − (all boys) − (all girls)`] },
 { rule: `Digit problems: cases by the first digit (never 0), then add.`, vary: [`3-digit numbers, digit sum 4 → 4 + 3 + 2 + 1 = 10`, `4-digit palindromes ABBA → 9 × 10 = 90`, `Increasing digits → choose the digits; the order is forced`] }
];
lessonCards.forEach((c, i) => { if (QUICK[i]) c.quick = QUICK[i]; });

registerSet({
  id: '2026-12-26-cp-casework', kind: 'practice', warmupFrom: '2026-12-24-cp-choosing', limitMin: 40, color: '#7a4fd8',
  titleText: 'Counting & Probability Day 5: Casework & Counting the Opposite', title: '🧩 Counting & Probability · Day 5: Casework & Counting the Opposite',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Casework and counting the opposite. When one rule doesn't fit everything, split the problem into cases, or count what you don't want and subtract. After each lesson card you practice that idea right away. Every "Your turn" question has a 💡 hint and a 🪜 step-by-step solution if you need them.</p>
    <p>After the lesson: 8 harder problems (each with a full explanation) and 8 real AMC problems.</p>`,
  lessonCards, topics: TOPIC, questions: Q, interleave: true, realN: 8, realStretch: 0
});
})();
