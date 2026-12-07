// Sunday real test: Sun Dec 13, 2026. The real 2018 AMC 8 under test conditions (40 min, no hints, no feedback until the end),
// then the instant test report (engine.js testReport): score, by topic, by part, time use, and what to do next.
// Problems are NOT copied here; the quest shows a cropped window onto live.poshenloh.com (used there with MAA permission).
//
// ▶ ANSWER KEY: live.poshenloh.com/past-contests/amc8/2018/answers, matched against the "Answer:" line on each of the 25 problem
//   pages (checked 2026-12-06), and #2, #23, #25 spot-checked by hand.
const MOCK_2018_KEY = 'ADDCECBCBCCBADDCAECAEBDCE';
// ▶ Topic tags (skill codes from skills.js) from the concepts listed on each Po-Shen Loh problem page.
const MOCK_2018_SKILLS = ['AR.ratio','AR.compute','NT.divrules','GEO.area','AR.compute','AR.rates','NT.remainders','ALG.stats','GEO.area','ALG.stats',
  'CP.prob','AR.ratio','ALG.stats','NT.digits','GEO.circles','CP.perm','AR.rates','NT.divisors','CP.mult','GEO.area',
  'NT.remainders','GEO.area','CP.prob','GEO.3d','CP.mult'];
// ▶ Difficulty ratings from the same pages (about 400 = very easy, 1000 = middle, 1500+ = hard). Used by the test report.
const MOCK_2018_RATING = [370,660,1070,770,870,900,960,960,1100,900,1210,1140,1250,1140,1070,1100,1210,1170,1310,1340,1490,1770,1650,1910,1280];

(function () {
const year = 2018, base = `https://artofproblemsolving.com/wiki/index.php/${year}_AMC_8_Problems`;
const key = MOCK_2018_KEY.toUpperCase().replace(/[^A-E]/g, '');
const Q = Array.from({ length: 25 }, (_, i) => ({
  t: MOCK_2018_SKILLS[i].split('.')[0], skill: MOCK_2018_SKILLS[i], pr: year + '-' + (i + 1), rating: MOCK_2018_RATING[i],
  real: { label: `${year} AMC 8 Problem ${i + 1}`, url: `${base}#Problem_${i + 1}`, sol: `${base}/Problem_${i + 1}` },
  q: '', c: ['', '', '', '', ''],
  a: 'ABCDE'.indexOf(key[i])
}));

registerSet({
  id: '2026-12-13-mock-2018', kind: 'mock', mode: 'test', limitMin: 40, color: '#8a5a00',
  titleText: 'Real Test: 2018 AMC 8', title: '🎖️ Real Test Day: 2018 AMC 8',
  limitNote: 'That\'s the real AMC 8 time limit.',
  intro: `<p class="big">Sunday is <b>real test day</b>: the 2018 AMC 8, under real test conditions. Last time you scored <b>16 / 25</b> on the 2019 test. Let's beat it! 📈</p>
  <ul class="big">
    <li>⏱ <b>40 minutes</b>, no calculator, scratch paper ready. Each problem is shown right on the page.</li>
    <li>Tap your answer for each question. You can change it until you tap 🏁 <b>Finish the test</b>. No hints or feedback during the test, just like the real thing.</li>
    <li>💡 <b>No penalty for wrong answers</b>, so fill in EVERY question. Last time 3 were left blank: that's free points lost!</li>
    <li>Pace plan: #1–10 in about 10 min, #11–20 in about 15 min, then #21–25. Stuck for 2 minutes? Pick your best guess, skip, and come back.</li>
  </ul>
  <p>The moment you finish you get your <b>test report</b>: your score, which ones you missed and why, how you used your time, and what to practice next.</p>`,
  topics: { NT: 'Number Theory', CP: 'Counting & Probability', GEO: 'Geometry', AR: 'Arithmetic & Word Problems', ALG: 'Algebra, Patterns & Logic' },
  questions: Q
});
})();
