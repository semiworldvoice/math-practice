// copycoach.js: "📋 Copy for Coach" copies what's on screen (problem, choices, his attempts, lesson card; never the answer key)
// so the student can paste it into an outside AI coach chat, such as Cursor with the Math Coach rules.
(function () {
  if (window.CURSOR_COACH === false) return;
  const btn = document.createElement('button');
  btn.className = 'copycoach'; btn.textContent = '📋 Copy for Coach';
  btn.title = 'Copies this problem or lesson card (without the answer) so you can paste it into your Coach chat';
  document.body.appendChild(btn);
  const how = document.createElement('a');
  how.className = 'copycoach-how'; how.href = 'coach.html'; how.target = '_blank'; how.rel = 'noopener';
  how.textContent = '❓ How?'; how.title = 'How to ask Coach Owl in Cursor';
  document.body.appendChild(how);

  function text() {
    const ctx = window.MQ ? MQ.contextPublic() : '';
    return `🦉 Coach, I'm working in Math Quest. Here's what's on my screen:\n\n${ctx}\n\nMy question: `;
  }
  async function copy(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) {
      const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {}
      ta.remove(); return ok;
    }
  }
  btn.onclick = async () => {
    const ok = await copy(text());
    btn.textContent = ok ? '✅ Copied! Paste it in Coach chat' : '⚠️ Copy failed';
    setTimeout(() => { btn.textContent = '📋 Copy for Coach'; }, 2500);
  };
  window.__copyCoachText = text;   // for tests
  // only on lesson and problem screens, and never during a real test
  setInterval(() => {
    const onWork = ['lesson', 'quiz', 'results'].some(id => { const e = document.getElementById(id); return e && e.classList.contains('on'); });
    btn.style.display = how.style.display = (onWork && !(window.MQ && MQ.testRunning())) ? '' : 'none';
  }, 700);
})();
