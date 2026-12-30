// bigideas.js: the full lessons behind the short cards (parent, 2026-12-29: "the lessons feel like tactics and tricks, discrete and easy to
// forget; add a more detailed lesson with illustrations that really teaches it; make each concept a long-term memory").
// 20 core ideas in two families, each grown from a root picture. Every lesson card and problem points to one of them (DEEP_MAP / DEEP_SKILL),
// so the same picture comes back again and again. Shown under each short card, under each problem, in the PDFs, and on ideas.html.
(function () {
// ---------------------------------------------------------------- small drawing kit
const BLUE = '#2c5bd8', INK = '#1f2a44', GOLD = '#ffe08a', GREY = '#9aa7c0';
const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label || 'picture'}" style="width:100%;max-width:${w}px;height:auto;display:block;margin:6px auto;font-family:Segoe UI,Arial,sans-serif">${body}</svg>`;
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 15}" text-anchor="${o.a || 'middle'}" fill="${o.c || INK}" ${o.b ? 'font-weight="bold"' : ''}>${s}</text>`;
const Ln = (a, b, c, d, col = GREY, w = 2) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"/>`;
const R = (x, y, w, h, f = '#fff', st = GREY) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${st}" stroke-width="1.5" rx="3"/>`;
const C = (x, y, r, f = '#fff', st = BLUE, op = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" fill-opacity="${op}" stroke="${st}" stroke-width="2"/>`;
// tree of choices: node = { t: label, e: label on its branch, k: [children], end: text at the end, hi: highlight the end }
function tree(root, o = {}) {
  const dx = o.dx || 120, dy = o.dy || 30, x0 = 34; let leaf = 0, depth = 0, out = '';
  const place = (n, d) => { depth = Math.max(depth, d); n.d = d; if (n.k) { n.k.forEach(c => place(c, d + 1)); n.y = (n.k[0].y + n.k[n.k.length - 1].y) / 2; } else n.y = 24 + dy * leaf++; };
  place(root, 0);
  const draw = n => {
    const x = x0 + n.d * dx;
    (n.k || []).forEach(c => { const cx = x0 + c.d * dx; out += Ln(x + 15, n.y, cx - 15, c.y, BLUE); if (c.e) out += `<rect x="${(x + cx) / 2 - 17}" y="${(n.y + c.y) / 2 - 11}" width="34" height="18" fill="#fff"/>` + T((x + cx) / 2, (n.y + c.y) / 2 + 4, c.e, { s: 13, c: '#8a5a00', b: 1 }); draw(c); });
    if (n.end) out += (n.hi ? `<rect x="${x + 20}" y="${n.y - 12}" width="${o.ew || 74}" height="24" rx="6" fill="${GOLD}"/>` : '') + T(x + 26, n.y + 5, n.end, { a: 'start', b: n.hi });
    out += C(x, n.y, 14, n.d ? '#eef4ff' : INK, n.d ? BLUE : INK) + T(x, n.y + 5, n.t, { b: 1, c: n.d ? INK : '#fff', s: 14 });
  };
  draw(root);
  return svg(x0 + depth * dx + (o.ew || 74) + 30, 24 + dy * leaf, out, 'tree of choices');
}
const gridTable = (rows, hi, o = {}) => { const w = o.w || 46, h = 32; let b = ''; rows.forEach((r, i) => r.forEach((v, j) => { const head = i === 0 || j === 0; b += R(6 + j * w, 6 + i * h, w, h, head ? '#e8eef7' : hi(i, j) ? GOLD : '#fff') + T(6 + j * w + w / 2, 27 + i * h, v, { b: head || hi(i, j), s: 15 }); })); return svg(12 + rows[0].length * w, 12 + rows.length * h, b, 'table'); };
// a clock with m positions; hi = highlighted ones; names = labels
const clock = (names, hi, mid) => { const n = names.length, c = 120, r = 82; let b = C(c, c, r, '#fff', GREY); names.forEach((t, i) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n, x = c + r * Math.cos(a), y = c + r * Math.sin(a); b += C(x, y, 19, hi.includes(i) ? GOLD : '#eef4ff') + T(x, y + 5, t, { b: 1 }); }); return svg(240, 240, b + T(c, c - 4, '↻', { s: 26, c: BLUE }) + T(c, c + 20, mid || '', { s: 13 }), 'number clock'); };
const row = a => `<div class="picrow">${a.map(x => `<div>${x}</div>`).join('')}</div>`;
const cap = s => `<p class="piccap">${s}</p>`;

