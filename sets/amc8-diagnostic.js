// AMC 8 diagnostic: 25 original problems (answers verified by brute force).
(function () {
// ---------------------------------------------------------------- helpers
const TOPIC = { NT: 'Number Theory', CP: 'Counting & Probability', GEO: 'Geometry', ARITH: 'Arithmetic, Ratios, Rates', ALG: 'Algebra, Patterns, Stats' };
const TOPIC_WEEK = { NT: 'Week 1', CP: 'Weeks 2–3', GEO: 'Week 4', ARITH: 'Week 5', ALG: 'Week 5' };

const figLadder = `<figure><svg width="250" height="185" viewBox="0 0 250 185">
 <line x1="10" y1="150" x2="225" y2="150" stroke="#555" stroke-width="3"/>
 <line x1="200" y1="10" x2="200" y2="150" stroke="#555" stroke-width="3"/>
 <line x1="165" y1="150" x2="200" y2="30" stroke="#3b6fd8" stroke-width="4"/>
 <line x1="125" y1="150" x2="200" y2="50" stroke="#f08c00" stroke-width="4" stroke-dasharray="8 5"/>
 <text x="208" y="20" font-size="13" fill="#555">wall</text>
 <text x="10" y="170" font-size="13" fill="#3b6fd8">— before: foot 7 ft away</text>
 <text x="10" y="184" font-size="13" fill="#f08c00">- - after: foot 15 ft away</text>
</svg></figure>`;

const figCircle = `<figure><svg width="170" height="165" viewBox="0 0 170 165">
 <rect x="20" y="10" width="130" height="130" fill="#ffd98a" stroke="#555" stroke-width="2"/>
 <circle cx="85" cy="75" r="65" fill="#fff" stroke="#3b6fd8" stroke-width="2"/>
 <text x="78" y="158" font-size="15" fill="#333">10</text>
</svg><div class="small">The shaded corners are the region we want.</div></figure>`;

let gridLines = '';
for (let i = 0; i <= 4; i++) gridLines += `<line x1="${30 + 40 * i}" y1="30" x2="${30 + 40 * i}" y2="150" stroke="#c4cde0" stroke-width="2"/>`;
for (let j = 0; j <= 3; j++) gridLines += `<line x1="30" y1="${150 - 40 * j}" x2="190" y2="${150 - 40 * j}" stroke="#c4cde0" stroke-width="2"/>`;
const figGrid = `<figure><svg width="260" height="180" viewBox="0 0 260 180">${gridLines}
 <circle cx="30" cy="150" r="7" fill="#22a06b"/><text x="8" y="172" font-size="13">(0,0) start</text>
 <circle cx="190" cy="30" r="7" fill="#3b6fd8"/><text x="170" y="18" font-size="13">(4,3) end</text>
 <line x1="102" y1="102" x2="118" y2="118" stroke="#d63031" stroke-width="4"/><line x1="118" y1="102" x2="102" y2="118" stroke="#d63031" stroke-width="4"/>
 <text x="122" y="100" font-size="13" fill="#d63031">(2,1) blocked</text>
</svg></figure>`;

// ---------------------------------------------------------------- questions
// a = index of correct choice (0=A ... 4=E). h = two hints. s = full solution.
const Q = [
{ t:'ARITH', q:`What is the value of<br>2026 − 2025 + 2024 − 2023 + … + 4 − 3 + 2 − 1 ?`,
  c:['1','1012','1013','2025','2026'], a:2,
  h:[`Try grouping the numbers in pairs: (2026 − 2025), (2024 − 2023), … What is each pair worth?`,
     `Every pair is worth 1. Now count the pairs. There are 2026 numbers, and each pair uses 2 of them.`] },

{ t:'ARITH', q:`A jacket costs $80. It is on sale for 25% off. Then a coupon takes <b>another</b> 10% off the sale price. What is the final price, in dollars?`,
  c:['52','54','56','58','60'], a:1,
  h:[`First find the sale price. What is 25% of $80? (25% is the same as one quarter.)`,
     `25% of 80 is 20, so the sale price is $60. Now take 10% off <b>$60</b>, not off $80!`] },

{ t:'ALG', q:`The average (mean) of five test scores is 84. Four of the scores are 80, 90, 78, and 88. What is the fifth score?`,
  c:['80','82','84','86','88'], a:2,
  h:[`If the average of 5 scores is 84, what do all 5 scores add up to?`,
     `The total is 5 × 84 = 420. Now add up the four scores you know.`] },

{ t:'GEO', q:`A rectangle has a perimeter of 30, and its length is twice its width. What is its area?`,
  c:['36','45','48','50','60'], a:3,
  h:[`A perimeter of 30 means length + width = half of 30 = 15.`,
     `Call the width w. Then the length is 2w, so w + 2w = 15.`] },

{ t:'NT', q:`What is the units (ones) digit of 7<sup>2026</sup>?`,
  c:['1','3','5','7','9'], a:4,
  h:[`Look at just the units digit of 7<sup>1</sup>, 7<sup>2</sup>, 7<sup>3</sup>, 7<sup>4</sup>, 7<sup>5</sup>, … Do you see a pattern?`,
     `The units digits go 7, 9, 3, 1, 7, 9, 3, 1, … The pattern repeats every 4. Where does the 2026th spot land?`] },

{ t:'ARITH', q:`Maya reads 24 pages in 40 minutes. At this rate, how many <b>hours</b> will it take her to read 180 pages?`,
  c:['5','5½','6','7½','8'], a:0,
  h:[`How many groups of 24 pages fit into 180 pages?`,
     `180 ÷ 24 = 7.5 groups, and each group takes 40 minutes.`] },

{ t:'CP', q:`How many three-digit positive integers have <b>only odd digits</b>?`,
  c:['60','100','120','125','150'], a:3,
  h:[`Which digits are odd? List them.`,
     `The odd digits are 1, 3, 5, 7, 9, which is 5 choices. How many choices are there for the hundreds digit? The tens? The ones?`] },

{ t:'ARITH', q:`In a class, the ratio of boys to girls is 3 : 5. There are 12 more girls than boys. How many students are in the class?`,
  c:['40','48','56','60','64'], a:1,
  h:[`Think in "parts": boys are 3 parts and girls are 5 parts.`,
     `Girls have 2 more parts than boys, and that difference is 12 students. So how many students is 1 part?`] },

{ t:'GEO', q:`The three angles of a triangle are in the ratio 2 : 3 : 4. What is the largest angle, in degrees?`,
  c:['60','72','80','90','100'], a:2,
  h:[`The angles in any triangle add up to 180°.`,
     `2 + 3 + 4 = 9 parts make 180°. How big is one part?`] },

{ t:'NT', q:`How many positive whole numbers divide 72 evenly (including 1 and 72)?`,
  c:['6','8','9','10','12'], a:4,
  h:[`List the divisors in pairs that multiply to 72: 1 × 72, 2 × 36, …`,
     `Keep going: 3 × 24, 4 × 18, … Stop when the pairs meet in the middle.`] },

{ t:'CP', q:`Two fair six-sided dice are rolled. What is the probability that the two numbers add up to 8?`,
  c:[fr(1,9), fr(5,36), fr(1,6), fr(7,36), fr(2,9)], a:1,
  h:[`How many outcomes are possible in total? (6 for the first die × 6 for the second.)`,
     `List the rolls that add to 8: (2,6), (3,5), … Remember (2,6) and (6,2) are different rolls!`] },

{ t:'ALG', q:`Adult tickets to a show cost $9 and child tickets cost $5. A total of 40 tickets were sold for $272. How many <b>adult</b> tickets were sold?`,
  c:['18','20','22','24','26'], a:0,
  h:[`Imagine all 40 tickets were child tickets. How much money would that be?`,
     `40 × $5 = $200, and the real total is $72 more. Each time you swap a child ticket for an adult ticket, the total goes up by $4.`] },

{ t:'GEO', q:`A 25-foot ladder leans against a wall with its foot 7 feet from the wall. The foot slides away until it is 15 feet from the wall. How many feet does the <b>top</b> of the ladder slide down?${figLadder}`,
  c:['1','2','3','4','8'], a:3,
  h:[`The ladder, the wall, and the ground make a right triangle. The ladder (25) is the longest side.`,
     `Before: 7² + h² = 25², so h² = 625 − 49 = 576. What number squared is 576? (Famous triangle: 7-24-25!)`] },

{ t:'ALG', q:`In the list 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, … each whole number <i>n</i> appears exactly <i>n</i> times. What is the 100th number in the list?`,
  c:['11','12','13','14','15'], a:3,
  h:[`Where is the last 1? The last 2? The last 3? (Positions 1, 3, 6, …)`,
     `The last <i>n</i> is at position 1 + 2 + … + <i>n</i>. Find when that total passes 100.`] },

{ t:'NT', q:`What is the smallest whole number greater than 1 that leaves a remainder of 1 when divided by each of 2, 3, 4, 5, and 6?`,
  c:['31','61','121','241','721'], a:1,
  h:[`If N leaves a remainder of 1, then N − 1 divides evenly by 2, 3, 4, 5, and 6.`,
     `So N − 1 is a common multiple of 2, 3, 4, 5, 6. What's the smallest common multiple (the LCM)?`] },

{ t:'ALG', q:`If <i>x</i> + ${fr(1,'<i>x</i>')} = 5, what is the value of <i>x</i><sup>2</sup> + ${fr(1,'<i>x</i><sup>2</sup>')} ?`,
  c:['23','24','25','27','125'], a:0,
  h:[`What happens if you square both sides of <i>x</i> + ${fr(1,'<i>x</i>')} = 5?`,
     `(<i>x</i> + ${fr(1,'<i>x</i>')})² = <i>x</i>² + 2·<i>x</i>·${fr(1,'<i>x</i>')} + ${fr(1,'<i>x</i>²')} = <i>x</i>² + <b>2</b> + ${fr(1,'<i>x</i>²')}`] },

{ t:'GEO', q:`A circle is drawn inside a square with side length 10 so that it touches all four sides. Which whole number is closest to the area inside the square but <b>outside</b> the circle?${figCircle}`,
  c:['19','20','21','22','25'], a:2,
  h:[`The circle touches all four sides, so its diameter equals the side of the square. What is the radius?`,
     `The radius is 5, so the circle's area is π × 5² = 25π. Use π ≈ 3.14.`] },

{ t:'ARITH', q:`A car drives 60 miles at 30 miles per hour, then another 60 miles at 60 miles per hour. What is its average speed for the whole 120-mile trip, in mph?`,
  c:['40','42','45','48','50'], a:0,
  h:[`Average speed = total distance ÷ total time. How long does each part of the trip take?`,
     `60 miles at 30 mph takes 2 hours. 60 miles at 60 mph takes 1 hour.`] },

{ t:'CP', q:`How many four-digit positive integers have <b>at least one</b> digit equal to 7?`,
  c:['2916','3168','3439','3600','4096'], a:1,
  h:[`"At least one 7" is hard to count directly. Count the opposite: four-digit numbers with <b>no 7 at all</b>.`,
     `There are 9000 four-digit numbers in total. With no 7, the first digit has 8 choices (not 0, not 7) and each other digit has 9 choices.`] },

{ t:'NT', q:`How many positive integers less than 100 are divisible by 3 or by 5, but <b>not by both</b>?`,
  c:['40','43','46','47','52'], a:0,
  h:[`Count the multiples of 3 below 100, the multiples of 5 below 100, and the multiples of <b>both</b> (which are the multiples of 15).`,
     `Multiples of 3: 33. Multiples of 5: 19. Multiples of 15: 6.`] },

{ t:'GEO', q:`A 4×4×4 cube is built from 64 small cubes. All six outside faces of the big cube are painted. How many small cubes have paint on <b>exactly one</b> face?`,
  c:['12','16','18','24','36'], a:3,
  h:[`Picture one face of the big cube: a 4×4 grid of little squares. Which of those little cubes touch only that one face?`,
     `Corner cubes touch 3 faces and edge cubes touch 2. Only the middle squares are painted once, and they form a 2×2 block on each face.`] },

{ t:'CP', q:`A bag holds 4 red marbles and 3 blue marbles. Two marbles are drawn at random without replacement. What is the probability that both are the <b>same color</b>?`,
  c:[fr(1,7), fr(2,7), fr(1,3), fr(3,7), fr(1,2)], a:3,
  h:[`How many different pairs of marbles can you pick from 7? (Order doesn't matter.)`,
     `Total pairs: 7 × 6 ÷ 2 = 21. Pairs that are both red: choose 2 of 4. Pairs that are both blue: choose 2 of 3.`] },

{ t:'ALG', q:`Working together, pipes A and B fill a tank in 6 hours. Working alone, pipe A takes 5 hours less than pipe B. How many hours does pipe A take alone?`,
  c:['6','7','8','9','10'], a:4,
  h:[`Try the answer choices! If A takes <i>a</i> hours, then B takes <i>a</i> + 5 hours.`,
     `In one hour, A fills ${fr(1,'<i>a</i>')} of the tank and B fills ${fr(1,'<i>a</i>+5')}. Together that has to be ${fr(1,6)}.`] },

{ t:'CP', q:`A bug walks from (0, 0) to (4, 3). Each step goes 1 unit right or 1 unit up. How many paths do <b>not</b> pass through the point (2, 1)?${figGrid}`,
  c:['10','12','15','16','17'], a:4,
  h:[`First count <b>all</b> paths. Every path is 4 rights and 3 ups in some order, which is 7 steps. Choose which 3 of them are "up".`,
     `All paths: C(7,3) = 35. Paths through (2,1) = (ways to get to (2,1)) × (ways to get from (2,1) to (4,3)).`] },

{ t:'NT', q:`How many ordered pairs of positive integers (<i>a</i>, <i>b</i>) satisfy ${fr(1,'<i>a</i>')} + ${fr(1,'<i>b</i>')} = ${fr(1,6)} ? (The pairs (7, 42) and (42, 7) count as different.)`,
  c:['3','5','6','8','9'], a:4,
  h:[`Clear the fractions: multiply both sides by 6<i>ab</i>.`,
     `You get 6<i>b</i> + 6<i>a</i> = <i>ab</i>. Move everything to one side and add 36 to both sides. It factors as (<i>a</i> − 6)(<i>b</i> − 6) = 36.`] }
];

// ---------------------------------------------------------------- step-by-step solutions
const STEPS = [
[ `Group the numbers in pairs: (2026 − 2025) + (2024 − 2023) + … + (2 − 1).`,
  `Each pair equals 1. For example, 2026 − 2025 = 1.`,
  `Count the pairs. There are 2026 numbers, and each pair uses 2: 2026 ÷ 2 = 1013 pairs.`,
  `1013 pairs × 1 = <b>1013</b>.` ],
[ `First discount: 25% of $80 = ¼ × 80 = $20.`,
  `Sale price: 80 − 20 = $60.`,
  `The coupon takes 10% of the <b>sale price</b>: 10% of 60 = $6.`,
  `Final price: 60 − 6 = <b>$54</b>.`,
  `⚠️ Trap: "25% + 10% = 35% off" gives $52. That's wrong, because the 10% comes off $60, not $80.` ],
[ `Average = total ÷ number of scores, so total = average × number of scores.`,
  `Total of all 5 scores: 5 × 84 = 420.`,
  `Add the four known scores: 80 + 90 + 78 + 88 = 336.`,
  `Fifth score = 420 − 336 = <b>84</b>.` ],
[ `Perimeter = 2 × (length + width) = 30, so length + width = 15.`,
  `Call the width w. The length is twice that: 2w.`,
  `w + 2w = 15 → 3w = 15 → w = 5.`,
  `Length = 2 × 5 = 10.`,
  `Area = length × width = 10 × 5 = <b>50</b>.` ],
[ `Only the last digit matters, so keep track of just the units digit of each power.`,
  `7¹ = 7 → <b>7</b>. 7² = 49 → <b>9</b>. Next: 9 × 7 = 63 → <b>3</b>. Next: 3 × 7 = 21 → <b>1</b>. Next: 1 × 7 = 7 → <b>7</b> again.`,
  `So the units digits repeat in a cycle of 4: 7, 9, 3, 1, 7, 9, 3, 1, …`,
  `Divide the exponent by 4: 2026 ÷ 4 = 506 remainder <b>2</b>.`,
  `Remainder 2 means the 2nd number in the cycle (7, <b>9</b>, 3, 1). The answer is <b>9</b>.` ],
[ `How many 24-page chunks are in 180 pages? 180 ÷ 24 = 7.5 chunks.`,
  `Each chunk takes 40 minutes: 7.5 × 40 = 300 minutes.`,
  `Change to hours: 300 ÷ 60 = <b>5 hours</b>.`,
  `⚠️ Trap: 7½ is the number of chunks, not the number of hours.` ],
[ `The odd digits are 1, 3, 5, 7, 9, which is 5 choices.`,
  `Hundreds digit: 5 choices. Tens digit: 5 choices. Ones digit: 5 choices.`,
  `Multiply (each choice is independent): 5 × 5 × 5 = <b>125</b>.` ],
[ `Boys : girls = 3 : 5 means boys are 3 equal "parts" and girls are 5 equal parts.`,
  `Girls have 5 − 3 = 2 more parts than boys.`,
  `Those 2 parts are the 12 extra girls, so 1 part = 12 ÷ 2 = 6 students.`,
  `Boys = 3 × 6 = 18. Girls = 5 × 6 = 30.`,
  `Total = 18 + 30 = <b>48</b>. (Check: 30 − 18 = 12 ✓)` ],
[ `The angles of any triangle add up to 180°.`,
  `The ratio 2 : 3 : 4 means 2 + 3 + 4 = 9 equal parts.`,
  `One part = 180° ÷ 9 = 20°.`,
  `The angles are 40°, 60°, 80°. The largest is <b>80°</b>.` ],
[ `Find divisors in pairs that multiply to 72. Start with 1 × 72.`,
  `Try 2, 3, 4, …: 2 × 36, 3 × 24, 4 × 18, 6 × 12, 8 × 9. (5 and 7 don't divide 72.)`,
  `After 8 × 9 the pairs would just repeat, so stop.`,
  `6 pairs × 2 numbers each = <b>12 divisors</b>.`,
  `Shortcut for later: 72 = 2³ × 3². Add 1 to each exponent and multiply: (3 + 1) × (2 + 1) = 12.` ],
[ `Each die has 6 outcomes, so two dice have 6 × 6 = 36 equally likely outcomes.`,
  `List the ways to make 8 (first die, second die): (2,6), (3,5), (4,4), (5,3), (6,2).`,
  `(1,7) is impossible because a die only goes up to 6. So there are 5 ways.`,
  `Probability = 5 out of 36 = <b>${fr(5,36)}</b>.` ],
[ `Pretend all 40 tickets were child tickets: 40 × $5 = $200.`,
  `The real total is $272, so we're short by 272 − 200 = $72.`,
  `Changing one child ticket into an adult ticket adds 9 − 5 = $4.`,
  `Number of changes needed: 72 ÷ 4 = 18. So <b>18 adult tickets</b>.`,
  `Check: 18 × $9 = $162 and 22 × $5 = $110. 162 + 110 = 272 ✓` ],
[ `The ladder, wall, and ground make a right triangle. The ladder (25) is the hypotenuse.`,
  `Before: ground side = 7. Height² = 25² − 7² = 625 − 49 = 576, so height = 24.`,
  `After: ground side = 15. Height² = 25² − 15² = 625 − 225 = 400, so height = 20.`,
  `The top slid down 24 − 20 = <b>4 feet</b>.`,
  `Tip: memorize 3-4-5 and 7-24-25. (15-20-25 is just 3-4-5 times 5.)` ],
[ `Find where each number's run ends. The last 1 is at position 1, the last 2 at 1 + 2 = 3, the last 3 at 1 + 2 + 3 = 6.`,
  `In general, the last <i>n</i> is at position 1 + 2 + … + <i>n</i> = <i>n</i> × (<i>n</i> + 1) ÷ 2.`,
  `Try <i>n</i> = 13: 13 × 14 ÷ 2 = 91. So the last 13 is at position 91.`,
  `The fourteen 14s come next and fill positions 92 through 91 + 14 = 105.`,
  `Position 100 is between 92 and 105, so it's a <b>14</b>.` ],
[ `Remainder 1 means N is 1 more than a multiple. So N − 1 is divisible by 2, 3, 4, 5, and 6.`,
  `We want the smallest such N − 1: the least common multiple (LCM) of 2, 3, 4, 5, 6.`,
  `4 covers 2, and 6 = 2 × 3 is covered by 4 and 3. So LCM = 4 × 3 × 5 = 60.`,
  `N − 1 = 60, so N = <b>61</b>.`,
  `Check: 61 = 60 + 1, and 60 is divisible by 2, 3, 4, 5, 6 ✓` ],
[ `Square both sides of <i>x</i> + ${fr(1,'<i>x</i>')} = 5: (<i>x</i> + ${fr(1,'<i>x</i>')})² = 25.`,
  `Expand the left side: (<i>x</i> + ${fr(1,'<i>x</i>')})² = <i>x</i>² + 2 · <i>x</i> · ${fr(1,'<i>x</i>')} + ${fr(1,'<i>x</i>²')}.`,
  `The middle term: <i>x</i> · ${fr(1,'<i>x</i>')} = 1, so 2 · <i>x</i> · ${fr(1,'<i>x</i>')} = 2.`,
  `So <i>x</i>² + 2 + ${fr(1,'<i>x</i>²')} = 25.`,
  `Subtract 2: <i>x</i>² + ${fr(1,'<i>x</i>²')} = <b>23</b>.` ],
[ `The circle touches all 4 sides, so its diameter = side of the square = 10. Radius = 5.`,
  `Square's area = 10 × 10 = 100.`,
  `Circle's area = π × r² = π × 5² = 25π.`,
  `Estimate: π ≈ 3.1416, so 25π ≈ 78.54.`,
  `Shaded area ≈ 100 − 78.54 = 21.46, closest to <b>21</b>.` ],
[ `Average speed = total distance ÷ total time.`,
  `Time for part 1: 60 miles ÷ 30 mph = 2 hours.`,
  `Time for part 2: 60 miles ÷ 60 mph = 1 hour.`,
  `Total: 120 miles in 2 + 1 = 3 hours.`,
  `Average speed = 120 ÷ 3 = <b>40 mph</b>.`,
  `⚠️ Trap: (30 + 60) ÷ 2 = 45 is wrong, because the car spends more time at the slow speed.` ],
[ `"At least one 7" has lots of cases. Count the opposite instead: numbers with <b>no 7s</b>.`,
  `Total four-digit numbers: 1000 to 9999, which is 9999 − 1000 + 1 = 9000.`,
  `No 7s. First digit: 1–9 except 7 = 8 choices. Each of the other 3 digits: 0–9 except 7 = 9 choices.`,
  `Numbers with no 7: 8 × 9 × 9 × 9 = 5832.`,
  `At least one 7 = 9000 − 5832 = <b>3168</b>.` ],
[ `Multiples of 3 below 100: 3, 6, …, 99. That's 99 ÷ 3 = 33.`,
  `Multiples of 5 below 100: 5, 10, …, 95. That's 95 ÷ 5 = 19.`,
  `Multiples of <b>both</b> 3 and 5 are multiples of 15: 15, 30, 45, 60, 75, 90. That's 6.`,
  `Only 3 (not 5): 33 − 6 = 27. Only 5 (not 3): 19 − 6 = 13.`,
  `Total: 27 + 13 = <b>40</b>.` ],
[ `Look at one face of the big cube: a 4 × 4 grid of 16 small squares.`,
  `The squares around the border of the face belong to edge or corner cubes, which touch 2 or 3 faces.`,
  `Only the inner 2 × 2 = 4 squares on each face are cubes with exactly one painted face.`,
  `The big cube has 6 faces: 6 × 4 = <b>24</b>.` ],
[ `Total ways to pick 2 of the 7 marbles: 7 × 6 ÷ 2 = 21. (Divide by 2 because order doesn't matter.)`,
  `Both red: pick 2 of the 4 reds = 4 × 3 ÷ 2 = 6 ways.`,
  `Both blue: pick 2 of the 3 blues = 3 × 2 ÷ 2 = 3 ways.`,
  `Same color: 6 + 3 = 9 ways.`,
  `Probability = ${fr(9,21)} = <b>${fr(3,7)}</b>.` ],
[ `Smart contest move: test the answer choices. If A takes <i>a</i> hours alone, B takes <i>a</i> + 5 hours.`,
  `In 1 hour, A fills ${fr(1,'<i>a</i>')} of the tank and B fills ${fr(1,'<i>a</i> + 5')}. Together they fill ${fr(1,6)} of the tank per hour.`,
  `Test (E) <i>a</i> = 10, so B takes 15: ${fr(1,10)} + ${fr(1,15)} = ${fr(3,30)} + ${fr(2,30)} = ${fr(5,30)} = ${fr(1,6)} ✓`,
  `So pipe A takes <b>10 hours</b>.` ],
[ `Every path has 4 "right" steps and 3 "up" steps, so 7 steps in total.`,
  `A path is decided by which 3 of the 7 steps are "up": C(7,3) = (7 × 6 × 5) ÷ (3 × 2 × 1) = 35 paths total.`,
  `Paths through (2,1), first part: from (0,0) to (2,1) is 2 rights + 1 up (3 steps). Choose which one is up: 3 ways.`,
  `Second part: from (2,1) to (4,3) is 2 rights + 2 ups (4 steps). Choose the 2 ups: C(4,2) = 6 ways.`,
  `Paths through (2,1): 3 × 6 = 18.`,
  `Paths that avoid (2,1): 35 − 18 = <b>17</b>.` ],
[ `Multiply both sides of ${fr(1,'<i>a</i>')} + ${fr(1,'<i>b</i>')} = ${fr(1,6)} by 6<i>ab</i>: 6<i>b</i> + 6<i>a</i> = <i>ab</i>.`,
  `Move everything to one side: <i>ab</i> − 6<i>a</i> − 6<i>b</i> = 0.`,
  `Add 36 to both sides so it factors: <i>ab</i> − 6<i>a</i> − 6<i>b</i> + 36 = 36, which is (<i>a</i> − 6)(<i>b</i> − 6) = 36.`,
  `So (<i>a</i> − 6) and (<i>b</i> − 6) multiply to 36. They must be positive: if both were negative, each would be at least −5, and the product would be at most 25.`,
  `Each divisor of 36 gives one pair. Example: <i>a</i> − 6 = 1 and <i>b</i> − 6 = 36 gives (7, 42).`,
  `36 has 9 divisors (1, 2, 3, 4, 6, 9, 12, 18, 36), so there are <b>9</b> ordered pairs.` ]
];

registerSet({
  id: 'amc8-diagnostic', kind: 'amc8', limitMin: 40, color: '#3b6fd8',
  titleText: 'AMC 8 Diagnostic', title: '🚀 AMC 8 Challenge',
  limitNote: 'That\'s how long the real AMC 8 is.',
  intro: `<p class="big">25 puzzles that start easy and get harder, just like the real AMC 8.</p>
  <ul class="big">
   <li>Tap an answer. If it's not right, no problem: <b>try again</b>.</li>
   <li>Stuck? Tap <b>💡 Hint</b>. You get two hints, then <b>📖 Show me how</b>, step by step. <b>You can never get stuck.</b></li>
   <li>⭐⭐⭐ solved on your own &nbsp;·&nbsp; ⭐⭐ after a retry or a hint &nbsp;·&nbsp; ⭐ learned it from the solution</li>
   <li>Skip a tough one and come back later by tapping its number at the top.</li>
   <li>The real test is 40 minutes. The clock is there to help you practice, and you can keep going after 40.</li>
  </ul>`,
  topics: TOPIC, topicNote: TOPIC_WEEK, topicNoteLabel: 'Plan week',
  bands: [
    { max: 9,  text: 'Still building foundations. Follow the plan, but on Fridays use problems #1–15 of older tests instead of #13–25. Goal for the contest: get all of #1–15 right.' },
    { max: 15, text: 'A solid start, typical for a strong first-timer. Follow the plan as written, with extra time on any topic where he got 2 or fewer of 5.' },
    { max: 20, text: 'Strong. Follow the plan; in Weeks 6–7, focus on speed and problems #20–25.' },
    { max: 25, text: 'Very strong. Make Fridays harder: use AMC 10 (2015–2019) problems #15–25.' } ],
  reportNote: '<p class="small">Only "solved alone on the first try" counts toward the diagnostic score, because the real AMC 8 gives one try with no hints. His real baseline still comes from the first full past AMC 8 (Sat Dec 5 in the plan).</p>',
  questions: Q.map((q, i) => Object.assign(q, { steps: STEPS[i], skill: ['AR.compute','AR.percent','ALG.stats','GEO.area','NT.units','AR.rates','CP.mult','AR.ratio','GEO.angles','NT.divisors','CP.prob','ALG.equations','GEO.pyth','ALG.patterns','NT.remainders','ALG.equations','GEO.circles','AR.rates','CP.case','NT.divisors','GEO.3d','CP.prob','ALG.equations','CP.comb','NT.divisors'][i] }))
});})();
