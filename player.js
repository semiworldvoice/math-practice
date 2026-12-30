// player.js: narrated whiteboard lessons (parent, 2026-12-29: "make a teaching video… he learns better visualizing and from a teacher").
// watch.html?idea=p2 loads videos/p2.js, which calls registerVideo({ id, title, steps }). A step:
//   { say: 'spoken + caption', add: [[id, svg]], rm: [ids], hot: [ids], ask: { q, c: [], a, right, wrong: { index: 'reply' } } }
// The voice is the device's own (speechSynthesis; Edge and Safari have the most natural ones). Without a voice, captions run on a timer.
(function () {
  const $ = id => document.getElementById(id), id = new URLSearchParams(location.search).get('idea') || '';
  const synth = window.speechSynthesis; let V = null, i = 0, playing = false, run = 0, answered = {};
  // ☰ table of contents (parent, 2026-12-29: "add a table of contents so that I can click, or a button back to the video page")
  const seen = () => { try { return JSON.parse(localStorage.getItem('mq_watched') || '{}'); } catch (e) { return {}; } };
  function contents() {
    const B = window.BIGIDEAS, w = seen(), li = k => `<a href="watch.html?idea=${k}" class="${k === id ? 'now' : ''}" ${k === id ? 'aria-current="page"' : ''}><span class="mk">${k === id ? '▶' : w[k] ? '✓' : ''}</span><span>${B.D[k].title}</span></a>`;
    $('tocCard').innerHTML = `${id ? '<h2 style="margin-top:0">☰ All video lessons</h2>' : `<div class="vtop"><h1 style="margin:0">▶ Video lessons</h1><a class="btn ghost" href="index.html">🏠 All quests</a></div><p>Pick a lesson. Each idea grows from the ones above it. ✓ = you watched it to the end.</p>`}
      <div class="toc">${['CP', 'NT'].map(u => `<div><h3>${B.UNIT[u].name}</h3>${B.ORDER[u].filter(k => B.hasVideo(k)).map(li).join('')}</div>`).join('')}</div>`;
  }
  // drawing helpers for the lesson files
  window.DRAW = {
    text: (x, y, s, o = {}) => `<text class="in" x="${x}" y="${y}" font-size="${o.s || 22}" text-anchor="${o.a || 'middle'}" fill="${o.c || '#1f2a44'}" font-weight="${o.b === 0 ? 400 : 700}">${s}</text>`,
    line: (a, b, c, d, col) => `<line class="in" pathLength="1" x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col || '#2c5bd8'}" stroke-width="3"/>`,
    ball: (x, y, r, f, t) => `<g class="in"><circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#1f2a44" stroke-width="2"/>${t ? `<text x="${x}" y="${y + 7}" font-size="20" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>` : ''}</g>`,
    box: (x, y, w, h, f, st) => `<rect class="in" x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${f}" stroke="${st || '#9aa7c0'}" stroke-width="2"/>`
  };
  function stageAt(n, animate) {                              // rebuild the board as it is after step n
    const m = new Map();
    for (let k = 0; k <= n; k++) { const s = V.steps[k]; (s.rm || []).forEach(x => { [...m.keys()].filter(q => q === x || (x.endsWith('*') && q.startsWith(x.slice(0, -1)))).forEach(q => m.delete(q)); }); (s.add || []).forEach(([q, g]) => m.set(q, { g, fresh: k === n })); }
    const hot = V.steps[n].hot || [];
    $('stage').innerHTML = [...m].map(([q, o]) => `<g data-id="${q}" class="${hot.includes(q) ? 'hot' : ''}">${o.fresh && animate ? o.g : o.g.replace(/class="in"/g, '')}</g>`).join('');
  }
  const voices = () => synth ? synth.getVoices().filter(v => /^en/i.test(v.lang)) : [];
  const score = v => (/natural|online|premium|enhanced/i.test(v.name) ? 8 : 0) + (/google us|samantha|aria|ava|jenny|guy|andrew/i.test(v.name) ? 4 : 0) + (/en[-_]US/i.test(v.lang) ? 2 : 0);
  function fillVoices() {
    const vs = voices().sort((a, b) => score(b) - score(a)), keep = $('voice').value || localStorage.getItem('mq_voice') || '';
    $('voice').innerHTML = vs.map(v => `<option>${v.name}</option>`).join('') + '<option value="">no voice (captions only)</option>';
    if (vs.some(v => v.name === keep)) $('voice').value = keep;
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function speak(text, me) {
    $('caption').textContent = text;
    const v = voices().find(x => x.name === $('voice').value), rate = +$('rate').value, words = text.split(/\s+/).length;
    if (!v) { await wait(Math.max(1500, words * 340 / rate)); return; }
    for (const part of text.match(/[^.!?]+[.!?]*/g) || [text]) {   // short pieces: long ones get cut off in some browsers
      if (me !== run) return;
      await new Promise(done => { const u = new SpeechSynthesisUtterance(part.trim()); u.voice = v; u.lang = v.lang; u.rate = rate * .95; u.onend = u.onerror = done; setTimeout(done, part.split(/\s+/).length * 700 / rate + 3500); synth.speak(u); });
    }
  }
  const hush = () => { run++; if (synth) synth.cancel(); };
  function askBox(s, me) {
    const k = s.ask;
    $('ask').innerHTML = `<div class="checkbox"><b>✋ ${k.q}</b><div class="choices" style="margin-top:8px">${k.c.map((t, j) => `<button class="choice" data-j="${j}">${t}</button>`).join('')}</div><div class="feedback" id="vfb"></div></div>`;
    $('ask').querySelectorAll('.choice').forEach(b => b.onclick = async () => {
      const j = +b.dataset.j, mine = (hush(), run), ok = j === k.a;
      b.classList.add(ok ? 'right' : 'wrong'); b.disabled = true;
      const msg = ok ? k.right : (k.wrong || {})[j] || 'Not quite. Look at the picture again.';
      $('vfb').textContent = (ok ? '✅ ' : '🤔 ') + msg;
      if (ok) { answered[i] = true; $('ask').querySelectorAll('.choice').forEach(x => x.disabled = true); }
      await speak(msg, mine); if (mine !== run) return;
      if (ok) { await wait(500); if (mine === run) go(i + 1); }
    });
  }
  async function play() {
    const me = (hush(), run); playing = true; $('playBtn').textContent = '⏸ Pause'; $('startover').style.display = 'none';
    while (me === run && i < V.steps.length) {
      const s = V.steps[i]; stageAt(i, true); $('ask').innerHTML = ''; $('vprog').style.width = Math.round(100 * (i + 1) / V.steps.length) + '%';
      await speak(s.say, me); if (me !== run) return;
      if (s.ask) { askBox(s, me); playing = false; $('playBtn').textContent = '🔁 Say it again'; return; }   // waits for him
      await wait(450); if (me !== run) return;
      if (i === V.steps.length - 1) break; i++;
    }
    playing = false; $('playBtn').textContent = '🔁 Watch again'; finish();
  }
  function finish() {
    const w = seen(); w[id] = AMC.today(); try { localStorage.setItem('mq_watched', JSON.stringify(w)); } catch (e) {} contents();
    $('ask').innerHTML = `<div class="checkbox"><b>🎉 That's the whole idea!</b> Now use it while it's fresh.${(V.next || []).length ? '' : ' Go back to your quest tab and try the problems.'}<div class="actions" style="margin-top:8px">${(V.next || []).map(([t, h]) => `<a class="btn primary" href="${h}">${t}</a>`).join('')}</div></div>`;
  }
  function go(n) { i = Math.max(0, Math.min(V.steps.length - 1, n)); play(); }
  function pause() { hush(); playing = false; $('playBtn').textContent = '▶ Play'; }
  $('startBtn').onclick = () => go(0);
  $('playBtn').onclick = () => { if (playing) pause(); else if (i === V.steps.length - 1 && !V.steps[i].ask) go(0); else go(i); };
  $('backBtn').onclick = () => go(i - 1);
  $('fwdBtn').onclick = () => { if (V.steps[i].ask && !answered[i]) { $('ask').innerHTML || play(); return; } if (i < V.steps.length - 1) go(i + 1); };   // questions can't be skipped
  $('voice').onchange = () => { localStorage.setItem('mq_voice', $('voice').value); if (playing) go(i); }; $('rate').onchange = () => { if (playing) go(i); };
  window.addEventListener('pagehide', hush); document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
  if (synth) { fillVoices(); synth.onvoiceschanged = fillVoices; } else fillVoices();
  window.registerVideo = v => { V = v; if (window.BIGIDEAS && BIGIDEAS.D[id]) v.title = BIGIDEAS.D[id].title; $('vtitle').textContent = '▶ ' + v.title; document.title = v.title; $('ideaLink').href = 'ideas.html#' + v.id; stageAt(0, false); $('caption').textContent = v.lead || ''; };
  contents();
  if (!/^[a-z]\d$/.test(id)) { $('playerCard').style.display = 'none'; document.title = 'Video lessons'; return; }
  const sc = document.createElement('script'); sc.src = 'videos/' + id + '.js?v=' + (window.SITE_VERSION || '1'); sc.onerror = () => { $('vtitle').textContent = 'This lesson has no video yet'; $('startover').style.display = 'none'; }; document.head.appendChild(sc);
})();