// ---------------------------------------------------------------- the ideas
const D = {
c1: { u: 'CP', title: 'The tree of choices: where counting begins', from: null,
  body: () => `<p>Every counting question asks the same thing: <b>how many different ways can it end?</b> Draw one branch for each choice and you can see all the endings.</p>
  ${tree({ t: '🍽', k: [{ t: 'B1', k: [{ t: 'h', end: 'B1 + ham' }, { t: 'e', end: 'B1 + egg' }, { t: 'c', end: 'B1 + cheese' }] }, { t: 'B2', k: [{ t: 'h', end: 'B2 + ham' }, { t: 'e', end: 'B2 + egg' }, { t: 'c', end: 'B2 + cheese' }] }] }, { ew: 100 })}
  ${cap('2 breads, and then 3 fillings on each one: 2 groups of 3 endings.')}
  <p><b>Why AND multiplies.</b> Each bread grows the <i>same number</i> of new branches. Two equal groups of 3 is 2 × 3 = 6. Multiplying is just a quick way to count equal groups.</p>
  <p><b>Why OR adds.</b> Suppose you may have a sandwich <b>or</b> one of 2 soups. The soups are a <i>separate tree</i> beside this one. Put the endings together: 6 + 2 = 8.</p>`,
  keep: 'Going deeper into the tree → multiply. A separate tree next to it → add.',
  links: [['c2', 'what happens when a choice gets used up'], ['p1', 'probability asks what share of these endings you want']],
  recall: [['Why does "bread AND filling" multiply?', 'Every bread has the same number of filling branches, so the endings form equal groups.'], ['4 shirts and 3 hats, or else one of 5 costumes. How many outfits?', '4 × 3 = 12 for the first tree, plus 5 in a separate tree: 17.']] },

c2: { u: 'CP', title: 'Filling spots: the tree gets thinner', from: ['c1', 'the same tree, but a choice can be used only once'],
  body: () => `<p>Put A, B and C in a row. After you use A it is gone, so the next step has fewer branches.</p>
  ${tree({ t: '', k: [{ t: 'A', k: [{ t: 'B', k: [{ t: 'C', end: 'ABC' }] }, { t: 'C', k: [{ t: 'B', end: 'ACB' }] }] }, { t: 'B', k: [{ t: 'A', k: [{ t: 'C', end: 'BAC' }] }, { t: 'C', k: [{ t: 'A', end: 'BCA' }] }] }, { t: 'C', k: [{ t: 'A', k: [{ t: 'B', end: 'CAB' }] }, { t: 'B', k: [{ t: 'A', end: 'CBA' }] }] }] }, { dx: 92, dy: 28, ew: 50 })}
  ${cap('3 branches, then 2, then 1: 3 × 2 × 1 = 6 endings. That is all that 3! means.')}
  <p><b>Only some spots?</b> Stop the tree early. Gold and silver among 6 runners: 6 × 5, and stop.</p>
  <p><b>Why the pickiest spot goes first.</b> Make an even 3-digit number from 1, 2, 3, 4 with no repeats. If you fill the front first, the last spot may have 2 even digits left, or 1, or none. The branches are no longer equal groups, so you can't just multiply. Fill the last spot first: always 2 choices, then 3, then 2. Equal groups again: 2 × 3 × 2 = 12.</p>`,
  keep: 'Each spot is one step of the tree. Used things drop out, and the pickiest spot goes first so the groups stay equal.',
  links: [['c3', 'when different endings are really the same thing'], ['c4', 'when two things must stay together']],
  recall: [['What does 4! mean as a tree?', '4 branches, then 3, then 2, then 1: 24 endings.'], ['Why fill the pickiest spot first?', 'So every branch splits into the same number of branches. Then multiplying is allowed.']] },

c3: { u: 'CP', title: 'Counted too many times? Divide', from: ['c2', 'the same endings, but some of them are twins'],
  body: () => `<p>Choose 2 people for a <b>team</b> from A, B, C, D. The spots tree gives 4 × 3 = 12 endings. But AB and BA are the same team. Put the twins in one box:</p>
  ${svg(430, 92, ['AB BA', 'AC CA', 'AD DA', 'BC CB', 'BD DB', 'CD DC'].map((t, i) => R(8 + (i % 6) * 70, 18, 62, 34, GOLD) + T(39 + (i % 6) * 70, 40, t, { b: 1 })).join('') + T(215, 78, '12 endings ÷ 2 in each box = 6 teams', { b: 1, c: BLUE }), 'twins in boxes')}
  <p><b>Why we divide.</b> Count everything, then ask: <i>how many times did I count each real answer?</i> Here it is 2. For a team of 3, each team appears in all 3 × 2 × 1 = 6 orders, so choosing 3 from 5 gives (5 × 4 × 3) ÷ 6 = 10.</p>
  <p><b>Repeated letters are the same idea.</b> Pretend the two E's in SEE are different: 3! = 6 rows. Swapping the E's changes nothing you can see, so every word was counted 2 times: 6 ÷ 2 = 3 (SEE, ESE, EES).</p>
  <p><b>Handshakes, games, diagonals</b> are "choose 2" in disguise: you shake my hand = I shake yours.</p>`,
  keep: 'Count them all in order, then divide by how many times each real answer was counted.',
  links: [['c7', 'a grid path is a word with repeated letters'], ['c2', 'the count before dividing']],
  recall: [['Why is a team of 2 from 7 people equal to 7 × 6 ÷ 2?', '7 × 6 counts each pair twice, once in each order.'], ['How many orders does each team of 3 have?', '3 × 2 × 1 = 6, so you divide by 6.']] },

c4: { u: 'CP', title: 'Together or apart: glue, then subtract', from: ['c2', 'the same row, with a smaller number of pieces'],
  body: () => `<p>A, B, C, D stand in a row and <b>A and B want to be together</b>. Hold them together with glue. Now there are only 3 pieces to arrange:</p>
  ${svg(400, 84, R(20, 20, 112, 44, GOLD) + T(55, 48, 'A', { b: 1, s: 20 }) + T(97, 48, 'B', { b: 1, s: 20 }) + T(76, 48, '+', { s: 14 }) + R(160, 20, 52, 44) + T(186, 48, 'C', { b: 1, s: 20 }) + R(240, 20, 52, 44) + T(266, 48, 'D', { b: 1, s: 20 }) + T(346, 48, '3 pieces', { c: BLUE, b: 1 }), 'glued block')}
  <p>3 pieces: 3! = 6 rows. Inside the glue the block can read AB or BA, so 6 × 2 = <b>12</b> rows with A and B together.</p>
  <p><b>Apart?</b> Being apart splits into many cases. Being together is one simple case, so count that side. Every row is one or the other:</p>
  ${svg(400, 74, R(20, 14, 180, 34, GOLD) + T(110, 37, 'together: 12', { b: 1 }) + R(200, 14, 180, 34, '#eef4ff') + T(290, 37, 'apart: 24 − 12 = 12', { b: 1 }) + T(200, 67, 'all rows: 4! = 24', { c: BLUE }), 'all rows split in two')}`,
  keep: 'Together → glue makes one piece (remember its inside orders). Apart → all minus together.',
  links: [['c5', '"all minus together" is counting the opposite'], ['c2', 'arranging the pieces']],
  recall: [['Why multiply by 2 after gluing two people?', 'The pair can stand in 2 orders inside the block.'], ['Why not count "apart" directly?', 'It has many cases. Together is one case, and all − together leaves the rest.']] },

c5: { u: 'CP', title: 'One box, three ways to count: cases, overlap, opposite', from: ['c1', 'sorting the endings of the tree into groups'],
  body: () => `<p>Put every possible outcome in one box. Here are the numbers 1 to 20, with a circle for multiples of 2 and a circle for multiples of 5.</p>
  ${svg(430, 214, R(6, 6, 418, 200, '#fbfcff') + C(165, 104, 82, '#9bb8ef', BLUE, .45) + C(268, 104, 62, '#ffd166', '#b07800', .5) + T(84, 34, '×2', { b: 1, c: BLUE }) + T(336, 48, '×5', { b: 1, c: '#8a5a00' }) + T(140, 104, '8 numbers', { b: 1 }) + T(140, 124, '2, 4, 6, 8, …', { s: 12 }) + T(227, 104, '2', { b: 1 }) + T(227, 123, '10, 20', { s: 12 }) + T(292, 104, '2', { b: 1 }) + T(292, 123, '5, 15', { s: 12 }) + T(376, 176, '8 outside', { b: 1 }) + T(376, 195, '1, 3, 7, …', { s: 12 }), 'Venn diagram of 1 to 20')}
  <p>How many are multiples of 2 <b>or</b> 5? The same picture gives three methods:</p>
  <ol><li><b>Cases:</b> add the separate pieces: 8 + 2 + 2 = 12.</li>
  <li><b>Overlap:</b> add the circles, 10 + 4 = 14. The middle 2 were counted twice, so take them off once: 12.</li>
  <li><b>Opposite:</b> everything minus the outside: 20 − 8 = 12.</li></ol>
  <p>They must agree, because they count the same region. So <b>pick the easiest one</b>. Good cases cover everything and never share a member. "At least one" usually has a big wanted part and a tiny outside, so the opposite wins.</p>`,
  keep: 'Draw the box. Add separate pieces, fix the double count, or subtract the outside.',
  links: [['c4', 'apart = all − together'], ['p2', '1 − P(none) is the same subtraction, with chances']],
  recall: [['Why subtract "both" in A + B − both?', 'The middle was counted once in A and again in B.'], ['When is the opposite easier?', 'When the part you do NOT want is one small, simple case, like "none".']] },

c6: { u: 'CP', title: 'Counting a list: fence posts', from: ['c1', 'when the endings are already in a line'],
  body: () => `<p>How many whole numbers are there from 5 to 12? Subtracting gives 7. But look:</p>
  ${svg(440, 92, Array.from({ length: 8 }, (_, i) => C(28 + i * 54, 34, 16, GOLD, '#b07800') + T(28 + i * 54, 39, 5 + i, { b: 1 }) + (i < 7 ? Ln(44 + i * 54, 34, 66 + i * 54, 34, BLUE, 3) + T(55 + i * 54, 68, 'gap', { s: 11, c: BLUE }) : '')).join('') + T(220, 88, '7 gaps, 8 posts', { b: 1 }), 'fence posts')}
  <p><b>Why + 1.</b> 12 − 5 counts the <i>gaps</i> between posts. There is always one more post than gaps. So the list from m to n has n − m + 1 numbers.</p>
  <p><b>Multiples are posts too.</b> Multiples of 4 from 10 to 50 are 12, 16, …, 48. Divide each by 4 and it becomes a plain list: 3, 4, …, 12. Now use the rule: 12 − 3 + 1 = 10.</p>
  <p>That last step is a habit worth keeping: <b>turn a strange list into 1, 2, 3, …</b> and it is easy to count.</p>`,
  keep: 'Subtracting counts gaps. Posts = gaps + 1.',
  links: [['c5', '"this but not that" = list minus overlap'], ['m1', 'multiples are the numbers that land on 0']],
  recall: [['Why is it n − m + 1 and not n − m?', 'n − m counts the gaps; the numbers are the posts, one more.'], ['How many multiples of 6 from 20 to 80?', '24 to 78, which is 6 × 4 to 6 × 13, so 13 − 4 + 1 = 10.']] },

c7: { u: 'CP', title: 'Grid paths: two pictures of one count', from: ['c3', 'a path is a word like R R U R U'],
  body: () => { const g = [[1, 1, 1, 1], [1, 2, 3, 4], [1, 3, 6, 10]]; let b = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = 40 + c * 86, y = 158 - r * 60; if (c < 3) b += Ln(x, y, x + 86, y); if (r < 2) b += Ln(x, y, x, y - 60); } for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = 40 + c * 86, y = 158 - r * 60; b += C(x, y, 17, r === 2 && c === 3 ? GOLD : '#fff') + T(x, y + 5, g[r][c], { b: 1 }); }
  return `<p>Walk from the bottom left to the top right, only right or up.</p>${svg(340, 188, b + T(40, 186, 'start', { s: 12 }), 'grid with path counts')}
  <p><b>Picture 1: add at each corner.</b> You can only arrive from the left or from below. So the ways to reach a corner = (ways to the left corner) + (ways to the corner below). Fill in the numbers: 10 paths.</p>
  <p><b>Picture 2: write the path as a word.</b> Every path here has 3 R's and 2 U's, like R U R R U. Choose which 2 of the 5 steps are U: (5 × 4) ÷ 2 = 10. Same answer!</p>
  <p><b>Which one to use?</b> A plain grid: choose. A blocked corner: write 0 there and add your way around it. Must pass through a corner: (paths to it) × (paths from it), because that is an AND.</p>`; },
  keep: 'Each corner = left + below. The whole path = choose where the U steps go.',
  links: [['c3', 'choosing the U steps'], ['c1', 'through a corner = first part AND second part']],
  recall: [['Why do you add at each corner?', 'The last step came from the left OR from below: two separate groups.'], ['How do you handle a closed corner?', 'Write 0 there, then keep adding.']] },

