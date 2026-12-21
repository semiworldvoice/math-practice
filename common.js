// common.js: shared helpers for the hub, the skill map and the player.
window.fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;

window.AMC = {
  key: id => 'amcprep_' + id,
  load(id) { try { return JSON.parse(localStorage.getItem(this.key(id))); } catch (e) { return null; } },

  today() { const d = new Date(), p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); },
  addDays(iso, n) { const [y, m, d] = iso.split('-').map(Number); const t = new Date(y, m - 1, d + n), p = k => String(k).padStart(2, '0'); return t.getFullYear() + '-' + p(t.getMonth() + 1) + '-' + p(t.getDate()); },
  // spaced review only brings back problems from quests still on the list (parent, 2026-12-21: the old Unit 2 quests were removed)
  reviewAll(p) { const C = window.CATALOG; return (p.review || []).filter(r => !C || C.some(c => c.id === r.set)); },
  reviewDue(p) { const t = this.today(); return this.reviewAll(p).filter(r => r.due <= t); },
  // trained AMC 8 pace (seconds) for a problem of difficulty d ≈ its problem number: 10 × 60 + 10 × 100 + 5 × 150 s ≈ 39 of the 40 minutes
  paceGoal(d) { return d <= 10 ? 60 : d <= 20 ? 100 : 150; },
  // 🎯 the habit panel he sees (results page: curId = this round; home page: curId = null). Data: profile.habits (engine.js recordHabit).
  habitHTML(p, curId) {
    const H = p.habits || []; if (!H.length) return '';
    const per10 = xs => { const n = xs.reduce((a, x) => a + x.n, 0); return n ? Math.round(10 * xs.reduce((a, x) => a + x.quick, 0) / n * 10) / 10 : null; };
    const cur = curId ? H.find(x => x.id === curId) : null;
    const prev = H.filter(x => x !== cur), recent = H.slice(-3), before = H.slice(-6, -3);
    const qNow = per10(recent), qWas = per10(before);
    const trail = H.slice(-10).map(x => x.quick === 0 ? '🟢' : x.quick === 1 ? '🟡' : '🔴').join('');
    let out = '', cheers = [];
    if (cur) {
      out += `<div>🐢 <b>Quick guesses this ${cur.real ? 'round' : 'quest'}:</b> ${cur.quick} of ${cur.n} problem${cur.n === 1 ? '' : 's'} <span class="small">(a wrong pick in under 20 seconds)</span></div>`;
      const pq = per10(prev.slice(-3));
      if (cur.quick === 0 && cur.n >= 3) cheers.push('🎉 Zero quick guesses! You read, you thought, then you picked. That\'s exactly how champions work.');
      else if (pq !== null && 10 * cur.quick / cur.n < pq - 0.5) cheers.push(`🎉 Fewer quick guesses than your last rounds. Your careful thinking is paying off!`);
    }
    if (qWas !== null) {
      if (qNow < qWas - 0.3) cheers.push(`📉 Quick guesses are going down: ${qWas} → <b>${qNow}</b> per 10 problems. Awesome improvement!`);
      else if (qNow > qWas + 0.3) out += `<div>📈 Quick guesses went up a bit (${qWas} → ${qNow} per 10 problems). Try this: read it twice, write what it asks, then tap.</div>`;
      else out += `<div>🐢 Quick guesses: about <b>${qNow}</b> per 10 problems lately. Goal: 0!</div>`;
    } else if (!cur) out += `<div>🐢 Quick guesses lately: about <b>${qNow}</b> per 10 problems. Goal: 0!</div>`;
    out += `<div class="trail" title="Last ${Math.min(10, H.length)} quests and rounds: green = no quick guesses">${trail}</div>`;
    // ⏱ real AMC pace: time on solved problems ÷ trained pace (1.0× = test-ready)
    const R = H.filter(x => x.pace), rNow = R.slice(-3), rWas = R.slice(-6, -3);
    const avg = xs => xs.length ? Math.round(10 * xs.reduce((a, x) => a + x.pace, 0) / xs.length) / 10 : null;
    const onPace = R.reduce((a, x) => a + (x.onPace || 0), 0), solved = R.reduce((a, x) => a + (x.solved || 0), 0);
    if (R.length) {
      const pNow = avg(rNow), pWas = avg(rWas), c = cur && cur.pace ? Math.round(10 * cur.pace) / 10 : null;
      out += `<div style="margin-top:6px">⏱ <b>Real AMC speed:</b> ${c !== null ? `this round you took <b>${c}×</b> the trained pace` : `lately about <b>${pNow}×</b> the trained pace`} <span class="small">(1× = test-ready)</span>.
        Solved at trained pace so far: <b>${onPace}</b> of ${solved}.</div>`;
      if (pWas !== null && pNow < pWas - 0.1) cheers.push(`🚀 You're getting faster on real AMC problems: ${pWas}× → <b>${pNow}×</b> the trained pace!`);
      if (c !== null && c <= 1) cheers.push('⚡ Test-ready speed this round!');
    }
    out += `<div class="small" style="margin-top:6px">🎯 <b>The goal by January:</b> no quick guesses, and real problems at the trained pace (about 1 min for #1–10, 1:40 for #11–20, 2½ min for #21–25), so all 25 fit in the 40 minutes. Careful first; speed comes with training.</div>`;
    return `<div class="habits"><h3>🎯 Your habits</h3>${cheers.map(x => `<div class="cheer">${x}</div>`).join('')}${out}</div>`;
  },
  dayBefore(iso) { const [y, m, d] = iso.split('-').map(Number); const t = new Date(y, m - 1, d - 1), p = n => String(n).padStart(2, '0'); return t.getFullYear() + '-' + p(t.getMonth() + 1) + '-' + p(t.getDate()); },

  // ------------------------------------------------------------------ game profile (XP, level, streak, badges, mastery)
  profileKey: 'mq_profile',
  getProfile() {
    let p = null; try { p = JSON.parse(localStorage.getItem(this.profileKey)); } catch (e) {}
    return Object.assign({ xp: 0, streak: 0, bestStreak: 0, lastDay: null, setsDone: 0, badges: {}, skills: {} }, p || {});
  },
  saveProfile(p) { try { localStorage.setItem(this.profileKey, JSON.stringify(p)); } catch (e) {} },

  LEVEL_NAMES: ['Rookie', 'Explorer', 'Problem Solver', 'Puzzle Hunter', 'Number Knight', 'Math Ranger', 'Contest Warrior', 'AMC Ace', 'Math Wizard', 'Legend'],
  levelStart(L) { return 50 * L * (L - 1); },            // L1: 0, L2: 100, L3: 300, L4: 600, L5: 1000 ...
  levelFor(xp) { let L = 1; while (xp >= this.levelStart(L + 1)) L++; return L; },
  levelName(L) { return this.LEVEL_NAMES[Math.min(L, this.LEVEL_NAMES.length) - 1] + (L > this.LEVEL_NAMES.length ? ' ' + (L - this.LEVEL_NAMES.length + 1) : ''); },
  levelProgress(xp) { const L = this.levelFor(xp), a = this.levelStart(L), b = this.levelStart(L + 1); return { L, into: xp - a, need: b - a, pct: Math.round(100 * (xp - a) / (b - a)) }; },

  // skill score per attempt: 1 = alone on 1st try, 0.5 = after retry/hint, 0 = needed solution / wrong on a test
  recordSkill(p, code, score) {
    if (!code) return;
    const s = p.skills[code] || { n: 0, recent: [], days: [] };
    s.n++; s.recent.push(score); if (s.recent.length > 6) s.recent.shift();
    s.days = s.days || []; const d = this.today();
    if (!s.days.includes(d)) { s.days.push(d); if (s.days.length > 10) s.days.shift(); }
    p.skills[code] = s;
  },
  MASTERY: [
    { label: 'Not started', color: '#c9cfdb', icon: '⬜' },
    { label: 'Attempted',   color: '#e8705f', icon: '🟥' },
    { label: 'Familiar',    color: '#f0a43a', icon: '🟧' },
    { label: 'Proficient',  color: '#4c86e0', icon: '🟦' },
    { label: 'Mastered',    color: '#22a06b', icon: '🟩' }
  ],
  masteryLevel(s) {
    if (!s || !s.n) return 0;
    const r = s.recent.slice(-5), avg = r.reduce((a, b) => a + b, 0) / r.length;
    if (avg < 0.4) return 1;
    if (avg < 0.7) return 2;
    if (avg < 0.9 || s.n < 4 || (s.days || []).length < 2) return 3;   // Mastered = strong on at least 2 different days
    return 4;
  },

  BADGES: {
    first_solo: { icon: '⚡', name: 'First Strike',      desc: 'Solve a problem alone on the first try' },
    combo5:     { icon: '🔥', name: 'Combo ×5',          desc: '5 first-try solves in a row' },
    lightning:  { icon: '🌩️', name: 'Lightning',         desc: '3 first-try solves under 60 seconds in one set' },
    set_done:   { icon: '🏁', name: 'Quest Complete',    desc: 'Finish your first set' },
    perfect:    { icon: '💎', name: 'Flawless',          desc: 'Every problem in a set solved alone on the first try' },
    no_guess:   { icon: '🥷', name: 'No-Guess Ninja',    desc: 'Finish a whole set without ever missing the same problem twice' },
    comeback:   { icon: '💪', name: 'Comeback Kid',      desc: 'Use a hint to crack a problem you had missed twice' },
    streak3:    { icon: '📅', name: 'On a Roll',         desc: '3-day streak' },
    streak7:    { icon: '🗓️', name: 'Week Warrior',      desc: '7-day streak' },
    streak14:   { icon: '👑', name: 'Unstoppable',       desc: '14-day streak' },
    mastered:   { icon: '🟩', name: 'Skill Master',      desc: 'Reach "Mastered" on any skill' },
    real_test:  { icon: '🎖️', name: 'Real Test Survivor', desc: 'Finish a full real AMC 8 under test conditions' },
    scholar:    { icon: '🎓', name: 'Scholar',           desc: 'Finish 3 lessons' },
    boss_slayer:{ icon: '🐉', name: 'Boss Slayer',       desc: 'Defeat a boss in a boss battle' },
    real_deal:  { icon: '🏆', name: 'The Real Deal',     desc: 'Solve a real past AMC 8 problem alone on the first try' },
    real10:     { icon: '🥇', name: 'Contest Ready',     desc: 'Solve 10 real past AMC 8 problems alone on the first try' }
  },
  award(p, id, list) { if (!p.badges[id]) { p.badges[id] = this.today(); if (list) list.push(id); return true; } return false; },

  // ------------------------------------------------------------------ results outbox (Google Sheet logger)
  outboxKey: 'amcprep_outbox',
  getBox() { try { return JSON.parse(localStorage.getItem(this.outboxKey)) || []; } catch (e) { return []; } },
  setBox(b) { try { localStorage.setItem(this.outboxKey, JSON.stringify(b)); } catch (e) {} },
  busy: false,
  queue(payload) { if (this.preview) return Promise.resolve('preview'); const b = this.getBox(); b.push(payload); this.setBox(b); return this.flush(); },
  // Returns 'off' (logging not set up), 'preview' (parent preview: nothing is sent), 'sent', or 'pending' (offline, will retry on next visit).
  async flush() {
    if (this.preview) return 'preview';
    if (!window.SHEET_URL) return 'off';
    if (this.busy) return 'pending';
    this.busy = true;
    const left = [];
    for (const p of this.getBox()) {
      try {
        await fetch(window.SHEET_URL, { method: 'POST', mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(p) });
      } catch (e) { left.push(p); }
    }
    this.setBox(left);
    this.busy = false;
    return left.length ? 'pending' : 'sent';
  }
};

// 👀 Parent preview: open any page with ?preview=1 once on YOUR device (it sticks; ?preview=0 turns it off).
// Nothing is sent to the Google Sheet or emailed, and real tests are unlocked. Scores live in each browser,
// so your preview scores are separate from the student's (theirs live only on their own computer and are never touched).
(function () {
  const q = new URLSearchParams(location.search).get('preview');
  try { if (q === '1') localStorage.setItem('mq_preview', '1'); else if (q === '0') localStorage.removeItem('mq_preview'); } catch (e) {}
  AMC.preview = (() => { try { return localStorage.getItem('mq_preview') === '1'; } catch (e) { return false; } })();
  if (!AMC.preview) return;
  const show = () => {
    const b = document.createElement('div');
    b.style.cssText = 'position:sticky;top:0;z-index:999;background:#2b2140;color:#fff;padding:7px 12px;text-align:center;font:600 14px Segoe UI,Arial,sans-serif';
    b.innerHTML = '👀 Parent preview on this device: nothing is sent or emailed, and the scores here are separate from your student\'s. <a href="?preview=0" style="color:#ffd76a">Turn off</a>';
    document.body.prepend(b);
  };
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();