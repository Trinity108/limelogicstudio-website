// limelogicstudio.com/google/ and the private client guide. Nothing typed here is stored or sent.
const $ = id => document.getElementById(id);

// ── copy buttons (both pages) ──
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const src = $(b.dataset.copy), text = ('value' in src && src.tagName === 'TEXTAREA' ? src.value : src.textContent).trim(), was = b.dataset.was || (b.dataset.was = b.textContent);
  if (!text) { src.focus(); return; }
  let ok = true;
  try { await navigator.clipboard.writeText(text); } catch { const r = document.createRange(), s = getSelection(); if (src.select) src.select(); else { r.selectNodeContents(src); s.removeAllRanges(); s.addRange(r); } ok = document.execCommand('copy'); }
  if (ok) b.closest('.paste li')?.classList.add('did'); // the client can see which ones they have used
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
  // one line per box says what it does for them: as a fact when ticked, as a reason to do it when empty
  const todo = b => `${b.dataset.do} so ${b.dataset.so}.`, cap = s => s[0].toUpperCase() + s.slice(1);
  const why = b => { const w = $('why'); w.textContent = cap(b.checked ? b.dataset.so + '.' : todo(b)); w.classList.toggle('got', b.checked); };
  const paint = () => {
    const l = left(), n = 9 - l.length;
    $('count').textContent = `${n} of 9`;
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i < n));
    const p = document.createElement('p'), b = document.createElement('b');
    b.textContent = n === 0 ? 'Your shop is still dark.' : n === 9 ? "All nine. You're open!" : l.length === 1 ? 'One step left.' : `${l.length} steps left.`;
    p.append(b, n === 0 ? ' Tick the first thing you have.' : n === 9 ? ' Look at your profile once a month, and before every public holiday.' : ` Next, ${todo(l[0])}`);
    $('result').replaceChildren(p); $('finish').hidden = n === 0 || n === 9; message();
  };
  ticks.addEventListener('change', e => { window.Shop?.set(+e.target.value, e.target.checked); why(e.target); paint(); });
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

// ── description box: an example for their type of business, with [blanks] for their own details ──
const EG = {
  food: '[Business name] makes [your best seller] and [another dish] in [your area]. We open [days], [time] to [time]. Having a party or a meeting? Message us on WhatsApp [how many] days ahead to order.',
  salon: '[Business name] is a salon in [your area]. We do [service], [service] and [service]. We open [days], [time] to [time]. Message us on WhatsApp to book, and send a photo of the style you want.',
  shop: '[Business name] sells [what you sell] in [your area]. We open [days], [time] to [time]. Looking for something? Message us on WhatsApp and we will check if we have it before you drive out.',
  mechanic: '[Business name] fixes [kinds of vehicles] in [your area]. We do [job], [job] and [job]. We open [days], [time] to [time]. Message us on WhatsApp with the make, the year and what the vehicle is doing.',
  services: '[Business name] does [your service] for [who you work for] in [areas you cover]. We work [days], [time] to [time]. Message us on WhatsApp with where you are and what you need done.'
};
if ($('de')) {
  const t = $('de-t'), run = () => {
    const n = t.value.length, over = n - 750; $('de-n').textContent = over > 0 ? `${n} of 750. Cut ${over}.` : `${n} of 750`;
    $('de-n').classList.toggle('bad', over > 0); $('de-b').classList.toggle('bad', over > 0); $('de-b').style.width = Math.min(100, n / 7.5) + '%';
    const web = /https?:|www\.|\.(com|net|org|tt)\b/i.test(t.value), gaps = (t.value.match(/\[[^\]]*\]/g) || []).length;
    $('de-m').classList.toggle('bad', web || gaps > 0);
    $('de-m').textContent = web ? 'Take out the web address. Google has its own box for that.' : gaps ? `${gaps} ${gaps === 1 ? 'blank' : 'blanks'} left. Put your own details where you see [\u00a0].` : '';
    $('eg-use').textContent = t.value.trim() && !Object.values(EG).includes(t.value) ? 'Replace my words with this' : 'Use this example';
  };
  $('kinds').addEventListener('change', e => {
    // blanks stand out in the example, so nobody takes it for finished words
    $('eg-t').replaceChildren(...EG[e.target.value].split(/(\[[^\]]*\])/).map(s => { if (s[0] !== '[') return s; const m = document.createElement('mark'); m.textContent = s; return m; }));
    $('eg').hidden = false;
  });
  $('eg-use').addEventListener('click', () => {
    t.value = EG[document.querySelector('[name=kind]:checked').value]; run();
    t.focus(); t.setSelectionRange(0, t.value.indexOf(']') + 1); // the first blank is ready to type over
  });
  t.addEventListener('input', run); $('de').addEventListener('submit', e => e.preventDefault()); $('de').reset(); run();
}