p1: { u: 'CP', title: 'Probability: what share of the picture?', from: ['c1', 'count the endings, then ask what share you want'],
  body: () => `<p>Probability is not a new kind of math. It is <b>two counts</b>: the endings you want, over all the endings. The one condition: every ending must be <b>equally likely</b>.</p>
  ${gridTable([['+', 1, 2, 3, 4, 5, 6], ...[1, 2, 3, 4, 5, 6].map(r => [r, ...[1, 2, 3, 4, 5, 6].map(c => r + c)])], (i, j) => i + j >= 10)}
  ${cap('Two dice: the table is a tree with 6 × 6 = 36 endings, drawn as a square. Gold = "sum at least 10".')}
  <p>Gold cells: 6 of 36, so P = 6/36 = 1/6. You can <i>see</i> the share.</p>
  <p><b>Why not "3 sums out of 11"?</b> The sums 2 to 12 are not equally likely. A sum of 7 fills six cells, a sum of 2 fills one. The <i>cells</i> are fair; the sums are not. The same goes for coins: HT and TH are two cells, so "one of each" is twice as likely as HH.</p>`,
  keep: 'Draw all the equal cells, color the ones you want, read the share.',
  links: [['p2', 'when the endings are not equally likely'], ['p3', 'when there are too many endings to count']],
  recall: [['What must be true before you divide wanted by all?', 'All the outcomes you count must be equally likely.'], ['Why is a sum of 7 more likely than a sum of 2?', 'It fills 6 cells of the table; 2 fills only one.']] },

