// skills.js: the map of AMC 8 topics. Every problem is tagged with one skill code (e.g. 'NT.units').
// "amc" = roughly how often the topic shows up on an AMC 8 (approximate, varies by year).
window.SKILLS = {
  NT: { name: 'Number Theory', icon: '🔢', amc: 'about 4–5 problems per AMC 8', skills: {
    'NT.primes':     { name: 'Primes & prime factorization', idea: 'A prime has exactly 2 divisors. Break any number into primes with a factor tree: 360 = 2³·3²·5. To test whether n is prime, try primes up to √n.' },
    'NT.divrules':   { name: 'Divisibility rules', idea: '2: last digit even · 3/9: digit sum · 4: last 2 digits · 5: ends in 0/5 · 6: rules for 2 AND 3 · 8: last 3 digits · 11: alternating digit sum.' },
    'NT.divisors':   { name: 'Divisors, GCD & LCM', idea: 'If n = pᵃ·qᵇ, then n has (a+1)(b+1) divisors. GCD = shared primes with the SMALLER powers; LCM = all primes with the BIGGER powers. GCD × LCM = a × b.' },
    'NT.remainders': { name: 'Remainders & patterns', idea: 'Remainders repeat in cycles. "Remainder 1 when divided by 2, 3, 4…" means N − 1 is a common multiple. You can add or multiply remainders instead of the big numbers.' },
    'NT.units':      { name: 'Units digits & cycles', idea: 'Only the last digit decides the next last digit. Powers cycle: 2→2,4,8,6 · 3→3,9,7,1 · 7→7,9,3,1 · 8→8,4,2,6. Divide the exponent by 4 and use the remainder.' },
    'NT.digits':     { name: 'Digits & place value', idea: 'A 3-digit number "abc" means 100a + 10b + c. Look at small cases (10³ − 25 = 975) to spot digit patterns.' },
    'NT.parity':     { name: 'Even & odd (parity)', idea: 'Even = divisible by 2. odd + odd = even, odd + even = odd, odd × odd = odd, and anything × even = even. Parity often rules out answers fast.' }
  }},
  CP: { name: 'Counting & Probability', icon: '🎲', amc: 'about 5–6 problems per AMC 8', skills: {
    'CP.mult': { name: 'Multiplication principle & lists', idea: 'Independent choices multiply: 3 shirts × 4 pants = 12 outfits. Numbers from a to b inclusive: b − a + 1.' },
    'CP.perm': { name: 'Arrangements', idea: 'n different things can be lined up in n! ways. Repeated letters: divide (LEVEL → 5!/(2!·2!) = 30). "Must sit together": glue them into one block.' },
    'CP.comb': { name: 'Choosing & paths', idea: 'When order does NOT matter, choose: C(n,2) = n(n−1)/2. Grid paths with r rights and u ups: C(r+u, r).' },
    'CP.case': { name: 'Casework & complements', idea: 'Split hard problems into cases and add. "At least one" = total − none.' },
    'CP.prob': { name: 'Probability', idea: 'Probability = good outcomes ÷ total equally-likely outcomes. Two dice: draw the 6×6 table. P(not A) = 1 − P(A).' }
  }},
  GEO: { name: 'Geometry', icon: '📐', amc: 'about 6–7 problems per AMC 8', skills: {
    'GEO.angles': { name: 'Angles & polygons', idea: 'Triangle angles add to 180°. An n-sided polygon\'s angles add to (n−2)·180°. Parallel lines make equal angles.' },
    'GEO.area':   { name: 'Area & perimeter', idea: 'For odd shapes, add pieces OR subtract from a big rectangle. Triangle = ½·base·height. Similar figures: area scales by (side ratio)².' },
    'GEO.pyth':   { name: 'Pythagorean theorem', idea: 'a² + b² = c². Memorize 3-4-5, 5-12-13, 8-15-17, 7-24-25 and their multiples.' },
    'GEO.circles':{ name: 'Circles', idea: 'Area = πr², circumference = 2πr. A circle inside a square touching all sides has diameter = side.' },
    'GEO.3d':     { name: '3D solids', idea: 'Volume of a box = l·w·h. Painted cubes: corners (3 faces), edges (2), face centers (1), inside (0).' },
    'GEO.coord':  { name: 'Coordinates & grids', idea: 'Distance = √(Δx² + Δy²). Count grid squares, or surround a shape with a rectangle and subtract.' }
  }},
  AR: { name: 'Arithmetic & Word Problems', icon: '🧮', amc: 'about 5–6 problems per AMC 8', skills: {
    'AR.compute': { name: 'Clever computation', idea: 'Pair terms, factor out common numbers, cancel before multiplying. Look for a trick before grinding.' },
    'AR.percent': { name: 'Fractions & percents', idea: 'Successive discounts multiply (×0.75 then ×0.9); they do not add. "Percent of" means multiply.' },
    'AR.ratio':   { name: 'Ratios & proportions', idea: 'Think in parts: 3 : 5 means 3 parts and 5 parts. Find the size of one part.' },
    'AR.rates':   { name: 'Rates, speed & work', idea: 'Distance = speed × time. Average speed = total distance ÷ total time. Work: add the rates (1/a + 1/b).' }
  }},
  ALG: { name: 'Algebra, Patterns & Logic', icon: '🧩', amc: 'about 4–5 problems per AMC 8', skills: {
    'ALG.equations': { name: 'Equations & word problems', idea: 'Name one unknown and write one equation. Or just TEST THE ANSWER CHOICES, often the fastest way on the AMC.' },
    'ALG.patterns':  { name: 'Patterns & sequences', idea: 'Write out the first few terms and look for a repeat or a rule. 1 + 2 + … + n = n(n+1)/2.' },
    'ALG.stats':     { name: 'Mean, median & mode', idea: 'Think in totals: mean × count = sum. Median: sort first, then take the middle.' },
    'ALG.logic':     { name: 'Logic puzzles', idea: 'Make a table, try each case, and cross out what is impossible.' }
  }}
};

// Look up a skill code -> { topic, topicName, icon, name, idea, amc }
window.skillInfo = function (code) {
  if (!code) return null;
  const t = code.split('.')[0], T = window.SKILLS[t];
  if (!T || !T.skills[code]) return null;
  return Object.assign({ code, topic: t, topicName: T.name, icon: T.icon, amc: T.amc }, T.skills[code]);
};
