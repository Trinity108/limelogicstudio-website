// The private client guide: one step on screen at a time, and the client's own shop opens as they finish each one.
// Where they reached is kept on their own device only. Without this script the page is a plain list of nine steps.
(() => {
  const $ = id => document.getElementById(id), body = document.body, KEY = 'guide:' + location.pathname, N = 9;
  const steps = [...document.querySelectorAll('.step')], rail = [...document.querySelectorAll('.rail a')];
  let done = new Set();
  try { done = new Set(JSON.parse(localStorage.getItem(KEY) || '[]').filter(n => n >= 1 && n <= N)); } catch { /* private window: works, just not remembered */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* same */ } };
  const nextOf = n => { for (let i = 1; i <= N; i++) { const k = (n + i - 1) % N + 1; if (!done.has(k)) return k; } return 0; };
  const go = h => { if (location.hash === h) show(); else location.hash = h; };

  function show(first) {
    const m = /^#clip-([1-9])$/.exec(location.hash), n = m ? +m[1] : 0, end = location.hash === '#open' && done.size === N;
    body.dataset.view = n ? 'step' : end ? 'end' : 'start';
    steps.forEach((s, i) => { const on = i + 1 === n; s.classList.toggle('on', on); if (!on) s.querySelector('video').pause(); });
    rail.forEach((a, i) => { const k = i + 1; a.classList.toggle('did', done.has(k)); if (k === n) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); a.setAttribute('aria-label', `Step ${k}, ${a.title}${done.has(k) ? ', done' : ''}`); });
    if (n) { const s = steps[n - 1], d = done.has(n); s.querySelector('.done').textContent = d ? 'Next step' : n === N && done.size === N - 1 ? 'Done, open my shop' : 'Done, next step'; s.querySelector('.skip-step').textContent = d ? 'Mark as not done' : 'Skip for now'; }
    $('begin').textContent = done.size ? `Carry on with step ${nextOf(0) || 1}` : 'Start step 1'; $('begin').href = '#clip-' + (nextOf(0) || 1);
    window.Shop?.view();
    if (!first) { scrollTo({ top: 0, behavior: 'instant' }); const h = n ? steps[n - 1].querySelector('h2') : document.querySelector(end ? '#end h1' : '#start h1'); h.focus({ preventScroll: true }); }
  }

  steps.forEach((s, i) => {
    const n = i + 1, v = s.querySelector('video'), play = s.querySelector('.sound');
    // the player bar hides the clip's title, so it only comes up once the clip is playing
    v.controls = false; const run = () => { if (!v.controls) { v.controls = true; v.play(); v.focus(); } };
    play.addEventListener('click', run); v.addEventListener('click', e => { if (!v.controls) { e.preventDefault(); run(); } });
    v.addEventListener('play', () => { play.hidden = true; steps.forEach(o => o !== s && o.querySelector('video').pause()); });
    v.addEventListener('ended', () => { v.controls = false; play.hidden = false; play.lastChild.textContent = 'Watch again'; });
    s.querySelector('.done').addEventListener('click', () => {
      if (!done.has(n)) { done.add(n); save(); $('said').textContent = `Step ${n} done. ${done.size} of 9.`; setTimeout(() => window.Shop?.set(n, true), 350); }
      const k = nextOf(n); go(k ? '#clip-' + k : '#open');
    });
    s.querySelector('.skip-step').addEventListener('click', () => {
      if (done.has(n)) { done.delete(n); save(); window.Shop?.set(n, false); show(); } else go('#clip-' + (n % N + 1));
    });
  });

  window.Shop?.name(body.dataset.name); window.Shop?.start([...done]);
  addEventListener('hashchange', () => show());
  // a client who comes back lands on the step they reached
  if (!location.hash && done.size) history.replaceState(null, '', done.size === N ? '#open' : '#clip-' + nextOf(0));
  show(true);
})();