p2: { u: 'CP', title: 'The probability tree: multiply along, add across', from: ['p1', 'the tree again, with a chance on every branch'],
  body: () => `<p>A bag has 3 red and 2 blue marbles. Take out two and don't put the first one back.</p>
  ${tree({ t: '', k: [{ t: 'R', e: '3/5', k: [{ t: 'R', e: '2/4', end: '6/20', hi: 1 }, { t: 'B', e: '2/4', end: '6/20', hi: 1 }] }, { t: 'B', e: '2/5', k: [{ t: 'R', e: '3/4', end: '6/20', hi: 1 }, { t: 'B', e: '1/4', end: '2/20' }] }] }, { dx: 130, dy: 42, ew: 60 })}
  ${cap('The four endings add up to 20/20. Gold = at least one red.')}
  <p><b>Multiply along a branch.</b> 3/5 of the time the first is red. Then 2/4 <i>of that part</i> is red again. A part of a part: 3/5 × 2/4.</p>
  <p><b>Why the second fraction changes.</b> The bag remembers. One red is gone: 4 marbles left, 2 of them red. If you put it back, or flip a coin again, nothing changes and the fraction stays the same.</p>
  <p><b>Add across endings.</b> One of each color = RB or BR = 6/20 + 6/20 = 3/5.</p>
  <p><b>At least one red:</b> add the three gold endings, or take away the only other one: 1 − 2/20 = 9/10.</p>`,
  keep: 'Along a branch: multiply. Different endings: add. "At least one": 1 minus the "none" ending.',
  links: [['c5', '1 − none is counting the opposite'], ['c1', 'AND goes deeper, OR goes across']],
  recall: [['Why is it 3/5 × 2/4 and not 3/5 × 3/5?', 'The first red marble is out of the bag, so 2 reds are left among 4.'], ['When do you add probabilities?', 'When the event can happen through different, separate endings.']] },

p3: { u: 'CP', title: 'Random points: count tiny squares', from: ['p1', 'the same share, with area in place of cells'],
  body: () => { let b = ''; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) b += R(8 + j * 32, 8 + i * 32, 32, 32, i >= 4 && j < 3 ? GOLD : '#fff'); return `<p>A point lands anywhere on a square. You can't list the points, but you can cut the square into small equal tiles. Each tile is equally likely.</p>
  ${svg(208, 208, b, 'square cut into tiles')}
  <p>The gold part has 2 × 3 = 6 of the 36 tiles: 6/36 = 1/6. Cut the tiles smaller and smaller and the share stays the same. That share is <b>area ÷ area</b>.</p>
  <p><b>Why not side ÷ side?</b> Make a square twice as wide and it is also twice as tall: 4 times as many tiles. So half the side means only a <i>quarter</i> of the area.</p>
  <p><b>On a line,</b> the tiles are short pieces of length, so use length ÷ length. <b>Two random numbers</b> x and y? Let x go across and y go up: each pair is one point in a square, and you are back to area.</p>`; },
  keep: 'Too many points to count → compare areas. Half the side is a quarter of the area.',
  links: [['p1', 'area is the count of tiny equal cells']],
  recall: [['Why does area work as a count?', 'Equal tiles are equally likely, and area is how many tiles fit.'], ['A dart board has twice the width of its painted square. P(painted)?', 'Half the side → 1/2 × 1/2 = 1/4 of the area.']] },

