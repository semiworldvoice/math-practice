// Daily set. Unit 2 (Counting & Probability), Day 1: counting principles.
// Targets: diagnostic counting & probability (1 of 5 right on the 2019 AMC 8). Theory first: addition vs multiplication, restrictions, counting lists, "all different", case splits.
(function () {
const TOPIC = { CP: 'Counting & Probability' };

const lessonCards = [
{ title: '🗺 Big picture: counting without listing',
  html: `<p><b>Combinatorics</b> is the math of counting. The goal is to count things <b>without writing every one of them down</b>. Listing works for 10 things, but not for 450 or 58,500, and a list is easy to mess up (skip one, write one twice).</p>
  <div class="why"><b>The big idea:</b> break a big counting job into small, simple steps, then combine the steps with just two tools: <b>adding</b> and <b>multiplying</b>. Today is about knowing <i>which tool to use and why</i>. Everything else in this unit is built on it.</div>
  <div class="ex"><b>Unit 2 map:</b><br>
  <b>Mon:</b> counting principles (today) · <b>Tue:</b> arrangements · <b>Wed:</b> choosing &amp; paths · <b>Thu:</b> casework &amp; complements · <b>Fri:</b> probability · <b>Sat:</b> review · <b>Sun:</b> real test</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> several problems every year are counting or probability. They look different on the surface, but almost all of them come down to today's two tools used carefully.</div>` },

{ title: '1. OR means add, AND means multiply',
  html: `<p><b>Addition principle (OR):</b> if you pick <b>one</b> thing from separate groups that don't overlap, <b>add</b> the group sizes.<br>
  <b>Multiplication principle (AND):</b> if you make a choice <b>and then</b> another choice, <b>multiply</b> the numbers of options.</p>
  <div class="ex"><b>OR:</b> 3 mystery books and 5 comic books. Pick one to read: 3 + 5 = <b>8</b> ways.<br>
  <b>AND:</b> 3 shirts and 2 pants. An outfit is a shirt AND pants: 3 × 2 = <b>6</b> outfits.</div>
  <div class="why"><b>Why multiply? Draw a tree.</b> Start with 3 branches, one per shirt. From the end of <i>each</i> shirt branch, draw 2 branches for the pants. Every path from start to finish is one outfit. That's 3 groups of 2 paths: 2 + 2 + 2 = 3 × 2 = 6.
  Multiplying is just fast adding of equal groups.<br>
  <b>Why add?</b> With OR, each choice lands in exactly one group, so you count each group once and put them together.</div>`,
  check: { q: 'A menu has 4 sandwiches, 3 drinks and 2 desserts. A meal is one sandwich plus either one drink or one dessert (not both). How many meals?', c: ['9', '24', '14', '20', '10'], a: 3,
    hint: 'Sandwich AND (drink OR dessert). The OR part comes first: 3 + 2.', why: 'There are 3 + 2 = 5 choices for the second item, and 4 sandwiches, so 4 × 5 = 20.' } },

{ title: '2. Restrictions: fill the pickiest spot first',
  html: `<p>When some positions have rules, count the <b>most restricted position first</b>, then fill the free ones. And remember: a number's <b>first digit can't be 0</b>.</p>
  <div class="ex"><b>How many 3-digit numbers are even?</b><br>
  Units digit (picky: must be even): 0, 2, 4, 6, 8 → <b>5</b>.<br>
  Hundreds digit (picky: can't be 0): 1 to 9 → <b>9</b>.<br>
  Tens digit (free): <b>10</b>.<br>
  Total: 9 × 10 × 5 = <b>450</b>.</div>
  <div class="why"><b>Why the first digit can't be 0:</b> "045" is really 45, a 2-digit number.<br>
  <b>Why picky spots first:</b> a picky spot's count is fixed by its rule, so settle it before it gets forgotten. With "all different digits" rules (card 4) this order becomes essential, because the free spots then depend on what the picky spots used up.<br>
  <b>Check:</b> 3-digit numbers run from 100 to 999, which is 900 numbers, and half of them are even: 450 ✓</div>`,
  check: { q: 'How many 3-digit numbers are odd and have a hundreds digit greater than 5?', c: ['250', '200', '180', '225', '500'], a: 1,
    hint: 'Hundreds digit: 6, 7, 8 or 9. Units digit: odd. Tens digit: anything.', why: '4 choices × 10 choices × 5 choices = 200.' } },

{ title: '3. Counting a list of numbers: n − m + 1',
  html: `<p>The whole numbers from m to n (including both ends) number <b>n − m + 1</b>, not n − m.</p>
  <div class="ex"><b>From 14 to 52:</b> 52 − 14 + 1 = <b>39</b> numbers.<br>
  <b>Multiples of 4 from 30 to 90:</b> the first is 32 = 4 × 8 and the last is 88 = 4 × 22. So the list is 4 × 8, 4 × 9, …, 4 × 22, which has as many entries as 8, 9, …, 22: 22 − 8 + 1 = <b>15</b>.</div>
  <div class="why"><b>Why the +1?</b> Subtract 13 from every number in 14, 15, …, 52 and you get 1, 2, …, 39. Same count, and now it's obvious: 39.
  n − m counts the <i>gaps</i> between the numbers, and there is always one more number than gaps. Think of fence posts: 3 gaps need 4 posts.<br>
  <b>Test it small:</b> from 5 to 7 there are 3 numbers (5, 6, 7), and 7 − 5 + 1 = 3 ✓</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> the answer choices almost always include both n − m and n − m + 2. Test your formula on a tiny list when in doubt.</div>`,
  check: { q: 'How many multiples of 7 are between 100 and 300?', c: ['42', '27', '29', '28', '30'], a: 3,
    hint: 'First multiple: 105 = 7 × 15. Last multiple: 294 = 7 × 42.', why: 'Count 15, 16, …, 42: 42 − 15 + 1 = 28.' } },

{ title: '4. "All different": each pick uses one up',
  html: `<p>When nothing can be repeated (different people, different letters, different digits), the number of choices <b>goes down by one</b> at each step.</p>
  <div class="ex"><b>A class of 10 elects a president, a vice president and a treasurer (three different people):</b> 10 × 9 × 8 = <b>720</b>.<br>
  <b>A license plate with 2 different letters, then 2 different digits:</b> 26 × 25 × 10 × 9 = <b>58,500</b>.</div>
  <div class="why"><b>Why we can still multiply:</b> after the president is chosen, 9 people are left for vice president. We don't know <i>which</i> 9, but it's always 9, no matter who was picked. The tree still has the same number of branches at every spot, so multiplying works.<br>
  <b>Pickiest first matters here:</b> how many 3-digit numbers with all different digits are odd? Units first (must be odd): 5. Hundreds next (not 0, not the units digit): 8. Tens (not the two used digits): 8. Total 5 × 8 × 8 = <b>320</b>.
  If you start with the hundreds digit instead, you can't say how many odd digits are left for the end: it depends on whether the hundreds digit was odd.</div>`,
  check: { q: 'How many 3-letter codes can be made from the letters A, B, C, D, E, F if no letter is used twice?', c: ['216', '20', '120', '18', '30'], a: 2,
    hint: '6 choices for the first letter, then one fewer each time.', why: '6 × 5 × 4 = 120. (216 = 6 × 6 × 6 would allow repeats.)' } },

{ title: '5. Add AND multiply: split into cases',
  html: `<p>Sometimes the number of options for a step <b>depends on what you picked earlier</b>. Then multiplication alone breaks. Fix it by <b>splitting into cases</b>: multiply inside each case, then add the cases.</p>
  <div class="ex"><b>How many 3-digit numbers with all different digits are even?</b><br>
  <b>Case 1: ends in 0.</b> Hundreds: 1 to 9 → 9. Tens: 8 left. 9 × 8 = 72.<br>
  <b>Case 2: ends in 2, 4, 6 or 8.</b> Units: 4. Hundreds: not 0 and not the units digit → 8. Tens: 8 left. 4 × 8 × 8 = 256.<br>
  Total: 72 + 256 = <b>328</b>.</div>
  <div class="why"><b>Why split?</b> The digit 0 is the troublemaker. If the units digit is 0, then 0 is already used up, so the hundreds digit loses only one option (9 left). If the units digit is 2, the hundreds digit can't be 0 <i>or</i> 2 (8 left). Different branches of the tree have different sizes, so no single multiplication is right.
  Inside each case, the branches are equal again, so multiply there. The cases don't overlap, so add (OR!).<br>
  <b>Wrong answers you'd get otherwise:</b> 5 × 9 × 8 = 360, or 5 × 8 × 8 = 320.</div>
  <div class="amc"><b>🧭 On the AMC 8:</b> before you multiply, ask: "Does this step always have the same number of options?" If the answer is "it depends", split into cases.</div>`,
  check: { q: 'How many 3-digit numbers with all different digits are multiples of 5?', c: ['144', '128', '72', '162', '136'], a: 4,
    hint: 'A multiple of 5 ends in 0 or 5. Do the two endings separately: the hundreds digit has a different number of options in each.', why: 'Ends in 0: 9 × 8 = 72. Ends in 5: hundreds not 0 or 5 → 8, tens 8 → 64. Total 72 + 64 = 136.' } }
];

const Q = [
{ t:'CP', skill:'CP.mult', q:`A lunch counter lets you build a meal in three steps: (1) choose one main dish, either one of 4 wraps or one of 5 sandwiches; (2) choose one of 3 drinks; (3) add one of 2 kinds of cookie, or skip the cookie. How many different meals are possible?`,
  c:['54','81','120','29','14'], a:1,
  h:[`Each step is an AND. Inside step (1) there is an OR. How many choices does each step have?`,
     `Step (1): 4 + 5 = 9. Step (2): 3. Step (3): 2 cookies OR no cookie, which is 3 choices.`],
  steps:[
   `Step (1) is "wrap OR sandwich": the groups don't overlap, so add: 4 + 5 = 9 choices.`,
   `Step (2): 3 choices.`,
   `Step (3): cookie 1, cookie 2, or no cookie. Skipping is a choice too, so that's 3 choices, not 2.`,
   `The steps happen one after another (AND), so multiply: 9 × 3 × 3 = <b>81</b>.`,
   `Common mistakes: forgetting "no cookie" gives 9 × 3 × 2 = 54; multiplying wraps by sandwiches gives 4 × 5 × 3 × 2 = 120.` ] },

{ t:'CP', skill:'CP.mult', q:`A <i>palindrome</i> reads the same forwards and backwards, like 37473. How many 5-digit palindromes are even?`,
  c:['400','450','500','900','4000'], a:0,
  h:[`A 5-digit palindrome looks like a b c b a. Once you choose a, b, c, the whole number is fixed.`,
     `The last digit is a, so a must be even. But a is also the first digit, so it can't be 0.`],
  steps:[
   `A 5-digit palindrome has the form a b c b a: the last two digits copy the first two. So you only choose a, b and c.`,
   `The pickiest digit is a: it is the last digit (must be even) AND the first digit (can't be 0). So a is 2, 4, 6 or 8 → 4 choices.`,
   `b and c are free: 10 choices each.`,
   `Total: 4 × 10 × 10 = <b>400</b>.`,
   `Common mistakes: allowing a = 0 gives 500; taking half of all 900 palindromes gives 450, but that's wrong because a can't be 0, so the even and odd choices for a aren't equal (4 even vs 5 odd).` ] },

{ t:'CP', skill:'CP.mult', q:`How many integers from 150 to 650 (including both) are multiples of 6 but <b>not</b> multiples of 4?`,
  c:['84','41','42','83','43'], a:2,
  h:[`Count the multiples of 6 first: 150 = 6 × 25 and 648 = 6 × 108.`,
     `A number that is a multiple of both 6 and 4 is a multiple of 12. Count those and subtract.`],
  steps:[
   `Multiples of 6: from 150 = 6 × 25 to 648 = 6 × 108. That's 108 − 25 + 1 = 84 numbers.`,
   `A multiple of 6 that is also a multiple of 4 has factors 2 × 2 and 3, so it is a multiple of 12.`,
   `Multiples of 12: from 156 = 12 × 13 to 648 = 12 × 54. That's 54 − 13 + 1 = 42 numbers.`,
   `Multiples of 6 that are not multiples of 4: 84 − 42 = <b>42</b>.`,
   `Check: the multiples of 6 go 150 (no), 156 (yes, ×12), 162 (no), 168 (yes), …, exactly every other one. Half of 84 is 42 ✓` ] },

{ t:'CP', skill:'CP.mult', q:`The pages of a book are numbered from 1 to 250. How many digits are printed in total? (Page 47 uses 2 digits, page 103 uses 3 digits.)`,
  c:['639','640','750','642','644'], a:3,
  h:[`Split the pages into groups by how many digits they use: 1 to 9, 10 to 99, 100 to 250.`,
     `Use n − m + 1 to count each group, then multiply by the digits per page.`],
  steps:[
   `Pages 1 to 9: 9 pages × 1 digit = 9 digits.`,
   `Pages 10 to 99: 99 − 10 + 1 = 90 pages × 2 digits = 180 digits.`,
   `Pages 100 to 250: 250 − 100 + 1 = 151 pages × 3 digits = 453 digits.`,
   `Total: 9 + 180 + 453 = <b>642</b>.`,
   `Common mistakes: using 250 − 100 = 150 pages gives 639; using 99 − 10 = 89 gives 640.`,
   `Check: pages 1 to 99 use 189 digits (a well-known count), and 189 + 453 = 642 ✓` ] },

{ t:'CP', skill:'CP.mult', q:`A club has 9 members, and 4 of them are 8th graders. The club picks a president, a vice president and a treasurer: three different people. The president must be an 8th grader; anyone can fill the other two jobs. In how many ways can the three jobs be filled?`,
  c:['504','288','168','112','224'], a:4,
  h:[`Fill the pickiest job first: the president.`,
     `After the president is picked, how many members are left for vice president? Then for treasurer?`],
  steps:[
   `Pickiest job first: the president must be one of the 4 eighth graders → 4 choices.`,
   `Vice president: anyone except the president → 8 choices.`,
   `Treasurer: anyone except those two → 7 choices.`,
   `Total: 4 × 8 × 7 = <b>224</b>.`,
   `Common mistakes: ignoring the rule gives 9 × 8 × 7 = 504; forgetting that the president can't also hold another job gives 4 × 9 × 8 = 288; treating VP and treasurer as the same kind of job (forgetting order) gives 112.` ] },

{ t:'CP', skill:'CP.case', q:`How many 4-digit numbers with all different digits are multiples of 25?`,
  c:['168','154','147','196','224'], a:1,
  h:[`A number is a multiple of 25 exactly when its last two digits are 00, 25, 50 or 75. Which of these endings are allowed here?`,
     `00 repeats a digit, so it's out. The ending 50 already uses the 0, so the first digit has more options than with 25 or 75. Do the cases separately.`],
  steps:[
   `100 is a multiple of 25, so only the last two digits decide: they must be 00, 25, 50 or 75.`,
   `00 uses 0 twice → not allowed.`,
   `<b>Ending 25:</b> thousands digit can't be 0, 2 or 5 → 7 choices. Hundreds digit can't be 2, 5 or the thousands digit → 7 choices. 7 × 7 = 49.`,
   `<b>Ending 75:</b> same reasoning → 49.`,
   `<b>Ending 50:</b> thousands digit can't be 5, and 0 is already used, so it can't be 0 either: 9 − 1 = 8 choices. Hundreds digit: not 5, 0 or the thousands digit → 7. 8 × 7 = 56.`,
   `Add the cases: 49 + 49 + 56 = <b>154</b>.`,
   `Common mistakes: treating all three endings like the 50 case gives 3 × 56 = 168; treating them all like 25 gives 147.` ] },

{ t:'CP', skill:'CP.mult', q:`A 3-character code uses characters from the set {A, B, C, D, 1, 2, 3}. The code must contain <b>exactly one</b> digit, and no character may be used twice. How many codes are possible? (A2C and 2AC are different codes.)`,
  c:['36','144','210','108','72'], a:3,
  h:[`Build the code in steps: where does the digit go? Which digit? Which letters fill the other two spots?`,
     `3 spots for the digit, 3 choices of digit, then 4 × 3 ways to fill the remaining spots with different letters.`],
  steps:[
   `Step 1: choose which spot holds the digit → 3 choices (first, middle, last).`,
   `Step 2: choose the digit → 3 choices.`,
   `Step 3: fill the other two spots with different letters, in order → 4 × 3 = 12 choices.`,
   `Total: 3 × 3 × 12 = <b>108</b>.`,
   `Common mistakes: forgetting step 1 (as if the digit always sits in one spot) gives 36; allowing repeated letters gives 3 × 3 × 16 = 144; ignoring "exactly one digit" gives 7 × 6 × 5 = 210.`,
   `Check: codes with the digit first: 3 × 4 × 3 = 36. Same for middle and last. 36 + 36 + 36 = 108 ✓` ] },

{ t:'CP', skill:'CP.case', q:`How many 3-digit numbers have all different digits, with the middle digit larger than both the first digit and the last digit? (For example, 291 and 471 count, but 529 and 393 do not.)`,
  c:['240','285','204','140','120'], a:2,
  h:[`Split into cases by the middle digit m. The middle digit is the pickiest: everything else depends on it.`,
     `If the middle digit is m, the first digit can be 1 to m − 1 and the last digit can be 0 to m − 1 except the first digit. How many choices each?`],
  steps:[
   `Casework on the middle digit m (it controls everything else).`,
   `First digit: smaller than m and not 0 → 1, 2, …, m − 1 → m − 1 choices.`,
   `Last digit: smaller than m (0 is allowed) but different from the first digit → m choices minus 1 → m − 1 choices.`,
   `So each case gives (m − 1) × (m − 1). m must be at least 2 (m = 1 leaves no first digit).`,
   `Add the cases m = 2, 3, …, 9: 1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 = <b>204</b>.`,
   `Check small cases: m = 2 gives only 120 (1 number ✓). m = 3 gives 130, 132, 230, 231 (4 numbers ✓).`,
   `Common mistakes: stopping at m = 8 gives 140; letting the first digit be 0 gives 240.` ] }
];
[0,1,2,2,3,4,3,4].forEach((r, i) => { Q[i].ref = r + 1; });   // which lesson card each problem uses

// 📘 "Learn as you go" group: each problem carries a short lesson box (teach).
const P2 = [
{ t:'CP', skill:'CP.mult',
  teach:{ title:'OR adds, AND multiplies', html:`<p>Picking <b>one</b> thing from separate groups (OR): <b>add</b>. Making one choice <b>and then</b> another (AND): <b>multiply</b>. Why multiply? In a tree diagram, every first branch splits into the same number of second branches, so you're adding equal groups.</p>
    <div class="ex">3 shirts AND 2 pants: 3 branches, each splitting into 2 → 3 × 2 = <b>6</b> outfits.</div>` },
  q:`A pizza place lets you choose one of 3 crusts, and then <b>one</b> topping: either one of 5 meat toppings or one of 6 veggie toppings. How many different pizzas are possible?`,
  c:['33','90','14','30','11'], a:0,
  h:[`The topping is meat OR veggie: add those first.`, `11 toppings, and each crust can go with any of them.`],
  steps:[`Topping: meat OR veggie → 5 + 6 = 11 choices.`, `Crust AND topping → multiply: 3 × 11 = <b>33</b>.`, `Common mistake: 3 × 5 × 6 = 90 would mean picking a meat AND a veggie topping.`] },

{ t:'CP', skill:'CP.mult',
  teach:{ title:'Skipping is a choice too', html:`<p>A yes-or-no decision is a step with <b>2</b> choices. Several yes/no decisions in a row multiply, and the "all no" option counts too.</p>
    <div class="ex">A sundae with any of sprinkles, nuts, cherry (each yes or no): 2 × 2 × 2 = <b>8</b> sundaes, including the plain one.</div>` },
  q:`A burger comes on one of 2 kinds of bun and can have any combination of cheese, lettuce, tomato, onion and pickles (including none of them). How many different burgers are possible?`,
  c:['10','31','62','32','64'], a:4,
  h:[`Each topping is a yes/no choice: 2 ways each.`, `2 × 2 × 2 × 2 × 2 = 32 topping combinations. Then the bun.`],
  steps:[`Each of the 5 toppings: yes or no → 2 × 2 × 2 × 2 × 2 = 32 combinations (the plain burger is one of them).`, `Bun: 2 choices.`, `Total: 2 × 32 = <b>64</b>.`, `Common mistake: forgetting the plain burger gives 2 × 31 = 62.`] },

{ t:'CP', skill:'CP.mult',
  teach:{ title:'Pickiest spot first; no leading 0', html:`<p>Count the positions with rules first, then the free ones. The first digit of a number can't be 0 (045 is really 45).</p>
    <div class="ex">3-digit even numbers: units (even) 5, hundreds (not 0) 9, tens 10 → 9 × 10 × 5 = <b>450</b>.</div>` },
  q:`How many 3-digit numbers have a hundreds digit greater than 6 and a units digit that is a multiple of 4?`,
  c:['120','60','90','100','300'], a:2,
  h:[`Hundreds digit: 7, 8 or 9. Units digit: which digits are multiples of 4? Don't forget 0.`, `Units digit can be 0, 4 or 8.`],
  steps:[`Hundreds digit: 7, 8, 9 → 3 choices.`, `Units digit: 0, 4, 8 (0 = 4 × 0 is a multiple of 4) → 3 choices.`, `Tens digit: free → 10 choices.`, `Total: 3 × 10 × 3 = <b>90</b>.`, `Common mistakes: forgetting 0 gives 60; including 6 as a hundreds digit gives 120.`] },

{ t:'CP', skill:'CP.mult',
  teach:{ title:'From m to n there are n − m + 1 numbers', html:`<p>n − m counts the gaps; there's always one more number than gaps (like fence posts). Shift the list down to start at 1 to see why.</p>
    <div class="ex">14, 15, …, 52: subtract 13 from each → 1, 2, …, 39. So 52 − 14 + 1 = <b>39</b> numbers.</div>` },
  q:`In a stadium, the lower deck has seats numbered 108 through 243, and the upper deck has seats numbered 244 through 400. How many seats are there in all?`,
  c:['291','293','292','294','400'], a:1,
  h:[`The two decks together cover every number from 108 to 400 with no gaps.`, `400 − 108 + 1 = ?`],
  steps:[`The decks together use every seat number from 108 to 400.`, `Count: 400 − 108 + 1 = <b>293</b>.`, `Check deck by deck: 243 − 108 + 1 = 136 and 400 − 244 + 1 = 157; 136 + 157 = 293 ✓`, `Common mistake: forgetting the +1 for each deck gives 135 + 156 = 291.`] },

{ t:'CP', skill:'CP.mult',
  teach:{ title:'Counting multiples of k', html:`<p>Find the first and last multiples, write them as k × (something), and count the somethings with n − m + 1.</p>
    <div class="ex">Multiples of 4 from 30 to 90: 32 = 4 × 8 up to 88 = 4 × 22 → 22 − 8 + 1 = <b>15</b>.</div>` },
  q:`How many 3-digit numbers are multiples of 13?`,
  c:['68','70','76','69','77'], a:3,
  h:[`The smallest 3-digit multiple of 13 is 104 = 13 × 8. The largest is 988 = 13 × 76.`, `Count 8, 9, …, 76.`],
  steps:[`Smallest: 13 × 7 = 91 is too small, 13 × 8 = 104 ✓.`, `Largest: 13 × 77 = 1001 is too big, 13 × 76 = 988 ✓.`, `Count 8 through 76: 76 − 8 + 1 = <b>69</b>.`] },

{ t:'CP', skill:'CP.mult',
  teach:{ title:'All different: one fewer each time', html:`<p>If nothing can repeat, each pick uses one option up, so the choices go down by one. You can still multiply, because the <i>number</i> left is always the same, even if <i>which</i> ones are left changes.</p>
    <div class="ex">President, vice president, treasurer from 10 people: 10 × 9 × 8 = <b>720</b>.</div>` },
  q:`How many 4-digit numbers can be made from the digits 1, 2, 3, 4, 5, 6, 7 if no digit is used twice?`,
  c:['2401','35','28','210','840'], a:4,
  h:[`7 choices for the first digit, then one fewer for each next digit.`, `7 × 6 × 5 × 4.`],
  steps:[`First digit: 7 choices (no 0 here, so no leading-zero problem).`, `Then 6, then 5, then 4.`, `Total: 7 × 6 × 5 × 4 = <b>840</b>.`, `Common mistake: 7 × 7 × 7 × 7 = 2401 allows repeats.`] },

{ t:'CP', skill:'CP.case',
  teach:{ title:'A rule that links two choices: split into cases', html:`<p>If one choice changes how many options another choice has, split into cases, multiply inside each case, then add.</p>
    <div class="ex">3 shirts (one red) and 2 hats; the red shirt can't go with the green hat. Red shirt: 1 hat → 1. Other shirts: 2 × 2 = 4. Total <b>5</b>. (Check: 6 outfits minus the 1 banned one ✓)</div>` },
  q:`A drawer has 5 shirts (2 of them striped), 4 pairs of pants (1 of them plaid) and 3 pairs of shoes. A striped shirt can never be worn with the plaid pants. How many outfits (shirt, pants, shoes) are possible?`,
  c:['54','57','58','60','48'], a:0,
  h:[`Case 1: a striped shirt. How many pants can go with it? Case 2: a plain shirt.`, `Striped: 2 × 3 × 3. Plain: 3 × 4 × 3.`],
  steps:[`Case 1, striped shirt: 2 shirts × 3 pants (not plaid) × 3 shoes = 18.`, `Case 2, plain shirt: 3 shirts × 4 pants × 3 shoes = 36.`, `Total: 18 + 36 = <b>54</b>.`, `Check: 5 × 4 × 3 = 60 outfits with no rule, minus the banned ones 2 × 1 × 3 = 6 → 54 ✓`, `Common mistake: subtracting only 2 (forgetting each banned pair comes with 3 shoes) gives 58.`] },

{ t:'CP', skill:'CP.case',
  teach:{ title:'Digit problems: split when 0 or a repeat causes trouble', html:`<p>With "all different digits", the first digit's options can depend on what the last digit used. Split into cases so each case has equal branches.</p>
    <div class="ex">Even 3-digit numbers, all digits different. Ends in 0: 9 × 8 = 72. Ends in 2, 4, 6, 8: 4 × 8 × 8 = 256. Total <b>328</b>.</div>` },
  q:`How many 3-digit numbers greater than 500 have all different digits and are odd?`,
  c:['200','160','225','176','180'], a:3,
  h:[`The hundreds digit is 5, 6, 7, 8 or 9 and the units digit is odd. If the hundreds digit is odd, it uses up one of the odd digits.`, `Case A: hundreds 5, 7 or 9. Case B: hundreds 6 or 8.`],
  steps:[`<b>Case A:</b> hundreds digit odd (5, 7, 9) → 3 choices. Units: odd but not the hundreds digit → 4. Tens: 8 left. 3 × 4 × 8 = 96.`, `<b>Case B:</b> hundreds digit even (6, 8) → 2 choices. Units: any odd digit → 5. Tens: 8 left. 2 × 5 × 8 = 80.`, `Total: 96 + 80 = <b>176</b>.`, `Common mistake: 5 × 5 × 8 = 200 forgets that an odd hundreds digit uses up an odd digit.`] }
];

// Key ideas (one per lesson card, same order as lessonCards), shown as a "💡 Key idea" box after the check.
const ASKS = [
 { q: 'What is combinatorics really about?', model: 'Counting things without listing them all: break the job into simple steps and combine the steps by adding or multiplying.' },
 { q: 'When do you add and when do you multiply?', model: 'Add when you pick one thing from separate groups (OR); multiply when you make one choice and then another (AND), because each branch of the tree splits into the same number of new branches.' },
 { q: 'Why fill the most restricted position first?', model: 'The restricted spot\'s count is fixed by its rule, so settling it first keeps later counts simple; and the first digit of a number can never be 0.' },
 { q: 'Why are there n − m + 1 numbers from m to n?', model: 'Shifting the list down to start at 1 gives 1, 2, …, n − m + 1; n − m only counts the gaps, and there is one more number than gaps.' },
 { q: 'Why can you still multiply when nothing may repeat?', model: 'Each pick uses one option up, so the choices go down by one each step, but the number left is always the same no matter which one was picked.' },
 { q: 'When must you split a counting problem into cases?', model: 'When the number of options for a step depends on an earlier choice (like 0 in digit problems); multiply inside each case, then add the cases.' }
];
lessonCards.forEach((c, i) => { if (ASKS[i]) c.ask = ASKS[i]; });

registerSet({
  id: '2026-12-07-counting', kind: 'practice', warmupFrom: '2026-12-04-units', limitMin: 40, color: '#7a4fd8',
  titleText: 'Unit 2 Day 1: Counting Principles', title: '🧮 Unit 2 · Day 1: Counting Principles',
  limitNote: 'Time to wrap up today\'s quest.',
  intro: `<p class="big">Unit 2 · Counting &amp; Probability · Day 1. Counting is the AMC 8 topic that rewards clear thinking the most. Reopen the lesson any time with 📘.</p>`,
  lessonCards, topics: TOPIC, questions: Q, practice2: P2, groups: true
});
})();
