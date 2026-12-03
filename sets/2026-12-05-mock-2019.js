// Saturday mock: Sat Dec 5, 2026. The real 2019 AMC 8, taken under test conditions (40 min, no hints, no feedback until the end).
// Problems are NOT copied here (they are copyrighted); each question links to the AoPS Wiki page.
//
// ▶ ANSWER KEY: identical on two independent sources, checked 2026-11-29:
//   live.poshenloh.com/past-contests/amc8/2019/answers and areteem.org/blog/2019-amc-8-answer-key-released/
const MOCK_2019_KEY = 'DEEDBCAEBBDAACBDBCCDEEBBC';
// ▶ Topic tags (skill codes from skills.js), based on the per-problem concepts listed by Areteem.
const MOCK_2019_SKILLS = ['AR.compute','GEO.area','AR.percent','GEO.pyth','AR.rates','CP.prob','ALG.stats','AR.percent','GEO.3d','ALG.stats',
  'CP.case','GEO.3d','NT.digits','NT.remainders','CP.case','AR.rates','ALG.patterns','CP.prob','ALG.logic','ALG.equations',
  'GEO.coord','AR.percent','NT.remainders','GEO.area','CP.comb'];

(function () {
const year = 2019, base = `https://artofproblemsolving.com/wiki/index.php/${year}_AMC_8_Problems`;
const key = (MOCK_2019_KEY || '').toUpperCase().replace(/[^A-E]/g, '');
const Q = Array.from({ length: 25 }, (_, i) => ({
  t: (MOCK_2019_SKILLS[i] || 'MIX').split('.')[0], skill: MOCK_2019_SKILLS[i] || '', pr: year + '-' + (i + 1),
  real: { label: `${year} AMC 8 Problem ${i + 1}`, url: `${base}#Problem_${i + 1}`, sol: `${base}/Problem_${i + 1}` },   // url = problem only (no solutions on screen)
  q: '', c: ['', '', '', '', ''],
  a: key.length === 25 ? 'ABCDE'.indexOf(key[i]) : null
}));

registerSet({
  id: '2026-12-05-mock-2019', kind: 'mock', mode: 'test', limitMin: 40, color: '#8a5a00',
  titleText: 'Real Test: 2019 AMC 8', title: '🎖️ Real Test Day: 2019 AMC 8',
  limitNote: 'That\'s the real AMC 8 time limit.',
  intro: `<p class="big">Today is a <b>real AMC 8</b> from 2019, under real test conditions. This is how we measure your progress! 📈</p>
  <ul class="big">
    <li>⏱ <b>40 minutes</b>, no calculator, scratch paper ready.</li>
    <li>Easiest way: open the <a href="${base}" target="_blank" rel="noopener">whole 2019 test ↗</a> in another tab (scroll past the solutions!) or print it. Each question here also links to its problem.</li>
    <li>Tap your answer for each question. You can change it until you tap 🏁 <b>Finish the test</b>. There are no hints or feedback during the test, just like the real thing.</li>
    <li>💡 <b>No penalty for wrong answers on the AMC 8</b>, so fill in EVERY question before time runs out.</li>
    <li>Strategy: #1–10 in about 10 min, #11–20 in about 15 min, then #21–25. Stuck for 2 minutes? Guess, skip, come back.</li>
  </ul>
  <p>After you finish you'll see which ones you got right. Then you can retry the misses for practice and read the solutions.</p>`,
  topics: { NT: 'Number Theory', CP: 'Counting & Probability', GEO: 'Geometry', AR: 'Arithmetic & Word Problems', ALG: 'Algebra, Patterns & Logic', MIX: 'Mixed' },
  reportNote: key.length === 25 ? '' : '<p class="small">⚠️ The answer key is not filled in yet, so his answers were recorded but not graded. Paste the 25 answer letters into MOCK_2019_KEY in sets/2026-12-05-mock-2019.js (or send them to Claude) to grade.</p>',
  questions: Q
});
})();