n1: { u: 'NT', title: 'Prime fingerprint: what is a number built from?', from: null,
  body: () => `<p>Try to put dots into a rectangle:</p>
  ${svg(430, 104, Array.from({ length: 12 }, (_, i) => C(24 + (i % 4) * 24, 22 + Math.floor(i / 4) * 24, 8, GOLD, '#b07800')).join('') + T(60, 98, '12 = 3 × 4', { b: 1 }) + Array.from({ length: 13 }, (_, i) => C(152 + i * 21, 46, 8, '#cfe0ff')).join('') + T(278, 98, '13: only one long line → prime', { b: 1 }), 'rectangles and primes')}
  <p>If a number splits, split the pieces too, until nothing splits any more:</p>
  ${tree({ t: '84', k: [{ t: '2' }, { t: '42', k: [{ t: '2' }, { t: '21', k: [{ t: '3' }, { t: '7' }] }] }] }, { dx: 84, dy: 30, ew: 6 })}
  ${cap('84 = 2 × 2 × 3 × 7. Start with 7 × 12 instead and you end with the same primes.')}
  <p>That is the big fact of number theory: <b>every number has exactly one prime recipe</b>. It is the number's fingerprint, and almost every question about divisors can be read from it.</p>
  <p><b>Is 97 prime? Why you can stop early.</b> Factors come in pairs, like 4 × 9 = 36. In every pair, one is no bigger than the square root. So test 2, 3, 5, 7. The next prime is 11, and 11 × 11 = 121 is past 97. No small partner means no big partner: 97 is prime.</p>`,
  keep: 'Split until nothing splits. The primes at the ends are the fingerprint, and there is only one.',
  links: [['n2', 'reading divisors from the fingerprint'], ['n3', 'comparing two fingerprints'], ['m3', 'quick tests for the first splits']],
  recall: [['Why can you stop testing at the square root?', 'Every factor pair has one member at or below the square root.'], ['What is the fingerprint of 90?', '2 × 3 × 3 × 5.']] },

n2: { u: 'NT', title: 'All the divisors: a table of choices', from: ['n1', 'every divisor uses part of the fingerprint'],
  body: () => `<p>72 = 2 × 2 × 2 × 3 × 3. To build a divisor, choose <b>how many 2s</b> (0, 1, 2 or 3) and <b>how many 3s</b> (0, 1 or 2):</p>
  ${gridTable([['', 'no 2', 'one 2', 'two 2s', 'three 2s'], ['no 3', 1, 2, 4, 8], ['one 3', 3, 6, 12, 24], ['two 3s', 9, 18, 36, 72]], () => true, { w: 74 })}
  ${cap('4 columns × 3 rows = 12 divisors. None missing, none twice.')}
  <p><b>Why add 1 to each exponent?</b> With three 2s you have <i>four</i> choices, because "use none" counts too. <b>Why multiply?</b> You choose the 2s AND the 3s. It is the tree of choices from counting, drawn as a table!</p>
  <p>So with a big number you don't need the table: 72 = 2³ × 3² → (3 + 1) × (2 + 1) = 12.</p>
  <p><b>Backwards:</b> exactly 3 divisors? 3 = 2 + 1, so one prime with exponent 2: the square of a prime.</p>`,
  keep: 'Rows and columns: how many of each prime? "None" is a choice, so exponent + 1.',
  links: [['c1', 'AND multiplies'], ['n4', 'which numbers have an odd number of divisors']],
  recall: [['Where does the + 1 come from?', 'You may use zero of that prime.'], ['How many divisors does 2⁴ × 5 have?', '(4 + 1) × (1 + 1) = 10.']] },

n3: { u: 'NT', title: 'GCD and LCM: overlap two fingerprints', from: ['n1', 'put two fingerprints on top of each other'],
  body: () => `<p>24 = 2 × 2 × 2 × 3 and 36 = 2 × 2 × 3 × 3. Put the primes they <b>share</b> in the middle:</p>
  ${svg(420, 190, C(160, 95, 84, '#9bb8ef', BLUE, .45) + C(262, 95, 84, '#ffd166', '#b07800', .5) + T(80, 32, '24', { b: 1, c: BLUE }) + T(344, 32, '36', { b: 1, c: '#8a5a00' }) + T(118, 102, '2', { b: 1, s: 22 }) + T(211, 80, '2', { b: 1, s: 22 }) + T(198, 118, '2', { b: 1, s: 22 }) + T(226, 118, '3', { b: 1, s: 22 }) + T(306, 102, '3', { b: 1, s: 22 }), 'two fingerprints')}
  <p><b>GCD = the middle:</b> 2 × 2 × 3 = 12. A number that divides both may only use primes they both have.</p>
  <p><b>LCM = the whole picture:</b> 2 × (2 × 2 × 3) × 3 = 72. A multiple of both must contain everything 24 needs and everything 36 needs, but the shared part only once.</p>
  <p><b>Why GCD × LCM = 24 × 36.</b> Multiplying the numbers uses the middle twice. So does (middle) × (whole picture).</p>
  <p><b>Which one does a story want?</b> Cutting things into the largest equal groups makes numbers <i>smaller</i>: GCD. Waiting until two things happen together again makes numbers <i>bigger</i>: LCM.</p>`,
  keep: 'Middle = GCD. Everything, with the middle once = LCM.',
  links: [['c5', 'the same picture as A + B − both'], ['m2', 'numbers that leave the same remainder are LCM apart']],
  recall: [['Two buses leave together. When next? GCD or LCM?', 'LCM: the first time that is a multiple of both.'], ['Why is the shared part used only once in the LCM?', 'One copy already serves both numbers.']] },

