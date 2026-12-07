// limelogicstudio.com/google/ and the private client guide. Nothing typed here is stored or sent.
const $ = id => document.getElementById(id);

// ── copy buttons (both pages) ──
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const src = $(b.dataset.copy), text = ('value' in src && src.tagName === 'TEXTAREA' ? src.value : src.textContent).trim(), was = b.dataset.was || (b.dataset.was = b.textContent);
  if (!text) { src.focus(); return; }
  let ok = true;
  try { await navigator.clipboard.writeText(text); } catch { const r = document.createRange(), s = getSelection(); if (src.select) src.select(); else { r.selectNodeContents(src); s.removeAllRanges(); s.addRange(r); } ok = document.execCommand('copy'); }
  b.textContent = ok ? 'Copied' : 'Press and hold the text to copy it';
  setTimeout(() => { b.textContent = was; }, 2200);
}));

// ── clip 1 ──
const clip = $('clip1');
if (clip) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
  let loud = false;
  new IntersectionObserver(([e]) => { if (loud) return; if (e.isIntersecting && !calm) clip.play().catch(() => {}); else clip.pause(); }, { threshold: .4 }).observe(clip);
  $('sound').addEventListener('click', () => { loud = true; clip.muted = false; clip.loop = false; clip.controls = true; clip.currentTime = 0; clip.play(); $('sound').hidden = true; clip.focus(); });
}

// ── profile check ──
const ticks = $('ticks');
if (ticks) {
  const boxes = [...ticks.querySelectorAll('input')], dots = $('dots');
  dots.innerHTML = '<i></i>'.repeat(9);
  const way = () => document.querySelector('[name=way]:checked')?.value;
  const left = () => boxes.filter(b => !b.checked);
  const message = () => {
    const l = left(), n = 9 - l.length;
    let m = { you: 'Hi, I want to do my own Google profile with your guide, TT$450.', we: 'Hi, I want you to set up my Google profile, TT$950.' }[way()] || 'Hi, I want help with my Google profile.';
    if (n > 0 && l.length) m += ` I still have to do: ${l.map(b => b.dataset.left).join(', ')}.`;
    $('typed').textContent = m; $('wa-us').href = 'https://wa.me/18687053555?text=' + encodeURIComponent(m);
  };
  const paint = () => {
    const l = left(), n = 9 - l.length;
    $('count').textContent = `${n} of 9`;
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i < n));
    const p = document.createElement('p'), b = document.createElement('b');
    b.textContent = n === 0 ? 'Your shop is still dark.' : n === 9 ? "All nine. You're open!" : l.length === 1 ? 'One step left.' : `${l.length} steps left.`;
    p.append(b, n === 0 ? ' Tick the first thing you have.' : n === 9 ? ' Look at your profile once a month, and before every public holiday.' : l.length < 4 ? ` Still to do: ${l.map(x => x.dataset.left.replace(/\bmy\b/g, 'your')).join(', ')}.` : ' Each one gives people another way to find you.');
    $('result').replaceChildren(p); $('finish').hidden = n === 0 || n === 9; message();
  };
  ticks.addEventListener('change', e => { window.Shop?.set(+e.target.value, e.target.checked); paint(); });
  ticks.addEventListener('submit', e => e.preventDefault());
  $('pick').addEventListener('change', message);
  // a reload can keep old ticks on screen: start clean so the shop and the list agree
  ticks.reset(); $('pick').reset(); paint();
}

// ── WhatsApp link maker ──
const link = raw => {
  const d = raw.replace(/\D/g, ''), intl = /^\s*(\+|00)/.test(raw), n = /^\s*00/.test(raw) ? d.slice(2) : d;
  if (intl) return n.length >= 8 && n.length <= 15 && !(n[0] === '1' && n.length !== 11) ? n : null;
  if (d.length === 7) return '1868' + d;
  if (d.length === 10) return '1' + d;
  return d.length === 11 && d[0] === '1' ? d : null;
};
if ($('wa')) {
  const inp = $('wa-n'), msg = $('wa-m');
  const run = done => {
    const v = inp.value.trim(), n = link(v); $('wa-o').hidden = !n; msg.classList.remove('bad'); msg.textContent = '';
    if (n) { $('wa-l').textContent = $('wa-t').href = 'https://wa.me/' + n; msg.textContent = n.startsWith('1868') ? `That's +1 868 ${n.slice(4, 7)} ${n.slice(7)}. Is it right?` : `That's +${n}. Is it right?`; }
    else if (v && done) { msg.classList.add('bad'); msg.textContent = 'Check the number. Type it like 868 555 0123. Outside Trinidad and Tobago, start with + and the country code.'; }
  };
  inp.addEventListener('input', () => run(false)); inp.addEventListener('change', () => run(true));
  $('wa').addEventListener('submit', e => { e.preventDefault(); run(true); });
}

// ── description box ──
if ($('de')) {
  const t = $('de-t'), run = () => {
    const n = t.value.length, over = n - 750; $('de-n').textContent = over > 0 ? `${n} of 750. Cut ${over}.` : `${n} of 750`;
    $('de-n').classList.toggle('bad', over > 0); $('de-b').classList.toggle('bad', over > 0); $('de-b').style.width = Math.min(100, n / 7.5) + '%';
    const web = /https?:|www\.|\.(com|net|org|tt)\b/i.test(t.value); $('de-m').classList.toggle('bad', web); $('de-m').textContent = web ? 'Take out the web address. Google has its own box for that.' : '';
  };
  t.addEventListener('input', run); $('de').addEventListener('submit', e => e.preventDefault()); run();
}

// ── private guide: one clip plays at a time ──
const guide = [...document.querySelectorAll('.steps video')];
guide.forEach(v => v.addEventListener('play', () => guide.forEach(o => o !== v && o.pause())));
