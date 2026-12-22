// Daily set. Counting & Probability restart, Day 4: choosing groups (order doesn't matter). Interleaved format (see CLAUDE.md
// "Interleaved lesson format"): each card's check has a hint + step-by-step solution; questions with lp = k are the practice
// problems shown right after card k; the rest are the 8 harder problems; the engine adds 8 real AMC.
// Written 2026-12-21 to replace the old 2026-12-09-choosing lesson (he skipped it, 7/24 with 12 quick guesses, and said the
// lessons were hard to understand). New examples, small numbers, full lists so he can count them himself.
(function () {
const TOPIC = { CP: 'Counting & Probability' };

const gridSVG = `<svg width="200" height="140" viewBox="-30 -18 200 140" style="display:block;margin:8px 0">
  <g stroke="#c9d3e6" stroke-width="2">
    <line x1="0" y1="0" x2="0" y2="100"/><line x1="50" y1="0" x2="50" y2="100"/><line x1="100" y1="0" x2="100" y2="100"/><line x1="150" y1="0" x2="150" y2="100"/>
    <line x1="0" y1="0" x2="150" y2="0"/><line x1="0" y1="50" x2="150" y2="50"/><line x1="0" y1="100" x2="150" y2="100"/>
  </g>
  <polyline points="0,100 50,100 100,100 100,50 150,50 150,0" fill="none" stroke="#7a4fd8" stroke-width="5"/>
  <circle cx="0" cy="100" r="6" fill="#2c5bd8"/><circle cx="150" cy="0" r="6" fill="#c0392b"/>
  <text x="-28" y="118" font-size="13">START</text><text x="135" y="-6" font-size="13">END</text>
</svg>`;

const lessonCards = [
{ title: '🗺 Big picture: a team or a ranking?',
  html: `<p>In the arrangements lesson you <b>lined things up</b>, and order mattered. Now you <b>pick groups</b>, and order does <b>not</b> matter.</p>
  <div class="ex"><b>Three friends:</b> Ana, Ben, Cal.<br>
  <b>A ranking:</b> pick a <b>president</b> and a <b>vice-president</b> (two different jobs). List them, president first:<br>
  AB, AC, BA, BC, CA, CB → <b>6</b> ways (3 × 2).<br>
  <b>A team:</b> pick <b>2 friends to carry a box together</b> (the same job). List them:<br>
  {Ana, Ben}, {Ana, Cal}, {Ben, Cal} → only <b>3</b> ways.</div>
  <div class="why"><b>Why the team list is shorter:</b> AB and BA are two different rankings (Ana is president in one, Ben in the other). But as a team, they are the <b>same 2 people</b>. So every team showed up <b>twice</b> in the ranking list: 6 ÷ 2 = 3.</div>
  <p class="big">Ask: "If I swap two of the chosen people, do I get something different?"<br>Yes → a ranking (order matters). &nbsp; No → a team (order doesn't matter).</p>
  <div class="amc"><b>🧭 On the AMC 8:</b> "committee", "group", "team", "pick 3", "handshakes" → a team. "President and vice-president", "1st, 2nd, 3rd", "line up", "arrange" → a ranking. Decide which one it is <b>before</b> you calculate.</div>`,
  check: { q: 'Four kids (Dan, Eva, Finn and Gus) try out. The coach picks a captain and a co-captain (two different jobs). How many ways can she pick?', c: ['6', '8', '12', '16', '24'], a: 2,
    hint: 'Swap the two kids: is it a different result? Then: the captain has 4 choices. How many choices are left for co-captain?',
    steps: ['Ask the swap question: "Dan captain, Eva co-captain" is different from "Eva captain, Dan co-captain". So order <b>matters</b>: it\'s a ranking.',
      'Captain: any of the <b>4</b> kids.',
      'Co-captain: anyone except the captain → <b>3</b> choices.',
      'Multiply: 4 × 3 = <b>12</b>.',
      '<b>Trap:</b> 6 = 12 ÷ 2 would be right for a team doing the same job. Here the jobs are different, so don\'t divide. 16 = 4 × 4 lets one kid get both jobs.'],
    why: 'Different jobs → order matters → 4 × 3 = 12.' } },

{ title: '1. Choosing 2: list the pairs, then see why we divide by 2',
  html: `<p>Four kids: <b>A</b>, <b>B</b>, <b>C</b>, <b>D</b>. How many ways can you pick <b>2</b> of them for a team?</p>
  <div class="ex"><b>Way 1: list them in order, so nothing is missed.</b><br>
  Pairs with A: AB, AC, AD → <b>3</b><br>
  Pairs with B (A is done already): BC, BD → <b>2</b><br>
  Pairs with C (A and B are done): CD → <b>1</b><br>
  Total: 3 + 2 + 1 = <b>6 pairs</b>.</div>
  <div class="ex"><b>Way 2: the shortcut.</b><br>
  First kid: 4 choices. Second kid: 3 choices. That gives 4 × 3 = <b>12</b>.<br>
  But 12 counts AB <b>and</b> BA, AC <b>and</b> CA, and so on: every pair <b>twice</b>.<br>
  So 12 ÷ 2 = <b>6</b> ✓ Same answer!</div>
  <p class="big">Choose 2 from n: &nbsp; n × (n − 1) ÷ 2</p>
  <div class="why"><b>Why ÷ 2:</b> 2 people can stand in 2 orders (AB and BA), but they are only 1 team.</div>
  <div class="amc"><b>🧭 Name:</b> this number is written <b>C(n, 2)</b> and read "n choose 2".<br>
  C(3, 2) = 3 × 2 ÷ 2 = 3 (the Ana, Ben, Cal teams) &nbsp;·&nbsp; C(10, 2) = 10 × 9 ÷ 2 = 45.</div>`,
  check: { q: 'A fruit bowl has 5 different fruits: apple, banana, cherry, grape and kiwi. You may take 2 different fruits. How many different pairs of fruit can you take?', c: ['5', '7', '20', '10', '25'], a: 3,
    hint: 'Start the list: apple-banana, apple-cherry, … How many pairs have apple? Then how many have banana but not apple?',
    steps: ['List with apple: AB, AC, AG, AK → <b>4</b>.',
      'With banana (apple is done): BC, BG, BK → <b>3</b>. With cherry: CG, CK → <b>2</b>. With grape: GK → <b>1</b>.',
      'Total: 4 + 3 + 2 + 1 = <b>10</b>.',
      'Shortcut check: 5 × 4 = 20 counts every pair twice, so 20 ÷ 2 = <b>10</b> ✓',
      '<b>Trap:</b> 20 forgets to divide by 2: apple-banana and banana-apple are the same pair.'],
    why: '5 × 4 ÷ 2 = 10 (or 4 + 3 + 2 + 1 = 10).' } },

{ title: '2. Choosing more than 2: divide by the number of orders',
  html: `<p>Five kids: A, B, C, D, E. Pick a team of <b>3</b>. Here is every team, listed in ABC order so none is missed:</p>
  <p class="big">ABC &nbsp; ABD &nbsp; ABE &nbsp; ACD &nbsp; ACE &nbsp; ADE &nbsp; BCD &nbsp; BCE &nbsp; BDE &nbsp; CDE &nbsp; → 10 teams</p>
  <div class="ex"><b>The shortcut, in 3 steps:</b><br>
  <b>Step 1.</b> Count as if order mattered: 5 × 4 × 3 = <b>60</b>.<br>
  <b>Step 2.</b> How many times was each team counted? The team ABC shows up as ABC, ACB, BAC, BCA, CAB, CBA: <b>6</b> times. (3 people can line up in 3 × 2 × 1 = 6 orders.)<br>
  <b>Step 3.</b> Divide: 60 ÷ 6 = <b>10</b> ✓</div>
  <p class="big">Choose k from n: &nbsp; (count down k numbers from n) ÷ (k × … × 2 × 1)</p>
  <div class="why"><b>Why divide:</b> every team of k shows up once for each way to line up its k people.<br>
  Choose 2 → ÷ 2. &nbsp; Choose 3 → ÷ 6 (3 × 2 × 1). &nbsp; Choose 4 → ÷ 24 (4 × 3 × 2 × 1).</div>
  <div class="ex"><b>Shortcut: choosing who plays = choosing who sits out.</b> Picking 3 of 5 to play is the same as picking 2 of 5 to sit out. So C(5, 3) = C(5, 2) = 5 × 4 ÷ 2 = 10 ✓</div>
  <div class="amc"><b>🧭 Tip:</b> the top and the bottom both have k numbers. C(8, 3) = (8 × 7 × 6) ÷ (3 × 2 × 1) = 336 ÷ 6 = 56.</div>`,
  check: { q: 'A pizza shop has 7 different toppings. You pick 3 different toppings for your pizza. How many different pizzas can you make?', c: ['35', '21', '70', '210', '343'], a: 0,
    hint: 'Count as if order mattered: 7 × 6 × 5. How many times was each group of 3 toppings counted?',
    steps: ['The order you pick the toppings doesn\'t change the pizza, so it\'s a group.',
      'Count as if order mattered: 7 × 6 × 5 = <b>210</b>.',
      'Each group of 3 toppings was counted 3 × 2 × 1 = <b>6</b> times.',
      'Divide: 210 ÷ 6 = <b>35</b>.',
      '<b>Trap:</b> 210 forgets to divide; 70 divides by 3 instead of 6; 21 = C(7, 2) picks only 2 toppings.'],
    why: '(7 × 6 × 5) ÷ (3 × 2 × 1) = 210 ÷ 6 = 35.' } },

{ title: '3. Handshakes, games and lines: "every pair" means choose 2',
  html: `<p>When something happens <b>once for every pair</b>, just count the pairs: choose 2.</p>
  <div class="ex"><b>Handshakes:</b> 5 friends (A, B, C, D, E). Each one shakes hands once with every other one. A handshake is a <b>pair</b> of people.<br>
  List: AB AC AD AE BC BD BE CD CE DE → <b>10</b><br>
  Shortcut: 5 × 4 ÷ 2 = <b>10</b> ✓</div>
  <div class="why"><b>Why ÷ 2:</b> each person shakes 4 hands, so 5 × 4 = 20. But when A shakes B's hand, A counts it AND B counts it. Every handshake was counted twice → 20 ÷ 2 = 10.</div>
  <div class="ex"><b>Games:</b> 5 teams, and each team plays each other team once. A game is a pair of teams → 5 × 4 ÷ 2 = <b>10</b> games.</div>
  <div class="ex"><b>Diagonals:</b> a pentagon has 5 corners. Segments joining 2 corners: 5 × 4 ÷ 2 = <b>10</b>. But <b>5</b> of them are the sides. The other 10 − 5 = <b>5</b> are diagonals (they make the star inside).</div>
  <p class="big">Diagonals = (choose 2 corners) − (number of sides)</p>
  <div class="amc"><b>🧭 Same math, different stories:</b> handshakes, games in a league, segments between dots, pairs of friends who text each other.</div>`,
  check: { q: 'Eight people are at a party. Each person shakes hands once with every other person. How many handshakes are there?', c: ['8', '16', '56', '64', '28'], a: 4,
    hint: 'Each handshake is a pair of people. Choose 2 of 8.',
    steps: ['Each handshake is a pair of people, and a pair has no order.',
      'Each person shakes 7 hands: 8 × 7 = <b>56</b>.',
      'But each handshake was counted by both people, so 56 ÷ 2 = <b>28</b>.',
      '<b>Trap:</b> 56 counts every handshake twice; 64 = 8 × 8 lets people shake their own hand.'],
    why: '8 × 7 ÷ 2 = 28.' } },

{ title: '4. Two groups: choose from each group, then multiply',
  html: `<p>A club has 3 boys (Al, Bo, Cy) and 2 girls (Di, Eve). Pick a team with <b>2 boys AND 1 girl</b>.</p>
  <div class="ex"><b>Step 1, the boys:</b> choose 2 of 3: {Al, Bo}, {Al, Cy}, {Bo, Cy} → <b>3</b> ways.<br>
  <b>Step 2, the girl:</b> choose 1 of 2: Di or Eve → <b>2</b> ways.<br>
  <b>Step 3, AND → multiply:</b> 3 × 2 = <b>6</b> teams.<br>
  Here they all are:<br>
  Al Bo Di &nbsp;·&nbsp; Al Cy Di &nbsp;·&nbsp; Bo Cy Di<br>
  Al Bo Eve &nbsp;·&nbsp; Al Cy Eve &nbsp;·&nbsp; Bo Cy Eve</div>
  <div class="why"><b>Why multiply:</b> each boy-pair can go with each girl, just like each shirt can go with each pair of pants. 3 boy-pairs, and each one has 2 girls to go with → 3 × 2.</div>
  <p class="big">2 boys AND 1 girl = (choose 2 boys) × (choose 1 girl)</p>
  <div class="amc"><b>🧭 Traps:</b> don't add (3 + 2 = 5). And don't just choose any 3 of the 5 kids: that gives 10, but it includes teams like Al Bo Cy (no girl) and Al Di Eve (only 1 boy).</div>`,
  check: { q: 'A club has 4 boys and 3 girls. A team of 2 boys and 2 girls is chosen. How many different teams are possible?', c: ['9', '18', '35', '72', '12'], a: 1,
    hint: 'Boys: choose 2 of 4. Girls: choose 2 of 3. Then AND → multiply.',
    steps: ['Boys: choose 2 of 4 → 4 × 3 ÷ 2 = <b>6</b>.',
      'Girls: choose 2 of 3 → 3 × 2 ÷ 2 = <b>3</b>.',
      'Each boy-pair can go with each girl-pair: 6 × 3 = <b>18</b>.',
      '<b>Trap:</b> 9 adds 6 + 3 instead of multiplying; 35 picks any 4 of the 7 kids and ignores the "2 boys and 2 girls" rule; 72 = 12 × 6 forgets to divide by 2.'],
    why: '(choose 2 of 4 boys) × (choose 2 of 3 girls) = 6 × 3 = 18.' } },

{ title: '5. "At least one": all the groups minus the groups with none',
  html: `<p>Same club: 3 boys (Al, Bo, Cy) and 2 girls (Di, Eve). Pick a team of <b>3</b> with <b>at least one girl</b>.</p>
  <div class="ex"><b>All teams of 3 from the 5 kids:</b> (5 × 4 × 3) ÷ 6 = 10. Here they are:<br>
  Al Bo Cy ❌ &nbsp;·&nbsp; Al Bo Di &nbsp;·&nbsp; Al Bo Eve &nbsp;·&nbsp; Al Cy Di &nbsp;·&nbsp; Al Cy Eve<br>
  Al Di Eve &nbsp;·&nbsp; Bo Cy Di &nbsp;·&nbsp; Bo Cy Eve &nbsp;·&nbsp; Bo Di Eve &nbsp;·&nbsp; Cy Di Eve<br>
  Only <b>one</b> team has no girl: Al Bo Cy ❌.<br>
  So 10 − 1 = <b>9</b> teams have at least one girl.</div>
  <p class="big">At least one = (all the groups) − (the groups with none)</p>
  <div class="why"><b>Why it works:</b> every team has either <b>no</b> girls or <b>at least one</b> girl, never both. So the two kinds add up to all 10. The teams with no girl are easy to count: choose all 3 from the boys only.</div>
  <div class="why"><b>⚠️ The trap:</b> "pick 1 girl first to be safe, then any 2 of the other 4 kids" gives 2 × 6 = 12. That's too many! The team Al Di Eve gets counted twice: once with Di as "the safe girl" and once with Eve.</div>
  <div class="amc"><b>🧭 Signal words:</b> "at least one", "not all". Count the opposite (none) and subtract.</div>`,
  check: { q: 'A group has 4 boys and 2 girls. A committee of 3 is chosen. How many committees have at least one girl?', c: ['20', '12', '16', '4', '120'], a: 2,
    hint: 'All committees: choose 3 of 6. Committees with no girl: choose all 3 from the 4 boys. Then subtract.',
    steps: ['All committees: (6 × 5 × 4) ÷ (3 × 2 × 1) = 120 ÷ 6 = <b>20</b>.',
      'No girl: choose 3 of the 4 boys → (4 × 3 × 2) ÷ 6 = <b>4</b>. (Or: choose the 1 boy to leave out → 4.)',
      'At least one girl: 20 − 4 = <b>16</b>.',
      '<b>Trap:</b> 12 counts only "exactly one girl" and forgets the committees with both girls; 4 is the opposite group; 20 forgets to subtract.'],
    why: '20 committees in all, 4 with only boys → 20 − 4 = 16.' } },

{ title: '6. Grid paths: choose where the U\'s go',
  html: `<p>An ant walks on a street grid from START to END: <b>3 blocks right</b> and <b>2 blocks up</b>. Each step is 1 block <b>R</b>ight or 1 block <b>U</b>p. Write each path as a word. The purple path is <b>RRURU</b> (right, right, up, right, up).</p>
  ${gridSVG}
  <p>Every path has <b>5 steps</b>: exactly 3 R's and 2 U's. Here are all of them:</p>
  <p class="big">RRRUU &nbsp; RRURU &nbsp; RRUUR &nbsp; RURRU &nbsp; RURUR<br>RUURR &nbsp; URRRU &nbsp; URRUR &nbsp; URURR &nbsp; UURRR &nbsp; → 10 paths</p>
  <div class="ex"><b>Why it's choosing:</b> number the steps 1, 2, 3, 4, 5. Pick which 2 steps are U, and the rest are R.<br>
  Pick steps {3, 5} → RRURU (the purple path). Pick {1, 2} → UURRR.<br>
  Each pick makes exactly one path. So paths = choose 2 of 5 = 5 × 4 ÷ 2 = <b>10</b> ✓</div>
  <p class="big">r steps right and u steps up: &nbsp; paths = choose u spots from r + u steps</p>
  <div class="why"><b>Why not 5 × 4 × 3 × 2 × 1 = 120?</b> The two U's are the same letter, and so are the three R's. Swapping two R's gives the same word. Choosing the spots for the U's counts each word only once.</div>
  <div class="amc"><b>🧭 Same trick for words:</b> how many 5-letter words use 3 A's and 2 B's? Choose the 2 spots for the B's: 10.</div>`,
  check: { q: 'An ant walks 4 blocks right and 2 blocks up on a grid, one block per step, only right or up. How many different paths can it take?', c: ['6', '8', '30', '15', '720'], a: 3,
    hint: 'Each path has 6 steps. Choose which 2 of them are U.',
    steps: ['Each path has 4 + 2 = <b>6</b> steps: 4 R\'s and 2 U\'s.',
      'A path is decided by where the 2 U\'s go. So choose 2 of the 6 spots.',
      '6 × 5 ÷ 2 = <b>15</b>.',
      '<b>Trap:</b> 30 forgets to divide by 2; 720 = 6 × 5 × 4 × 3 × 2 × 1 treats all the letters as different; 8 = 4 × 2 just multiplies the side lengths.'],
    why: '6 steps, choose the 2 spots for the U\'s: 6 × 5 ÷ 2 = 15.' } }
];

// ✏️ practice right after each card (lp = the card's index). Same idea as the card, with hints and a full explanation.
const LP = [
{ lp:0, t:'CP', skill:'CP.comb', q:`There are 20 ways to choose a president and a vice-president from a club of 5 members. How many ways are there to choose 2 of the 5 members to be co-leaders (the same job)?`,
  c:['10','20','40','5','25'], a:0,
  h:[`In the 20 rankings, look at one pair, like Ana and Ben. How many times do they show up?`, `"Ana president, Ben vice" and "Ben president, Ana vice" are 2 rankings, but only 1 pair of co-leaders. Divide by 2.`],
  steps:[`Co-leaders do the same job, so swapping them changes nothing → a team.`, `Each pair, like {Ana, Ben}, shows up <b>twice</b> in the 20 rankings: (Ana, Ben) and (Ben, Ana).`, `So pairs = 20 ÷ 2 = <b>10</b>.`, `<b>Trap:</b> 20 counts each pair twice; 40 multiplies by 2 instead of dividing.`] },

{ lp:1, t:'CP', skill:'CP.comb', q:`Six kids are at the park. Two of them will go down the double slide together. How many different pairs of kids are possible?`,
  c:['12','30','36','6','15'], a:4,
  h:[`First kid: 6 choices. Second kid: 5 choices. Was each pair counted once or twice?`, `6 × 5 = 30 counts each pair twice. Divide by 2.`],
  steps:[`Sliding together is the same job, so order doesn't matter: a team of 2.`, `As if order mattered: 6 × 5 = <b>30</b>.`, `Each pair was counted twice (AB and BA), so 30 ÷ 2 = <b>15</b>.`, `List check: 5 + 4 + 3 + 2 + 1 = 15 ✓`, `<b>Trap:</b> 30 counts each pair twice; 36 = 6 × 6 lets a kid pair with himself.`] },

{ lp:1, t:'CP', skill:'CP.comb', q:`Mia has 8 different stickers. She will give 2 of them to her friend. How many different pairs of stickers could she give?`,
  c:['8','28','56','64','15'], a:1,
  h:[`8 × 7 counts every pair twice.`, `8 × 7 = 56, then divide by 2.`],
  steps:[`The order she hands them over doesn't matter, so it's a pair (a team of 2 stickers).`, `As if order mattered: 8 × 7 = <b>56</b>.`, `Each pair was counted twice → 56 ÷ 2 = <b>28</b>.`, `<b>Trap:</b> 56 forgets to divide; 15 = 8 + 7 adds instead of multiplying.`] },

{ lp:2, t:'CP', skill:'CP.comb', q:`A coach picks 3 of her 6 players to go to a tournament. How many different groups of 3 are possible?`,
  c:['120','40','15','20','18'], a:3,
  h:[`Count as if order mattered: 6 × 5 × 4.`, `Each group of 3 was counted 3 × 2 × 1 = 6 times.`],
  steps:[`The 3 players have no special jobs, so order doesn't matter.`, `As if order mattered: 6 × 5 × 4 = <b>120</b>.`, `Each group was counted 3 × 2 × 1 = <b>6</b> times.`, `120 ÷ 6 = <b>20</b>.`, `<b>Trap:</b> 120 forgets to divide; 40 divides by 3 instead of 6; 15 = C(6, 2) picks only 2 players.`] },

{ lp:2, t:'CP', skill:'CP.comb', q:`Leo has 6 different books. He packs 4 of them for a trip. How many different groups of 4 books can he pack?`,
  c:['15','360','30','20','90'], a:0,
  h:[`Packing 4 books is the same as choosing 2 books to leave at home.`, `Choose 2 of 6 to leave home: 6 × 5 ÷ 2.`],
  steps:[`Order doesn't matter: it's a group of books.`, `Shortcut: picking 4 to take = picking 2 to leave at home.`, `Choose 2 of 6: 6 × 5 ÷ 2 = <b>15</b>.`, `Long way check: (6 × 5 × 4 × 3) ÷ (4 × 3 × 2 × 1) = 360 ÷ 24 = 15 ✓`, `<b>Trap:</b> 360 forgets to divide; 30 = 6 × 5 forgets the ÷ 2; 90 = 360 ÷ 4 divides by 4 instead of 24.`] },

{ lp:3, t:'CP', skill:'CP.comb', q:`Six soccer teams are in a league. Every team plays every other team exactly once. How many games are played?`,
  c:['30','12','15','36','6'], a:2,
  h:[`Each game is a pair of teams.`, `Choose 2 of 6: 6 × 5 ÷ 2.`],
  steps:[`A game is a pair of teams (Lions vs Tigers is the same game as Tigers vs Lions).`, `Each team plays 5 games: 6 × 5 = <b>30</b>.`, `Each game was counted twice (once for each team): 30 ÷ 2 = <b>15</b>.`, `<b>Trap:</b> 30 counts each game twice; 36 = 6 × 6 has teams playing themselves.`] },

{ lp:3, t:'CP', skill:'CP.comb', q:`A hexagon has 6 corners. A diagonal joins two corners that are not next to each other. How many diagonals does a hexagon have?`,
  c:['15','6','12','18','9'], a:4,
  h:[`First count all the segments joining 2 corners: choose 2 of 6.`, `6 of those segments are the sides of the hexagon. Take them away.`],
  steps:[`Segments joining any 2 corners: 6 × 5 ÷ 2 = <b>15</b>.`, `<b>6</b> of those are the sides of the hexagon.`, `Diagonals: 15 − 6 = <b>9</b>.`, `Check: each corner has diagonals to 6 − 3 = 3 corners (not itself, not its 2 neighbors). 6 × 3 = 18 counts each diagonal from both ends → 18 ÷ 2 = 9 ✓`, `<b>Trap:</b> 15 forgets to remove the sides; 18 forgets to divide by 2.`] },

{ lp:4, t:'CP', skill:'CP.comb', q:`A shelf has 5 different storybooks and 4 different comic books. Zoe picks 2 storybooks and 1 comic book. How many different picks can she make?`,
  c:['14','40','80','84','20'], a:1,
  h:[`Storybooks: choose 2 of 5. Comic: choose 1 of 4. Then AND → multiply.`, `5 × 4 ÷ 2 = 10 storybook pairs. Each pair can go with any of the 4 comics.`],
  steps:[`Storybooks: choose 2 of 5 → 5 × 4 ÷ 2 = <b>10</b>.`, `Comic: choose 1 of 4 → <b>4</b>.`, `AND → multiply: 10 × 4 = <b>40</b>.`, `<b>Trap:</b> 14 adds 10 + 4; 80 forgets to divide the storybook count by 2; 84 picks any 3 of the 9 books.`] },

{ lp:4, t:'CP', skill:'CP.comb', q:`A sandwich shop has 3 kinds of bread and 5 different fillings. A sandwich uses 1 kind of bread and 2 different fillings. How many different sandwiches are there?`,
  c:['13','60','15','30','56'], a:3,
  h:[`Bread: 3 choices. Fillings: choose 2 of 5.`, `5 × 4 ÷ 2 = 10 filling pairs. Multiply by the 3 breads.`],
  steps:[`Bread: <b>3</b> ways.`, `Fillings: choose 2 of 5 → 5 × 4 ÷ 2 = <b>10</b>. (Ham + cheese is the same as cheese + ham.)`, `AND → multiply: 3 × 10 = <b>30</b>.`, `<b>Trap:</b> 60 forgets to divide the fillings by 2; 13 adds 3 + 10 instead of multiplying.`] },

{ lp:5, t:'CP', skill:'CP.comb', q:`A bowl has 5 different fruits: an orange, a lemon, an apple, a pear and a plum. You take 2 of them. How many of the pairs include at least one citrus fruit (the orange or the lemon)?`,
  c:['7','10','3','6','8'], a:0,
  h:[`All pairs: choose 2 of 5. Pairs with NO citrus: both from apple, pear, plum.`, `All pairs = 10. No-citrus pairs = 3. Subtract.`],
  steps:[`All pairs: 5 × 4 ÷ 2 = <b>10</b>.`, `No citrus: both fruits from apple, pear, plum → apple-pear, apple-plum, pear-plum → <b>3</b>.`, `At least one citrus: 10 − 3 = <b>7</b>.`, `<b>Trap:</b> 8 = "pick a citrus, then any of the other 4" counts orange-lemon twice; 6 counts only the pairs with exactly one citrus.`] },

{ lp:5, t:'CP', skill:'CP.comb', q:`A pizza shop has 3 veggie toppings and 4 meat toppings. You choose 3 different toppings. How many of the choices include at least one veggie topping?`,
  c:['35','4','31','45','18'], a:2,
  h:[`All choices: 3 of the 7 toppings. Choices with no veggie: all 3 from the 4 meats.`, `(7 × 6 × 5) ÷ 6 = 35 in all. Only meats: 4. Subtract.`],
  steps:[`All choices: (7 × 6 × 5) ÷ (3 × 2 × 1) = 210 ÷ 6 = <b>35</b>.`, `No veggie: 3 of the 4 meats → (4 × 3 × 2) ÷ 6 = <b>4</b>.`, `At least one veggie: 35 − 4 = <b>31</b>.`, `<b>Trap:</b> 45 = 3 × 15 picks a "safe" veggie first and counts some pizzas more than once; 18 counts only exactly one veggie.`] },

{ lp:6, t:'CP', skill:'CP.comb', q:`A path goes 2 blocks right and 2 blocks up on a grid, one block per step, only right or up. How many different paths are there?`,
  c:['4','8','16','24','6'], a:4,
  h:[`Each path has 4 steps: 2 R's and 2 U's. Try listing them: RRUU, RURU, …`, `Choose which 2 of the 4 steps are U: 4 × 3 ÷ 2.`],
  steps:[`Each path has 4 steps: 2 R's and 2 U's.`, `Choose where the 2 U's go: 4 × 3 ÷ 2 = <b>6</b>.`, `List check: RRUU, RURU, RUUR, URRU, URUR, UURR → 6 ✓`, `<b>Trap:</b> 24 = 4 × 3 × 2 × 1 treats the two R's as different letters; 16 = 2 × 2 × 2 × 2 allows any word, even RRRR.`] },

{ lp:6, t:'CP', skill:'CP.comb', q:`A path goes 3 blocks right and 3 blocks up on a grid, one block per step, only right or up. How many different paths are there?`,
  c:['120','20','9','64','720'], a:1,
  h:[`Each path has 6 steps: 3 R's and 3 U's.`, `Choose which 3 of the 6 steps are U: (6 × 5 × 4) ÷ (3 × 2 × 1).`],
  steps:[`Each path has 6 steps: 3 R's and 3 U's.`, `Choose the 3 spots for the U's: (6 × 5 × 4) ÷ (3 × 2 × 1) = 120 ÷ 6 = <b>20</b>.`, `<b>Trap:</b> 120 forgets to divide by 3 × 2 × 1; 64 = 2 × 2 × 2 × 2 × 2 × 2 counts every R/U word, even RRRRRR; 9 = 3 × 3.`] }
];

// 💪 8 harder problems (about AMC 8 #8–14), each with a detailed step-by-step explanation
const HARD = [
{ t:'CP', skill:'CP.perm', ref:0, q:`A class of 6 students chooses a class president. Then, from the other 5 students, it chooses a 2-person clean-up team (both do the same job). How many different results are possible?`,
  c:['120','20','16','60','10'], a:3,
  h:[`Two parts: the president (one special job) AND the clean-up team (a team of 2, order doesn't matter).`, `President: 6 ways. Team: choose 2 of the other 5. Multiply.`],
  steps:[
   `<b>Idea (cards 0 and 4):</b> this has two parts. The president is one special job. The clean-up team is a team: both do the same job, so order doesn't matter there.`,
   `<b>Part 1, president:</b> any of the 6 students → <b>6</b> ways.`,
   `<b>Part 2, clean-up team:</b> choose 2 of the other 5. Swapping the two helpers changes nothing, so 5 × 4 ÷ 2 = <b>10</b> ways.`,
   `<b>Put them together:</b> president AND team → multiply: 6 × 10 = <b>60</b>.`,
   `<b>Check another way:</b> first pick the 3 people: (6 × 5 × 4) ÷ 6 = 20 groups. Then pick which of the 3 is president: 3 ways. 20 × 3 = 60 ✓`,
   `<b>Traps:</b> 120 = 6 × 5 × 4 treats the two helpers as different jobs. 20 forgets that one person is president. 16 adds 6 + 10 instead of multiplying. 10 forgets the president.` ] },

{ t:'CP', skill:'CP.comb', ref:2, q:`How many three-digit numbers have digits that get strictly bigger from left to right, like 147 or 389?`,
  c:['84','504','120','36','729'], a:0,
  h:[`Pick any 3 different digits, like 7, 1, 4. In how many ways can you write them in increasing order?`, `Only one way (147)! So each GROUP of 3 digits gives exactly one number. Can the digit 0 be used?`],
  steps:[
   `<b>Idea (card 2):</b> turn the problem into choosing a group.`,
   `Take any 3 different digits, say 4, 7, 1. There is exactly <b>one</b> way to write them in increasing order: 147. So each <b>group</b> of 3 digits makes exactly one number, and each number comes from one group.`,
   `<b>Which digits?</b> 0 can't be used: it would have to be the first (smallest) digit, and a three-digit number can't start with 0. So we choose from 1 to 9: <b>9 digits</b>.`,
   `<b>Choose 3 of 9:</b> (9 × 8 × 7) ÷ (3 × 2 × 1) = 504 ÷ 6 = <b>84</b>.`,
   `<b>Traps:</b> 504 counts every order of the digits, but only one of the 6 orders is increasing. 120 = C(10, 3) lets 0 in. 729 = 9 × 9 × 9 ignores the increasing rule. 36 = C(9, 2) picks only 2 digits.` ] },

{ t:'CP', skill:'CP.comb', ref:3, q:`In a chess tournament, every player plays every other player exactly once. A total of 28 games are played. How many players are in the tournament?`,
  c:['7','14','8','28','56'], a:2,
  h:[`Each game is a pair of players. With n players there are n × (n − 1) ÷ 2 games.`, `Try n = 7: 7 × 6 ÷ 2 = 21 games. Too few. Try n = 8.`],
  steps:[
   `<b>Idea (card 3):</b> each game is a pair of players, so the number of games = choose 2 of the players = n × (n − 1) ÷ 2.`,
   `We need n × (n − 1) ÷ 2 = 28. Undo the ÷ 2: n × (n − 1) = <b>56</b>.`,
   `Which two numbers next to each other multiply to 56? 6 × 7 = 42 is too small. 7 × 8 = 56 ✓. So n = <b>8</b>.`,
   `<b>Check by counting:</b> 8 players, each plays 7 games: 8 × 7 = 56, and each game was counted twice (once by each player): 56 ÷ 2 = 28 ✓`,
   `<b>Traps:</b> 7 players play only 7 × 6 ÷ 2 = 21 games. 56 = 28 × 2 is the number of (player, game) pairs, not players. 14 = 28 ÷ 2 halves the games but doesn't find the players.` ] },

{ t:'CP', skill:'CP.comb', ref:3, q:`Four dots are on one straight line, and three dots are on a second straight line parallel to the first (7 dots in all). How many triangles have all three corners at these dots?`,
  c:['35','18','12','31','30'], a:4,
  h:[`Any 3 dots make a triangle, UNLESS all 3 are on the same line (then they're flat, not a triangle).`, `All groups of 3: choose 3 of 7. Subtract the groups that are all on the top line or all on the bottom line.`],
  steps:[
   `<b>Idea (cards 2, 3 and 5):</b> a triangle is a group of 3 corners (order doesn't matter). But 3 dots on one line make a flat shape, not a triangle.`,
   `<b>All groups of 3 dots:</b> (7 × 6 × 5) ÷ (3 × 2 × 1) = 210 ÷ 6 = <b>35</b>.`,
   `<b>Bad groups</b> (all on one line): 3 of the 4 dots on the first line → (4 × 3 × 2) ÷ 6 = <b>4</b>. All 3 dots on the second line → <b>1</b>. Bad in all: 4 + 1 = <b>5</b>.`,
   `<b>Triangles:</b> 35 − 5 = <b>30</b>.`,
   `<b>Check by cases:</b> 2 dots on the first line + 1 on the second: 6 × 3 = 18. 1 on the first + 2 on the second: 4 × 3 = 12. 18 + 12 = 30 ✓`,
   `<b>Traps:</b> 35 forgets the flat groups; 31 = 35 − 4 forgets the 3 dots on the second line; 18 and 12 are each only one of the two cases.` ] },

{ t:'CP', skill:'CP.comb', ref:4, q:`A school has 4 teachers and 7 students who want to be on the event committee. The committee will have 2 teachers and 3 students. One student, Sam, must be on it. How many different committees are possible?`,
  c:['210','90','120','21','126'], a:1,
  h:[`Put Sam in first. How many more students are needed, and how many students are left to choose from?`, `Teachers: choose 2 of 4. Students: choose 2 more from the other 6. Then multiply.`],
  steps:[
   `<b>Idea (card 4):</b> two groups (teachers AND students) → count each group, then multiply. Deal with the "must" rule first.`,
   `<b>Teachers:</b> choose 2 of 4 → 4 × 3 ÷ 2 = <b>6</b>.`,
   `<b>Students:</b> Sam takes 1 of the 3 student seats, with no choice. So choose <b>2</b> more from the <b>other 6</b> students: 6 × 5 ÷ 2 = <b>15</b>.`,
   `<b>AND → multiply:</b> 6 × 15 = <b>90</b>.`,
   `<b>Traps:</b> 210 = 6 × 35 ignores the Sam rule. 120 = 6 × 20 puts Sam in but still picks 3 more students (that's 4 students!). 126 = 6 × 21 forgets to take Sam out of the pool. 21 adds 6 + 15.` ] },

{ t:'CP', skill:'CP.comb', ref:5, q:`Ella has 8 different books: 3 math books and 5 storybooks. She picks 4 of them to take on a trip, and she wants at least one math book. In how many ways can she pick?`,
  c:['70','5','105','65','30'], a:3,
  h:[`All groups of 4: choose 4 of 8. Then subtract the groups with NO math book.`, `No math book: all 4 from the 5 storybooks. Choosing 4 of 5 = choosing 1 to leave out.`],
  steps:[
   `<b>Idea (card 5):</b> "at least one" → all the groups minus the groups with none.`,
   `<b>All groups:</b> (8 × 7 × 6 × 5) ÷ (4 × 3 × 2 × 1) = 1680 ÷ 24 = <b>70</b>.`,
   `<b>No math book:</b> all 4 from the 5 storybooks. Picking 4 of 5 = picking 1 to leave out → <b>5</b>.`,
   `<b>At least one math book:</b> 70 − 5 = <b>65</b>.`,
   `<b>Check by cases:</b> exactly 1 math: 3 × 10 = 30. Exactly 2 math: 3 × 10 = 30. Exactly 3 math: 1 × 5 = 5. Total 30 + 30 + 5 = 65 ✓`,
   `<b>Traps:</b> 105 = 3 × 35 picks a "safe" math book first, then any 3 of the other 7, so groups with 2 or 3 math books get counted more than once. 30 is only "exactly one math book". 70 forgets to subtract.` ] },

{ t:'CP', skill:'CP.comb', ref:6, q:`On a street grid, Max walks from home at corner (0, 0) to school at corner (4, 3), moving one block right or one block up each step. (Corner (a, b) is a blocks right and b blocks up from home.) On the way he must stop at the library at corner (2, 1). How many different paths can he take?`,
  c:['35','9','17','6','18'], a:4,
  h:[`Split the walk into two parts: home → library, then library → school.`, `Home → library: 2 R's and 1 U. Library → school: 2 R's and 2 U's. Count each part, then multiply.`],
  steps:[
   `<b>Idea (cards 6 and 4):</b> paths are words of R's and U's. A walk in two parts is "part 1 AND part 2" → multiply.`,
   `<b>Home (0, 0) → library (2, 1):</b> 2 R's and 1 U, so 3 steps. Choose where the U goes: <b>3</b> ways (URR, RUR, RRU).`,
   `<b>Library (2, 1) → school (4, 3):</b> 2 R's and 2 U's, so 4 steps. Choose the 2 U spots: 4 × 3 ÷ 2 = <b>6</b> ways.`,
   `<b>AND → multiply:</b> each first part can go with each second part: 3 × 6 = <b>18</b>.`,
   `<b>Traps:</b> 35 = choose 3 of 7 counts all the paths, even the ones that miss the library. 17 = 35 − 18 counts the paths that AVOID the library. 9 adds 3 + 6 instead of multiplying.` ] },

{ t:'CP', skill:'CP.case', ref:4, q:`A club has 4 boys and 3 girls. A team of 3 is chosen, and the team must have more girls than boys. How many teams are possible?`,
  c:['13','12','1','35','22'], a:0,
  h:[`More girls than boys in a team of 3 means: 2 girls + 1 boy, OR 3 girls + 0 boys.`, `2 girls + 1 boy: (choose 2 of 3 girls) × 4 boys. 3 girls: just 1 team. Add the cases.`],
  steps:[
   `<b>Idea (card 4 + "OR adds"):</b> split into cases, count each case with "AND → multiply", then add the cases.`,
   `<b>Which cases?</b> A team of 3 with more girls than boys is either <b>2 girls + 1 boy</b> or <b>3 girls + 0 boys</b>. (1 girl + 2 boys has more boys.)`,
   `<b>Case 1, 2 girls + 1 boy:</b> girls 3 × 2 ÷ 2 = 3 ways, boy 4 ways → 3 × 4 = <b>12</b>.`,
   `<b>Case 2, 3 girls:</b> all 3 girls → <b>1</b> team.`,
   `<b>OR → add:</b> 12 + 1 = <b>13</b>.`,
   `<b>Check:</b> all teams: (7 × 6 × 5) ÷ 6 = 35. More boys: 2 boys + 1 girl = 6 × 3 = 18, and 3 boys = 4, so 22. 35 − 22 = 13 ✓`,
   `<b>Traps:</b> 12 forgets the all-girls team; 22 counts the teams with more boys; 35 ignores the rule.` ] }
];
LP.forEach(p => { p.ref = p.lp; });                       // each practice problem's "📘 Review the lesson card" button
const Q = LP.concat(HARD);                                // lesson practice first (in card order), then the harder problems

// Key-idea boxes (one per lesson card, same order as lessonCards), shown after the check.
const ASKS = [
 { q: 'How do you tell a team from a ranking?', model: 'Swap two of the chosen people. If that gives something different (like president and vice-president), it\'s a ranking and order matters. If it\'s the same (a team), order doesn\'t matter.' },
 { q: 'How many ways are there to choose 2 from n, and why?', model: 'n × (n − 1) ÷ 2. Counting in order gives n × (n − 1), but each pair (AB and BA) was counted twice.' },
 { q: 'How do you choose k from n?', model: 'Multiply k numbers counting down from n, then divide by k × … × 2 × 1, because each group was counted once for every way to line it up.' },
 { q: 'What do handshakes, games and segments have in common?', model: 'Each one is a pair, so count them with "choose 2": n × (n − 1) ÷ 2. For diagonals, subtract the sides.' },
 { q: 'How do you count picks from two groups?', model: 'Choose from each group separately, then multiply (AND → multiply).' },
 { q: 'How do you count "at least one"?', model: 'All the groups minus the groups with none. Don\'t pick a "safe" one first: that counts some groups twice.' },
 { q: 'Why is the number of grid paths a choosing number?', model: 'Each path is a word of R\'s and U\'s. Choosing which steps are U decides the whole path, so paths = choose the U spots from all the steps.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });
// ⚡ One-line summary at the top of each card (parent, 2026-12-21: "the explanation is too long; add one sentence or the equation at the top, and how to change it for different questions"). Added only; nothing above was changed.
const QUICK = [
 { rule: `Ranking (order matters) → multiply; team (order doesn't) → multiply, then divide out the orders.`, vary: [`Captain + co-captain from 6 → 6 × 5 = 30`, `Two co-leaders (same job) from 6 → 6 × 5 ÷ 2 = 15`, `Test: does swapping two people make a new answer? Yes → order matters`] },
 { rule: `Choose 2 from n: n × (n − 1) ÷ 2.`, vary: [`Pairs from 7 → 7 × 6 ÷ 2 = 21`, `Pairs from 9 → 9 × 8 ÷ 2 = 36`, `1st and 2nd place (a ranking) → don't divide: n × (n − 1)`] },
 { rule: `C(n, k) = (n × (n − 1) × … k numbers) ÷ (k × … × 1).`, vary: [`3 of 5 → 5 × 4 × 3 ÷ (3 × 2 × 1) = 10`, `4 of 9 → 9 × 8 × 7 × 6 ÷ (4 × 3 × 2 × 1) = 126`, `Choosing k = leaving out n − k: C(n, k) = C(n, n − k)`] },
 { rule: `Handshakes, games or lines between n things = choose 2: n × (n − 1) ÷ 2.`, vary: [`10 people shake hands → 45`, `5 teams, each plays each once → 10 games`, `Diagonals of an n-sided shape → choose 2, minus the n sides`] },
 { rule: `Two groups: choose from each group, then multiply.`, vary: [`2 of 5 boys and 1 of 3 girls → 10 × 3`, `1 of 4 drinks and 2 of 6 snacks → 4 × 15`, `Someone must be on it → put them in, then choose the rest`] },
 { rule: `At least one = all groups − groups with none.`, vary: [`2 from 5 boys + 3 girls, at least 1 girl → C(8, 2) − C(5, 2) = 28 − 10`, `At least one math book → all − (no math books)`, `"At least 2" → all − (none) − (exactly 1)`] },
 { rule: `Grid paths with R steps right and U steps up = C(R + U, U).`, vary: [`5 right, 2 up → C(7, 2) = 21`, `3 right, 1 up → C(4, 1) = 4`, `Must pass a corner → (paths to it) × (paths from it)`] }
];
lessonCards.forEach((c, i) => { if (QUICK[i]) c.quick = QUICK[i]; });

registerSet({
  id: '2026-12-24-cp-choosing', kind: 'practice', warmupFrom: '2026-12-23-cp-arrangements', limitMin: 40, color: '#7a4fd8',
  titleText: 'Counting & Probability Day 4: Choosing Groups', title: '🤝 Counting & Probability · Day 4: Choosing Groups (Order Doesn\'t Matter)',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Choosing groups, step by step. When order doesn't matter, you are picking a team, not a ranking. After each lesson card you practice that idea right after it. Every "Your turn" question has a 💡 hint and a 🪜 step-by-step solution if you need them.</p>
    <p>After the lesson: 8 harder problems (each with a full explanation) and 8 real AMC problems.</p>`,
  lessonCards, topics: TOPIC, questions: Q, interleave: true, realN: 8, realStretch: 0
});
})();