n4: { u: 'NT', title: 'Squares and cubes: can you make equal teams?', from: ['n1', 'sorting the primes of a fingerprint into teams'],
  body: () => { const tm = (x, y, a, f) => a.map((t, i) => R(x + i * 40, y, 34, 34, f) + T(x + 17 + i * 40, y + 23, t, { b: 1, s: 18 })).join(''); return `<p>36 = 2 × 2 × 3 × 3. Deal the primes into <b>two equal teams</b>:</p>
  ${svg(420, 106, tm(20, 14, [2, 3], GOLD) + tm(20, 58, [2, 3], GOLD) + T(150, 60, '6 × 6 ✓', { b: 1 }) + tm(230, 14, [2, 3, 5], GOLD) + tm(230, 58, [2, '?', '?'], '#fde2e2') + T(384, 60, '60 ✗', { b: 1 }), 'equal teams')}
  <p>Two equal teams means the number is a team times itself: a <b>perfect square</b>. That works only when every prime comes in pairs, so <b>every exponent is even</b>.</p>
  <p>60 = 2 × 2 × 3 × 5 can't do it: 3 and 5 have no partners. Give them partners, multiply by 3 × 5 = 15, and you get 900 = 30 × 30. That is the <i>smallest</i> fix, because you add only what is missing.</p>
  <p><b>Cubes</b> need three equal teams, so every exponent is a multiple of 3.</p>
  <p><b>A surprise:</b> divisors come in pairs (2 × 18, 3 × 12, 4 × 9 for 36), but 6 pairs with itself. That is why only squares have an <i>odd</i> number of divisors.</p>`; },
  keep: 'Square = two equal teams of primes. Cube = three equal teams.',
  links: [['n2', 'counting divisors'], ['n1', 'the fingerprint you are sorting']],
  recall: [['What do you multiply 2³ × 7 by to get a square?', '2 × 7 = 14, so both exponents become even.'], ['Why do squares have an odd number of divisors?', 'One divisor is its own partner.']] },

m1: { u: 'NT', title: 'Remainders: numbers walking around a clock', from: null,
  body: () => `<p>Factors ask what a number is built from. Remainders ask the other big question: <b>what is left over?</b> Walk around a clock with 7 spots:</p>
  ${clock(['0', '1', '2', '3', '4', '5', '6'], [3], '17 stops at 3')}
  <p>17 steps: two full laps use 14, then 3 more. So 17 = 7 × 2 + <b>3</b>. The laps don't matter. Only the stopping place does. And landing on <b>0</b> means "divisible".</p>
  <p><b>Why you may add and multiply remainders.</b> 17 stops at 3 and 12 stops at 5. Walk 17 and then 12: that is laps, and 3 + 5 = 8 extra steps. Eight is one more lap and 1. Check: 29 = 28 + 1 ✓. Full laps never change where you stop, so throw them away <i>before</i> you calculate. It works for 17 × 12 too: 3 × 5 = 15, which stops at 1.</p>
  <p>That is the power of this idea: huge numbers become tiny ones.</p>`,
  keep: 'Throw away full laps. The remainder is where you stop.',
  links: [['m2', 'stopping at the same place on two clocks'], ['m5', 'patterns and powers walk in circles too'], ['m3', 'divisibility rules are remainders in disguise'], ['m6', 'even and odd: a clock with 2 spots']],
  recall: [['Today is Monday. What day is it in 30 days?', '30 = 4 weeks + 2, so 2 days later: Wednesday.'], ['Why can you replace 17 by 3 on a 7-clock?', 'They differ by full laps, which bring you back to the same spot.']] },

m2: { u: 'NT', title: 'Two remainders at once: shift the multiples', from: ['m1', 'two clocks running together'],
  body: () => { let b = ''; const X = n => 22 + n * 15.4; [[1, 5, 9, 13, 17, 21, 25], [1, 7, 13, 19, 25]].forEach((a, r) => { b += Ln(16, 34 + r * 44, 418, 34 + r * 44); a.forEach(n => { b += C(X(n), 34 + r * 44, 13, n % 12 === 1 ? GOLD : '#fff') + T(X(n), 39 + r * 44, n, { s: 12, b: 1 }); }); });
  return `<p>Which numbers leave remainder 1 when divided by 4 <b>and</b> when divided by 6?</p>
  ${svg(430, 112, b + T(6, 14, '÷ 4 leaves 1', { a: 'start', s: 12, c: BLUE }) + T(6, 106, '÷ 6 leaves 1', { a: 'start', s: 12, c: BLUE }), 'two number lines')}
  ${cap('They meet at 1, 13, 25, …: steps of 12, the LCM of 4 and 6.')}
  <p><b>Why LCM + 1.</b> Take the extra 1 away. What is left divides by 4 and by 6, so it is a common multiple: 0, 12, 24, … Put the 1 back: 1, 13, 25.</p>
  <p><b>"One short" is the same move the other way.</b> Remainder 3 when divided by 4, remainder 5 when divided by 6. Different remainders, but each is <i>one short</i> of a full lap. Add 1 and the number divides by both: N + 1 = 12, 24, … so N = 11, 23, …</p>
  <p>So don't search for the strange number. <b>Shift it to a common multiple,</b> work there, then shift back.</p>`; },
  keep: 'Same remainder: take it off, use the LCM, put it back. One short: add 1 first.',
  links: [['n3', 'finding the LCM'], ['c6', 'counting how many such numbers are in a range']],
  recall: [['A number leaves 2 when divided by 5 and by 7. What are the first two after 2?', '35 + 2 = 37 and 70 + 2 = 72.'], ['Remainders 4 (÷ 5) and 6 (÷ 7): what is the trick?', 'Both are one short, so N + 1 is a multiple of 35: N = 34.']] },

