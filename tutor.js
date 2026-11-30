// tutor.js: 🦉 Coach, the chat tutor. Messages go to the Google Apps Script (which holds the API key) and are logged for the parent.
(function () {
  if (!window.TUTOR_ENABLED || !window.SHEET_URL) return;            // switched on in config.js after the script is set up
  const CODE_KEY = 'mq_tutor_code';
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };

  const btn = el('button', 'coachbtn', '🦉 Ask Coach');
  const panel = el('div', 'coachpanel');
  panel.innerHTML = `<div class="coachhead"><b>🦉 Coach Owl</b><span class="small">your math coach</span><button class="coachx" title="Close">✕</button></div>
    <div class="coachlog" id="coachLog"></div>
    <div class="coachin" id="coachIn"></div>
    <div class="coachnote">Coach is an AI. It guides with hints and can make mistakes, so check its math! Your parent can read these chats.</div>`;
  document.body.appendChild(btn); document.body.appendChild(panel);
  const log = panel.querySelector('#coachLog'), inBox = panel.querySelector('#coachIn');

  const histKey = () => 'mq_chat_' + ((window.MQ && MQ.setId()) || 'misc');
  const getHist = () => { try { return JSON.parse(localStorage.getItem(histKey())) || []; } catch (e) { return []; } };
  const setHist = h => { try { localStorage.setItem(histKey(), JSON.stringify(h.slice(-30))); } catch (e) {} };

  function bubble(role, text) {
    const b = el('div', 'coachmsg ' + (role === 'user' ? 'me' : 'coach'));
    b.textContent = text; log.appendChild(b); log.scrollTop = log.scrollHeight; return b;
  }
  function renderLog() {
    log.innerHTML = '';
    const h = getHist();
    if (!h.length) bubble('assistant', 'Hi! I\'m Coach Owl 🦉. Stuck on a problem or a lesson card? Tell me what you tried, and I\'ll help you figure it out step by step. You can also ask "why does this work?"');
    h.forEach(m => bubble(m.role, m.content));
  }
  function renderInput() {
    if (!localStorage.getItem(CODE_KEY)) {
      inBox.innerHTML = `<div class="small">Enter the family code to turn Coach on (ask your parent):</div>
        <div style="display:flex;gap:6px;margin-top:4px"><input id="coachCode" placeholder="family code" style="flex:1"><button class="btn primary" id="coachCodeOk">OK</button></div>`;
      inBox.querySelector('#coachCodeOk').onclick = () => { const v = inBox.querySelector('#coachCode').value.trim(); if (v) { localStorage.setItem(CODE_KEY, v); renderInput(); } };
      return;
    }
    inBox.innerHTML = `<textarea id="coachText" rows="2" placeholder="Ask Coach… (e.g. I don't get why we divide by 4)"></textarea><button class="btn primary" id="coachSend">Send</button>`;
    const ta = inBox.querySelector('#coachText');
    inBox.querySelector('#coachSend').onclick = send;
    ta.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
  }
  let busy = false;
  async function send() {
    const ta = inBox.querySelector('#coachText'); if (!ta || busy) return;
    const text = ta.value.trim(); if (!text) return;
    if (window.MQ && MQ.testRunning()) { bubble('assistant', '🦉 Real test in progress: you\'ve got this! Let\'s go over everything together after you finish.'); return; }
    ta.value = ''; busy = true;
    const h = getHist(); h.push({ role: 'user', content: text.slice(0, 1200) }); setHist(h); bubble('user', text);
    const wait = bubble('assistant', '🦉 Thinking…');
    try {
      const r = await fetch(window.SHEET_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'chat', code: localStorage.getItem(CODE_KEY), set: window.MQ ? MQ.setId() : '', q: window.MQ ? MQ.qIndex() : '',
                               context: window.MQ ? MQ.context() : '', messages: h.slice(-12) }) });
      const d = await r.json();
      if (d.error === 'bad_code') { localStorage.removeItem(CODE_KEY); wait.textContent = '🦉 That family code didn\'t work. Please enter it again.'; h.pop(); setHist(h); renderInput(); }
      else { const reply = d.reply || '🦉 Hmm, something went wrong. Try again?'; wait.textContent = reply; if (d.reply && !d.error) { h.push({ role: 'assistant', content: reply }); setHist(h); } }
    } catch (e) { wait.textContent = '🦉 I can\'t connect right now. Check the internet and try again.'; }
    busy = false;
  }
  btn.onclick = () => { panel.classList.toggle('open'); if (panel.classList.contains('open')) { renderLog(); renderInput(); const ta = inBox.querySelector('#coachText'); if (ta) ta.focus(); } };
  panel.querySelector('.coachx').onclick = () => panel.classList.remove('open');
  // Coach is off during a real test
  setInterval(() => { const off = window.MQ && MQ.testRunning(); btn.style.display = off ? 'none' : ''; if (off) panel.classList.remove('open'); }, 1000);
})();
