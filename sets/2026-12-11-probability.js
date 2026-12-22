// Daily set. Unit 2 (Counting & Probability), Day 5: probability. REDONE 2026-12-21 after his feedback:
// "the probability lessons are hard to understand; the problem on each lesson card needs more explanation (a hint and a step-by-step
// solution); put practice right after each card; no lesson-or-practice choice; then 16 problems: 8 real AMC + 8 harder ones with
// detailed explanations". Format: interleave: true (engine). Each card's check has hint + steps; questions with lp = k are the
// practice problems shown right after card k (inside the lesson); the rest are the 8 harder problems; the engine adds 8 real AMC.
(function () {
const TOPIC = { CP: 'Counting & Probability' };
const cell = 'border:1px solid #c9d3e6;padding:3px 9px;text-align:center';
const diceTable = hl => {
  let h = `<table style="border-collapse:collapse;margin:8px 0;font-size:16px"><tr><th style="${cell}">red ↓ · blue →</th>` + [1, 2, 3, 4, 5, 6].map(b => `<th style="${cell}">${b}</th>`).join('') + '</tr>';
  for (let r = 1; r <= 6; r++) {
    h += `<tr><th style="${cell}">${r}</th>`;
    for (let b = 1; b <= 6; b++) h += `<td style="${cell}${hl(r, b) ? ';background:#ffe08a;font-weight:bold' : ''}">${r + b}</td>`;
    h += '</tr>';
  }
  return h + '</table>';
};

const lessonCards = [
{ title: '🗺 Big picture: what probability means',
  html: `<p>Probability tells you <b>how likely</b> something is. It is a number from <b>0</b> (impossible) to <b>1</b> (certain).</p>
  <div class="ex"><b>Example:</b> a bag has 3 red marbles and 1 blue marble: 🔴🔴🔴🔵. You reach in without looking.<br>
  There are <b>4</b> marbles, and each one is equally likely to be picked. <b>3</b> of them are red.<br>
  So P(red) = <b>3/4</b> and P(blue) = <b>1/4</b>. They add up to 1, because one of them must happen.</div>
  <p><b>📋 The 3-step recipe.</b> Use it on every problem today:</p>
  <ol><li><b>Count ALL the outcomes.</b> Make a list (or a table) where every outcome is equally likely.</li>
  <li><b>Count the outcomes you want</b> (the "favorable" ones).</li>
  <li><b>Divide:</b> P = (wanted) ÷ (all). Then simplify the fraction.</li></ol>
  <div class="why"><b>⚠️ The one rule:</b> the outcomes in your list must be <b>equally likely</b>. "I win the lottery or I don't" is 2 outcomes, but the chance of winning is NOT 1/2! The cards today show you how to make lists where every outcome really is equally likely.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> a probability answer is a fraction in lowest terms. If you get a number bigger than 1, something went wrong.</div>`,
  check: { q: 'A bag has 2 red, 3 green and 5 yellow marbles. One marble is picked without looking. What is the probability that it is green?',
    c: ['1/3', '3/10', '3/7', '1/10', '3/5'], a: 1,
    hint: 'Step 1 of the recipe: how many marbles are in the bag altogether?',
    steps: ['<b>Step 1, all outcomes:</b> 2 + 3 + 5 = <b>10 marbles</b>. Each marble is equally likely to be picked.',
      '<b>Step 2, wanted outcomes:</b> the green ones. There are <b>3</b>.',
      '<b>Step 3, divide:</b> P(green) = 3/10. It can\'t be simplified, so the answer is <b>3/10</b>.',
      '<b>Trap:</b> 1/3 comes from "3 colors, pick 1". But the colors are not equally likely: there is much more yellow than red.'],
    why: '10 marbles in all, 3 of them green → 3/10.' } },

{ title: '1. Two dice: use the 6 × 6 table',
  html: `<p>When you roll two dice, pretend one is <b style="color:#c0392b">red</b> and one is <b style="color:#2c5bd8">blue</b>. Every (red, blue) pair is equally likely, and there are <b>6 × 6 = 36</b> pairs. Here is every pair, with its <b>sum</b> written inside:</p>
  ${diceTable((r, b) => r + b === 7)}
  <div class="ex"><b>P(sum is 7):</b> count the yellow cells that say 7. There are <b>6</b>: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).<br>
  So P(sum 7) = 6/36 = <b>1/6</b>.<br>
  <b>P(sum is 2):</b> only one cell says 2: (1,1). So P(sum 2) = <b>1/36</b>.</div>
  <div class="why"><b>Why not 1/11?</b> There are 11 different sums (2 to 12), but they are <b>not</b> equally likely: a sum of 7 fills 6 cells, while 2 fills only 1. Always count <b>cells</b>, not sums.<br>
  <b>Why are (3,4) and (4,3) different?</b> "Red 3, blue 4" and "red 4, blue 3" are two different rolls. Each one is its own cell in the table.</div>
  <div class="amc"><b>🧭 Tip:</b> cells with the same sum sit on a slanted line in the table. To count them, list the pairs: start with the smallest red number that works.</div>`,
  check: { q: 'Two fair dice are rolled. What is the probability that the sum is 8?', c: ['1/11', '5/36', '1/6', '1/9', '2/11'], a: 1,
    hint: 'Look at the table and count the cells that say 8. Start with red 2, blue 6.',
    steps: ['There are <b>36</b> equally likely cells (6 × 6).',
      'Find every cell with sum 8. Red 1 doesn\'t work (it would need a blue 7). Red 2 → blue 6. Red 3 → blue 5. Red 4 → blue 4. Red 5 → blue 3. Red 6 → blue 2.',
      'That\'s <b>5</b> cells: (2,6), (3,5), (4,4), (5,3), (6,2).',
      'P = <b>5/36</b>.',
      '<b>Trap:</b> 1/11 treats the 11 sums as equally likely. They aren\'t.'],
    why: '(2,6), (3,5), (4,4), (5,3), (6,2) are 5 of the 36 cells → 5/36.' } },

{ title: '2. Coins: list every pattern of heads and tails',
  html: `<p><b>Two coins.</b> Call them the first coin and the second coin. Here are all the equally likely patterns:</p>
  <p class="big">HH &nbsp; HT &nbsp; TH &nbsp; TT &nbsp; → 4 patterns (2 × 2)</p>
  <p>HT and TH are <b>different</b>: in HT the first coin is heads, in TH the second one is. (Same idea as red and blue dice.)</p>
  <p><b>Three coins:</b> each new coin doubles the list, so 2 × 2 × 2 = <b>8</b> patterns:</p>
  <p class="big">HHH &nbsp; HHT &nbsp; HTH &nbsp; HTT &nbsp; THH &nbsp; THT &nbsp; TTH &nbsp; TTT</p>
  <div class="ex"><b>P(exactly 2 heads with 3 coins):</b> circle the patterns with exactly two H's: HHT, HTH, THH → <b>3</b> of 8. So P = <b>3/8</b>.</div>
  <div class="why"><b>Rule:</b> n coins give <b>2<sup>n</sup></b> equally likely patterns (4 coins: 16, 5 coins: 32).<br>
  <b>Shortcut for "exactly k heads":</b> choose which of the n flips are the heads. That is C(n, k), from the choosing lesson. 4 coins, exactly 2 heads: C(4,2) = 6 → 6/16 = <b>3/8</b>.</div>`,
  check: { q: 'Three fair coins are flipped. What is the probability that all three land the same way (all heads or all tails)?', c: ['1/8', '1/4', '1/3', '1/2', '3/8'], a: 1,
    hint: 'Look at the list of 8 patterns on the card. Which ones have all three letters the same?',
    steps: ['All outcomes: 3 coins → 2 × 2 × 2 = <b>8</b> patterns (listed on the card).',
      '"All the same" means HHH or TTT. That\'s <b>2</b> patterns.',
      'P = 2/8 = <b>1/4</b>.',
      '<b>Trap:</b> 1/8 counts only HHH and forgets TTT.'],
    why: 'HHH and TTT are 2 of the 8 patterns → 2/8 = 1/4.' } },

{ title: '3. "At least one": count the opposite',
  html: `<p>Three coins: what is P(at least one head)? Look at the list of 8 patterns. Only <b>TTT</b> has no heads at all. The other 7 all have at least one head. So P = <b>7/8</b>.</p>
  <p>That's the trick: instead of counting what you want, <b>count the opposite and subtract</b>:</p>
  <p class="big">P(at least one) = 1 − P(none)</p>
  <div class="why"><b>Why it works:</b> every outcome either has <b>none</b> or has <b>at least one</b>, never both. So the two groups together are all the outcomes, and their probabilities add up to 1.</div>
  <div class="ex"><b>Two dice, P(at least one 6):</b><br>
  Opposite: <b>no 6 at all</b>. Then red has 5 choices (1–5) and blue has 5 choices: 5 × 5 = <b>25</b> cells.<br>
  So 36 − 25 = <b>11</b> cells have at least one 6, and P = <b>11/36</b>.<br>
  Check on the table: the 6s fill the last row (6 cells) and the last column (6 cells), but the corner (6,6) is in both: 6 + 6 − 1 = 11 ✓</div>
  <div class="amc"><b>🧭 Signal words:</b> "at least one", "not", "at least two" → count the opposite first. The opposite of "at least one" is "none".</div>`,
  check: { q: 'Four fair coins are flipped. What is the probability of getting at least one head?', c: ['1/2', '1/16', '3/4', '4/5', '15/16'], a: 4,
    hint: 'What is the opposite of "at least one head"? How many patterns have no heads at all?',
    steps: ['All outcomes: 4 coins → 2 × 2 × 2 × 2 = <b>16</b> patterns.',
      'Opposite of "at least one head": <b>no heads</b>. Only one pattern has no heads: TTTT.',
      'So P(no heads) = 1/16.',
      'P(at least one head) = 1 − 1/16 = <b>15/16</b>.'],
    why: 'Only TTTT has no heads: 1 of 16. So P = 1 − 1/16 = 15/16.' } },

{ title: '4. "AND": multiply when one thing can\'t change the other',
  html: `<p>Flip a coin <b>and</b> roll a die. List every outcome: the coin (H or T) goes with each of the 6 die numbers:</p>
  <p class="big">H1 H2 H3 H4 H5 H6 <br> T1 T2 T3 T4 T5 T6 &nbsp; → 2 × 6 = 12 outcomes</p>
  <div class="ex"><b>P(heads AND a 6):</b> only H6 → <b>1/12</b>.<br>
  Notice: P(heads) × P(6) = 1/2 × 1/6 = <b>1/12</b>. Same answer!</div>
  <p class="big">If A can't change B: &nbsp; P(A and B) = P(A) × P(B)</p>
  <div class="why"><b>Why multiply?</b> Half of the 12 outcomes have heads (the top row, 6 of them). Of those 6, only 1 has a 6. So we take <b>one sixth of one half</b>: 1/6 × 1/2 = 1/12. "Of" means multiply.<br>
  This works only when the things are <b>independent</b>: separate coins, separate dice, separate spins. The coin can't change what the die does.</div>
  <div class="ex"><b>Three heads in a row:</b> 1/2 × 1/2 × 1/2 = <b>1/8</b>. (Check with the list of 8 patterns: only HHH ✓)</div>`,
  check: { q: 'A fair coin is flipped and a fair die is rolled. What is the probability of getting tails AND an even number?', c: ['1/12', '1/6', '1/2', '1/4', '3/8'], a: 3,
    hint: 'Find each part alone first: P(tails) = ?, P(even number) = ? Then multiply.',
    steps: ['P(tails) = <b>1/2</b>.',
      'Even numbers on a die: 2, 4, 6 → 3 of 6, so P(even) = 3/6 = <b>1/2</b>.',
      'The coin can\'t change the die, so multiply: 1/2 × 1/2 = <b>1/4</b>.',
      'Check by listing: T2, T4, T6 are 3 of the 12 outcomes → 3/12 = 1/4 ✓'],
    why: 'P(tails) = 1/2 and P(even) = 1/2. Multiply: 1/4. (T2, T4, T6 are 3 of 12 ✓)' } },

{ title: '5. Taking things out WITHOUT putting them back',
  html: `<p>A bag has 3 red and 2 blue marbles: 🔴🔴🔴🔵🔵. You take out <b>2</b> marbles, one after the other, and the first one stays out. What is P(both red)?</p>
  <div class="ex"><b>Way 1: one marble at a time.</b><br>
  First marble red: 3 red out of 5 → <b>3/5</b>.<br>
  Now the bag has only 4 marbles left, and only 2 of them are red. Second marble red: <b>2/4</b>.<br>
  Multiply: 3/5 × 2/4 = 6/20 = <b>3/10</b>.</div>
  <div class="ex"><b>Way 2: list all the pairs.</b> Give the marbles names: R1, R2, R3, B1, B2. All the pairs you could grab:<br>
  R1R2, R1R3, R2R3, R1B1, R1B2, R2B1, R2B2, R3B1, R3B2, B1B2 → <b>10</b> pairs (that's C(5,2)).<br>
  Both red: R1R2, R1R3, R2R3 → <b>3</b> pairs. So P = <b>3/10</b> ✓ Same answer!</div>
  <div class="why"><b>⚠️ The mistake to avoid:</b> 3/5 × 3/5 = 9/25. That would be right only if you <b>put the first marble back</b>. When it stays out, the bag changes, so the second fraction changes too: count what's <b>left</b> in the bag.</div>`,
  check: { q: 'A bag has 4 red and 2 blue marbles. Two marbles are taken out without putting the first one back. What is the probability that both are red?', c: ['4/9', '1/3', '2/5', '2/3', '6/25'], a: 2,
    hint: 'First marble red: 4 out of 6. After that, how many marbles are left, and how many of them are red?',
    steps: ['First marble red: <b>4/6</b> (4 red out of 6).',
      'Now 5 marbles are left, and 3 of them are red. Second marble red: <b>3/5</b>.',
      'Multiply: 4/6 × 3/5 = 12/30 = <b>2/5</b>.',
      'Check with pairs: C(6,2) = 15 pairs in all, C(4,2) = 6 red pairs → 6/15 = 2/5 ✓',
      '<b>Trap:</b> 4/6 × 4/6 = 4/9 forgets that the first red marble is gone.'],
    why: '4/6 × 3/5 = 12/30 = 2/5. (Pairs: 6 red pairs of 15 ✓)' } },

{ title: '6. A random point: compare areas (or lengths)',
  html: `<p>A dart lands at a random spot on a 10 × 10 square board. A 5 × 5 square in the middle is the bullseye. What is P(bullseye)?</p>
  <div class="ex">Imagine the board cut into 1 × 1 tiny squares: <b>10 × 10 = 100</b> of them. The dart is equally likely to land in any tiny square.<br>
  The bullseye covers <b>5 × 5 = 25</b> tiny squares.<br>
  So P(bullseye) = 25/100 = <b>1/4</b>. That's just <b>area ÷ area</b>.</div>
  <p class="big">P = (area you want) ÷ (whole area) &nbsp;&nbsp; or, on a line: &nbsp; (length you want) ÷ (whole length)</p>
  <div class="why"><b>⚠️ The mistake to avoid:</b> comparing side lengths: 5/10 = 1/2 is wrong. A square with half the side has only a <b>quarter</b> of the area.</div>
  <div class="ex"><b>On a line:</b> a point is picked at random on a 10 cm stick. P(it lands in the middle 4 cm) = 4/10 = <b>2/5</b>.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> draw the picture, shade the part you want, then find both areas.</div>`,
  check: { q: 'A dart lands at a random point on a 6 × 6 square board. A 2 × 2 square is painted in the center. What is the probability that the dart lands in the painted square?', c: ['1/3', '1/6', '1/9', '1/12', '2/9'], a: 2,
    hint: 'Find the two areas: the painted square (2 × 2) and the whole board (6 × 6).',
    steps: ['Whole board: 6 × 6 = <b>36</b>.',
      'Painted square: 2 × 2 = <b>4</b>.',
      'P = 4/36 = <b>1/9</b>.',
      '<b>Trap:</b> 2/6 = 1/3 compares side lengths, not areas.'],
    why: 'Painted area 4, whole area 36 → 4/36 = 1/9.' } }
];

// ✏️ practice right after each card (lp = the card's index). Same idea as the card, with hints and a full explanation.
const LP = [
{ lp:0, t:'CP', skill:'CP.prob', q:`A fair six-sided die is rolled. What is the probability of rolling a number greater than 4?`,
  c:['1/6','1/3','1/2','2/3','5/6'], a:1,
  h:[`Step 1: list all the outcomes: 1, 2, 3, 4, 5, 6. Step 2: which of them are greater than 4?`, `"Greater than 4" means 5 or 6. The 4 itself doesn't count.`],
  steps:[`<b>All outcomes:</b> 1, 2, 3, 4, 5, 6 → 6 equally likely numbers.`, `<b>Wanted:</b> greater than 4 → 5 and 6 → 2 numbers.`, `<b>Divide:</b> 2/6 = <b>1/3</b>.`, `<b>Trap:</b> 1/2 counts 4, 5 and 6, but 4 is not greater than 4.`] },

{ lp:1, t:'CP', skill:'CP.prob', q:`Two fair dice are rolled. What is the probability of rolling doubles (both dice show the same number)?`,
  c:['1/36','1/6','1/12','1/11','6/11'], a:1,
  h:[`Doubles are (1,1), (2,2), and so on. Where are they in the table?`, `They are on the diagonal from the top-left corner to the bottom-right corner. Count them.`],
  steps:[`All outcomes: 6 × 6 = <b>36</b> cells.`, `Doubles: (1,1), (2,2), (3,3), (4,4), (5,5), (6,6) → <b>6</b> cells.`, `P = 6/36 = <b>1/6</b>.`, `<b>Trap:</b> 1/36 counts only one double, like (6,6).`] },

{ lp:1, t:'CP', skill:'CP.prob', q:`Two fair dice are rolled. What is the probability that the sum is 9 or 10?`,
  c:['2/11','1/6','5/36','7/36','1/4'], a:3,
  h:[`Count the cells with sum 9, then the cells with sum 10, then add.`, `Sum 9: start with red 3 (blue 6). Sum 10: start with red 4 (blue 6).`],
  steps:[`All outcomes: <b>36</b> cells.`, `Sum 9: (3,6), (4,5), (5,4), (6,3) → <b>4</b> cells.`, `Sum 10: (4,6), (5,5), (6,4) → <b>3</b> cells.`, `"9 or 10" → add: 4 + 3 = <b>7</b> cells. (A cell can't have both sums, so nothing is counted twice.)`, `P = <b>7/36</b>.`, `<b>Trap:</b> 2/11 treats the 11 sums as equally likely.`] },

{ lp:2, t:'CP', skill:'CP.prob', q:`Two fair coins are flipped. What is the probability of getting one head and one tail?`,
  c:['1/4','1/3','2/3','3/4','1/2'], a:4,
  h:[`List all 4 patterns: HH, HT, TH, TT.`, `Which patterns have one H and one T? Don't forget that HT and TH are different.`],
  steps:[`All patterns: HH, HT, TH, TT → <b>4</b>.`, `One head and one tail: HT and TH → <b>2</b> patterns.`, `P = 2/4 = <b>1/2</b>.`, `<b>Trap:</b> 1/3 thinks the outcomes are "two heads, one of each, two tails". Those 3 are not equally likely: "one of each" happens 2 ways.`] },

{ lp:2, t:'CP', skill:'CP.prob', q:`Four fair coins are flipped. What is the probability of getting exactly 2 heads?`,
  c:['1/2','1/4','2/5','3/8','5/16'], a:3,
  h:[`All patterns: 2 × 2 × 2 × 2 = 16. Now count the patterns with exactly two H's.`, `Choose which 2 of the 4 flips are heads: C(4,2) = 6. Or list them: HHTT, HTHT, …`],
  steps:[`All outcomes: 2⁴ = <b>16</b> patterns.`, `Exactly 2 heads: HHTT, HTHT, HTTH, THHT, THTH, TTHH → <b>6</b> patterns. (Shortcut: C(4,2) = 6.)`, `P = 6/16 = <b>3/8</b>.`, `<b>Trap:</b> 1/2 guesses "half the coins are heads, so half the time". Not true: 0, 1, 3 or 4 heads happen too.`] },

{ lp:3, t:'CP', skill:'CP.prob', q:`Two fair dice are rolled. What is the probability that at least one of them shows a 1 or a 2?`,
  c:['1/3','4/9','5/9','2/3','1/9'], a:2,
  h:[`Count the opposite first: NEITHER die shows a 1 or a 2. How many choices does each die have then?`, `Each die must be 3, 4, 5 or 6: 4 choices each, so 4 × 4 = 16 cells have no 1 and no 2.`],
  steps:[`All outcomes: <b>36</b> cells.`, `Opposite: neither die shows a 1 or a 2. Each die must be 3, 4, 5 or 6 → 4 × 4 = <b>16</b> cells.`, `So the cells we want: 36 − 16 = <b>20</b>.`, `P = 20/36 = <b>5/9</b>.`, `<b>Trap:</b> 4/9 = 16/36 is the opposite event (no 1 and no 2).`] },

{ lp:3, t:'CP', skill:'CP.prob', q:`A spinner has 4 equal sections, and exactly 1 of them is red. It is spun twice. What is the probability that it lands on red at least once?`,
  c:['1/2','7/16','1/16','9/16','3/8'], a:1,
  h:[`Opposite: it is NOT red on either spin. On one spin, how many of the 4 sections are not red?`, `Two spins make 4 × 4 = 16 equally likely pairs. Not red both times: 3 × 3 = 9 pairs.`],
  steps:[`Two spins: 4 × 4 = <b>16</b> equally likely (first spin, second spin) pairs.`, `Opposite of "red at least once": <b>never red</b>. Each spin has 3 non-red sections → 3 × 3 = <b>9</b> pairs.`, `Pairs with red at least once: 16 − 9 = <b>7</b>.`, `P = <b>7/16</b>.`, `<b>Trap:</b> 1/4 + 1/4 = 1/2 counts "red both times" twice.`] },

{ lp:4, t:'CP', skill:'CP.prob', q:`A spinner has 4 equal sections numbered 1, 2, 3, 4. It is spun once, and a fair coin is flipped. What is the probability of getting a 4 on the spinner AND heads on the coin?`,
  c:['1/8','1/6','3/4','1/2','1/4'], a:0,
  h:[`Find each part alone: P(spinner shows 4) = ?, P(heads) = ?`, `The spinner can't change the coin, so multiply the two fractions.`],
  steps:[`P(spinner shows 4) = <b>1/4</b>.`, `P(heads) = <b>1/2</b>.`, `They can't affect each other, so multiply: 1/4 × 1/2 = <b>1/8</b>.`, `Check by listing: 4 × 2 = 8 outcomes (1H, 1T, 2H, …, 4T), and only 4H works → 1/8 ✓`, `<b>Trap:</b> 3/4 = 1/4 + 1/2 adds instead of multiplying. "AND" means multiply.`] },

{ lp:4, t:'CP', skill:'CP.prob', q:`A spinner has 3 equal sections: red, blue and green. It is spun twice. What is the probability that it lands on red both times?`,
  c:['1/3','2/3','1/6','1/9','2/9'], a:3,
  h:[`P(red) on one spin = 1/3.`, `The second spin doesn't remember the first one, so multiply: 1/3 × 1/3.`],
  steps:[`P(red on one spin) = <b>1/3</b>.`, `The two spins are separate (independent), so multiply: 1/3 × 1/3 = <b>1/9</b>.`, `Check by listing: 3 × 3 = 9 pairs (RR, RB, RG, BR, …), and only RR works ✓`, `<b>Trap:</b> 2/3 adds 1/3 + 1/3. "Both times" means AND, so multiply.`] },

{ lp:5, t:'CP', skill:'CP.prob', q:`A class group has 3 boys and 2 girls. The teacher picks 2 different students at random. What is the probability that both are girls?`,
  c:['4/25','1/10','1/5','2/5','1/4'], a:1,
  h:[`First pick is a girl: 2 out of 5. After that, how many students are left, and how many of them are girls?`, `Second pick is a girl: 1 out of 4. Multiply.`],
  steps:[`First pick a girl: <b>2/5</b>.`, `Now 4 students are left, and only 1 of them is a girl: <b>1/4</b>.`, `Multiply: 2/5 × 1/4 = 2/20 = <b>1/10</b>.`, `Check with pairs: C(5,2) = 10 pairs, and only 1 pair is both girls → 1/10 ✓`, `<b>Trap:</b> 2/5 × 2/5 = 4/25 forgets that the first girl can't be picked again.`] },

{ lp:5, t:'CP', skill:'CP.prob', q:`Five cards numbered 1, 2, 3, 4, 5 are in a hat. Two cards are drawn without putting the first one back. What is the probability that both numbers are odd?`,
  c:['9/25','3/5','1/2','2/5','3/10'], a:4,
  h:[`The odd cards are 1, 3 and 5. First card odd: 3 out of 5.`, `After one odd card is gone, 4 cards are left and 2 of them are odd.`],
  steps:[`Odd cards: 1, 3, 5 → 3 of the 5 cards.`, `First card odd: <b>3/5</b>. Then 4 cards are left with 2 odd ones: <b>2/4</b>.`, `Multiply: 3/5 × 2/4 = 6/20 = <b>3/10</b>.`, `Check with pairs: C(5,2) = 10 pairs; odd pairs: {1,3}, {1,5}, {3,5} → 3 → 3/10 ✓`, `<b>Trap:</b> 9/25 = 3/5 × 3/5 would be right only if the first card went back in the hat.`] },

{ lp:6, t:'CP', skill:'CP.prob', q:`An 8 × 8 square board has a 4 × 4 square painted in one corner. A dart lands at a random point on the board. What is the probability that it lands in the painted square?`,
  c:['1/2','1/4','1/8','1/16','1/3'], a:1,
  h:[`Compare areas, not side lengths. Painted area = 4 × 4. Whole area = 8 × 8.`, `16 out of 64.`],
  steps:[`Whole board: 8 × 8 = <b>64</b>.`, `Painted square: 4 × 4 = <b>16</b>.`, `P = 16/64 = <b>1/4</b>.`, `<b>Trap:</b> 4/8 = 1/2 compares side lengths. Half the side gives only a quarter of the area.`] },

{ lp:6, t:'CP', skill:'CP.prob', q:`A point is picked at random on a segment of length 10. What is the probability that it lands within 2 units of one of the two ends?`,
  c:['1/5','1/2','3/5','2/5','4/5'], a:3,
  h:[`Draw the segment from 0 to 10. "Within 2 units of an end" means near 0 OR near 10.`, `Near 0: from 0 to 2. Near 10: from 8 to 10. Add the two lengths.`],
  steps:[`Draw it: the segment goes from 0 to 10, so the whole length is <b>10</b>.`, `Within 2 of the left end: 0 to 2 → length 2. Within 2 of the right end: 8 to 10 → length 2.`, `Wanted length: 2 + 2 = <b>4</b>.`, `P = 4/10 = <b>2/5</b>.`, `<b>Trap:</b> 1/5 = 2/10 forgets one of the two ends.`] }
];

// 💪 8 harder problems (AMC #10–18 level), each with a detailed step-by-step explanation
const HARD = [
{ t:'CP', skill:'CP.prob', ref:1, q:`Two fair six-sided dice are rolled. What is the probability that the sum of the two numbers is a prime number?`,
  c:['5/11','1/3','5/12','7/18','1/2'], a:2,
  h:[`Use the 6 × 6 table (36 equally likely cells). The 11 sums are NOT equally likely.`, `The prime sums are 2, 3, 5, 7 and 11. Count the cells for each one.`],
  steps:[
   `<b>Name the skill:</b> two dice → the 6 × 6 table with <b>36</b> equally likely cells (card: Two dice).`,
   `<b>Which sums are prime?</b> The sums go from 2 to 12. The primes in that range are 2, 3, 5, 7 and 11. (4, 6, 8, 9, 10, 12 are not prime.)`,
   `<b>Count the cells for each prime sum:</b> sum 2: (1,1) → 1. Sum 3: (1,2), (2,1) → 2. Sum 5: (1,4), (2,3), (3,2), (4,1) → 4. Sum 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6. Sum 11: (5,6), (6,5) → 2.`,
   `<b>Add:</b> 1 + 2 + 4 + 6 + 2 = <b>15</b> cells.`,
   `<b>Divide and simplify:</b> 15/36. Both numbers divide by 3 → <b>5/12</b>.`,
   `<b>Trap:</b> "5 prime sums out of 11 sums" = 5/11 is wrong, because the sums are not equally likely.` ] },

{ t:'CP', skill:'CP.prob', ref:1, q:`Three fair six-sided dice are rolled. What is the probability that the sum of the three numbers is 10?`,
  c:['1/16','1/6','25/216','1/9','1/8'], a:4,
  h:[`All outcomes: 6 × 6 × 6 = 216. Fix the first die, then count pairs for the other two dice.`, `If the first die is 1, the other two must add to 9: that's 4 cells of the two-dice table. Do the same for first die = 2, 3, 4, 5, 6.`],
  steps:[
   `<b>All outcomes:</b> each die has 6 faces, so 6 × 6 × 6 = <b>216</b> equally likely rolls.`,
   `<b>Plan:</b> try each value of the first die. Then the other two dice must make up the rest of 10, and you can count those with the two-dice table.`,
   `First die 1 → other two sum to 9: (3,6), (4,5), (5,4), (6,3) → <b>4</b>.`,
   `First die 2 → sum 8 → <b>5</b>. First die 3 → sum 7 → <b>6</b>.`,
   `First die 4 → sum 6 → <b>5</b>. First die 5 → sum 5 → <b>4</b>. First die 6 → sum 4 → <b>3</b>.`,
   `<b>Add:</b> 4 + 5 + 6 + 5 + 4 + 3 = <b>27</b> rolls.`,
   `<b>Divide:</b> 27/216. Both divide by 27 → <b>1/8</b>.`,
   `<b>Trap:</b> there are 16 possible sums (3 to 18), but 1/16 is wrong: they are not equally likely.` ] },

{ t:'CP', skill:'CP.prob', ref:3, q:`A fair coin is flipped 6 times. What is the probability of getting at least 2 heads AND at least 2 tails?`,
  c:['25/32','57/64','31/32','13/16','15/32'], a:0,
  h:[`Count the opposite: which numbers of heads are NOT allowed? 0, 1, 5 or 6 heads.`, `0 heads: 1 pattern. Exactly 1 head: 6 patterns (which flip is the head?). 5 heads: 6 patterns. 6 heads: 1 pattern.`],
  steps:[
   `<b>All outcomes:</b> 2 × 2 × 2 × 2 × 2 × 2 = 2⁶ = <b>64</b> patterns.`,
   `<b>What we want:</b> at least 2 heads and at least 2 tails means 2, 3 or 4 heads (with 6 flips, 4 heads leaves 2 tails).`,
   `<b>Count the opposite</b> (card: At least one): 0, 1, 5 or 6 heads.`,
   `0 heads: TTTTTT → 1. Exactly 1 head: the head can be in any of the 6 spots → 6. Exactly 5 heads = exactly 1 tail → 6. 6 heads → 1.`,
   `Opposite total: 1 + 6 + 6 + 1 = <b>14</b> patterns. Wanted: 64 − 14 = <b>50</b>.`,
   `<b>Divide:</b> 50/64 = <b>25/32</b>.`,
   `<b>Check directly:</b> 2 heads: C(6,2) = 15. 3 heads: C(6,3) = 20. 4 heads: C(6,4) = 15. 15 + 20 + 15 = 50 ✓. (57/64 forgets the "at least 2 tails" part.)` ] },

{ t:'CP', skill:'CP.prob', ref:4, q:`Spinner A has 4 equal sections numbered 1, 2, 3, 4. Spinner B has 3 equal sections numbered 1, 2, 3. Both are spun. What is the probability that the product of the two numbers is even?`,
  c:['1/3','1/2','7/12','2/3','5/6'], a:3,
  h:[`A product is odd only when BOTH numbers are odd. Find P(both odd) first.`, `P(A odd) = 2/4 and P(B odd) = 2/3. Multiply them, then subtract from 1.`],
  steps:[
   `<b>Key fact:</b> a product is even if at least one number is even. It is odd only when <b>both</b> numbers are odd. So count the opposite (odd product).`,
   `Spinner A is odd on 1 or 3: P = 2/4 = <b>1/2</b>. Spinner B is odd on 1 or 3: P = <b>2/3</b>.`,
   `The spinners can't affect each other, so P(both odd) = 1/2 × 2/3 = <b>1/3</b> (card: AND, multiply).`,
   `P(even product) = 1 − 1/3 = <b>2/3</b>.`,
   `<b>Check by counting:</b> 4 × 3 = 12 pairs. Odd products: (1,1), (1,3), (3,1), (3,3) → 4. Even: 12 − 4 = 8 → 8/12 = 2/3 ✓` ] },

{ t:'CP', skill:'CP.prob', ref:4, q:`A basketball player makes each free throw with probability 2/3, and the shots are independent. She takes 3 free throws. What is the probability that she makes exactly 2 of them?`,
  c:['4/27','4/9','8/27','2/3','1/3'], a:1,
  h:[`One particular order, like Make, Make, Miss, has probability 2/3 × 2/3 × 1/3.`, `How many different orders have exactly 2 makes? (Which shot is the miss?)`],
  steps:[
   `P(make) = 2/3, so P(miss) = 1 − 2/3 = <b>1/3</b>.`,
   `<b>One order:</b> Make, Make, Miss. The shots are independent, so multiply: 2/3 × 2/3 × 1/3 = <b>4/27</b>.`,
   `<b>How many orders?</b> The miss can be shot 1, shot 2 or shot 3: MMX, MXM, XMM → <b>3</b> orders, each with probability 4/27.`,
   `The orders can't happen together, so <b>add</b> them: 3 × 4/27 = 12/27 = <b>4/9</b>.`,
   `<b>Check:</b> P(0 makes) = 1/27, P(1) = 6/27, P(2) = 12/27, P(3) = 8/27, and they add to 27/27 = 1 ✓. (4/27 forgets that there are 3 orders.)` ] },

{ t:'CP', skill:'CP.prob', ref:5, q:`A drawer holds 4 red socks and 3 blue socks. Two socks are pulled out at random, without putting the first one back. What is the probability that they are the same color?`,
  c:['25/49','1/2','2/7','4/7','3/7'], a:4,
  h:[`"Same color" means both red OR both blue. Find each one and add.`, `Both red: 4/7 × 3/6. Both blue: 3/7 × 2/6.`],
  steps:[
   `<b>Split into cases:</b> same color = both red OR both blue. These can't both happen, so find each and add.`,
   `<b>Both red:</b> first red 4/7. Then 6 socks are left with 3 red: 3/6. Multiply: 4/7 × 3/6 = 12/42 = <b>2/7</b>.`,
   `<b>Both blue:</b> first blue 3/7. Then 6 left with 2 blue: 2/6. Multiply: 3/7 × 2/6 = 6/42 = <b>1/7</b>.`,
   `<b>Add:</b> 2/7 + 1/7 = <b>3/7</b>.`,
   `<b>Check with pairs:</b> C(7,2) = 21 pairs. Red pairs C(4,2) = 6, blue pairs C(3,2) = 3 → 9/21 = 3/7 ✓. (25/49 is the "put it back" mistake.)` ] },

{ t:'CP', skill:'CP.prob', ref:5, q:`A club has 5 girls and 4 boys. A committee of 3 members is chosen at random. What is the probability that the committee has at least one girl and at least one boy?`,
  c:['1/6','37/42','5/6','20/21','2/3'], a:2,
  h:[`Total committees: C(9,3) = (9 × 8 × 7) ÷ (3 × 2 × 1) = 84. Then count the opposite.`, `The opposite is "all girls" or "all boys". All girls: C(5,3). All boys: C(4,3).`],
  steps:[
   `<b>All outcomes:</b> a committee is a group (order doesn't matter), so count with C(9,3) = (9 × 8 × 7) ÷ (3 × 2 × 1) = 504 ÷ 6 = <b>84</b> committees.`,
   `<b>Opposite</b> of "at least one girl and at least one boy": <b>all girls</b> or <b>all boys</b>.`,
   `All girls: C(5,3) = (5 × 4 × 3) ÷ 6 = <b>10</b>. All boys: C(4,3) = <b>4</b>. Opposite total: <b>14</b>.`,
   `Wanted: 84 − 14 = <b>70</b> committees. P = 70/84 = <b>5/6</b>.`,
   `<b>Check directly:</b> 2 girls + 1 boy: C(5,2) × 4 = 10 × 4 = 40. 1 girl + 2 boys: 5 × C(4,2) = 5 × 6 = 30. 40 + 30 = 70 ✓. (37/42 forgets the all-boys case.)` ] },

{ t:'CP', skill:'CP.prob', ref:6, q:`Two numbers x and y are each chosen at random from 0 to 2 (any numbers, not just whole numbers). What is the probability that x + y < 1?`,
  c:['1/4','1/2','1/16','1/8','3/8'], a:3,
  h:[`Draw a 2 × 2 square: x goes across, y goes up. Every point in the square is an equally likely pair (x, y).`, `x + y < 1 is the corner below the line from (1, 0) to (0, 1). What shape is it, and what is its area?`],
  steps:[
   `<b>Name the skill:</b> random numbers that can be anything (not just whole numbers) → a random point, so compare <b>areas</b> (card: A random point).`,
   `<b>Draw it:</b> x across from 0 to 2, y up from 0 to 2. All possible pairs fill a 2 × 2 square: area <b>4</b>.`,
   `<b>Shade the part you want:</b> x + y < 1 is below the line through (1, 0) and (0, 1). That is a right triangle in the corner with legs 1 and 1.`,
   `Triangle area = 1/2 × base × height = 1/2 × 1 × 1 = <b>1/2</b>.`,
   `<b>Divide:</b> (1/2) ÷ 4 = <b>1/8</b>.`,
   `<b>Traps:</b> 1/4 forgets the 1/2 in the triangle formula; 1/2 compares lengths (1 out of 2) instead of areas.` ] }
];
LP.forEach(p => { p.ref = p.lp; });                       // each practice problem's "📘 Review the lesson card" button
const Q = LP.concat(HARD);                                // lesson practice first (in card order), then the harder problems

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'What are the 3 steps for a probability problem?', model: 'Count all the equally likely outcomes, count the ones you want, then divide (wanted ÷ all) and simplify.' },
 { q: 'With two dice, why do we count cells and not sums?', model: 'The 36 (red, blue) cells are equally likely, but the sums are not: sum 7 fills 6 cells and sum 2 fills only 1.' },
 { q: 'How many head/tail patterns do n coins have?', model: '2 × 2 × … × 2 = 2ⁿ, because each coin doubles the list. HT and TH are different patterns.' },
 { q: 'How do you find P(at least one)?', model: 'Count the opposite, "none", and subtract: P(at least one) = 1 − P(none).' },
 { q: 'When do you multiply probabilities?', model: 'For "A AND B" when one thing can\'t change the other (separate coins, dice or spins): P(A) × P(B).' },
 { q: 'What changes when you don\'t put the first item back?', model: 'The bag has one fewer item, so the second fraction uses what is LEFT: like 3/5 × 2/4, not 3/5 × 3/5.' },
 { q: 'How do you find a probability for a random point?', model: 'Divide the area you want by the whole area (or length by length). Compare areas, not side lengths.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });
// ⚡ One-line summary at the top of each card (parent, 2026-12-21: "the explanation is too long; add one sentence or the equation at the top, and how to change it for different questions"). Added only; nothing above was changed.
const QUICK = [
 { rule: `P = (outcomes you want) ÷ (all outcomes), when every outcome is equally likely.`, vary: [`Marbles: (marbles of that color) ÷ (all marbles)`, `One die: (faces that work) ÷ 6`, `NOT something: 1 − P(it)`] },
 { rule: `Two dice: P = (cells you want) ÷ 36.`, vary: [`"Sum is 4" → count the cells that say 4: (1,3), (2,2), (3,1) → 3/36`, `"Both even" → 3 × 3 = 9 cells → 9/36`, `Three dice → all outcomes = 6 × 6 × 6 = 216`] },
 { rule: `n coins make 2ⁿ patterns; "exactly k heads" = C(n, k) of them.`, vary: [`2 coins → 4 patterns, 3 coins → 8, 4 coins → 16, 5 coins → 32`, `Exactly 3 heads with 3 coins → only HHH → 1/8`, `More coins → don't list them all; count with C(n, k)`] },
 { rule: `P(at least one) = 1 − P(none).`, vary: [`3 coins, at least one head → 1 − 1/8 (only TTT has none)`, `2 dice, at least one 3 → 1 − 25/36 (no 3: 5 × 5 cells)`, `Spinner several times, red at least once → 1 − (not red) × (not red) × …`] },
 { rule: `P(A and B) = P(A) × P(B), when one can't change the other.`, vary: [`Coin and die: P(heads and 6) = 1/2 × 1/6`, `The same thing 3 times in a row → multiply 3 times: (1/2)³`, `"OR" (this one or that one, never both) → add instead`] },
 { rule: `Without putting back, each pick uses what's LEFT: 3/5 × 2/4, not 3/5 × 3/5.`, vary: [`Both red from 5 red + 3 blue → 5/8 × 4/7`, `Both blue from 5 red + 3 blue → 3/8 × 2/7`, `Put back → the fraction stays the same: 5/8 × 5/8`] },
 { rule: `P = (area you want) ÷ (whole area); on a line, (length you want) ÷ (whole length).`, vary: [`Square target → side × side for both squares, then divide`, `Point on a segment → good length ÷ whole length`, `Two random numbers x and y → draw a square and shade the part that works`] }
];
lessonCards.forEach((c, i) => { if (QUICK[i]) c.quick = QUICK[i]; });

registerSet({
  id: '2026-12-11-probability', kind: 'practice', warmupFrom: '2026-12-09-choosing', limitMin: 40, color: '#7a4fd8',
  titleText: 'Unit 2 Day 5: Probability', title: '🎲 Unit 2 · Day 5: Probability, step by step',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Probability, step by step. After each lesson card you practice that idea right away. Every "Your turn" question has a 💡 hint and a 🪜 step-by-step solution if you need them.</p>
    <p>After the lesson: 8 harder problems (each with a full explanation) and 8 real AMC problems.</p>`,
  lessonCards, topics: TOPIC, questions: Q, interleave: true, realN: 8, realStretch: 0
});
})();
