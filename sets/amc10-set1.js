// AMC 10 practice set 1: 25 original problems (answers verified by brute force).
(function () {
// ---------------------------------------------------------------- helpers
const TOPIC = { ALG: 'Algebra', GEO: 'Geometry', NT: 'Number Theory', CP: 'Counting & Probability' };
const TOPIC_BOOK = { ALG: 'AoPS Intro to Algebra (current course)', GEO: 'AoPS Intro to Geometry (current course)', NT: 'AoPS Intro to Number Theory', CP: 'AoPS Intro to Counting & Probability' };

const figSquare = `<figure><svg width="200" height="195" viewBox="0 0 200 195">
 <polygon points="20,170 170,95 95,20" fill="#d9d0ff" stroke="#5b3fd8" stroke-width="2"/>
 <rect x="20" y="20" width="150" height="150" fill="none" stroke="#444" stroke-width="2.5"/>
 <text x="6" y="186" font-size="15">A</text><text x="174" y="186" font-size="15">B</text>
 <text x="174" y="16" font-size="15">C</text><text x="6" y="16" font-size="15">D</text>
 <text x="176" y="100" font-size="15" fill="#5b3fd8">M</text><text x="90" y="14" font-size="15" fill="#5b3fd8">N</text>
</svg></figure>`;

const figTri = `<figure><svg width="220" height="195" viewBox="0 0 220 195">
 <polygon points="100,15 68,79 136,79" fill="#d9d0ff"/>
 <polygon points="100,15 20,175 190,175" fill="none" stroke="#444" stroke-width="2.5"/>
 <line x1="68" y1="79" x2="136" y2="79" stroke="#5b3fd8" stroke-width="2.5"/>
 <text x="95" y="11" font-size="15">A</text><text x="5" y="190" font-size="15">B</text><text x="193" y="190" font-size="15">C</text>
 <text x="52" y="80" font-size="15">D</text><text x="141" y="80" font-size="15">E</text>
 <text x="70" y="52" font-size="13" fill="#5b3fd8">4</text><text x="30" y="132" font-size="13" fill="#5b3fd8">6</text>
</svg></figure>`;

const figCircleTri = `<figure><svg width="230" height="185" viewBox="0 0 230 185">
 <polygon points="20,160 196,160 20,28" fill="none" stroke="#444" stroke-width="2.5"/>
 <circle cx="95.4" cy="84.6" r="75.4" fill="rgba(91,63,216,.12)" stroke="#5b3fd8" stroke-width="2"/>
 <circle cx="95.4" cy="84.6" r="3" fill="#5b3fd8"/>
 <text x="100" y="178" font-size="14">8</text><text x="5" y="98" font-size="14">6</text>
</svg></figure>`;

const figQuarter = `<figure><svg width="200" height="190" viewBox="0 0 200 190">
 <path d="M20,160 L160,160 A140,140 0 0 0 90,38.76 A140,140 0 0 0 20,160 Z" fill="#d9d0ff"/>
 <rect x="20" y="20" width="140" height="140" fill="none" stroke="#444" stroke-width="2.5"/>
 <path d="M160,160 A140,140 0 0 0 20,20" fill="none" stroke="#5b3fd8" stroke-width="2"/>
 <path d="M20,160 A140,140 0 0 1 160,20" fill="none" stroke="#f08c00" stroke-width="2"/>
 <text x="6" y="178" font-size="15">A</text><text x="164" y="178" font-size="15">B</text>
 <text x="164" y="16" font-size="15">C</text><text x="6" y="16" font-size="15">D</text>
</svg><div class="small">The shaded region is inside both quarter circles.</div></figure>`;

// ---------------------------------------------------------------- questions
// a = index of correct choice (0=A ... 4=E). h = two hints. s = full solution.
const Q = [
{ t:'ALG', q:`What is the value of ${fr('3<sup>4</sup> + 3<sup>4</sup> + 3<sup>4</sup>', '3<sup>3</sup>')} ?`,
  c:['9','27','81','243','729'], a:0,
  h:[`3<sup>4</sup> + 3<sup>4</sup> + 3<sup>4</sup> is three copies of 3<sup>4</sup>. How else can you write 3 × 3<sup>4</sup>?`,
     `3 × 3<sup>4</sup> = 3<sup>5</sup>. Now divide by 3<sup>3</sup> by subtracting the exponents.`] },

{ t:'ALG', q:`A store sells pencils at 3 for $1.20 and pens at 2 for $3.00. How much do 12 pencils and 6 pens cost, in dollars?`,
  c:['12.60','13.20','13.80','14.40','15.00'], a:2,
  h:[`How many groups of 3 pencils are in 12 pencils? How many pairs of pens are in 6 pens?`,
     `That's 4 groups of pencils at $1.20 each, and 3 pairs of pens at $3.00 each.`] },

{ t:'NT', q:`What is the sum of the digits of 10<sup>25</sup> − 25 ?`,
  c:['207','210','216','219','225'], a:3,
  h:[`Try smaller cases: 10<sup>3</sup> − 25 = 975 and 10<sup>4</sup> − 25 = 9975. What's the pattern?`,
     `10<sup>n</sup> − 25 is (n − 2) nines followed by 7 and 5. For n = 25, that's 23 nines and then 75.`] },

{ t:'GEO', q:`A right triangle has area 210, and one of its legs has length 20. What is its perimeter?`,
  c:['60','63','66','68','70'], a:4,
  h:[`Area of a right triangle = ½ × leg × leg. Use it to find the other leg.`,
     `½ × 20 × b = 210, so b = 21. Now find the hypotenuse with a² + b² = c².`] },

{ t:'CP', q:`In how many ways can 5 people sit in a row of 5 chairs if Amy and Ben must sit next to each other?`,
  c:['24','36','48','60','72'], a:2,
  h:[`Glue Amy and Ben together into one "super person." How many units are there to arrange now?`,
     `4 units can be arranged in 4! = 24 ways. Inside the glued pair, Amy and Ben can also swap seats.`] },

{ t:'ALG', q:`If 3<i>x</i> + 2<i>y</i> = 17 and 2<i>x</i> + 3<i>y</i> = 13, what is <i>x</i> − <i>y</i> ?`,
  c:['4','5','6','7','8'], a:0,
  h:[`You don't have to find <i>x</i> and <i>y</i> separately. Try adding or subtracting the two equations.`,
     `Subtract the second equation from the first: (3<i>x</i> + 2<i>y</i>) − (2<i>x</i> + 3<i>y</i>) = 17 − 13.`] },

{ t:'NT', q:`What is the remainder when 2<sup>100</sup> is divided by 7?`,
  c:['1','2','3','4','6'], a:1,
  h:[`Find the remainders of 2<sup>1</sup>, 2<sup>2</sup>, 2<sup>3</sup>, 2<sup>4</sup>, … when divided by 7. Do they repeat?`,
     `2<sup>3</sup> = 8 leaves remainder 1. So the remainders cycle: 2, 4, 1, 2, 4, 1, …`] },

{ t:'GEO', q:`A circle has center (3, −2) and passes through the point (7, 1). What is the area of the circle?`,
  c:['9π','12π','16π','20π','25π'], a:4,
  h:[`The radius is the distance from the center (3, −2) to the point (7, 1).`,
     `The horizontal change is 4 and the vertical change is 3. Distance = √(4² + 3²).`] },

{ t:'ALG', q:`The average of 10 numbers is 12. Two of the numbers, whose average is 20, are removed. What is the average of the remaining 8 numbers?`,
  c:['10','10.5','11','11.5','12'], a:0,
  h:[`Think in totals: average × count = sum.`,
     `The original sum is 10 × 12 = 120. The two removed numbers add up to 2 × 20 = 40.`] },

{ t:'CP', q:`A positive divisor of 60 is chosen at random. What is the probability that it is even?`,
  c:[fr(1,3), fr(1,2), fr(7,12), fr(2,3), fr(3,4)], a:3,
  h:[`60 = 2² × 3 × 5. How many divisors does it have in total?`,
     `Total: (2+1)(1+1)(1+1) = 12. The odd divisors have no factor of 2, so they are exactly the divisors of 15.`] },

{ t:'ALG', q:`Real numbers <i>x</i> and <i>y</i> satisfy <i>x</i> + <i>y</i> = 10 and <i>xy</i> = 20. What is <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> ?`,
  c:['20','60','80','100','140'], a:1,
  h:[`Expand (<i>x</i> + <i>y</i>)². How is it related to <i>x</i>² + <i>y</i>²?`,
     `(<i>x</i> + <i>y</i>)² = <i>x</i>² + 2<i>xy</i> + <i>y</i>².`] },

{ t:'GEO', q:`Square <i>ABCD</i> has side length 6. Point <i>M</i> is the midpoint of side <i>BC</i>, and <i>N</i> is the midpoint of side <i>CD</i>. What is the area of triangle <i>AMN</i>?${figSquare}`,
  c:['9','10.5','12','12.5','13.5'], a:4,
  h:[`Instead of finding the triangle directly, start with the whole square and cut away the three corner triangles.`,
     `The corner triangles are ABM (legs 6 and 3), ADN (legs 6 and 3), and MCN (legs 3 and 3).`] },

{ t:'NT', q:`How many positive integers less than or equal to 100 have <b>exactly 3</b> positive divisors?`,
  c:['4','5','8','10','25'], a:0,
  h:[`Try small numbers. 4 has divisors 1, 2, 4. 9 has divisors 1, 3, 9. What do they have in common?`,
     `A number has exactly 3 divisors only if it's the <b>square of a prime</b>: p² has divisors 1, p, p².`] },

{ t:'CP', q:`How many four-digit numbers have digits that are <b>strictly increasing</b> from left to right (like 1359)?`,
  c:['84','120','126','210','252'], a:2,
  h:[`If you pick any 4 different digits, how many ways are there to put them in increasing order?`,
     `Exactly one way! So you only need to count the ways to choose 4 digits. Can 0 be one of them?`] },

{ t:'ALG', q:`The two roots of <i>x</i><sup>2</sup> − 7<i>x</i> + <i>k</i> = 0 differ by 3. What is <i>k</i>?`,
  c:['4','6','8','10','12'], a:3,
  h:[`If the roots are r and s, then r + s = 7 and r × s = k. (This is the sum and product of roots, sometimes called Vieta's formulas.)`,
     `Call the roots r and r + 3. Then r + (r + 3) = 7.`] },

{ t:'GEO', q:`In triangle <i>ABC</i>, point <i>D</i> is on <i>AB</i> and point <i>E</i> is on <i>AC</i> so that <i>DE</i> is parallel to <i>BC</i>. If <i>AD</i> = 4, <i>DB</i> = 6, and triangle <i>ADE</i> has area 8, what is the area of the trapezoid <i>DBCE</i>?${figTri}`,
  c:['18','24','30','36','42'], a:4,
  h:[`DE ∥ BC means triangle ADE is <b>similar</b> to triangle ABC. What is the ratio of their sides?`,
     `AD/AB = 4/10 = 2/5. Areas scale by the <b>square</b> of the side ratio.`] },

{ t:'NT', q:`How many zeros are at the end of 125! = 1 × 2 × 3 × … × 125 ?`,
  c:['25','28','30','31','32'], a:3,
  h:[`Each zero at the end comes from a factor of 10 = 2 × 5. There are plenty of 2s, so count the factors of 5.`,
     `Each multiple of 5 gives one 5. Each multiple of 25 gives an <i>extra</i> 5. A multiple of 125 gives yet another.`] },

{ t:'CP', q:`Two different numbers are chosen at random from {1, 2, 3, …, 10}. What is the probability that their sum is divisible by 3?`,
  c:[fr(1,5), fr(4,15), fr(1,3), fr(2,5), fr(7,15)], a:2,
  h:[`Sort the numbers 1–10 by their remainder when divided by 3.`,
     `Remainder 0: {3, 6, 9}. Remainder 1: {1, 4, 7, 10}. Remainder 2: {2, 5, 8}. Which pairs of remainders add up to a multiple of 3?`] },

{ t:'ALG', q:`A sequence has <i>a</i><sub>1</sub> = 2 and <i>a</i><sub><i>n</i>+1</sub> = ${fr(1,'1 − <i>a</i><sub><i>n</i></sub>')} for every <i>n</i> ≥ 1. What is <i>a</i><sub>2026</sub>?`,
  c:['−2','−1','0',fr(1,2),'2'], a:4,
  h:[`Compute the first few terms: a<sub>1</sub> = 2, a<sub>2</sub> = ?, a<sub>3</sub> = ?, a<sub>4</sub> = ?`,
     `a<sub>2</sub> = 1/(1 − 2) = −1, a<sub>3</sub> = 1/(1 − (−1)) = 1/2, a<sub>4</sub> = 1/(1 − 1/2) = 2. It repeats every 3 terms!`] },

{ t:'GEO', q:`A right triangle has legs 6 and 8. A circle has its center on the hypotenuse and is tangent to both legs. What is the radius of the circle?${figCircleTri}`,
  c:['3',fr(24,7),fr(7,2),fr(18,5),'4'], a:1,
  h:[`Put the right angle at (0, 0) with the legs along the axes. A circle tangent to both axes has its center at (r, r).`,
     `The hypotenuse joins (8, 0) and (0, 6), so its equation is ${fr('<i>x</i>',8)} + ${fr('<i>y</i>',6)} = 1. The center (r, r) lies on it.`] },

{ t:'NT', q:`How many ordered pairs of positive integers (<i>x</i>, <i>y</i>) satisfy <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup> = 96 ?`,
  c:['4','6','8','12','24'], a:0,
  h:[`Factor: x² − y² = (x − y)(x + y).`,
     `(x − y) and (x + y) multiply to 96. They also differ by 2y, an even number, so they're both even or both odd. Since 96 is even, both must be even.`] },

{ t:'CP', q:`How many <b>nonempty</b> subsets of {1, 2, 3, …, 10} contain no two consecutive integers?`,
  c:['89','143','144','233','512'], a:1,
  h:[`Count for small sets first, including the empty set for now: {1} has 2 such subsets, {1,2} has 3, {1,2,3} has 5. See a pattern?`,
     `Let f(n) count the subsets of {1,…,n}, including the empty one. Either n is NOT in the subset (f(n−1) ways), or n IS in it, so n − 1 can't be (f(n−2) ways). So f(n) = f(n−1) + f(n−2), the Fibonacci numbers!`] },

{ t:'ALG', q:`Positive real numbers <i>x</i> and <i>y</i> satisfy <i>x</i> + <i>y</i> = 1. What is the smallest possible value of (1 + ${fr(1,'<i>x</i>')})(1 + ${fr(1,'<i>y</i>')}) ?`,
  c:['4','6','8','9','16'], a:3,
  h:[`Expand the product: 1 + ${fr(1,'x')} + ${fr(1,'y')} + ${fr(1,'xy')}.`,
     `${fr(1,'x')} + ${fr(1,'y')} = ${fr('x + y','xy')} = ${fr(1,'xy')}. So the expression is 1 + ${fr(2,'xy')}. To make it small, make xy as <b>big</b> as possible.`] },

{ t:'GEO', q:`Square <i>ABCD</i> has side length 2. Two quarter circles of radius 2 are drawn inside the square, one centered at <i>A</i> and one centered at <i>B</i>. What is the area of the region inside <b>both</b> quarter circles?${figQuarter}`,
  c:[`${fr('4π',3)} − √3`, `${fr('2π',3)}`, `π − 1`, `${fr('4π',3)} − 1`, `2π − 2√3`], a:0,
  h:[`The two arcs cross at a point P. Since PA = PB = AB = 2, what kind of triangle is ABP?`,
     `Triangle ABP is equilateral, so the angles at A and B are 60°. The shaded region is a 60° sector from A plus a 60° sector from B, but something gets counted twice. What?`] },

{ t:'CP', q:`How many positive integers less than 1000 have digits that add up to 10?`,
  c:['55','63','66','72','81'], a:1,
  h:[`Think of every number from 1 to 999 as a 3-digit string with leading zeros, like 037. Now count digit strings a, b, c with a + b + c = 10.`,
     `Without the rule that each digit is at most 9, the count is C(12, 2) = 66. (Picture 10 stars and 2 bars that split them into 3 groups: that's "stars and bars.") Which of those 66 aren't allowed?`] }
];

// ---------------------------------------------------------------- step-by-step solutions
const STEPS = [
[ `The top is 3<sup>4</sup> + 3<sup>4</sup> + 3<sup>4</sup> = 3 × 3<sup>4</sup>.`,
  `3 × 3<sup>4</sup> = 3<sup>1</sup> × 3<sup>4</sup> = 3<sup>5</sup>. (When multiplying, add the exponents.)`,
  `3<sup>5</sup> ÷ 3<sup>3</sup> = 3<sup>5−3</sup> = 3<sup>2</sup>. (When dividing, subtract the exponents.)`,
  `3<sup>2</sup> = <b>9</b>.` ],
[ `12 pencils = 12 ÷ 3 = 4 groups of 3. Cost: 4 × $1.20 = $4.80.`,
  `6 pens = 6 ÷ 2 = 3 pairs. Cost: 3 × $3.00 = $9.00.`,
  `Total: 4.80 + 9.00 = <b>$13.80</b>.` ],
[ `Small cases: 10<sup>2</sup> − 25 = 75, 10<sup>3</sup> − 25 = 975, 10<sup>4</sup> − 25 = 9975, 10<sup>5</sup> − 25 = 99975.`,
  `Pattern: 10<sup>n</sup> − 25 is (n − 2) nines followed by 75.`,
  `For n = 25: 23 nines, then 7, then 5.`,
  `Digit sum: 23 × 9 + 7 + 5 = 207 + 12 = <b>219</b>.` ],
[ `Area of a right triangle = ½ × leg × leg.`,
  `210 = ½ × 20 × b → 210 = 10b → b = 21.`,
  `Hypotenuse: c² = 20² + 21² = 400 + 441 = 841.`,
  `c = √841 = 29 (because 29 × 29 = 841).`,
  `Perimeter = 20 + 21 + 29 = <b>70</b>.` ],
[ `Glue Amy and Ben into one block [AB]. Now arrange 4 items: [AB], C, D, E.`,
  `4 items can be arranged in 4! = 4 × 3 × 2 × 1 = 24 ways.`,
  `Inside the block they can sit as AB or BA: 2 ways.`,
  `Total: 24 × 2 = <b>48</b>.` ],
[ `The equations are 3<i>x</i> + 2<i>y</i> = 17 and 2<i>x</i> + 3<i>y</i> = 13.`,
  `Subtract the second from the first: (3<i>x</i> − 2<i>x</i>) + (2<i>y</i> − 3<i>y</i>) = 17 − 13.`,
  `That simplifies to <i>x</i> − <i>y</i> = <b>4</b>. Done, without finding <i>x</i> or <i>y</i>!`,
  `(Bonus: adding gives 5<i>x</i> + 5<i>y</i> = 30, so <i>x</i> + <i>y</i> = 6. Together with <i>x</i> − <i>y</i> = 4, that gives <i>x</i> = 5, <i>y</i> = 1.)` ],
[ `Remainders of powers of 2 when divided by 7: 2<sup>1</sup> = 2 → 2. 2<sup>2</sup> = 4 → 4. 2<sup>3</sup> = 8 → <b>1</b>.`,
  `Since 2<sup>3</sup> leaves remainder 1, the pattern repeats every 3 powers: 2, 4, 1, 2, 4, 1, …`,
  `Divide the exponent by 3: 100 ÷ 3 = 33 remainder 1.`,
  `So 2<sup>100</sup> = (2<sup>3</sup>)<sup>33</sup> × 2<sup>1</sup>, and the remainder is 1<sup>33</sup> × 2 = <b>2</b>.` ],
[ `The radius is the distance from the center (3, −2) to the point (7, 1).`,
  `Horizontal distance: 7 − 3 = 4. Vertical distance: 1 − (−2) = 3.`,
  `Distance = √(4² + 3²) = √(16 + 9) = √25 = 5.`,
  `Area = π × r² = π × 5² = <b>25π</b>.` ],
[ `Sum of all 10 numbers = 10 × 12 = 120.`,
  `Sum of the 2 removed numbers = 2 × 20 = 40.`,
  `Sum of the remaining 8 numbers = 120 − 40 = 80.`,
  `New average = 80 ÷ 8 = <b>10</b>.` ],
[ `Prime factorization: 60 = 2² × 3 × 5.`,
  `Number of divisors: (2 + 1)(1 + 1)(1 + 1) = 3 × 2 × 2 = 12.`,
  `Odd divisors have no factor of 2, so they're the divisors of 3 × 5 = 15: 1, 3, 5, 15. That's 4.`,
  `Even divisors: 12 − 4 = 8.`,
  `Probability = ${fr(8,12)} = <b>${fr(2,3)}</b>.` ],
[ `Use the identity (<i>x</i> + <i>y</i>)² = <i>x</i>² + 2<i>xy</i> + <i>y</i>².`,
  `Plug in what we know: 10² = <i>x</i>² + <i>y</i>² + 2 × 20.`,
  `100 = <i>x</i>² + <i>y</i>² + 40.`,
  `<i>x</i>² + <i>y</i>² = 100 − 40 = <b>60</b>.` ],
[ `Instead of finding triangle AMN directly, start with the whole square (area 6 × 6 = 36) and subtract the 3 corner triangles.`,
  `Triangle ABM: legs AB = 6 and BM = 3 (M is the midpoint). Area = ½ × 6 × 3 = 9.`,
  `Triangle ADN: legs AD = 6 and DN = 3. Area = ½ × 6 × 3 = 9.`,
  `Triangle MCN: legs MC = 3 and CN = 3. Area = ½ × 3 × 3 = 4.5.`,
  `Area of AMN = 36 − 9 − 9 − 4.5 = <b>13.5</b>.` ],
[ `Divisors come in pairs (d and n ÷ d). The count is odd only for perfect squares, where one divisor pairs with itself.`,
  `Exactly 3 divisors means 1, the number itself, and exactly one more. That's p² for a prime p: its divisors are 1, p, p².`,
  `Non-example: 36 = 6² has 9 divisors, because 6 isn't prime.`,
  `Prime squares ≤ 100: 2² = 4, 3² = 9, 5² = 25, 7² = 49. (11² = 121 is too big.)`,
  `Answer: <b>4</b>.` ],
[ `Key idea: once you pick 4 different digits, there's exactly ONE way to write them in increasing order. Example: {7, 2, 9, 4} → 2479.`,
  `So we only need to count the ways to <b>choose</b> 4 digits.`,
  `0 can't be used, because it would have to be the first digit. So choose from 1–9.`,
  `C(9,4) = (9 × 8 × 7 × 6) ÷ (4 × 3 × 2 × 1) = 3024 ÷ 24 = <b>126</b>.` ],
[ `For <i>x</i>² − 7<i>x</i> + <i>k</i> = 0, the two roots add up to 7 and multiply to <i>k</i>.`,
  `The roots differ by 3, so call them r and r + 3.`,
  `Sum: r + (r + 3) = 7 → 2r = 4 → r = 2.`,
  `The roots are 2 and 5.`,
  `<i>k</i> = 2 × 5 = <b>10</b>. (Check: <i>x</i>² − 7<i>x</i> + 10 = (<i>x</i> − 2)(<i>x</i> − 5) ✓)` ],
[ `DE ∥ BC, so triangle ADE is similar to triangle ABC (same angles, same shape).`,
  `Side ratio: AD ÷ AB = 4 ÷ (4 + 6) = 4/10 = 2/5.`,
  `Area ratio = (side ratio)² = (2/5)² = 4/25.`,
  `Area of ABC = 8 ÷ (4/25) = 8 × 25/4 = 50.`,
  `Trapezoid DBCE = 50 − 8 = <b>42</b>.` ],
[ `Each zero at the end comes from a 10 = 2 × 5. There are far more 2s than 5s, so just count the 5s.`,
  `Multiples of 5 up to 125: 125 ÷ 5 = 25. Each gives at least one 5.`,
  `Multiples of 25 (= 5 × 5) give an extra 5: 125 ÷ 25 = 5.`,
  `Multiples of 125 (= 5 × 5 × 5) give one more: 125 ÷ 125 = 1.`,
  `Total 5s: 25 + 5 + 1 = <b>31</b> zeros.` ],
[ `Total pairs: C(10,2) = 10 × 9 ÷ 2 = 45.`,
  `Group by remainder when divided by 3. R0 = {3, 6, 9}, R1 = {1, 4, 7, 10}, R2 = {2, 5, 8}.`,
  `A sum is divisible by 3 when the remainders are 0 + 0 or 1 + 2.`,
  `0 + 0: choose 2 from R0 = 3 × 2 ÷ 2 = 3 pairs. 1 + 2: one from R1 and one from R2 = 4 × 3 = 12 pairs.`,
  `Good pairs: 3 + 12 = 15. Probability = ${fr(15,45)} = <b>${fr(1,3)}</b>.` ],
[ `a<sub>1</sub> = 2.`,
  `a<sub>2</sub> = 1 ÷ (1 − 2) = 1 ÷ (−1) = −1.`,
  `a<sub>3</sub> = 1 ÷ (1 − (−1)) = 1 ÷ 2 = ½.`,
  `a<sub>4</sub> = 1 ÷ (1 − ½) = 1 ÷ ½ = 2. Back to the start!`,
  `The sequence repeats every 3 terms: 2, −1, ½, 2, −1, ½, …`,
  `2026 ÷ 3 = 675 remainder 1, so a<sub>2026</sub> = a<sub>1</sub> = <b>2</b>.` ],
[ `Put the right angle at (0, 0), one leg along the x-axis to (8, 0) and the other along the y-axis to (0, 6).`,
  `A circle with radius r that touches both axes has its center at (r, r).`,
  `The hypotenuse goes through (8, 0) and (0, 6). Its equation is ${fr('x',8)} + ${fr('y',6)} = 1.`,
  `The center (r, r) is on the hypotenuse: ${fr('r',8)} + ${fr('r',6)} = 1.`,
  `Common denominator 24: ${fr('3r',24)} + ${fr('4r',24)} = 1 → ${fr('7r',24)} = 1 → r = <b>${fr(24,7)}</b>.` ],
[ `Factor: <i>x</i>² − <i>y</i>² = (<i>x</i> − <i>y</i>)(<i>x</i> + <i>y</i>) = 96.`,
  `(<i>x</i> − <i>y</i>) and (<i>x</i> + <i>y</i>) differ by 2<i>y</i>, an even number, so they're both even or both odd. Their product 96 is even, so both are even.`,
  `Let <i>x</i> − <i>y</i> = 2a and <i>x</i> + <i>y</i> = 2b. Then 4ab = 96, so ab = 24, with a < b (since <i>y</i> > 0).`,
  `Pairs (a, b): (1, 24), (2, 12), (3, 8), (4, 6). That's 4 options.`,
  `Each gives <i>x</i> = a + b and <i>y</i> = b − a: (25, 23), (14, 10), (11, 5), (10, 2). Answer: <b>4</b>.` ],
[ `Let f(n) = number of subsets of {1, …, n} with no two consecutive numbers (count the empty set for now).`,
  `Small cases: f(1) = 2: {}, {1}. f(2) = 3: {}, {1}, {2}.`,
  `For bigger n: if n is NOT chosen, there are f(n − 1) ways. If n IS chosen, then n − 1 can't be, leaving f(n − 2) ways. So f(n) = f(n − 1) + f(n − 2).`,
  `Build up: f(3) = 5, f(4) = 8, f(5) = 13, f(6) = 21, f(7) = 34, f(8) = 55, f(9) = 89, f(10) = 144.`,
  `The question says <b>nonempty</b>, so subtract the empty set: 144 − 1 = <b>143</b>.` ],
[ `Expand: (1 + ${fr(1,'x')})(1 + ${fr(1,'y')}) = 1 + ${fr(1,'x')} + ${fr(1,'y')} + ${fr(1,'xy')}.`,
  `Combine: ${fr(1,'x')} + ${fr(1,'y')} = ${fr('y + x','xy')} = ${fr(1,'xy')}, since x + y = 1.`,
  `So the expression = 1 + ${fr(1,'xy')} + ${fr(1,'xy')} = 1 + ${fr(2,'xy')}.`,
  `To make it as small as possible, make xy as <b>large</b> as possible.`,
  `With x + y = 1, xy is largest when x = y = ½ (for example, 0.4 × 0.6 = 0.24 is less than 0.25). So xy = ¼.`,
  `Minimum = 1 + 2 ÷ ¼ = 1 + 8 = <b>9</b>.` ],
[ `Let P be the point where the two arcs cross. PA = 2 (radius of A's circle), PB = 2 (radius of B's circle), and AB = 2.`,
  `So triangle ABP is equilateral, and the angles at A and B are each 60°.`,
  `Shaded region = (60° slice of A's circle) + (60° slice of B's circle) − (the part counted twice).`,
  `Each 60° slice is ${fr(1,6)} of a full circle: ${fr(1,6)} × π × 2² = ${fr('2π',3)}.`,
  `The part counted twice is triangle ABP. An equilateral triangle with side 2 has area ${fr('√3',4)} × 2² = √3.`,
  `Area = ${fr('2π',3)} + ${fr('2π',3)} − √3 = <b>${fr('4π',3)} − √3</b>.` ],
[ `Write each number from 1 to 999 as 3 digits with leading zeros (7 → 007, 46 → 046). We need a + b + c = 10.`,
  `Stars and bars: line up 10 stars and 2 bars. The bars split the stars into 3 groups (a, b, c). Example: ★★|★★★★★|★★★ means 2 + 5 + 3.`,
  `Number of arrangements: choose 2 of the 12 spots for the bars: C(12,2) = 12 × 11 ÷ 2 = 66.`,
  `But a digit can't be 10 or more. The bad cases are (10,0,0), (0,10,0), (0,0,10): 3 of them.`,
  `Answer: 66 − 3 = <b>63</b>. (000 never shows up, since its digit sum is 0, so we don't need to worry about it.)` ]
];

registerSet({
  id: 'amc10-set1', kind: 'amc10', limitMin: 75, color: '#5b3fd8',
  titleText: 'AMC 10 Practice Set 1', title: '🧗 AMC 10 Practice Set',
  limitNote: 'That\'s the length of the real AMC 10.',
  intro: `<p class="big">25 brand-new puzzles in the style of the <b>AMC 10</b>, the high-school contest that comes after the AMC 8. They start medium and get <b>really</b> hard. Even strong high schoolers miss the last few!</p>
  <ul class="big">
   <li>Tap an answer. Not right? <b>Try again.</b></li>
   <li>Stuck? Tap <b>💡 Hint</b>. Two hints, then <b>📖 Show me how</b>, step by step. <b>Hints are part of the training</b>, so use them!</li>
   <li>⭐⭐⭐ solved on your own &nbsp;·&nbsp; ⭐⭐ after a retry or a hint &nbsp;·&nbsp; ⭐ learned it from the solution</li>
   <li>The real AMC 10 is <b>75 minutes</b>. Skip around by tapping the numbers at the top.</li>
   <li>🎯 For a 7th grader, solving even <b>8–10 on your own</b> is a great result.</li>
  </ul>`,
  topics: TOPIC, topicNote: TOPIC_BOOK, topicNoteLabel: 'Where to study',
  reportNote: `<p><b>How the estimate works:</b> real AMC 10 scoring gives 6 points for a correct answer, <b>1.5 for a blank</b>, and 0 for a wrong answer. A question counts as 6 if he solved it alone on the first try within 75 minutes. It counts as 0 if his first move was a wrong answer. Otherwise it counts as 1.5, the same as a blank (he asked for a hint first, never got to it, or ran out of time).</p>
  <p><b>For context:</b> AIME qualification from the AMC 10 has usually needed roughly 90–110 in recent years. For a 7th grader seeing AMC 10 problems for the first time, a score in the 50s or 60s is a good start. <b>Strategy lesson:</b> on the AMC 10 (unlike the AMC 8), blind guessing loses points on average. Guess only after ruling out 2 or more choices.</p>`,
  questions: Q.map((q, i) => Object.assign(q, { steps: STEPS[i], skill: ['ALG.equations','AR.compute','NT.digits','GEO.pyth','CP.perm','ALG.equations','NT.remainders','GEO.coord','ALG.stats','CP.prob','ALG.equations','GEO.area','NT.divisors','CP.comb','ALG.equations','GEO.area','NT.primes','CP.prob','ALG.patterns','GEO.circles','NT.divisors','CP.case','ALG.equations','GEO.circles','CP.comb'][i] }))
});})();