m3: { u: 'NT', title: 'Why the divisibility rules work', from: ['m1', 'the rules are quick ways to find a remainder'],
  body: () => `<p>You never have to memorize these as magic. Break the number into hundreds, tens and ones: 234 = 2 × 100 + 3 × 10 + 4.</p>
  ${svg(430, 104, R(10, 12, 92, 36, '#dfe9ff') + T(56, 35, '2 × 99', { b: 1 }) + R(104, 12, 40, 36, GOLD) + T(124, 35, '2', { b: 1 }) + R(166, 12, 92, 36, '#dfe9ff') + T(212, 35, '3 × 9', { b: 1 }) + R(260, 12, 40, 36, GOLD) + T(280, 35, '3', { b: 1 }) + R(322, 12, 40, 36, GOLD) + T(342, 35, '4', { b: 1 }) + T(215, 74, 'blue parts always divide by 9 (and by 3)', { c: BLUE }) + T(215, 96, 'gold parts are what is left: 2 + 3 + 4 = 9 ✓', { b: 1 }), 'splitting 234')}
  <p><b>3 and 9: add the digits.</b> 100 = 99 + 1 and 10 = 9 + 1. Each hundred and each ten leaves just 1. So the digit sum has the same remainder as the number.</p>
  <p><b>2, 4, 5, 8: look at the end.</b> 10 divides by 2 and 5, 100 divides by 4, 1000 divides by 8. So everything in front takes care of itself, and only the last 1, 2 or 3 digits matter.</p>
  <p><b>11: add and subtract in turns.</b> 100 = 99 + 1, but 10 = 11 − 1. The digits count as + − + −. For 473: 4 − 7 + 3 = 0, so 473 divides by 11.</p>
  <p><b>6, 12, 15: combine.</b> 12 needs 3 and 4. Not 2 and 6: they share a prime, so they would check one 2 twice. 18 passes 2 and 6 but isn't a multiple of 12. Use parts whose fingerprints don't overlap.</p>`,
  keep: 'Ask what 10, 100 and 1000 leave behind. The rule follows by itself.',
  links: [['m4', 'splitting a number into its places'], ['n1', 'why 12 = 3 × 4 and not 2 × 6 here']],
  recall: [['Why does the digit sum work for 9?', '10, 100, 1000 each leave 1, so each digit counts just once.'], ['Which two tests check 15?', '3 and 5.']] },

m4: { u: 'NT', title: 'Digits: what a number really says', from: ['m3', 'the same splitting, used for puzzles'],
  body: () => { let b = ''; for (let i = 0; i < 6; i++) b += R(12 + i * 22, 14, 16, 100, '#9bb8ef', BLUE); for (let i = 0; i < 3; i++) b += R(170, 14 + i * 24, 16, 16, GOLD, '#b07800');
  return `<p>63 is not "6 and 3". It is 6 tens and 3 ones: 10 × 6 + 3.</p>
  ${svg(360, 140, b + T(76, 134, '6 tens', { b: 1 }) + T(180, 134, '3 ones', { b: 1 }) + T(284, 66, '63 = 10 × 6 + 3', { b: 1 }), 'tens and ones')}
  <p>Write any two-digit number as 10t + u and puzzles turn into small equations.</p>
  <p><b>Swap the digits.</b> 63 − 36 = 27. Why a multiple of 9? The 6 went from tens to ones and lost 9 × 6. The 3 went up and gained 9 × 3. The change is 9 × (6 − 3). So it is 9 times the difference of the digits, for <i>every</i> two-digit number.</p>
  <p><b>Biggest number?</b> The front place is worth the most, so put the biggest digit there first.</p>
  <p><b>The digits multiply to 40?</b> Use the fingerprint: 40 = 2 × 2 × 2 × 5. Group the primes into digits: 5 and 8, for example. Each digit must stay at 9 or below, and 1s are free.</p>`; },
  keep: 'A two-digit number is 10t + u. The places give the digits their value.',
  links: [['n1', 'splitting a digit product'], ['m3', 'what each place leaves behind']],
  recall: [['By how much does 82 change when you swap its digits?', '9 × (8 − 2) = 54: 82 − 28.'], ['How do you write "the number is 5 times its digit sum"?', '10t + u = 5 × (t + u).']] },

m5: { u: 'NT', title: 'Patterns and last digits: going in circles', from: ['m1', 'any repeating pattern is a clock'],
  body: () => `<p>Multiply by 3 again and again and look only at the last digit: 3, 9, 27, 81, 243, …</p>
  ${clock(['1', '3', '9', '7'], [2], '3¹⁰ stops at 9')}
  ${cap('Start on 1 and take one step for each 3 you multiply.')}
  <p><b>Why it must repeat.</b> The next last digit depends only on the last digit now. There are just 10 digits, so sooner or later one comes back. From then on everything repeats.</p>
  <p><b>How far around?</b> The circle has 4 spots, so throw away full laps: 10 = 4 × 2 + 2. Two steps from 1: the last digit of 3¹⁰ is 9.</p>
  <p><b>Remainder 0 means a full lap,</b> so you are back at the starting spot, which is the <i>last</i> one in the list 3, 9, 7, <b>1</b>.</p>
  <p><b>Beads, letters, weekdays:</b> the same thing. In A B C D A B C D …, the 30th letter: 30 = 4 × 7 + 2 → the 2nd letter, B.</p>`,
  keep: 'Find the length of the circle, drop the full laps, count the steps that are left.',
  links: [['m1', 'the same clock'], ['m6', 'the shortest circle: 2 spots']],
  recall: [['Why must last digits of powers repeat?', 'Each depends only on the one before, and there are only 10 digits.'], ['In a pattern of length 5, which spot is the 35th?', '35 leaves 0, so it is the last spot, number 5.']] },

