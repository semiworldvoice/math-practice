// engine.js: interactive problem-set player (v2: game layer, topic map, anti-guessing, real-test mode).
// play.html?set=<id> loads sets/<id>.js, which calls registerSet({...}).
//
// Question fields: t (report topic key), skill ('NT.units'…), q (HTML), c (5 choices), a (0–4, or null if unknown),
//   h ([hint1, hint2], optional), steps ([...], optional), real ({label, url}, optional: links to the real problem).
// Set fields: id, kind ('practice'|'amc8'|'amc10'|'mock'), mode ('learn' default | 'test'), limitMin, color,
//   titleText, title, intro (start screen), lesson (HTML, re-openable from the 📘 button), topics {key:name}, questions.
(function () {
  const LET = ['A', 'B', 'C', 'D', 'E'];
  const $ = id => document.getElementById(id);
  const setId = new URLSearchParams(location.search).get('set') || '';
  let SET, Q, KEY, LIMIT, S, P, msg = '', paused = false, TEST = false;
  const stepShown = {};
  let nudged = {};
  // 📘 two-group design (preview, 2026-12-03): sets with practice2 (problems that carry a "teach" lesson box).
  // Lesson done → group A only (the regular problems; practice2 = optional bonus). Lesson skipped → practice2 first, then group A.
  // On only with ?groups=1 (or set.groups === true once the parent decides to switch). Preview runs keep their own saved state.
  let GROUPS = false, BONUS = false, GA = null, GB = null;
  // 🏆 daily quests (dated practice sets) end with REAL_N real past AMC 8 problems on the day's skills (parent, 2026-12-03:
  // "16 problems and 5 AMC problems"). Picks are saved in S.realPicks; a bank real problem is marked by its pace goal (p.goal).
  let BASEQ = null, REALADD = false;

  function fail(text) {
    document.querySelector('.wrap').innerHTML =
      `<div class="card"><h2>${/^(🔒|🎉)/u.test(text) ? '' : '😕 '}${text}</h2><p><a href="index.html">← Back to all quests</a></p></div>`;
  }
  window.registerSet = function (set) { SET = set; TEST = set.mode === 'test'; loadWarmup(init); };

  if (!/^[a-z0-9-]+$/.test(setId)) { fail('No problem set was chosen.'); return; }
  const loadScript = (id, onerror) => {
    const tag = document.createElement('script');
    tag.src = 'sets/' + id + '.js?v=' + (window.SITE_VERSION || '1');
    tag.onerror = onerror; document.head.appendChild(tag); return tag;
  };
  if (setId === 'review') buildReview();
  else if (setId === 'real') buildReal();
  else loadScript(setId, () => fail('That problem set was not found.'));

  // ---------------------------------------------------------------- 🏆 Real AMC round: 5 real past AMC 8 problems on chosen skills
  // play.html?set=real&from=<set id> (skills of that quest) or ?set=real&skills=NT.primes,NT.divrules.
  // Picks adapt to his level per skill (P.real.lvl); problems he missed come back after 3 days (P.real.seen).
  const REAL_N = 5;                 // a separate real round
  const REAL_DAILY = 8;             // real problems at the end of each daily quest (parent, 2026-12-06: "8 AMC problems… total 16"); set.realN overrides
  const REAL_START = 10;            // starting level (≈ problem #) for a skill with no real-problem history: he scored 16/25 on the 2019 AMC 8
  const REAL_STRETCH = 2;           // daily picks aim this many problem numbers above his level ("make the problems more challenging")
  const realInfo = pr => {
    const [y, n] = pr.split('-').map(Number), name = y < 1999 ? 'AJHSME' : 'AMC_8';
    const wiki = `https://artofproblemsolving.com/wiki/index.php/${y}_${name}_Problems`;
    return { y, n, d: Math.max(1, n - (y < 1999 ? 3 : 0)),                     // difficulty ≈ problem number (the old AJHSME ran easier)
      label: `${y} ${y < 1999 ? 'AJHSME (old AMC 8)' : 'AMC 8'} Problem ${n}`, url: `${wiki}#Problem_${n}`, sol: `${wiki}/Problem_${n}`,
      hints: `https://live.poshenloh.com/past-contests/amc8/${y}/problem/${n}` };
  };
  function buildReal() {
    const qs = new URLSearchParams(location.search), from = qs.get('from');
    const want = (qs.get('skills') || '').split(',').filter(s => /^[A-Z]+\.[a-z0-9]+$/.test(s));
    const tag = document.createElement('script'); tag.src = 'sets/realbank.js?v=' + (window.SITE_VERSION || '1');
    tag.onerror = () => fail('The real-problem bank could not be loaded.');
    tag.onload = () => {
      const B = window.REAL_BANK, inBank = s => B.skills[s] && B.skills[s].length;
      if (from && /^[a-z0-9-]+$/.test(from)) {
        window.registerSet = s => {
          let sk = [...new Set(s.questions.map(q => q.skill).filter(inBank))];
          if (!sk.length) { const tops = new Set(s.questions.map(q => (q.skill || '').split('.')[0])); sk = Object.keys(B.skills).filter(k => tops.has(k.split('.')[0])); }
          makeRound(B, sk.length ? sk : Object.keys(B.skills).filter(k => k.startsWith('NT.')), s.titleText);
        };
        loadScript(from, () => makeRound(B, want.filter(inBank), ''));
      } else makeRound(B, want.filter(inBank), '');
    };
    document.head.appendChild(tag);
  }
  function makeRound(B, skills, fromTitle) {
    if (!skills.length) { fail('Pick a topic for the real AMC round on the home page.'); return; }
    const prof = AMC.getProfile(), today = AMC.today();
    const R = prof.real = Object.assign({ n: 0, seen: {}, lvl: {}, cur: null }, prof.real || {});
    const sameSkills = R.cur && R.cur.skills.join() === skills.join();
    const curSt = R.cur ? AMC.load(R.cur.id) : null;
    if (!(sameSkills && !(curSt && curSt.finished))) {
      const picks = pickReal(B, skills, R, REAL_N, [], 0);
      if (!picks.length) { fail('🎉 You have solved every real AMC problem we have on this topic! Pick another topic on the home page.'); return; }
      R.n++; R.cur = { id: 'real-' + R.n, skills, picks, from: fromTitle || '' };
      AMC.saveProfile(prof);
    }
    const names = skills.map(s => (skillInfo(s) || { name: s }).name);
    const topics = {}; skills.forEach(s => { const t = s.split('.')[0]; topics[t] = (window.SKILLS[t] || { name: t }).name; });
    const questions = R.cur.picks.map(x => realQuestionFor(B, x, R));
    SET = { id: R.cur.id, kind: 'practice', realRound: true, skills, limitMin: 40, color: '#b07800',
      titleText: 'Real AMC round: ' + names.join(' + '), title: '🏆 Real AMC Round: ' + names.join(' + '),
      intro: `<p class="big">These are <b>real problems from past AMC 8 contests</b>${R.cur.from ? `, on the same skills as <b>${R.cur.from}</b>` : ''}. This is what the real test feels like! 🏆</p>
        <ul class="big"><li>Each problem opens in a new tab. Solve it on paper, then come back and tap the letter of your answer.</li>
        <li>Stuck? 💡 Hint 1 = the key idea, Hint 2 = a small hint from a real coach. After that, read a full solution.</li>
        <li>Problems are picked for <b>your</b> level: get them right and the next round gets harder. A miss comes back in a few days for another try.</li>
        <li>⏱ A timer shows your time on each problem next to the <b>trained AMC pace</b>: about 1 minute for problems #1–10, 1:40 for #11–20 and 2½ minutes for #21–25. That's how all 25 fit in 40 minutes. Right now <b>careful beats fast</b>: speed grows with training!</li></ul>`,
      topics, questions };
    init();
  }
  // up to 2 earlier misses that are due again, then fresh problems closest to his level (avoid = problems to leave out)
  function pickReal(B, skills, R, n, avoid, stretch) {
    const today = AMC.today(), skip = new Set(avoid || []);
    const pool = []; skills.forEach(s => (B.skills[s] || []).forEach(pr => { if (!skip.has(pr) && !pool.some(x => x.pr === pr)) pool.push({ pr, skill: s }); }));
    const target = skills.reduce((a, s) => a + (R.lvl[s] || REAL_START), 0) / skills.length + (stretch || 0);
    const seen = pr => R.seen[pr];
    const retry = pool.filter(x => seen(x.pr) && seen(x.pr).best !== 'solo' && seen(x.pr).tries < 3 && AMC.addDays(seen(x.pr).day, 3) <= today)
      .sort((a, b) => seen(a.pr).day.localeCompare(seen(b.pr).day)).slice(0, 2);
    const unseen = pool.filter(x => !seen(x.pr)).sort((a, b) => Math.abs(realInfo(a.pr).d - target) - Math.abs(realInfo(b.pr).d - target) || realInfo(a.pr).d - realInfo(b.pr).d);
    let picks = retry.concat(unseen.slice(0, n - retry.length));
    if (picks.length < n) picks = picks.concat(pool.filter(x => seen(x.pr) && seen(x.pr).best !== 'solo' && !picks.includes(x)).slice(0, n - picks.length));
    return picks.sort((a, b) => realInfo(a.pr).d - realInfo(b.pr).d);
  }
  function realQuestionFor(B, x, R) {
      const ri = realInfo(x.pr), si = skillInfo(x.skill), back = (R.seen || {})[x.pr];
      return { t: x.skill.split('.')[0], skill: x.skill, pr: x.pr, goal: AMC.paceGoal(ri.d),   // pr = 'year-number'; goal = trained pace (s)
        real: { label: ri.label, url: ri.url, sol: ri.sol },
        q: `<div class="small">🗺 Skill: <b>${si ? si.name : x.skill}</b> · difficulty ${'●'.repeat(Math.min(5, Math.ceil(ri.d / 5)))}${'○'.repeat(5 - Math.min(5, Math.ceil(ri.d / 5)))}${back ? ' · 🔁 back for another try' : ''}</div>`,
        c: ['', '', '', '', ''], a: 'ABCDE'.indexOf(B.keys[ri.y][ri.n - 1]),
        h: [`🔑 <b>Which tool fits?</b> ${si ? si.idea : ''} Write down what the problem asks, then try the tool on paper.`,
            `Open the <a href="${ri.hints}" target="_blank" rel="noopener">hints page ↗</a> and read <b>only the "Small hint"</b> (the answer is further down, so don't scroll!). Then try again here.`] };
  }
  // after a real round: remember each problem's best result and move his level per skill
  function updateReal() {
    const R = P.real = Object.assign({ n: 0, seen: {}, lvl: {}, cur: null }, P.real || {}), today = AMC.today();
    const rank = { solo: 3, second: 2, hint: 2, shown: 1 };
    const sk = [...new Set(Q.filter((p, i) => p.goal && S.q[i].seen).map(p => p.skill))];
    const avgLvl = () => sk.length ? Math.round(10 * sk.reduce((a, s) => a + (R.lvl[s] || REAL_START), 0) / sk.length) / 10 : null;
    const before = avgLvl();
    Q.forEach((p, i) => {
      if (!p.goal || !S.q[i].seen) return;                // only real bank problems he actually opened
      const st = status(i), old = R.seen[p.pr] || { tries: 0, best: '' };
      const best = (rank[st] || 0) > (rank[old.best] || 0) ? st : old.best;
      R.seen[p.pr] = { day: today, tries: old.tries + 1, best, last: st };
      const d = st === 'solo' ? 0.8 : (st === 'second' || st === 'hint') ? 0.2 : -0.8;   // a perfect round of 5 ≈ +4 problem numbers
      R.lvl[p.skill] = Math.max(2, Math.min(25, (R.lvl[p.skill] || REAL_START) + d));
    });
    if (before !== null) S.realLvl = { before, after: avgLvl() };   // for the report card: his real AMC level (≈ problem #) on today's skills
    const solos = Object.values(R.seen).filter(x => x.best === 'solo').length;
    if (solos >= 1) badge('real_deal');
    if (solos >= 10) badge('real10');
    AMC.saveProfile(P);
  }

  // ---------------------------------------------------------------- Review Quest: spaced repetition of missed problems
  function buildReview() {
    const prof = AMC.getProfile(), today = AMC.today(), pk = 'amcprep_review_picks_' + today;
    let picks = null; try { picks = JSON.parse(localStorage.getItem(pk)); } catch (e) {}
    if (!picks) {
      picks = AMC.reviewDue(prof).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 8).map(r => ({ set: r.set, i: r.i }));
      if (picks.length) localStorage.setItem(pk, JSON.stringify(picks));
    }
    if (!picks.length) { fail('🎉 No review problems are due today. Come back tomorrow!'); return; }
    const ids = [...new Set(picks.map(p => p.set))], loaded = {};
    let pending = ids.length;
    window.registerSet = s => { loaded[s.id] = s; };
    const done = () => {
      if (--pending > 0) return;
      const topics = {}, qs = [];
      picks.forEach(p => {
        const src = loaded[p.set]; if (!src || !src.questions[p.i]) return;
        Object.assign(topics, src.topics);
        const q = Object.assign({}, src.questions[p.i], { reviewKey: p.set + '#' + p.i, origin: src.titleText });
        if (q.ref !== undefined && src.lessonCards) q.card = src.lessonCards[q.ref];
        q.q = `<div class="small">🔁 From: ${src.titleText}, problem ${p.i + 1}</div>` + (q.q || '');
        qs.push(q);
      });
      if (!qs.length) { fail('Review problems could not be loaded.'); return; }
      SET = { id: 'review-' + today, kind: 'review', limitMin: 30, color: '#6a3fd8', review: true,
        titleText: 'Review Quest ' + today, title: '🔁 Review Quest',
        limitNote: 'Time to wrap up the review.',
        intro: `<p class="big">These are problems you missed a few days ago. Solving them again <b>days later</b> is how your brain locks the idea in (scientists call it <i>spaced repetition</i>). 🧠</p>
          <ul class="big"><li>First-try solve → the problem is <b>cleared</b> from your review list. ✅</li><li>Miss it again → it comes back in 3 days. No stress, that's how learning works!</li>
          <li>Each one has a 📘 button to re-read its lesson card.</li></ul>`,
        topics, questions: qs };
      init();
    };
    ids.forEach(id => { const t = loadScript(id, done); t.onload = done; });
  }
  function scheduleReview(i, st) {
    const p = Q[i], today = AMC.today();
    if (SET.realRound || p.goal || p.teach) return;   // real problems come back via P.real.seen; learn-as-you-go problems carry their own lesson
    const qi = SET.questions.indexOf(p); if (qi >= 0) i = qi;   // the review key is the index in the set file (groups shift positions)
    P.review = P.review || [];
    if (SET.review) {
      const [sid, idx] = p.reviewKey.split('#'), k = P.review.findIndex(r => r.set === sid && r.i === +idx);
      if (k < 0) return;
      if (st === 'solo') P.review.splice(k, 1);
      else { P.review[k].due = AMC.addDays(today, 3); P.review[k].tries = (P.review[k].tries || 0) + 1; }
    } else if (st !== 'solo' && !P.review.some(r => r.set === SET.id && r.i === i)) {
      P.review.push({ set: SET.id, i, skill: p.skill || '', due: AMC.addDays(today, 2), tries: 0 });
    }
  }

  // ---------------------------------------------------------------- state
  const newQ = () => ({ wrong: [], hints: 0, solved: false, time: 0, solvedAt: null, seen: false, late: false,
                        first: null, answer: null, testWrong: false, xp: 0, scored: false });
  function fresh() {
    if (BASEQ) Q = BASEQ;                                 // the group plan (and the real AMC picks) are decided again when the problems start
    return { cur: 0, elapsed: 0, warned: false, sound: true, started: false, finished: false, sent: false, awarded: false,
             combo: 0, bestCombo: 0, fastSolos: 0, xpEarned: 0, newBadges: [],
             replay: !!(P.completed && P.completed[SET.id]),   // replays earn 25% XP and don't change mastery
             lesson: { card: 0, checks: {}, done: false, read: {}, sec: 0, recap: '' }, bossDmg: 0,
             uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
             q: Q.map(newQ) };
  }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); return (s && s.q && s.q.length === Q.length) ? s : null; }
    catch (e) { return null; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  const graded = () => Q.every(q => q.a !== null && q.a !== undefined);

  function status(i) {
    const r = S.q[i];
    if (TEST && !S.finished) return r.answer !== null ? 'answered' : (r.seen ? 'skipped' : 'new');
    if (r.solved) {
      if (r.hints >= 3) return 'shown';
      if (r.hints > 0) return 'hint';
      return r.wrong.length ? 'second' : 'solo';
    }
    if (r.hints >= 3) return 'shown-open';
    if (r.testWrong) return 'twrong';
    if (TEST && S.finished) return r.answer !== null ? 'answered' : 'blank';
    return r.seen ? 'skipped' : 'new';
  }
  const STARVAL = { solo: 3, second: 2, hint: 2, shown: 1 };
  const LABEL = { solo: '✅ Alone, 1st try', second: '🔁 After retry', hint: '💡 With hint', shown: '📖 Needed solution',
                  'shown-open': '📖 Saw solution (unfinished)', skipped: '⏭ Skipped', new: '— Not reached',
                  twrong: '❌ Wrong on the test', blank: '⬜ Left blank', answered: '✏️ Answered (not graded yet)' };
  const stars = i => S.q[i].late ? 0 : (STARVAL[status(i)] || 0);
  const totalStars = () => Q.reduce((s, _, i) => s + stars(i), 0);
  const independent = i => status(i) === 'solo' && !S.q[i].late;
  function amcPoints(i) {   // AMC 10 estimate: 6 correct, 0 wrong guess, 1.5 blank-equivalent
    const r = S.q[i];
    if (independent(i) && r.solvedAt <= LIMIT) return 6;
    if (r.first === 'answer' && r.wrong.length > 0 && !r.late && (r.solvedAt === null || r.solvedAt <= LIMIT)) return 0;
    return 1.5;
  }

  // ---------------------------------------------------------------- game layer
  const XP = { solo: 20, second: 10, hint: 8, shown: 5 };
  function gainXP(n, why) {
    if (n <= 0) return;
    const before = AMC.levelFor(P.xp);
    P.xp += n; S.xpEarned += n;
    const after = AMC.levelFor(P.xp);
    AMC.saveProfile(P);
    floatXP('+' + n + ' XP' + (why ? ' ' + why : ''));
    if (after > before) { toast(`⬆️ LEVEL UP! Level ${after}: ${AMC.levelName(after)}`, 'level'); tone(523, .15); tone(659, .15, .12); tone(784, .15, .24); tone(1047, .4, .36); confetti(40); }
    renderHUD();
  }
  function badge(id) {
    if (AMC.award(P, id, S.newBadges)) {
      AMC.saveProfile(P); const b = AMC.BADGES[id];
      toast(`🏅 Badge unlocked: ${b.icon} ${b.name}`, 'badge'); tone(880, .2); tone(1320, .3, .15);
    }
  }
  function scoreFor(st) { return st === 'solo' ? 1 : (st === 'second' || st === 'hint') ? 0.5 : 0; }

  // called once when question i is resolved (solved, or graded on a test)
  function resolve(i) {
    const r = S.q[i], p = Q[i];
    if (r.scored || r.late) return;
    r.scored = true;
    const st = status(i);
    if (!S.replay) {
      AMC.recordSkill(P, p.skill, scoreFor(st));
      if (AMC.masteryLevel(P.skills[p.skill]) === 4) badge('mastered');
    }
    let xp = XP[st] || 0;
    if (st === 'solo') {
      S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo);
      if (r.time < 60) { S.fastSolos++; if (!TEST) xp += 5; }
      if (S.combo >= 2 && !TEST) xp += Math.min(S.combo, 5) * 2;
      badge('first_solo');
      if (S.combo >= 5) badge('combo5');
      if (S.fastSolos >= 3) badge('lightning');
    } else S.combo = 0;
    if (st === 'hint' && r.wrong.length >= 2) badge('comeback');
    if (!S.replay) scheduleReview(i, st);
    if (S.replay) xp = Math.ceil(xp / 4);
    r.xp = xp; AMC.saveProfile(P);
    if (!TEST) gainXP(xp, S.combo >= 2 ? `· 🔥 Combo ×${S.combo}` : '');
    if (!TEST) hitBoss(st);
  }

  // ---------------------------------------------------------------- sound, confetti, toasts
  let actx = null;
  function tone(f, d, delay = 0) {
    if (!S || !S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const t = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.14, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d);
    } catch (e) {}
  }
  function confetti(n) {
    const em = ['🎉', '⭐', '✨', '🎊', '💫', '🌟'];
    for (let k = 0; k < n; k++) {
      const s = document.createElement('span');
      s.className = 'confetti'; s.textContent = em[k % em.length];
      s.style.left = Math.random() * 100 + 'vw'; s.style.animationDelay = Math.random() * 0.4 + 's';
      document.body.appendChild(s); setTimeout(() => s.remove(), 2300);
    }
  }
  function toast(text, kind) {
    const t = document.createElement('div'); t.className = 'toast ' + (kind || ''); t.textContent = text;
    $('toasts').appendChild(t); setTimeout(() => t.classList.add('out'), 3200); setTimeout(() => t.remove(), 3800);
  }
  function floatXP(text) {
    const f = document.createElement('div'); f.className = 'floatxp'; f.textContent = text;
    $('hud').appendChild(f); setTimeout(() => f.remove(), 1600);
  }
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const PRAISE_SOLO = ['🎉 Awesome! First try!', '🌟 Nailed it!', '💪 Perfect, all by yourself!', '🚀 Boom! Right on!', '🧠 Brilliant thinking!'];
  const PRAISE_RETRY = ['✅ You got it! Not giving up is how you get good.', '✅ Yes! Nice comeback!', '✅ Correct! That second try was smart.'];
  const PRAISE_HINT = ['✅ Correct! You used the hint like a pro.', '✅ You figured it out! Hints are tools, and you used them well.'];
  const PRAISE_SHOWN = ['✅ Now you know this trick. It can show up on the real test!', '✅ Got it! Read the steps once more so it sticks.'];
  const ENCOURAGE = ['🤔 Not quite, and that\'s okay! Think again before the next pick.', '🙂 Close call! Pick again, or tap 💡 for a hint.', '🔍 Not that one. Want a hint?'];

  // ---------------------------------------------------------------- rendering
  function show(id) { ['start', 'lesson', 'quiz', 'results'].forEach(s => $(s).classList.toggle('on', s === id)); window.scrollTo(0, 0); }

  // ---------------------------------------------------------------- lesson cards (Khan-style: explain → example → check)
  // Lesson = [warm-up cards from yesterday] + today's cards + a final "explain it back" step.
  let WARM = [];                                         // filled by loadWarmup()
  const CARDS = () => SET.lessonCards || [];
  const LCARDS = () => BONUS ? [] : WARM.concat(CARDS());   // what the lesson screen walks through (none for a bonus group)
  const words = html => String(html).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const minRead = c => c.warm ? 0 : 15;                  // 15 s to read the card, then the typed "explain it" box opens
  const wc = t => String(t || '').trim().split(/\s+/).filter(Boolean).length;
  const esc = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const typedOf = () => (S.lesson.typed || (S.lesson.typed = {}));
  // typed answers must look like real sentences (stops "hjbhbbm jkjbjk" button-mashing)
  const COMMON = new Set('the a an is are was it its of to and or in on for with that this these those you your i we they he she be by as at from if then so but not no yes can will would should must because when what why how which who number numbers divide divides divisible divisor divisors remainder remainders prime primes factor factors multiple multiples digit digits even odd sum equals equal times plus minus add each every only one two three there them has have had do does did my me our more less than into out up down'.split(' '));
  function looksReal(t) {
    const w = String(t || '').toLowerCase().replace(/[^a-z0-9\s'’]/g, ' ').split(/\s+/).filter(Boolean);
    if (w.length < 4) return false;
    const letters = w.filter(x => /[a-z]/.test(x));
    const okShape = letters.filter(x => x.length <= 18 && /[aeiouy]/.test(x) && !/(.)\1\1/.test(x)).length;
    if (okShape < Math.ceil(letters.length * 0.75)) return false;
    if (new Set(w).size < w.length * 0.5) return false;
    return w.filter(x => COMMON.has(x)).length >= 2;
  }
  // ⚡ one-line summary at the top of a card (parent, 2026-12-21: "one sentence or the equation at the top, and how to change it for different questions")
  const quickBox = c => c && c.quick ? `<div class="quickbox"><div><b>⚡ In one line:</b> ${c.quick.rule}</div>${(c.quick.vary || []).length ? `<div class="qvary"><b>🔁 Change it for other questions:</b><ul>${c.quick.vary.map(v => `<li>${v}</li>`).join('')}</ul></div>` : ''}</div>` : '';
  // 📖 the full lesson with pictures (bigideas.js), folded under the short card (parent, 2026-12-29: "a more detailed lesson, with
  // illustrations… long-term memory instead of a random trick")
  const BI = () => window.BIGIDEAS;
  const deepBox = id => id && BI() && BI().D[id] ? `<details class="deepbox"><summary>📖 Full lesson with pictures: <b>${BI().D[id].title}</b></summary>${BI().html(id, { noVideo: true })}</details>` : '';
  const watchBtn = id => id && BI() ? BI().video(id) : '';
  // 📘 the lesson that goes with a problem, folded right under it: the short card, then the full lesson. Never during a real test.
  function renderProblemLesson(i, p) {
    const el = $('plesson'); if (!el) return;
    if (TEST && !S.finished) { el.innerHTML = ''; el.dataset.key = ''; return; }
    const key = SET.id + ':' + (p.pr || '') + ':' + i;
    if (el.dataset.key === key) return;                    // same problem: keep it open or closed as he left it
    el.dataset.key = key;
    const card = lockCardOf(p);
    const id = BI() && ((p.ref !== undefined && !p.card && BI().forCard(SET.id, p.ref)) || BI().forSkill(p.skill));
    el.innerHTML = card || id ? `<details class="plesson"><summary>📘 <b>Lesson for this problem:</b> ${card ? card.title.replace(/<[^>]+>/g, '') : BI().D[id].title}</summary>
      <div class="lecture">${card ? watchBtn(id) + quickBox(card) + card.html : ''}${card ? deepBox(id) : BI().html(id)}</div></details>` : '';
  }
  let cardTick = null;
  function startLesson() { S.started = true; show('lesson'); renderCard(); }
  function renderCard() {
    const cards = LCARDS(), k = S.lesson.card;
    if (k >= cards.length) { finishLesson(); return; }   // no typing (parent, 2026-12-04): the last card leads straight to the problems
    const c = cards[k];
    $('cardNext').onclick = cardNext;
    $('lessonProg').textContent = c.warm ? `🧠 Warm-up ${k + 1} of ${WARM.length} · from yesterday's lesson`
      : `📘 Lesson · card ${k + 1 - WARM.length} of ${CARDS().length}`;
    $('lessonBar').style.width = Math.round(100 * (k + 1) / (cards.length + 1)) + '%';
    $('cardTitle').innerHTML = c.title;
    $('cardBody').innerHTML = (c.warm ? '' : watchBtn(BI() && BI().forCard(SET.id, k - WARM.length))) + quickBox(c) + c.html + (c.warm ? '' : deepBox(BI() && BI().forCard(SET.id, k - WARM.length)));
    const st = S.lesson.checks[k] || (S.lesson.checks[k] = { wrong: [], ok: false });
    const saved = typedOf()[k];
    let box = '';
    // 2) the multiple-choice check is shown alongside the typed answer; both unlock after the reading pause and both are required
    if (c.check) {
      const ch = c.check, steps = ch.steps || [];
      // checks with steps (parent, 2026-12-21: "more explanation on how to solve that specific question, a hint and a step-by-step
      // solution"): 💡 Hint and 🪜 Step by step buttons; two misses open the hint by itself. Older checks keep the hint-after-a-miss text.
      const showHint = !st.ok && ch.hint && steps.length && (st.hint || st.wrong.length >= 2), nSt = Math.min(steps.length, st.steps || 0);
      box += `<div class="checkbox"><b>✋ Your turn:</b> ${ch.q}
        <div class="choices">${ch.c.map((t, i) => `<button class="choice ${st.wrong.includes(i) ? 'wrong' : ''} ${st.ok && i === ch.a ? 'right' : ''}" data-i="${i}" ${st.ok || st.wrong.includes(i) ? 'disabled' : ''}><b>(${LET[i]})</b>${t}</button>`).join('')}</div>
        <div class="feedback" id="cardFb">${st.ok ? '✅ ' + ch.why : st.wrong.length ? '🤔 Not quite. ' + (steps.length ? (st.wrong.length >= 2 ? 'Read the hint below, then try again.' : 'Try again, or tap 💡 Hint.') : (ch.hint || 'Re-read the card above, then try again.')) : ''}</div>
        ${steps.length && nSt < steps.length ? `<div class="actions" style="margin-top:6px">${!st.ok && ch.hint && !showHint ? '<button class="btn ghost" id="ckHint">💡 Hint</button>' : ''}<button class="btn ghost" id="ckStep">${st.ok ? '🪜 See the full solution' : nSt ? '🪜 Next step ▸' : '🪜 Show me step by step'}</button></div>` : ''}
        ${showHint ? `<div class="hintbox"><b>💡 Hint:</b> ${ch.hint}</div>` : ''}
        ${nSt ? `<div class="solbox"><b>🪜 Step by step:</b><ol class="steps">${steps.slice(0, nSt).map(x => `<li>${x}</li>`).join('')}</ol>${!st.ok && nSt >= steps.length ? '<div class="small">👆 Now you know how: tap the right answer above.</div>' : ''}</div>` : ''}</div>`;
    }
    // 💡 Coach's one-sentence key idea (the old typed question's model answer) appears once the check is answered. Nothing is typed.
    if (c.ask && (st.ok || !c.check)) box += `<div class="modelbox"><b>💡 Key idea:</b> <i>${c.ask.q}</i><br>${c.ask.model}</div>`;
    $('cardCheck').innerHTML = box;
    $('cardCheck').querySelectorAll('.choice').forEach(b => b.onclick = () => cardChoose(+b.dataset.i));
    if ($('ckHint')) $('ckHint').onclick = () => { st.hint = true; st.help = true; renderCard(); };
    if ($('ckStep')) $('ckStep').onclick = () => { const n = (c.check.steps || []).length; st.steps = st.ok ? n : Math.min(n, (st.steps || 0) + 1); if (!st.ok) st.help = true; renderCard(); };
    if (c.ask && !saved && $('askText')) {
      const ta = $('askText');
      ta.onkeydown = e => e.stopPropagation();
      ta.oninput = () => {
        const n = wc(ta.value), why = askProblem(ta.value, c);
        $('askSave').disabled = cardLeft() > 0 || !!why;
        $('askHint').textContent = n < 4 ? `${n}/4 words…` : why || '👍 Ready to save';
      };
      $('askSave').onclick = saveAsk;
      $('askPeek').onclick = () => { (S.lesson.peek = S.lesson.peek || {})[k] = true; renderCard(); };
    }
    $('cardBack').style.visibility = k === 0 ? 'hidden' : 'visible';
    $('lessonSkip').style.display = INTER() ? 'none' : '';   // interleaved lessons: no skipping (the practice lives inside the lesson)
    updateNextBtn();
    clearInterval(cardTick); cardTick = setInterval(updateNextBtn, 1000);
    renderHUD(); save();
  }
  // Next unlocks only after the minimum reading time AND (if there is one) the check is answered correctly.
  function cardLeft() {
    const k = S.lesson.card, c = LCARDS()[k]; if (!c) return 0;
    if (S.lesson.done || S.replay) return 0;
    return Math.max(0, minRead(c) - (S.lesson.read[k] || 0));
  }
  function updateNextBtn() {
    const k = S.lesson.card, c = LCARDS()[k]; if (!c) return;
    const st = S.lesson.checks[k] || {}, left = cardLeft(), needCheck = c.check && !st.ok;
    const needTyped = false;                                  // typed answers are optional (bonus XP)
    const ta = $('askText');
    if (c.ask && ta && !typedOf()[k]) {
      ta.disabled = left > 0;
      ta.placeholder = left > 0 ? `📖 Read the card first… the box opens in ${left}s` : 'Optional: say the idea in your own words for +5 XP…';
      if ($('askSave')) $('askSave').disabled = left > 0 || !!askProblem(ta.value, c);
    }
    // multiple-choice buttons wait for the reading pause too
    document.querySelectorAll('#cardCheck .checkbox .choice').forEach(b => { const i = +b.dataset.i; b.disabled = left > 0 || st.ok || (st.wrong || []).includes(i); });
    $('cardNext').disabled = left > 0 || needTyped || needCheck;
    const last = k === LCARDS().length - 1;
    const practiceNext = INTER() && !S.lesson.done && lpIdx(k - WARM.length).some(i => !S.q[i].solved);
    $('cardNext').textContent = left > 0 ? `📖 Read first… ${left}s`
      : (needTyped && needCheck) ? '✍️ Save your answer and ✋ answer the check to continue'
      : needTyped ? '✍️ Type and save your answer to continue'
      : needCheck ? '✋ Answer the check to continue' : practiceNext ? '✏️ Practice what you just learned →'
      : (last ? (INTER() ? '🎓 Finish the lesson → harder problems' : '🎓 Finish lesson → start the quest') : 'Next →');
  }
  // Bonus answers must be real (looksReal), not copied from the card, and use at least one idea word from the card or Coach's answer.
  const plainWords = h => String(h || '').replace(/<[^>]+>/g, ' ').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  const IDEA_SKIP = new Set('that this with from have they then than what when your there their about which would could should because only into each some more most them very just like also does doing done make makes'.split(' '));
  function copiedFrom(a, html) {
    const w = plainWords(a); if (w.length < 8) return false;
    const src = ' ' + plainWords(html).join(' ') + ' ';
    let hit = 0, n = 0; for (let i = 0; i + 3 <= w.length; i++) { n++; if (src.includes(' ' + w.slice(i, i + 3).join(' ') + ' ')) hit++; }
    return n > 0 && hit / n >= 0.6;
  }
  function askProblem(a, c) {
    if (copiedFrom(a, c.html + ' ' + c.title)) return '📋 That\'s copied from the card. Say it your own way to earn the bonus.';
    if (!looksReal(a)) return wc(a) < 4 ? '' : '✍️ Write it in real words, like telling a friend.';
    const idea = new Set(plainWords(c.ask.model + ' ' + c.title + ' ' + c.ask.q).filter(x => x.length >= 4 && !IDEA_SKIP.has(x)).map(x => x.replace(/s$/, '')));
    if (!plainWords(a).some(x => idea.has(x.replace(/s$/, '')) || /^\d+$/.test(x))) return '🧠 Use an idea or a math word from the card to earn the bonus.';
    return '';
  }
  function saveAsk() {
    const k = S.lesson.card, c = LCARDS()[k], ta = $('askText'); if (!ta || cardLeft() > 0) return;
    const a = ta.value.trim(); if (askProblem(a, c)) return;
    typedOf()[k] = { a: a.slice(0, 600), words: wc(a), sec: S.lesson.read[k] || 0 };
    tone(660, .1); tone(880, .15, .08);
    if (!S.replay) gainXP(5, '· explained it (bonus)');
    renderCard();
  }
  function cardChoose(i) {
    const k = S.lesson.card, ch = LCARDS()[k].check, st = S.lesson.checks[k];
    if (st.ok || st.wrong.includes(i) || cardLeft() > 0) return;
    const ta = $('askText'), draft = ta && !ta.disabled ? ta.value : null;   // keep his unsaved typing when the card re-renders
    if (i === ch.a) {
      st.ok = true; tone(660, .12); tone(880, .2, .1); confetti(8);
      if (!S.replay) gainXP(st.wrong.length || st.help ? 2 : 5, LCARDS()[k].warm ? '· warm-up' : '· check');
    } else { st.wrong.push(i); tone(392, .15); }
    renderCard();
    if (draft !== null && $('askText') && !$('askText').disabled) { $('askText').value = draft; $('askText').oninput(); }
  }
  function cardNext() {
    if (cardLeft() > 0) return;
    // jump mode: after the warm-up questions, go straight to the problems
    if (S.lesson.jump && !S.lesson.done && S.lesson.card + 1 >= WARM.length) { S.lesson.jump = false; S.lesson.card = WARM.length; save(); show('quiz'); go(S.cur); return; }
    // 📘 interleaved lessons (parent, 2026-12-21: "after each lesson card have the practice right after that card"): this card's
    // practice problems (questions with lp = card index) come next; next()/skip() bring him back to the following card.
    const kc = S.lesson.card - WARM.length;
    if (INTER() && !S.lesson.done && kc >= 0) {
      const open = lpIdx(kc).filter(i => !S.q[i].solved);
      if (open.length) { S.lesson.lp = kc; save(); show('quiz'); go(open[0]); return; }
    }
    S.lesson.card++; renderCard();
  }
  const INTER = () => !!(SET && SET.interleave) && !TEST && !BONUS && !SET.realRound && !SET.review;
  const lpIdx = k => Q.map((p, i) => p.lp === k ? i : -1).filter(i => i >= 0);
  // after a card's practice problem: the next practice problem of that card, or back to the lesson at the next card
  function backToLesson() {
    const p = Q[S.cur];
    if (!INTER() || S.lesson.done || S.finished || p.lp === undefined) return false;
    const rest = lpIdx(p.lp).filter(i => i > S.cur && !S.q[i].solved);
    if (rest.length) { go(rest[0]); return true; }
    S.lesson.lp = null; S.lesson.card = WARM.length + p.lp + 1; save(); msg = ''; show('lesson'); renderCard(); return true;
  }
  // '⚡ Skip the lesson': still does yesterday's warm-up (our memory measure), then the problems. The lesson stays available.
  function jumpToProblems() {
    if (S.finished) { showResults(); return; }
    if (!S.started) { const keepSound = S.sound; S = fresh(); S.sound = keepSound; S.started = true; nudged = {}; }
    if (!S.lesson.done) S.lesson.skipped = true;
    if (WARM.length && S.lesson.card < WARM.length && !S.lesson.done) { S.lesson.jump = true; show('lesson'); renderCard(); return; }
    save(); show('quiz'); go(S.cur);
  }
  // Final step: write the key ideas in your own words (active recall). Shown to the parent in the results email.
  function renderRecap() {
    clearInterval(cardTick);
    $('lessonProg').textContent = '📝 Explain it back';
    $('lessonBar').style.width = '100%';
    $('cardTitle').textContent = '📝 Bonus: explain it back (optional, +10 XP)';
    $('cardBody').innerHTML = `<p>Want 10 bonus XP? Without scrolling back, write the <b>2–3 most important ideas</b> from today's lesson, as if you were teaching a friend.
      Writing it yourself is what makes it stick. 🧠 Or just tap the button to start the problems.</p><p class="small">Example: "To check if a number is prime, I only test primes up to its square root, because divisors come in pairs."</p>`;
    $('cardCheck').innerHTML = `<textarea id="recapBox" rows="5" style="width:100%;font-size:17px;padding:10px;border-radius:10px;border:2px solid #c9d3e6;font-family:inherit" placeholder="Today I learned that…">${S.lesson.recap || ''}</textarea>
      <div class="small" id="recapHint"></div>`;
    const box = $('recapBox'), btn = $('cardNext');
    const check = () => {
      const t = box.value.trim(), w = t.split(/\s+/).filter(Boolean).length;
      S.lesson.recap = t; save();
      const good = recapGood(t), bonus = good && !S.lesson.done && !S.replay;
      btn.disabled = false;
      btn.textContent = '🎓 Finish lesson → start the quest' + (bonus ? ' (+10 XP bonus)' : '');
      $('recapHint').textContent = S.lesson.done || S.replay ? '' : !w ? 'Optional: 12+ words in your own words = +10 XP.' : good ? '👍 Bonus earned when you tap the button!'
        : w < 12 ? `✍️ ${w}/12 words for the bonus…` : copiedFrom(t, CARDS().map(c => c.title + ' ' + c.html).join(' ')) ? '📋 That\'s copied from the lesson. Your own words earn the bonus.' : '✍️ Write it in real words, like telling a friend.';
    };
    box.oninput = check; check();
    btn.onclick = finishLesson;
    $('cardBack').style.visibility = 'visible';
    $('lessonSkip').style.display = '';
  }
  const recapGood = t => wc(t) >= 12 && looksReal(t) && !copiedFrom(t, CARDS().map(c => c.title + ' ' + c.html).join(' '));
  function finishLesson() {
    $('cardNext').onclick = cardNext;
    if (!S.lesson.done) {
      S.lesson.done = true;
      if (!S.replay && recapGood(S.lesson.recap || '')) gainXP(10, '· explained it back (bonus)');
      if (!S.replay) { gainXP(30, '· lesson complete'); P.lessons = (P.lessons || 0) + 1; AMC.saveProfile(P); if (P.lessons >= 3) badge('scholar'); }
    }
    // lesson finished AFTER the results were sent: report it, so the daily email stops re-sending this quest
    if (S.finished && S.sent && !S.lateSent && !S.replay) {
      S.lateSent = true;
      const pl = payload(summary()); pl.uid = S.uid + '-L'; pl.mode = 'lesson-late'; pl.questions = []; pl.headline += ' · 📘 lesson finished later';
      AMC.queue(pl);
    }
    save();
    const after = INTER() ? Q.findIndex((p, i) => p.lp === undefined && !S.q[i].solved) : -1;   // interleaved: on to the harder problems
    if (S.finished) { showResults(); return; }
    const open = after >= 0 ? after : INTER() ? Q.findIndex((p, i) => !S.q[i].solved) : S.cur;     // review days: only skipped problems are left
    if (open < 0) { finish(true); return; }
    show('quiz'); go(open);
  }
  // Warm-up: 3 check questions from yesterday's lesson (set.warmupFrom), answered from memory, no reading timer.
  function loadWarmup(then) {
    if (!SET.warmupFrom || TEST) { then(); return; }
    const mine = window.registerSet;
    window.registerSet = s => {
      window.registerSet = mine;
      const pool = (s.lessonCards || []).filter(c => c.check);
      // deterministic pick: spread across the lesson (first, middle, last)
      const idx = pool.length <= 3 ? pool.map((_, i) => i) : [0, Math.floor(pool.length / 2), pool.length - 1];
      WARM = idx.map((i, n) => ({ warm: true, title: `🧠 Warm-up ${n + 1}: remember yesterday?`,
        html: `<p>No peeking! This question is from yesterday's lesson, <b>${s.titleText}</b>. Answer it from memory. 💪</p>`, check: pool[i].check }));
      then();
    };
    loadScript(SET.warmupFrom, () => { window.registerSet = mine; then(); });
  }

  // ---------------------------------------------------------------- boss battle
  const bossMax = () => 2 * Q.length;
  function renderBoss() {
    if (!SET.boss) return;
    const hp = Math.max(0, bossMax() - S.bossDmg);
    $('bossBox').style.display = 'flex';
    $('bossIcon').textContent = SET.boss.icon || '🐉';
    $('bossName').textContent = hp > 0 ? SET.boss.name : `${SET.boss.name}: DEFEATED! 🏆`;
    $('bossHP').style.width = Math.round(100 * hp / bossMax()) + '%';
    $('bossHPText').textContent = `HP ${hp}/${bossMax()}`;
    $('bossIcon').classList.toggle('bossdead', hp === 0);
  }
  function hitBoss(st) {
    if (!SET.boss) return;
    const before = bossMax() - S.bossDmg, dmg = st === 'solo' ? 3 : (st === 'second' || st === 'hint') ? 2 : 1;
    S.bossDmg += dmg;
    const icon = $('bossIcon'); icon.classList.remove('hit'); void icon.offsetWidth; icon.classList.add('hit');
    floatXP(`💥 −${dmg} HP`);
    if (before > 0 && bossMax() - S.bossDmg <= 0) {
      toast(`🏆 You defeated the ${SET.boss.name}!`, 'level'); confetti(50); tone(392, .2); tone(523, .2, .15); tone(784, .5, .3);
      badge('boss_slayer');
    }
    renderBoss();
  }
  function fmt(sec) { const m = Math.floor(sec / 60), s = sec % 60; return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); }

  function renderHUD() {
    const lp = AMC.levelProgress(P.xp);
    $('hudLevel').textContent = `Lv ${lp.L}`;
    $('hudBar').style.width = lp.pct + '%';
    $('hudXP').textContent = `${P.xp} XP`;
    $('hudStreak').textContent = `🔥 ${P.streak}`;
    $('hudCombo').textContent = S && S.combo >= 2 && !TEST ? `Combo ×${S.combo}` : '';
  }
  function renderDots() {
    // interleaved lesson in progress: only this card's practice problems (the rest open after the lesson)
    const inLesson = INTER() && !S.lesson.done && !S.finished, cur = Q[S.cur];
    $('dots').innerHTML = Q.map((_, i) => {
      if (inLesson && !(cur.lp !== undefined && Q[i].lp === cur.lp)) return '';
      const st = status(i).replace('-open', '');
      return `<div class="dot ${st} ${i === S.cur ? 'cur' : ''}" data-i="${i}" title="Question ${i + 1}">${i + 1}</div>`;
    }).join('');
    $('dots').querySelectorAll('.dot').forEach(d => d.onclick = () => go(+d.dataset.i));
    $('starsPill').textContent = TEST && !S.finished ? `✏️ ${S.q.filter(r => r.answer !== null).length}/${Q.length}` : '⭐ ' + totalStars();
  }
  function skillBox(p, open) {
    const s = skillInfo(p.skill); if (!s) return '';
    const ml = AMC.MASTERY[AMC.masteryLevel(P.skills[p.skill])];
    const card = p.card || ((p.ref !== undefined && CARDS()[p.ref]) ? CARDS()[p.ref] : null);
    return `<div class="skillbox"><b>🗺 Where this belongs:</b> ${s.icon} ${s.topicName} › <b>${s.name}</b>
      <span class="small">(${s.amc}) · your level: ${ml.icon} ${ml.label}</span>
      ${open ? `<div class="idea">🔑 <b>Key idea:</b> ${s.idea}</div>` : ''}
      ${card ? `<button class="btn ghost reviewbtn" data-ref="${p.ref}">📘 Review the lesson card: ${card.title.replace(/<[^>]+>/g, '')}</button>` : ''}</div>`;
  }
  function questionHTML(p) {
    let html = '';
    // The real problem is shown right here: a window onto its page on live.poshenloh.com (used there with MAA permission),
    // cropped to [problem box top, "Answer:" line) as measured by tools/measure_frames.ps1. Nothing is copied.
    const fr = p.real && p.pr && window.REAL_FRAMES && REAL_FRAMES.at[p.pr];
    if (p.real && fr) {
      const [y, n] = p.pr.split('-'), W = REAL_FRAMES.width, top = fr[0] - 2, h = fr[1] - fr[0] - 6;
      html += `<div class="realtag">🏆 <b>Real AMC problem: ${p.real.label}</b>
        <div class="realcrop" style="width:${W}px;height:${h}px"><iframe src="https://live.poshenloh.com/past-contests/amc8/${y}/problem/${n}" title="${p.real.label}"
          scrolling="no" tabindex="-1" style="width:${W}px;height:${fr[1] + 900}px;margin-top:-${top}px"></iframe></div>
        <div class="small">Solve it on paper, then tap your answer below. Problem not showing? <a href="${p.real.url}" target="_blank" rel="noopener">Open it in a new tab ↗</a></div></div>`;
    } else if (p.real) html += `<div class="realtag">🏆 Real AMC problem: <a href="${p.real.url}" target="_blank" rel="noopener">Open ${p.real.label} ↗</a>
      <div class="small">It opens in a new tab. Solve it there, then come back and tap your answer.</div></div>`;
    if (p.teach) html += `<div class="teachbox"><div class="tlabel">📘 Learn it</div><h3>${p.teach.title}</h3>${p.teach.html}</div>
      <div class="tryit">✏️ <b>Now you try:</b></div>`;
    return html + (p.q || '');
  }

  function render() {
    const i = S.cur, p = Q[i], r = S.q[i];
    const firstVisit = !r.seen;
    r.seen = true;
    const nB = twoGroups() ? GB.length : 0, nR = (S.realPicks || []).length, nL = INTER() ? Q.filter(x => x.lp !== undefined).length : 0, nA = Q.length - nB - nR - nL;
    const groups = [];
    if (nB) groups.push({ name: '📘 Learn as you go', from: 0, len: nB });
    if (nA) groups.push({ name: nL ? '💪 Harder practice' : nB ? '💪 On your own' : '✏️ Practice', from: nB + nL, len: nA });
    if (nR) groups.push({ name: '🏆 Real AMC problems', from: nB + nL + nA, len: nR });
    if (nL && p.lp !== undefined) {           // 📘 practice inside the lesson, right after its card
      const b = lpIdx(p.lp), ct = (CARDS()[p.lp] || { title: '' }).title.replace(/<[^>]+>/g, '');
      $('qnum').textContent = `📘 Lesson card ${p.lp + 1} of ${CARDS().length} · Practice ${b.indexOf(i) + 1} of ${b.length}`;
      if (firstVisit && i === b[0] && !msg && !S.lesson.done) msg = `✏️ Practice time! Use the idea from "${ct}". Stuck? Tap 💡 Hint, or 📘 Lesson to look at the card again. After each problem, read the step-by-step explanation.`;
    } else if (groups.length > 1) {
      const k = groups.findIndex(g => i >= g.from && i < g.from + g.len), g = groups[k];
      $('qnum').textContent = `Group ${k + 1} of ${groups.length} · ${g.name} · Question ${i - g.from + 1} of ${g.len}`;
      if (firstVisit && k === 0 && nL && i === g.from && !msg) msg = `🎓 Lesson done, great work! Now ${nA} harder problems. Each one has hints and a full step-by-step explanation: read it after every problem, even when you got it right.`;
      if (firstVisit && k > 0 && i === g.from && !msg) msg = i >= nB + nL + nA
        ? `🏆 Practice done! Now ${nR} real problems from past AMC 8 contests on today's skills, some of them hard. ⏱ A timer shows the trained AMC pace. Careful beats fast!`
        : '🎉 Group 1 done! Group 2 uses the same ideas, now on your own (no lesson box). You\'ve got this! 💪';
    } else $('qnum').textContent = (BONUS ? '🎯 Bonus group · 📘 Learn as you go · ' : '') + `Question ${i + 1} of ${Q.length}`;
    const qh = questionHTML(p);
    if ($('qtext').dataset.qh !== qh) { $('qtext').innerHTML = qh; $('qtext').dataset.qh = qh; fitRealCrop(); }   // don't reload the problem window on every click
    const review = TEST && S.finished;
    const locked = !TEST && !r.solved && r.wrong.length >= 2 && r.hints === 0 && hasHints(p);
    const lockC = locked ? lockCardOf(p) : null;
    $('choices').innerHTML = p.c.map((c, k) => {
      let cls = 'choice';
      if (TEST && !S.finished) { if (r.answer === k) cls += ' picked'; }
      else {
        if (r.wrong.includes(k)) cls += ' wrong';
        if (r.solved && k === p.a) cls += ' right';
      }
      const dis = (!TEST || S.finished) && (r.solved || r.wrong.includes(k) || locked) ? 'disabled' : '';
      const mark = (!TEST || S.finished) ? (r.wrong.includes(k) ? ' ✗' : (r.solved && k === p.a ? ' ✓' : '')) : '';
      return `<button class="${cls}" data-k="${k}" ${dis}><b>(${LET[k]})</b>${c}${mark}</button>`;
    }).join('');
    $('choices').querySelectorAll('.choice').forEach(b => b.onclick = () => choose(+b.dataset.k));

    // help area: hints, key idea, steps
    let help = '';
    const learning = !TEST || S.finished;
    if (learning) {
      if (lockC) help += `<div class="solbox"><b>📘 Read this lesson card first (20 seconds), then the 💡 hint opens:</b><h3 style="margin:8px 0 2px">${lockC.title}</h3><div class="lecture">${quickBox(lockC)}${lockC.html}</div></div>`;
      if (r.hints >= 1 || r.wrong.length >= 2 || r.solved) help += skillBox(p, r.hints >= 1 || r.wrong.length >= 2);
      if (r.hints >= 1 && p.h) help += `<div class="hintbox"><b>💡 Hint 1:</b> ${p.h[0]}</div>`;
      if (r.hints >= 2 && p.h) help += `<div class="hintbox"><b>💡 Hint 2:</b> ${p.h[1]}</div>`;
      const steps = p.steps || [];
      const nShow = r.solved ? steps.length : Math.min(steps.length, stepShown[i] || 1);
      if ((r.hints >= 3 || r.solved) && steps.length) {
        help += `<div class="solbox"><b>📖 Step by step:</b><ol class="steps">${steps.slice(0, nShow).map(x => `<li>${x}</li>`).join('')}</ol>`;
        if (nShow < steps.length) help += `<div class="actions" style="margin-top:6px"><button class="btn ghost" id="stepBtn">Show next step ▸</button><button class="btn ghost" id="allStepsBtn">Show all steps</button></div>`;
        if (r.solved) help += `<div class="answer">✅ Answer: <b>(${LET[p.a]}) ${p.c[p.a]}</b></div>`;
        help += `</div>`;
      }
      if (p.real && (r.solved || r.hints >= 3 || review))
        help += `<div class="solbox">📖 Full solutions (several methods): <a href="${p.real.sol || p.real.url + '#Solution'}" target="_blank" rel="noopener">${p.real.label} solutions ↗</a></div>`;
      $('help').innerHTML = help;
      $('help').querySelectorAll('.reviewbtn').forEach(b => b.onclick = () => openLesson(p.card || +b.dataset.ref));
      if ($('stepBtn')) {
        $('stepBtn').onclick = () => { stepShown[i] = nShow + 1; render(); };
        $('allStepsBtn').onclick = () => { stepShown[i] = steps.length; render(); };
      }
      let fb = msg;
      if (!fb && locked) fb = lockC ? '🧠 Two misses. Guessing won\'t crack this one. Read the lesson card below, then the 💡 hint opens.' : '🧠 Two misses. Guessing won\'t crack this one. Read the 💡 hint, then try again!';
      if (!fb && r.hints >= 3 && !r.solved && steps.length) fb = nShow < steps.length
        ? '👇 Read one step at a time. Can you finish it yourself before showing the next step?'
        : '👆 Now you know how. Tap the right answer to lock it in!';
      if (!fb && review && r.testWrong && !r.solved) fb = `❌ On the test you picked (${LET[r.answer]}). Try again for practice (no test points), or open the hint/solution.`;
      if (!fb && review && r.answer === null && !r.solved && p.a !== null) fb = '⬜ You left this blank. Try it now for practice!';
      $('feedback').innerHTML = fb;
    } else {
      $('help').innerHTML = '';
      $('feedback').innerHTML = r.answer !== null ? `✏️ Answer saved: (${LET[r.answer]}). You can change it any time before you finish.` : '';
    }

    const hb = $('hintBtn');
    const canHint = learning && !r.solved && r.hints < 3 && (hasHints(p) || p.real);
    hb.style.display = canHint ? '' : 'none';
    hb.textContent = !hasHints(p) ? '📖 See the solution ↗' : r.hints === 0 ? '💡 Hint' : r.hints === 1 ? '💡 Another hint' : '📖 Show me how';
    hb.classList.toggle('pulse', locked && !lockC);
    if (lockC) { const left = Math.max(0, 20 - (r.lockSec || 0)); hb.disabled = left > 0; if (left > 0) hb.textContent = `📘 Read the card… ${left}s`; } else hb.disabled = false;
    $('skipBtn').style.display = (!TEST && r.solved) ? 'none' : '';
    $('skipBtn').textContent = TEST && !S.finished ? 'Next →' : 'Skip for now →';
    $('nextBtn').style.display = (!TEST && r.solved) || (review && r.solved) ? '' : 'none';
    $('lessonBtn').style.display = (SET.lesson || CARDS().length) ? '' : 'none';
    renderBoss();
    $('reviewBanner').style.display = S.finished ? 'block' : 'none';
    $('limitBanner').style.display = (!S.finished && S.warned) ? 'block' : 'none';
    $('finishBtn').textContent = S.finished ? '📋 Back to results' : (TEST ? '🏁 Finish the test' : '🏁 I\'m done, show results');
    $('soundBtn').textContent = S.sound ? '🔊' : '🔇';
    $('clock').textContent = fmt(S.elapsed); $('clock').style.display = timedSet() || SET.realRound ? '' : 'none';
    renderPTimer(); renderProblemLesson(i, p);
    renderDots(); renderHUD();
    save();
  }
  // only real tests / full diagnostics show a clock and a time limit; daily practice has no time pressure
  // NOTE: never scale/transform the problem window. Scaling re-lays-out the framed page and exposed the "Answer:" line in testing.
  // The frame keeps the exact width it was measured at (REAL_FRAMES.width); on a narrower screen it is clipped on the right instead.
  function fitRealCrop() {}
  // ⏱ real AMC problems only: this problem's time next to the trained pace (AMC.paceGoal). Never shown on daily practice.
  function renderPTimer() {
    const el = $('ptimer'); if (!el) return;
    const p = Q[S.cur], r = S.q[S.cur];
    if (!p.goal) { el.style.display = 'none'; return; }
    const pct = Math.min(100, Math.round(100 * r.time / p.goal)), over = r.time > p.goal;
    el.style.display = '';
    el.innerHTML = r.solved
      ? (r.solvedAt != null && status(S.cur) === 'solo' && r.time <= p.goal ? `⚡ <b>Solved in ${fmt(r.time)}</b>, faster than the trained AMC pace (${fmt(p.goal)})! That's test-ready speed. 🏆`
        : `✅ Solved in <b>${fmt(r.time)}</b> · trained AMC pace for this one: ${fmt(p.goal)}. Every round gets you closer. 💪`)
      : `<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><span>⏱ This problem: <b>${fmt(r.time)}</b></span><span>🎯 Trained AMC pace: ${fmt(p.goal)}</span></div>
        <div class="pbar"><div style="width:${pct}%;background:${over ? '#c98a00' : '#2f8f6f'}"></div></div>
        ${over ? '<div class="small">Past the pace goal: no rush while training. Understand it first; speed comes with practice. 🐢</div>' : ''}`;
  }
  const timedSet = () => TEST || SET.kind === 'amc8' || SET.kind === 'amc10';
  const lockCardOf = p => (p.card || (p.ref !== undefined ? CARDS()[p.ref] : null)) || null;
  const hasHints = p => Array.isArray(p.h) && p.h.length >= 2;

  // ---------------------------------------------------------------- actions
  function choose(k) {
    const i = S.cur, p = Q[i], r = S.q[i];
    if (TEST && !S.finished) {           // test: just record (can change), no feedback
      if (r.firstSec == null) r.firstSec = r.time;
      r.answer = (r.answer === k) ? null : k;
      if (!r.first) r.first = 'answer';
      tone(600, .06); render(); return;
    }
    if (r.solved || r.wrong.includes(k)) return;
    if (r.wrong.length >= 2 && r.hints === 0 && hasHints(p)) { render(); return; }   // anti-guess lock
    if (p.a === null || p.a === undefined) return;
    if (!r.first) r.first = 'answer';
    if (r.firstSec == null) { r.firstSec = r.time; r.firstOk = k === p.a; }   // pattern data: how fast, and was the first pick right
    if (k === p.a) {
      r.solved = true; r.solvedAt = S.elapsed; r.late = S.finished;
      const st = status(i);
      msg = st === 'solo' ? pick(PRAISE_SOLO) : st === 'second' ? pick(PRAISE_RETRY) : st === 'hint' ? pick(PRAISE_HINT) : pick(PRAISE_SHOWN);
      if (!r.late) msg += ' ' + '⭐'.repeat(stars(i));
      if (st === 'solo' && p.goal && r.time <= p.goal) msg += ' ⚡ Under the AMC pace!';
      tone(660, 0.15); tone(880, 0.3, 0.13); if (st === 'solo') tone(1175, 0.35, 0.26);
      confetti(st === 'solo' ? 30 : 12);
      resolve(i);
    } else {
      r.wrong.push(k);
      msg = pick(ENCOURAGE);
      if (r.wrong.length === 1 && r.time < 20) msg = '🐢 That was a quick guess (under 20 seconds). Read the problem once more and work it on paper before the next pick. Careful beats fast!';
      if (r.wrong.length >= 2 && r.hints === 0 && hasHints(p)) msg = '';
      tone(392, 0.18);
    }
    render();
  }
  function hint() {
    const i = S.cur, p = Q[i], r = S.q[i];
    if (r.solved || r.hints >= 3) return;
    if (!TEST && r.wrong.length >= 2 && r.hints === 0 && lockCardOf(p) && (r.lockSec || 0) < 20) return;   // read the card first
    if (!r.first) r.first = 'hint';
    if (r.hintSec == null) r.hintSec = r.time;
    if (!hasHints(p) && p.real) { r.hints = 3; window.open(p.real.sol || p.real.url + '#Solution', '_blank', 'noopener'); render(); return; }
    r.hints++; msg = ''; tone(523, 0.12);
    render();
  }
  function nextOpen(from) {
    for (let d = 1; d <= Q.length; d++) {
      const j = (from + d) % Q.length;
      if (TEST && !S.finished) { if (j !== from) return j; continue; }
      if (!S.q[j].solved) return j;
    }
    return -1;
  }
  function go(i) { planGroups(); S.cur = i; msg = ''; render(); }
  // decided once, when the problems start: did he do the lesson?
  function planGroups() {
    if (S.plan || S.finished || BONUS || TEST || SET.realRound || SET.review || (!GROUPS && !REALADD)) return;
    const started = S.q.some(r => r.seen || r.solved || r.wrong.length);   // begun before this design: keep its problems where they are
    S.plan = GROUPS && !started && !S.lesson.done ? 'two' : 'one';
    if (S.plan === 'two') { Q = GB.concat(GA); S.q = GB.map(newQ).concat(S.q); }
    if (REALADD) {
      const R = realR(), open = R.cur && !((AMC.load(R.cur.id) || {}).finished) ? R.cur.picks.map(x => x.pr) : [];
      S.realPicks = pickReal(window.REAL_BANK, realSkills(), R, SET.realN || REAL_DAILY, open, SET.realStretch !== undefined ? SET.realStretch : REAL_STRETCH).map(x => ({ pr: x.pr, skill: x.skill }));
      const rq = S.realPicks.map(x => realQuestionFor(window.REAL_BANK, x, R));
      Q = Q.concat(rq); S.q = S.q.concat(rq.map(newQ));
    }
    save();
  }
  const nRealPlan = () => SET.realN || REAL_DAILY;
  const realR = () => Object.assign({ n: 0, seen: {}, lvl: {}, cur: null }, (P || AMC.getProfile()).real || {});
  const realSkills = () => [...new Set(SET.questions.concat(SET.practice2 || []).map(q => q.skill).filter(s => s && window.REAL_BANK && (REAL_BANK.skills[s] || []).length))];
  const twoGroups = () => GROUPS && !BONUS && S.plan === 'two';
  function next() {
    if (TEST && !S.finished) { go((S.cur + 1) % Q.length); return; }
    if (backToLesson()) return;
    const j = nextOpen(S.cur);
    if (j === -1) { finish(true); return; }
    if (S.cur + 1 < Q.length && !S.q[S.cur + 1].solved) go(S.cur + 1); else go(j);
  }
  function skip() {
    if (TEST && !S.finished) { next(); return; }
    if (backToLesson()) return;
    const j = nextOpen(S.cur);
    if (j !== -1 && j !== S.cur) go(j);
    else { msg = '🙂 This is the last puzzle left! Try a hint, you\'ve got this.'; render(); }
  }

  function gradeTest() {
    if (!graded()) return;
    Q.forEach((p, i) => {
      const r = S.q[i];
      if (r.answer === null) return;
      if (r.answer === p.a) { r.solved = true; r.solvedAt = S.elapsed; }
      else { r.testWrong = true; r.wrong = [r.answer]; }
    });
    Q.forEach((p, i) => { if (S.q[i].answer !== null && !S.q[i].scored) resolve(i); });   // blanks (ran out of time) don't count against a skill
    const correct = S.q.filter(r => r.solved).length;
    gainXP(correct * 15, '· real test');
  }

  function finish(auto) {
    if (S.finished) { showResults(); return; }
    const left = TEST ? S.q.filter(r => r.answer === null).length : S.q.filter(r => !r.solved).length;
    const word = TEST ? 'blank answer' : 'puzzle';
    if (!auto && left > 0 && !confirm(`You still have ${left} ${word}${left > 1 ? 's' : ''} left. Finish anyway?`)) return;
    S.finished = true;
    if (TEST) gradeTest();
    finishRewards();
    save();
    showResults();
    if (!S.sent) {
      S.sent = true; save();
      setSendStatus('📨 Sending your results…');
      AMC.queue(payload(summary())).then(showSendResult);
    } else AMC.flush().then(showSendResult);
  }

  function finishRewards() {
    if (S.awarded) return;
    S.awarded = true;
    const today = AMC.today();
    if (P.lastDay !== today) {
      P.streak = (P.lastDay === AMC.dayBefore(today)) ? P.streak + 1 : 1;
      P.lastDay = today; P.bestStreak = Math.max(P.bestStreak || 0, P.streak);
    }
    if (!TEST && Q.some(p => p.goal)) updateReal();
    recordHabit();
    recordReport();
    if (S.replay) { AMC.saveProfile(P); return; }          // no completion bonus for replays
    P.setsDone = (P.setsDone || 0) + 1;
    P.completed = P.completed || {}; P.completed[SET.id] = today;
    AMC.saveProfile(P);
    gainXP(SET.realRound ? 25 : 50, SET.realRound ? '· real round complete' : '· quest complete');
    if (P.streak > 1) gainXP(Math.min(P.streak, 7) * 10, `· 🔥 ${P.streak}-day streak`);
    badge('set_done');
    if (P.streak >= 3) badge('streak3');
    if (P.streak >= 7) badge('streak7');
    if (P.streak >= 14) badge('streak14');
    if (TEST) badge('real_test');
    const allSolo = Q.every((_, i) => independent(i));
    if (allSolo && Q.length >= 5) badge('perfect');
    const finishedAll = S.q.every(r => r.solved);
    if (!TEST && finishedAll && Q.length >= 8 && S.q.every(r => r.wrong.length < 2)) badge('no_guess');
  }
  // 🎯 habits he sees (AMC.habitHTML): quick guesses = a wrong first pick in under 20 s; on real rounds also time vs the trained pace.
  // One record per finished quest/round in P.habits (new key; nothing else in the profile changes).
  function recordHabit() {
    if (TEST || S.replay) return;
    const all = Q.map((_, i) => i), idx = all.filter(i => S.q[i].firstSec != null && S.q[i].firstOk != null);
    if (!idx.length) return;
    const h = { day: AMC.today(), id: SET.id, real: !!SET.realRound, n: idx.length,
      quick: idx.filter(i => S.q[i].firstOk === false && S.q[i].firstSec < 20).length,
      first: Math.round(idx.reduce((a, i) => a + S.q[i].firstSec, 0) / idx.length) };
    const sol = all.filter(i => S.q[i].solved && Q[i].goal);
    if (sol.length) {
      h.solved = sol.length; h.onPace = sol.filter(i => independent(i) && S.q[i].time <= Q[i].goal).length;
      if (sol.length) h.pace = Math.round(100 * sol.reduce((a, i) => a + S.q[i].time / Q[i].goal, 0) / sol.length) / 100;   // 1 = trained pace
    }
    P.habits = (P.habits || []).filter(x => x.id !== SET.id).concat([h]).slice(-80);
    AMC.saveProfile(P);
  }
  function setSendStatus(t) { $('sendStatus').textContent = t; }
  function showSendResult(st) {
    setSendStatus(st === 'preview' ? '👀 Preview mode: results were NOT sent.' : st === 'sent' ? '📨 Results sent to your parent ✓'
      : st === 'pending' ? '📨 Results saved. They will send automatically next time you\'re online.' : '');
  }

  // ---------------------------------------------------------------- results
  function summary() {
    const n = Q.length, idx = [...Array(n).keys()];
    const solo = idx.filter(independent).length;
    const timedSolo = idx.filter(i => independent(i) && S.q[i].solvedAt <= LIMIT).length;
    const helped = idx.filter(i => ['second', 'hint'].includes(status(i)) && !S.q[i].late).length;
    const shown = idx.filter(i => status(i).startsWith('shown')).length;
    const unfinished = idx.filter(i => !S.q[i].solved && !status(i).startsWith('shown')).length;
    const guessed = idx.filter(i => S.q[i].wrong.length >= 2).length;
    const slow = idx.filter(i => S.q[i].time > 180).length;
    const quick = idx.filter(i => S.q[i].firstOk === false && S.q[i].firstSec != null && S.q[i].firstSec < 20).length;   // wrong first pick within 20 s
    const topics = Object.keys(SET.topics).map(t => {
      const qs = idx.filter(i => Q[i].t === t);
      return { t, name: SET.topics[t], qs, solo: qs.filter(independent).length };
    }).filter(x => x.qs.length);
    let weakest = '';
    if (topics.length > 1) {
      const w = topics.slice().sort((a, b) => a.solo / a.qs.length - b.solo / b.qs.length)[0];
      if (w.solo < w.qs.length) weakest = w.name;
    }
    const amc10 = SET.kind === 'amc10' ? idx.reduce((s, i) => s + amcPoints(i), 0) : null;
    const answered = S.q.filter(r => r.answer !== null).length;
    let headline;
    if (TEST && graded()) headline = `Real test: ${solo}/${n} correct (${answered} answered, ${n - answered} blank)`;
    else if (TEST) headline = `Real test answers recorded (${answered}/${n} answered), grading pending answer key`;
    else if (SET.kind === 'amc8') headline = `Diagnostic ${timedSolo}/${n} (alone, 1st try, within ${SET.limitMin} min)`;
    else if (SET.kind === 'amc10') headline = `AMC 10 estimate ${amc10}/150 (${timedSolo}/${n} alone within ${SET.limitMin} min)`;
    else headline = `${solo}/${n} solved alone on the 1st try`;
    if (!TEST && LCARDS().length && S.lesson && S.lesson.skipped && !S.lesson.done) headline += ' · ⚡ lesson skipped';
    if (twoGroups()) headline += ' · 📘 did both groups';
    const rIdx = idx.filter(i => Q[i].goal);
    if (rIdx.length && !SET.realRound) headline += ` · 🏆 real AMC ${rIdx.filter(independent).length} of ${rIdx.length}`;
    return { n, solo, timedSolo, helped, shown, unfinished, guessed, slow, quick, stars: totalStars(), maxStars: n * 3, topics, weakest, amc10, headline };
  }

  function payload(sm) {
    return {
      uid: S.uid, set: SET.id + (BONUS ? '-bonus' : ''), title: SET.titleText + (BONUS ? ' (bonus group)' : ''), kind: SET.kind, mode: TEST ? 'test' : SET.realRound ? 'real' : 'learn',
      finishedAt: new Date().toLocaleString('en-US'),
      headline: sm.headline, solo: sm.solo, timedSolo: sm.timedSolo, helped: sm.helped, shown: sm.shown,
      unfinished: sm.unfinished, guessed: sm.guessed, slow: sm.slow, quick: sm.quick, stars: sm.stars, maxStars: sm.maxStars,
      realLevel: SET.realRound && P.real ? SET.skills.map(s => `${s} ${Math.round((P.real.lvl[s] || REAL_START) * 10) / 10}`).join(', ') : '',
      totalMin: Math.round(S.elapsed / 6) / 10, amc10: sm.amc10, weakest: sm.weakest,
      topics: sm.topics.map(t => `${t.name}: ${t.solo}/${t.qs.length}`).join('; '),
      xpEarned: S.xpEarned, totalXP: P.xp, level: AMC.levelFor(P.xp), streak: P.streak,
      badges: S.newBadges.map(b => AMC.BADGES[b].name).join(', '),
      answers: TEST ? S.q.map(r => r.answer === null ? '-' : LET[r.answer]).join('')
        : Q.map((q, i) => q.goal ? `${q.real.label}: ${LABEL[status(i)]}` : null).filter(Boolean).join('; '),
      ...lessonStats(),
      tips: TEST && graded() ? testReport().tips : [],
      feedback: TEST ? (graded() ? testReport().tips : []) : practiceReport().notes.map(x => x.replace(/<[^>]+>/g, '')),
      questions: Q.map((q, i) => ({
        n: i + 1, topic: q.goal ? q.real.label : (SET.topics[q.t] || q.t), skill: q.skill || '',
        result: LABEL[status(i)] + (!TEST && S.q[i].solved && S.q[i].solvedAt > LIMIT ? ' (after time limit)' : ''),
        wrong: S.q[i].wrong.map(k => LET[k]).join(' '),
        hints: Math.min(S.q[i].hints, 2) + (S.q[i].hints >= 3 ? ' + solution' : ''), sec: S.q[i].time,
        firstSec: S.q[i].firstSec == null ? '' : S.q[i].firstSec, hintSec: S.q[i].hintSec == null ? '' : S.q[i].hintSec,
        problem: q.real ? q.real.label : '', contestNo: q.pr ? +q.pr.split('-')[1] : '' }))
    };
  }

  // Lesson evidence for the parent / experiment: time spent, warm-up retention, check accuracy, the written recap.
  function lessonStats() {
    const L = S.lesson || {}, all = LCARDS(), ft = k => { const c = (L.checks || {})[k]; return c && c.ok && c.wrong.length === 0 && !c.help; };
    const warmIdx = all.map((c, k) => c.warm ? k : -1).filter(k => k >= 0);
    const todayIdx = all.map((c, k) => !c.warm && c.check ? k : -1).filter(k => k >= 0);
    const plain = h => String(h || '').replace(/<[^>]+>/g, '').trim();
    const typed = L.typed || {};
    return {
      concepts: Object.keys(typed).map(Number).sort((a, b) => a - b).filter(k => all[k] && all[k].ask).map(k => ({
        card: plain(all[k].title), q: plain(all[k].ask.q), a: typed[k].a, words: typed[k].words, sec: typed[k].sec })),
      lessonMin: Math.round((L.sec || 0) / 6) / 10,
      lessonSkipped: !!(L.skipped && !L.done),
      warmup: warmIdx.length ? `${warmIdx.filter(ft).length} of ${warmIdx.length}` : '',
      checks: todayIdx.length ? `${todayIdx.filter(ft).length} of ${todayIdx.length}` : '',
      recap: (L.recap || '').slice(0, 800)
    };
  }

  // 📋 instant test report for real tests (parent, 2026-12-06: "instant feedback after the test on his answers and how he can improve").
  // Score vs his previous real test, the three parts of the test, topics, time use, his misses (easiest first) and rule-based tips.
  // Correct letters are not shown here, so he can still retry the misses for practice (review mode); solutions are on AoPS.
  function testReport() {
    const n = Q.length, idx = [...Array(n).keys()], ok = i => S.q[i].answer === Q[i].a, blank = i => S.q[i].answer === null;
    const score = idx.filter(ok).length, mm = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    const parts = [[0, 10, '#1–10 (warm-up part)'], [10, 20, '#11–20 (middle part)'], [20, n, `#21–${n} (hard part)`]].map(([a, b, name]) => {
      const is = idx.slice(a, b); return { name, ok: is.filter(ok).length, n: is.length, sec: is.reduce((s, i) => s + S.q[i].time, 0) }; });
    const prev = (window.CATALOG || []).filter(c => c.test && c.id !== SET.id && c.date && c.date <= (CATALOG.find(x => x.id === SET.id) || { date: '9' }).date)
      .map(c => ({ c, st: AMC.load(c.id) })).filter(x => x.st && x.st.finished && x.st.summary).sort((a, b) => a.c.date.localeCompare(b.c.date));
    const last = prev.length ? prev[prev.length - 1] : null, lastScore = last ? last.st.summary.solo : null;
    const topics = summary().topics.map(x => ({ name: x.name, ok: x.solo, n: x.qs.length }));
    const level = r => !r ? '' : r < 900 ? 'easy' : r < 1300 ? 'medium' : 'hard';
    const misses = idx.filter(i => !ok(i)).sort((a, b) => (Q[a].rating || 400 + a * 60) - (Q[b].rating || 400 + b * 60));
    const tips = [], nBlank = idx.filter(blank).length;
    if (nBlank) tips.push(`⬜ You left ${nBlank} blank. There's no penalty for wrong answers, so in the last minute fill in EVERY empty answer: a guess has a 1-in-5 chance, a blank has none.`);
    if (parts[0].sec > 12 * 60) tips.push(`⏱ #1–10 took ${mm(parts[0].sec)}. Aim for about 10 minutes, so you keep time for #21–25.`);
    const long = idx.filter(i => S.q[i].time > 240);
    if (long.length) tips.push(`🐌 Over 4 minutes on ${long.map(i => '#' + (i + 1)).join(', ')}. Use the 2-minute rule: no plan after 2 minutes → best guess, move on, come back at the end.`);
    const easyMiss = misses.filter(i => !blank(i) && (Q[i].rating ? Q[i].rating < 1100 : i < 12));
    if (easyMiss.length) tips.push(`🔍 ${easyMiss.map(i => '#' + (i + 1)).join(', ')} ${easyMiss.length === 1 ? 'was one' : 'were'} of the easier problems: the cheapest points to win back. Read the question twice (what exactly is asked?) and check your answer before moving on.`);
    const weak = topics.filter(x => x.n >= 2 && x.ok / x.n < 0.67).sort((a, b) => a.ok / a.n - b.ok / b.n);
    if (weak.length) tips.push(`🎯 Biggest gain: ${weak.map(x => `${x.name} (${x.ok}/${x.n})`).join(', ')}. Your quests and real AMC rounds will train these.`);
    const strong = topics.filter(x => x.n >= 2 && x.ok === x.n);
    if (!tips.length) tips.push('🌟 Clean test! Next step: the same accuracy, a little faster, so #21–25 get more time.');
    const delta = lastScore === null ? null : score - lastScore;
    const cheer = delta === null ? (score >= 20 ? '🌟 Outstanding!' : score >= 15 ? '💪 Strong result!' : '🚀 Great effort. Every test makes you sharper!')
      : delta > 0 ? `📈 That's <b>+${delta}</b> from last time (${lastScore}/${n}). Your training is working!` : delta === 0 ? `Same as last time (${lastScore}/${n}). Let's find the points to win back 👇` : `Last time: ${lastScore}/${n}. Some tests are harder than others. Let's see what to fix 👇`;
    const html = `<div class="testreport"><h3>📋 Your test report</h3>
      <div class="trscore">Score: <b>${score} / ${n}</b></div><div>${cheer}</div>
      <table><tr><th>Part</th><th>Right</th><th>Time used</th></tr>${parts.map(p => `<tr><td>${p.name}</td><td><b>${p.ok} / ${p.n}</b></td><td>${mm(p.sec)}</td></tr>`).join('')}</table>
      <table><tr><th>Topic</th><th>Right</th></tr>${topics.map(x => `<tr><td>${x.name}</td><td><b>${x.ok} / ${x.n}</b>${x.ok === x.n ? ' ✅' : x.ok / x.n < 0.67 ? ' ⚠️' : ''}</td></tr>`).join('')}</table>
      ${misses.length ? `<h4>❌ To fix (easiest first)</h4><ul>${misses.map(i => `<li><b>#${i + 1}</b> ${(skillInfo(Q[i].skill) || { name: SET.topics[Q[i].t] || '' }).name}${Q[i].rating ? ` · ${level(Q[i].rating)}` : ''} · ${blank(i) ? 'left blank' : `you picked (${LET[S.q[i].answer]})`} · ${mm(S.q[i].time)}${Q[i].real ? ` · <a href="${Q[i].real.sol}" target="_blank" rel="noopener">solution ↗</a>` : ''}</li>`).join('')}</ul>
        <p class="small">Tip: tap "👀 Look back at the problems" to try each miss again for practice before reading its solution.</p>` : ''}
      ${strong.length ? `<p>💪 Strong: ${strong.map(x => x.name).join(', ')}.</p>` : ''}
      <h4>🧭 How to improve</h4><ul>${tips.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
    return { score, html, tips: tips.map(x => x.replace(/<[^>]+>/g, '')) };
  }
  // 📊 report card after every daily quest, review quest and real round (parent, 2026-12-06: "write your statistics and feedback
  // to him for his test and each day's practice so he knows how he is doing"). Group counts with a dot per problem, comparison with
  // his last quest, real AMC level, lesson cards to re-read, and specific encouraging feedback. No clock times here (daily practice
  // never talks about time; the 🎯 habits panel has the real-AMC pace). The plain-text notes go to the Sheet (payload feedback) and
  // come back in the next morning's email. Each finished report adds a record to P.reports (new profile key).
  function repStats() {
    const idx = [...Array(Q.length).keys()], real = idx.filter(i => Q[i].goal), mine = idx.filter(i => !Q[i].goal);
    const top = real.filter(independent).sort((a, b) => realInfo(Q[b].pr).d - realInfo(Q[a].pr).d)[0];
    return { idx, real, mine, pct: mine.length ? Math.round(100 * mine.filter(independent).length / mine.length) : null,
      realOk: real.filter(independent).length, top: top === undefined ? null : { label: Q[top].real.label, d: realInfo(Q[top].pr).d } };
  }
  function recordReport() {
    if (TEST || S.replay) return;
    const st = repStats();
    P.reports = (P.reports || []).filter(x => x.uid !== S.uid).concat([{ day: AMC.today(), id: SET.id, uid: S.uid, real: !!SET.realRound,
      pct: st.pct, n: st.mine.length, realOk: st.realOk, realN: st.real.length, top: st.top ? st.top.d : null }]).slice(-80);
    AMC.saveProfile(P);
  }
  function practiceReport() {
    const st = repStats(), { idx, real, mine } = st, ok = independent;
    const dot = i => ({ solo: '🟢', second: '🟡', hint: '🟡', shown: '🔴', 'shown-open': '🔴' }[status(i)] || '⚪');
    const learn = mine.filter(i => Q[i].teach || Q[i].lp !== undefined), prac = mine.filter(i => !Q[i].teach && Q[i].lp === undefined);
    const row = (name, is) => is.length ? `<tr><td>${name}</td><td><b>${is.filter(ok).length} / ${is.length}</b></td><td class="pdots">${is.map(dot).join('')}</td></tr>` : '';
    // compare with his last finished quest of the same kind (P.reports; older quests: their saved summary)
    const prevRep = (P.reports || []).filter(x => x.uid !== S.uid && x.id !== SET.id && !!x.real === !!SET.realRound && x.pct !== null && x.pct !== undefined).slice(-1)[0];
    let prev = prevRep ? prevRep.pct : null;
    if (prev === null && !SET.realRound) {
      const me = (window.CATALOG || []).find(c => c.id === SET.id), d0 = me && me.date ? me.date : AMC.today();
      const old = (window.CATALOG || []).filter(c => c.date && !c.test && c.id !== SET.id && c.date <= d0).sort((a, b) => b.date.localeCompare(a.date))
        .map(c => AMC.load(c.id)).find(s => s && s.finished && s.summary && s.summary.n);
      if (old) prev = Math.round(100 * old.summary.solo / old.summary.n);
    }
    // skills, and the lesson cards / teach boxes behind his misses
    const skills = [...new Set(mine.map(i => Q[i].skill).filter(Boolean))].map(s => ({ s, name: (skillInfo(s) || { name: s }).name, is: mine.filter(i => Q[i].skill === s) }));
    const reread = [...new Set(mine.filter(i => !ok(i) && S.q[i].seen).map(i => {
      const c = Q[i].teach ? Q[i].teach : Q[i].card || (Q[i].ref !== undefined ? CARDS()[Q[i].ref] : null);
      return c && c.title ? c.title.replace(/<[^>]+>/g, '').trim() : '';
    }).filter(Boolean))].slice(0, 3);
    const notes = [], pct = st.pct, quick = mine.concat(real).filter(i => S.q[i].firstOk === false && S.q[i].firstSec != null && S.q[i].firstSec < 20).length;
    const shown = mine.filter(i => status(i).startsWith('shown')), unfinished = idx.filter(i => !S.q[i].solved && !status(i).startsWith('shown'));
    if (pct !== null) notes.push(pct >= 85 ? `🌟 ${pct}% right on the first try. You really understand this topic!`
      : pct >= 60 ? `💪 ${pct}% right on the first try. Good work: a few to polish.`
      : `🧱 ${pct}% right on the first try. This topic is still new, which is normal. The ideas below will make it click.`);
    if (pct !== null && prev !== null) notes.push(pct > prev ? `📈 Up from ${prev}% last time. Your practice is paying off!` : pct === prev ? `➡️ Same as last time (${prev}%).` : `Last time you had ${prev}%. New topics start harder, and that's OK.`);
    if (real.length) {
      notes.push(st.realOk === real.length ? `🏆 All ${real.length} real AMC problems solved alone. Amazing!` : `🏆 Real AMC problems: ${st.realOk} of ${real.length} solved alone on the first try.`);
      if (st.top && st.top.d >= 15) notes.push(`🔥 You solved ${st.top.label} alone. That's the level of the harder middle part of the test!`);
      else if (st.top && st.top.d >= 11) notes.push(`👍 Your hardest one solved alone: ${st.top.label}.`);
      if (S.realLvl && S.realLvl.after > S.realLvl.before) notes.push(`📶 Your real AMC level on these topics went up: about #${S.realLvl.before} → #${S.realLvl.after}.`);
    }
    if (shown.length) notes.push(`📖 You needed the solution on ${shown.length === 1 ? 'one problem' : shown.length + ' problems'}. ${shown.length === 1 ? 'It comes' : 'They come'} back in your Review Quest in 2 days, so make sure the solution makes sense now.`);
    if (reread.length) notes.push(`📘 Re-read before tomorrow: ${reread.map(t => `"${t}"`).join(', ')}.`);
    if (quick) notes.push(`🐢 ${quick} quick guess${quick === 1 ? '' : 'es'} (a wrong pick in under 20 seconds). Read the problem twice, then pick.`);
    else if (mine.length + real.length >= 5) notes.push('🎯 Zero quick guesses: you thought first every time!');
    const ls = lessonStats();
    if (ls.warmup) { const [a, b] = ls.warmup.split(' of ').map(Number); notes.push(a === b ? `🧠 You remembered all ${b} warm-up questions from yesterday!` : `🧠 Warm-up: you remembered ${a} of ${b} from yesterday.`); }
    if (!SET.realRound && !SET.review && LCARDS().length && ls.lessonSkipped && !twoGroups() && pct !== null && pct < 70) notes.push('📘 Today\'s lesson would make these easier. Tap "Do today\'s lesson now" below (+30 XP).');
    if (unfinished.length) notes.push(`⏭ ${unfinished.length} problem${unfinished.length === 1 ? '' : 's'} not finished yet. You can come back to them anytime.`);
    const me = (window.CATALOG || []).find(c => c.id === SET.id);
    // ➡️ the next quest he hasn't finished (parent, 2026-12-22: "he wants to finish this week's work early"): a button when it's open now
    const nxt = me && me.date ? (window.CATALOG || []).filter(c => c.date && c.date > me.date && c.id !== SET.id && !((AMC.load(c.id) || {}).finished)).sort((a, b) => a.date.localeCompare(b.date))[0] : null;
    const nxtOpen = nxt && !(nxt.test && (nxt.openFrom || nxt.date) > AMC.today() && !AMC.preview);
    const html = `<div class="testreport"><h3>📊 Your report card</h3>
      <table><tr><th>Group</th><th>Right on 1st try</th><th>Each problem</th></tr>${row(INTER() ? '📘 Lesson practice' : '📘 Learn as you go', learn)}${row(INTER() ? '💪 Harder practice' : '✏️ Practice', prac)}${row('🏆 Real AMC', real)}</table>
      <p class="small">🟢 alone, first try · 🟡 after a retry or hint · 🔴 needed the solution · ⚪ not finished</p>
      ${skills.length > 1 ? `<table><tr><th>Skill</th><th>Right on 1st try</th></tr>${skills.map(x => `<tr><td>${x.name}</td><td><b>${x.is.filter(ok).length} / ${x.is.length}</b></td></tr>`).join('')}</table>` : ''}
      <h4>💬 Coach's feedback</h4><ul>${notes.map(x => `<li>${x}</li>`).join('')}</ul>
      ${nxt ? (nxtOpen ? `<p><a class="btn primary" href="play.html?set=${encodeURIComponent(nxt.id)}">➡️ Want to keep going? Next: ${nxt.title}</a></p>` : `<p>➡️ <b>Next:</b> ${nxt.title} (opens ${nxt.date})</p>`) : ''}</div>`;
    return { html, notes };
  }
  function showResults() {
    const sm = summary();
    S.summary = { stars: sm.stars, max: sm.maxStars, solo: sm.solo, n: sm.n, xp: S.xpEarned }; save();
    const ratio = sm.stars / sm.maxStars;
    $('kidTitle').textContent = TEST ? '🎖️ Real test complete!' : ratio >= 0.8 ? '🏆 Champion!' : ratio >= 0.55 ? '🌟 Fantastic work!' : ratio >= 0.3 ? '💪 Great effort!' : '🚀 Great start!';
    $('kidStars').textContent = TEST && graded() ? `${sm.solo} / ${sm.n} correct` : TEST ? '✏️ Answers saved' : '⭐ ' + sm.stars + ' / ' + sm.maxStars;
    const lp = AMC.levelProgress(P.xp);
    const badgesHTML = S.newBadges.length ? `<div class="badgerow">${S.newBadges.map(b => `<span class="badgechip" title="${AMC.BADGES[b].desc}">${AMC.BADGES[b].icon} ${AMC.BADGES[b].name}</span>`).join('')}</div>` : '';
    const skillCodes = [...new Set(Q.map(q => q.skill).filter(Boolean))];
    const skillsHTML = skillCodes.length ? `<div class="skillgrid">${skillCodes.map(c => { const s = skillInfo(c); if (!s) return ''; const m = AMC.MASTERY[AMC.masteryLevel(P.skills[c])]; return `<div class="skillchip" style="border-color:${m.color}">${s.icon} ${s.name}<br><b style="color:${m.color}">${m.icon} ${m.label}</b></div>`; }).join('')}</div>` : '';
    $('kidMsg').innerHTML = `
      <div class="xpgain">+${S.xpEarned} XP</div>
      <div class="lvl">Level ${lp.L} · ${AMC.levelName(lp.L)} <div class="bar"><div style="width:${lp.pct}%"></div></div><span class="small">${lp.into} / ${lp.need} XP to Level ${lp.L + 1}</span></div>
      <div>🔥 Streak: <b>${P.streak} day${P.streak === 1 ? '' : 's'}</b></div>
      ${badgesHTML}
      ${GROUPS && !BONUS && S.plan === 'one' ? `<p><a class="btn primary" href="play.html?set=${encodeURIComponent(SET.id)}&groups=1&bonus=1">🎯 Want more? Bonus: ${GB.length} "learn as you go" problems →</a></p>` : ''}
      ${twoGroups() ? `<p>💪 You finished <b>both groups: ${GB.length + GA.length} practice problems</b>${(S.realPicks || []).length ? ` and ${S.realPicks.length} real AMC problems` : ''}! That's a lot of practice.</p>` : ''}
      ${TEST && graded() ? testReport().html : ''}
      ${!TEST ? practiceReport().html : ''}
      ${TEST ? '' : AMC.habitHTML(P, SET.id)}
      ${skillsHTML ? '<h3 style="margin-bottom:4px">Your skills</h3>' + skillsHTML : ''}
      <p class="small" style="margin-top:10px"><a href="map.html">🗺 See your full skill map</a></p>`;

    let rows = `<tr><th>Headline</th><td><b>${sm.headline}</b></td></tr>`;
    if (SET.kind === 'amc10') rows += `<tr><th>Estimated AMC 10 score (out of 150)</th><td><b>${sm.amc10}</b></td></tr>`;
    if (!TEST) rows += `<tr><th>Solved alone on the first try</th><td>${sm.solo} / ${sm.n}</td></tr>
      <tr><th>Solved after a retry or a hint</th><td>${sm.helped}</td></tr>
      <tr><th>Needed the full solution</th><td>${sm.shown}</td></tr>
      <tr><th>Not attempted / unfinished</th><td>${sm.unfinished}</td></tr>
      <tr><th>Problems with 2+ wrong guesses</th><td>${sm.guessed}</td></tr>`;
    rows += `<tr><th>Problems taking over 3 minutes</th><td>${sm.slow}</td></tr><tr><th>Time on problems</th><td>${fmt(S.elapsed)}</td></tr>`;
    const ls = lessonStats();
    if (LCARDS().length) rows += (ls.lessonSkipped ? `<tr><th>Lesson</th><td><b>⚡ Skipped</b>: went straight to the problems (the lesson is still available)</td></tr>` : '') + `<tr><th>Time on the lesson</th><td>${ls.lessonMin} min</td></tr>` +
      (ls.warmup ? `<tr><th>Warm-up from yesterday (remembered on 1st try)</th><td><b>${ls.warmup}</b></td></tr>` : '') +
      (ls.checks ? `<tr><th>Lesson checks right on 1st try</th><td>${ls.checks}</td></tr>` : '') +
      (ls.recap ? `<tr><th>His "explain it back"</th><td><i>${ls.recap.replace(/</g, '&lt;')}</i></td></tr>` : '') +
      (ls.concepts.length ? `<tr><th>His concept answers (${ls.concepts.length})</th><td>${ls.concepts.map(x => `<b>${esc(x.q)}</b><br><i>${esc(x.a)}</i>`).join('<hr style="border:none;border-top:1px solid #dde">')}</td></tr>` : '');
    let extra = '';
    if (SET.bands) { const b = SET.bands.find(b => sm.timedSolo <= b.max); if (b) extra += `<p><b>What it means:</b> ${b.text}</p>`; }
    if (SET.reportNote) extra += SET.reportNote;
    $('parentSummary').innerHTML = `<table>${rows}</table>${extra}`;

    const noteLabel = SET.topicNoteLabel || 'Notes';
    let tt = `<table><tr><th>Topic</th><th>Questions</th><th>${TEST ? 'Correct' : 'Alone, 1st try'}</th>${SET.topicNote ? `<th>${noteLabel}</th>` : ''}</tr>`;
    for (const t of sm.topics) {
      const flag = t.solo / t.qs.length <= 0.4 ? ' ⚠️ focus here' : '';
      tt += `<tr><td>${t.name}</td><td>${t.qs.map(i => i + 1).join(', ')}</td><td><b>${t.solo} / ${t.qs.length}</b>${flag}</td>${SET.topicNote ? `<td>${SET.topicNote[t.t] || ''}</td>` : ''}</tr>`;
    }
    $('topicTable').innerHTML = tt + '</table>';

    let qt = `<table><tr><th>#</th><th>Skill</th><th>Result</th><th>${TEST ? 'His answer' : 'Wrong tries'}</th><th>Hints</th><th>Time</th>${SET.kind === 'amc10' ? '<th>Est. pts</th>' : ''}</tr>`;
    Q.forEach((q, i) => {
      const r = S.q[i], s = skillInfo(q.skill);
      let res = LABEL[status(i)];
      if (r.late) res += ' (practice, after finishing)';
      else if (!TEST && r.solved && r.solvedAt > LIMIT) res += ` (after ${SET.limitMin} min)`;
      const ans = TEST ? (r.answer === null ? '–' : LET[r.answer]) : (r.wrong.map(k => LET[k]).join(', ') || '–');
      qt += `<tr><td>${i + 1}</td><td>${s ? s.name : (SET.topics[q.t] || q.t)}</td><td>${res}</td><td>${ans}</td><td>${Math.min(r.hints, 2)}${r.hints >= 3 ? ' + solution' : ''}</td><td>${fmt(r.time)}</td>${SET.kind === 'amc10' ? `<td>${amcPoints(i)}</td>` : ''}</tr>`;
    });
    $('qTable').innerHTML = qt + '</table>';
    $('lessonLaterBtn').style.display = (LCARDS().length && !TEST && !S.lesson.done) ? '' : 'none';
    // after the assigned work: real AMC problems on the same skills, and "keep going" after each real round
    const rb = $('realBtn');
    if (rb) {
      const go = SET.realRound ? `play.html?set=real&skills=${encodeURIComponent(SET.skills.join(','))}`
        : (!TEST && !SET.review && SET.kind !== 'amc10' && (!LCARDS().length || S.lesson.done || twoGroups())) ? `play.html?set=real&from=${encodeURIComponent(SET.id)}` : '';   // assigned work first: the lesson counts
      rb.style.display = go ? '' : 'none';
      if (go) { rb.href = go; rb.textContent = SET.realRound ? `🏆 Keep going: ${REAL_N} more real AMC problems →` : '🏆 Next: real AMC problems on today\'s skills →'; }
    }
    show('results');
  }

  // ---------------------------------------------------------------- init + wiring
  function setPause(v) { paused = v; $('overlay').style.display = v ? 'flex' : 'none'; }
  function openLesson(idx) {
    const cards = CARDS();
    let html = SET.lesson || '';
    if (cards.length || (idx && typeof idx === 'object')) {
      const list = (idx && typeof idx === 'object') ? [idx] : (typeof idx === 'number') ? [cards[idx]] : cards;
      html = list.map(c => `<div class="lecture"><h2>${c.title}</h2>${quickBox(c)}${c.html}${deepBox(BI() && cards.includes(c) ? BI().forCard(SET.id, cards.indexOf(c)) : null)}${c.check ? `<div class="checkbox small"><b>Check:</b> ${c.check.q}<br><b>Answer:</b> ${c.check.c[c.check.a]}. ${c.check.why}</div>` : ''}</div>`).join('<hr>');
    }
    $('lessonBody').innerHTML = html; $('lessonModal').style.display = 'flex'; $('lessonModal').scrollTop = 0;
  }

  // 🏆 a set can place chosen real problems anywhere (parent, 2026-12-29: review "the mistakes from lessons and AMC"):
  // { realPr: '2015-10', skill, lp } → a real-problem question. Years outside the bank (2017+ tests) carry their own key: 'C'.
  function placeReal() {
    if (!SET.questions || !SET.questions.some(q => q.realPr)) return;
    SET.questions = SET.questions.map(q => {
      if (!q.realPr) return q;
      const y = q.realPr.split('-')[0], n = +q.realPr.split('-')[1], bank = (window.REAL_BANK || {}).keys || {};
      const keys = q.key ? { [y]: ' '.repeat(n - 1) + q.key } : bank;
      return Object.assign(realQuestionFor({ keys }, { pr: q.realPr, skill: q.skill }, realR()), { lp: q.lp, ref: q.lp });
    });
  }
  function init() {
    placeReal();
    Q = SET.questions; KEY = AMC.key(SET.id); LIMIT = (SET.limitMin || 40) * 60; TEST = SET.mode === 'test';
    const qsp = new URLSearchParams(location.search);
    GROUPS = !!(SET.practice2 && SET.practice2.length && !TEST && (qsp.get('groups') === '1' || SET.groups === true));
    if (GROUPS) {
      GA = SET.questions; GB = SET.practice2; BONUS = qsp.get('bonus') === '1';
      if (qsp.get('groups') === '1') KEY += '-groups';      // preview: never touches the regular quest's saved progress
      if (BONUS) { KEY += '-bonus'; Q = GB; }
    }
    // lessons are always open; real tests (catalog test: true) wait for their day so they stay a fair benchmark
    const entry = (window.CATALOG || []).find(c => c.id === SET.id);
    if (entry && entry.test && (entry.openFrom || entry.date) > AMC.today() && new URLSearchParams(location.search).get('all') !== '1' && !AMC.preview) {
      const [y, m, d] = (entry.openFrom || entry.date).split('-').map(Number);
      fail(`🔒 This real test opens on ${new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}. It's our benchmark, so take it fresh on test day!`);
      return;
    }
    if (entry && entry.date) { $('notesBtn').href = 'notes/' + SET.id + '.pdf'; $('notesBtn').style.display = ''; }
    BASEQ = SET.realRound || SET.review ? null : (BONUS ? GB : SET.questions);
    REALADD = !TEST && !BONUS && !SET.realRound && !SET.review && SET.kind === 'practice' && SET.realN !== 0 && !!(entry && entry.date) && realSkills().length > 0;   // realN: 0 = none added at the end
    if (BASEQ) { try { const s0 = JSON.parse(localStorage.getItem(KEY)); if (s0 && s0.plan) {   // rebuild the saved plan so the saved progress fits
      Q = (s0.plan === 'two' && GROUPS ? GB : []).concat(BASEQ);
      if (s0.realPicks && s0.realPicks.length && window.REAL_BANK) Q = Q.concat(s0.realPicks.map(x => realQuestionFor(REAL_BANK, x, realR())));
    } } catch (e) {} }
    P = AMC.getProfile();
    if (SET.color) document.documentElement.style.setProperty('--blue', SET.color);
    document.title = SET.titleText || 'Math Practice';
    $('setTitle').innerHTML = SET.title;
    const cards = CARDS();
    $('intro').innerHTML = (SET.intro || '') +
      (cards.length && !BONUS ? `<div class="lesson">${WARM.length ? `<b>🧠 First: ${WARM.length} warm-up questions from yesterday</b> (from memory, no peeking!)<br><br>` : ''}
        <b>📘 Today's lesson (${cards.length} cards):</b><ol>${cards.map(c => `<li>${c.title}</li>`).join('')}</ol>
        <span class="small">🐢 <b>How each card works:</b> read it carefully (15 seconds), then answer the ✋ check and see the 💡 key idea. No typing! +30 XP for finishing the lesson.
        <br>📄 <a href="notes/${SET.id}.pdf" target="_blank" rel="noopener"><b>Open the lecture notes (PDF)</b></a> on screen, or print them and fill them in as you go. (The 📄 button at the top opens them any time.)</span></div>`
        : (SET.lesson ? `<div class="lesson">${SET.lesson}</div>` : '')) +
      (GROUPS && !BONUS ? `<div class="lesson" style="border-left:5px solid #5a7bd8">🆕 <b>Two ways to do today's quest:</b><ul style="margin:6px 0 0">
        <li>📘 <b>Do the lesson</b> → then <b>${GA.length} problems</b>${REALADD ? ` + 🏆 ${nRealPlan()} real AMC problems` : ''}.</li>
        <li>⚡ <b>Skip the lesson</b> → <b>${GB.length + GA.length} problems</b>${REALADD ? ` + 🏆 ${nRealPlan()} real AMC problems` : ''}: first ${GB.length} "learn as you go" problems (a short lesson box sits right on each one), then ${GA.length} on your own.</li></ul></div>`
        : REALADD ? `<div class="lesson">🏆 <b>After the practice:</b> ${nRealPlan()} real problems from past AMC 8 contests on today's skills, picked ${SET.realStretch === 0 ? 'at your level' : 'a bit above your level'}.</div>` : '') +
      (BONUS ? `<div class="lesson">🎯 <b>Bonus group:</b> ${GB.length} more problems, each with a short 📘 lesson box right on it. Extra practice = extra XP!</div>` : '') +
      (SET.boss ? `<div class="lesson">⚔️ <b>Boss battle!</b> Every problem you solve damages the ${SET.boss.icon || '🐉'} <b>${SET.boss.name}</b>. First-try solves hit hardest (💥 3), hints still hit (2), and learning from the solution hits for 1.</div>` : '');
    $('limitBanner').textContent = `⏰ ${SET.limitMin} minutes! ${SET.limitNote || 'That\'s the time for this set.'} ${TEST ? 'Finish your last answers and tap 🏁.' : 'Great effort. Keep going if you want.'}`;
    S = load() || fresh();
    if (!S.lesson) S.lesson = { card: 0, checks: {}, done: true };   // saved by an older version
    S.lesson.read = S.lesson.read || {}; S.lesson.sec = S.lesson.sec || 0;
    if (S.bossDmg === undefined) S.bossDmg = 0;
    renderHUD();

    $('goBtn').onclick = () => {
      if (S.started && !confirm('Start over from the beginning? Your saved progress on this set will be cleared (XP you already earned stays).')) return;
      const keepSound = S.sound; S = fresh(); S.sound = keepSound; S.started = true; nudged = {};
      if (LCARDS().length && !TEST) startLesson(); else { show('quiz'); go(0); }
    };
    $('resumeBtn').onclick = () => {
      if (S.finished) showResults();
      else if (INTER() && !S.lesson.done && S.lesson.lp != null && Q[S.cur] && Q[S.cur].lp !== undefined) { show('quiz'); go(S.cur); }   // in a card's practice
      else if (LCARDS().length && !S.lesson.done && !S.lesson.skipped && !TEST) startLesson();   // skipped: back to the problems
      else { show('quiz'); go(S.cur); }
    };
    $('cardNext').onclick = cardNext;
    $('cardBack').onclick = () => { if (S.lesson.card > 0) { S.lesson.card--; renderCard(); } };
    $('lessonSkip').onclick = () => { if (!S.lesson.done) S.lesson.skipped = true; S.lesson.jump = false; if (S.lesson.card < WARM.length) S.lesson.card = WARM.length; save(); if (S.finished) showResults(); else { show('quiz'); go(S.cur); } };
    $('jumpBtn').onclick = jumpToProblems;
    $('jumpBtn').style.display = (LCARDS().length && !TEST && !S.finished && !INTER()) ? '' : 'none';   // interleaved lessons: no lesson-or-practice choice
    if (GROUPS && !BONUS) $('jumpBtn').textContent = `⚡ Skip the lesson: ${GB.length + GA.length} problems${REALADD ? ` + ${nRealPlan()} AMC` : ''} (the lesson is built into the first ${GB.length})`;
    if (LCARDS().length && !TEST && !S.started) $('goBtn').textContent = '📘 Start with the lesson →';
    $('lessonLaterBtn').onclick = () => { S.lesson.jump = false; if (S.lesson.card < WARM.length) S.lesson.card = WARM.length; startLesson(); };
    $('hintBtn').onclick = hint;
    $('skipBtn').onclick = skip;
    $('nextBtn').onclick = next;
    $('finishBtn').onclick = () => finish(false);
    $('pauseBtn').onclick = () => setPause(true);
    $('unpauseBtn').onclick = () => setPause(false);
    $('lessonBtn').onclick = openLesson;
    $('lessonClose').onclick = () => { $('lessonModal').style.display = 'none'; };
    $('soundBtn').onclick = () => { S.sound = !S.sound; $('soundBtn').textContent = S.sound ? '🔊' : '🔇'; save(); };
    $('reviewBtn').onclick = () => { show('quiz'); go(0); };
    $('restartBtn').onclick = () => {
      if (!confirm('Clear all progress on this set and start over? (Results already sent to the Google Sheet stay there.)')) return;
      localStorage.removeItem(KEY); S = fresh();
      $('resumeBtn').style.display = 'none'; $('goBtn').textContent = 'Let\'s go! →'; show('start');
    };
    document.addEventListener('keydown', e => {
      if (!$('quiz').classList.contains('on') || paused || $('lessonModal').style.display === 'flex') return;
      const k = e.key.toUpperCase(), idx = LET.indexOf(k);
      if (idx >= 0) choose(idx);
      else if (k === 'H') hint();
      else if (e.key === 'Enter' && (S.q[S.cur].solved || TEST)) next();
    });
    setInterval(() => {
      if ($('lesson').classList.contains('on') && !document.hidden) {        // lesson reading time
        S.lesson.sec++; if (S.lesson.card < LCARDS().length) S.lesson.read[S.lesson.card] = (S.lesson.read[S.lesson.card] || 0) + 1;
        if (S.lesson.sec % 5 === 0) save();
        return;
      }
      if (!$('quiz').classList.contains('on') || paused || document.hidden || S.finished || $('lessonModal').style.display === 'flex') return;
      S.elapsed++; const r = S.q[S.cur]; r.time++;
      if (!TEST && !r.solved && r.wrong.length >= 2 && r.hints === 0 && lockCardOf(Q[S.cur]) && hasHints(Q[S.cur])) {   // reading the card after two misses
        r.lockSec = (r.lockSec || 0) + 1; const hb = $('hintBtn'), left = Math.max(0, 20 - r.lockSec);
        hb.disabled = left > 0; hb.textContent = left > 0 ? `📘 Read the card… ${left}s` : '💡 Hint';
      }
      $('clock').textContent = fmt(S.elapsed);
      if (Q[S.cur].goal && !r.solved) renderPTimer();
      if (S.elapsed >= LIMIT && !S.warned && timedSet()) { S.warned = true; $('limitBanner').style.display = 'block'; tone(523, 0.2); tone(659, 0.3, 0.2); }
      // time-management nudge: on the real test, a stuck problem should be skipped
      if (!r.solved && r.time === (TEST ? 150 : 180) && !nudged[S.cur]) {
        nudged[S.cur] = true;
        toast(TEST ? '⏱ 2½ minutes on this one. Real-test tip: pick your best guess, move on, come back later!' : '⏱ 3 minutes here. Try a 💡 hint, or skip and come back. On the real test, skipping is a superpower!', 'nudge');
      }
      if (S.elapsed % 5 === 0) save();
    }, 1000);

    if (S.started) {
      $('resumeBtn').style.display = '';
      $('resumeBtn').textContent = S.finished ? 'See my results' : 'Continue where I stopped';
      $('goBtn').textContent = 'Start over';
    }
    // email link "&lesson=1" (repeat rule): open the lesson he skipped
    if (new URLSearchParams(location.search).get('lesson') === '1' && LCARDS().length && !TEST && !S.lesson.done) {
      S.lesson.jump = false; if (S.finished) S.lesson.card = WARM.length;   // problems already done: start at the first lesson card
      const ty = typedOf(); Object.keys(ty).forEach(k => { if (!looksReal(ty[k].a)) delete ty[k]; });   // button-mashed answers must be redone
      startLesson();
    }
    AMC.flush();
  }

  // ---------------------------------------------------------------- what's on screen, for the 🦉 Coach tutor (tutor.js)
  function tutorContext(withKey = true) {   // withKey=false: safe to show the student (no answer key)
    if (!SET || !S) return '';
    const strip = h => String(h || '').replace(/<br\s*\/?>/gi, '\n')
      .replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '($1)/($2)')
      .replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<sub>(.*?)<\/sub>/g, '_$1')
      .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/[ \t]+/g, ' ').trim();
    const opts = c => c.map((t, k) => `(${LET[k]}) ${strip(t)}`).join('  ');
    let s = `Quest: ${SET.titleText}.`;
    if ($('lesson').classList.contains('on')) {
      const c = LCARDS()[S.lesson.card];
      if (!c) return s + ' Screen: the last lesson step, where he writes the key ideas in his own words.';
      s += ` Screen: ${c.warm ? 'warm-up question from yesterday\'s lesson' : 'lesson card'} "${strip(c.title)}". Card text: ${strip(c.html).slice(0, 1800)}`;
      if (c.check) {
        const st = S.lesson.checks[S.lesson.card] || {};
        s += `\nCheck question: ${strip(c.check.q)}  Choices: ${opts(c.check.c)}.`;
        s += st.ok ? ' He already answered it correctly.' : ` Not answered correctly yet${st.wrong && st.wrong.length ? ' (wrong picks: ' + st.wrong.map(i => LET[i]).join(', ') + ')' : ''}.`;
        if (withKey) s += `\n[For Coach only, do not reveal: correct choice (${LET[c.check.a]}). Why: ${strip(c.check.why)}]`;
      }
      return s;
    }
    if ($('quiz').classList.contains('on')) {
      const i = S.cur, p = Q[i], r = S.q[i], sk = skillInfo(p.skill);
      if (TEST && !S.finished) return s + ` Screen: REAL TEST IN PROGRESS (problem ${i + 1} of ${Q.length}). Do not help with test problems.`;
      s += ` Screen: problem ${i + 1} of ${Q.length}${sk ? `, skill: ${sk.topicName} > ${sk.name}` : ''}.`;
      if (p.real) s += ` This is a real AMC problem (${p.real.label}); its text is on another page, so ask him to type the problem if you need it.`;
      if (p.q) s += `\nProblem: ${strip(p.q).slice(0, 1500)}`;
      if (p.c && p.c.some(Boolean)) s += `\nChoices: ${opts(p.c)}.`;
      const card = p.card || (p.ref !== undefined ? CARDS()[p.ref] : null);
      if (card) s += `\nRelated lesson card: "${strip(card.title)}".`;
      s += r.solved ? `\nHe has SOLVED it (answer ${LET[p.a]}).`
        : `\nNot solved yet. Wrong picks so far: ${r.wrong.map(k => LET[k]).join(', ') || 'none'}. Hints opened: ${Math.min(r.hints, 2)}${r.hints >= 3 ? ', and he opened the step-by-step solution' : ''}.`;
      if (withKey && p.a !== null && p.a !== undefined) s += `\n[For Coach only, do not reveal unless the rules allow: correct choice (${LET[p.a]}). Official steps: ${(p.steps || []).map(strip).join(' | ').slice(0, 1500)}]`;
      return s;
    }
    if ($('results').classList.contains('on')) return s + ' Screen: results page after finishing the quest. ' + summary().headline;
    return s + ' Screen: the quest start page.';
  }
  window.MQ = { context: tutorContext, contextPublic: () => tutorContext(false), setId: () => SET && SET.id, qIndex: () => S ? S.cur + 1 : '',
                testRunning: () => !!(SET && TEST && S && !S.finished) };

  // exposed for automated testing only
  window.__engine = { get S() { return S; }, get Q() { return Q; }, get P() { return P; }, choose: k => choose(k), hint: () => hint(), go: i => go(i), finish: a => finish(a), summary: () => summary(), payload: () => payload(summary()) };
})();