m6: { u: 'NT', title: 'Even and odd: who has no partner?', from: ['m1', 'a clock with only 2 spots'],
  body: () => { const dots = (x, n) => Array.from({ length: n }, (_, i) => C(x + Math.floor(i / 2) * 26, 28 + (i % 2) * 26, 9, i === n - 1 && n % 2 ? GOLD : '#cfe0ff', i === n - 1 && n % 2 ? '#b07800' : BLUE)).join('');
  return `<p>Put dots in pairs. Even numbers pair up perfectly. Odd numbers have one dot alone.</p>
  ${svg(420, 96, dots(24, 7) + T(66, 88, '7', { b: 1 }) + T(140, 46, '+', { s: 22 }) + dots(172, 5) + T(200, 88, '5', { b: 1 }) + T(262, 46, '=', { s: 22 }) + T(340, 40, 'the two single dots', { s: 14 }) + T(340, 60, 'pair up → even', { b: 1, s: 14 }), 'odd plus odd')}
  <p><b>Sums.</b> Only the single dots matter. Odd + odd: two singles make a pair, even. So a sum is odd exactly when it has an <b>odd number of odd numbers</b>.</p>
  <p><b>Products.</b> If any factor is even, everything comes in pairs. So a product is odd only when <b>every</b> factor is odd. (That is why "even product" is easiest by the opposite: not all odd.)</p>
  <p><b>Primes.</b> All primes are odd, except 2. So if two primes add up to an <i>odd</i> number, one of them must be 2. A question that looks like a long search is suddenly one subtraction.</p>`; },
  keep: 'Count the single dots. One even factor makes the whole product even. 2 is the only even prime.',
  links: [['m1', 'remainder 0 or 1'], ['c5', 'even product = all − all odd']],
  recall: [['Is the sum of 7 odd numbers even or odd?', 'Odd: 7 singles, one stays alone.'], ['Two primes add to 63. Which ones?', 'One must be 2, so 2 and 61.']] }
};
const ORDER = { CP: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'p1', 'p2', 'p3'], NT: ['n1', 'n2', 'n3', 'n4', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6'] };
const UNIT = { CP: { name: '🎲 Counting & Probability', root: 'Everything here grows from one picture: <b>the tree of choices</b>.' }, NT: { name: '🔢 Number Theory', root: 'Everything here answers one of two questions: <b>what is it built from?</b> or <b>what is left over?</b>' } };

const VIDEOS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'n1', 'n2', 'n3', 'n4', 'p1', 'p2', 'p3'];   // ideas with a narrated lesson: videos/<id>.js, shown by watch.html

// which idea each lesson card uses (index = card number in the set)
const MAP = {
  '2026-11-30-nt-intro': ['n1', 'm1', 'm3', 'n1', 'n1', 'n1', 'n1', 'm6', 'n1'],
  '2026-12-01-primes': ['n1', 'n1', 'n1', 'n1', 'n1', 'm3', 'm3', 'm3', 'm3'],
  '2026-12-02-fixit': ['n1', 'n1', 'n1', 'm3', 'm3'],
  '2026-12-02-divisors': ['n1', 'n2', 'n4', 'n2', 'n3', 'n3', 'n3'],
  '2026-12-03-remainders': ['m1', 'm1', 'm5', 'm1', 'm5', 'm2', 'c6'],
  '2026-12-04-units': ['m5', 'm5', 'm5', 'm5', 'm5', 'm5', 'm5'],
  '2026-12-11-probability': ['p1', 'p1', 'p1', 'p2', 'p2', 'p2', 'p3'],
  '2026-12-22-cp-counting': ['c1', 'c1', 'c1', 'c1', 'c2', 'c6'],
  '2026-12-23-cp-arrangements': ['c2', 'c2', 'c2', 'c2', 'c4', 'c4', 'c3'],
  '2026-12-24-cp-choosing': ['c3', 'c3', 'c3', 'c3', 'c1', 'c5', 'c7'],
  '2026-12-26-cp-casework': ['c5', 'c5', 'c5', 'c5', 'c5', 'c5'],
  '2026-12-30-review-1': ['p1', 'n1', 'p2', 'n1', 'p2', 'n2'],
  '2026-12-31-review-2': ['p2', 'm3', 'p3', 'm3', 'p1', 'm4'],
  '2027-01-02-review-3': ['c1', 'n3', 'c2', 'n3', 'c6', 'n4'],
  '2027-01-03-review-4': ['c2', 'm1', 'c4', 'm2', 'c3', 'm2'],
  '2027-01-04-review-5': ['c3', 'm5', 'c5', 'm5', 'c7', 'm6'],
  '2027-01-05-review-6': ['c5', 'm2', 'c5', 'm4', 'c5', 'n1']
};
// problems without a card (real rounds, tests after finishing, older sets): by skill
const SKILL = { 'CP.mult': 'c1', 'CP.perm': 'c2', 'CP.comb': 'c3', 'CP.case': 'c5', 'CP.prob': 'p1', 'NT.primes': 'n1', 'NT.divisors': 'n2', 'NT.divrules': 'm3', 'NT.remainders': 'm1', 'NT.units': 'm5', 'NT.digits': 'm4', 'NT.parity': 'm6' };

const link = (id, inPage) => `<a href="${inPage ? '' : 'ideas.html'}#${id}" ${inPage ? '' : 'target="_blank" rel="noopener"'}>${D[id].title}</a>`;
// opt.page: links stay on ideas.html · opt.print: PDF (recall answers are printed at the end of the lesson)
const video = id => VIDEOS.includes(id) ? `<p class="watchp"><a class="btn primary" href="watch.html?idea=${id}" target="_blank" rel="noopener">▶ Watch the teacher explain: ${D[id].title}</a></p>` : '';
function html(id, opt = {}) {
  const d = D[id]; if (!d) return '';
  const watch = opt.print || opt.noVideo ? '' : video(id);
  return `<div class="deep">${watch}
    ${d.from ? `<p class="grow">🌱 <b>Grows from:</b> ${link(d.from[0], opt.page)}, ${d.from[1]}.</p>` : `<p class="grow">🌱 <b>A root idea.</b> ${UNIT[d.u].root}</p>`}
    ${d.body()}
    <div class="keep">📌 <b>Keep this picture:</b> ${d.keep}</div>
    <div class="recallbox"><b>🧠 From memory</b> (say your answer first${opt.print ? '' : ', then tap to check'}):
      ${d.recall.map(([q, a]) => opt.print ? `<p>${q}<br><span class="small"><b>Answer:</b> ${a}</span></p>` : `<details class="recall"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
    <p class="small">🔗 <b>Connects to:</b> ${d.links.map(([k, why]) => `${link(k, opt.page)} (${why})`).join(' · ')}</p></div>`;
}
window.BIGIDEAS = { video, hasVideo: k => VIDEOS.includes(k), D, ORDER, UNIT, MAP, SKILL, html, forCard: (set, k) => (MAP[set] || [])[k] || null, forSkill: s => SKILL[s] || null };
})();
