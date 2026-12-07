// The page's shop. Same drawing as the nine guide clips (world.js, world2.js, droidkit.js); here the visitor's ticks
// switch the parts on. build_shop.py joins the files into js/google-shop.js, so edit this file, not the output.
buildWorld(); buildSign(); buildGoods(); buildChalk(); buildMoon(); buildPin();
[...svg.querySelectorAll('[font-family="DM"]')].forEach(t => t.setAttribute('font-family', 'DM Sans'));

// string lights along the eave and across to the light pole
W2.li = [];
[[36, 500, 206, 500, 20, 5], [414, 500, 664, 500, 24, 7], [664, 440, 2300, 250, 110, 30]].forEach(([x0, y0, x1, y1, sag, n]) => {
  const Q = u => [lerp(x0, x1, u), lerp(y0, y1, u) + sag * 4 * u * (1 - u)], g = W2.lg = W2.lg || el('g');
  el('path', { d: poly([...Array(25)].map((_, i) => Q(i / 24))), fill: 'none', stroke: '#2B2F3A', 'stroke-width': 4 }, g);
  for (let i = 0; i < n; i++) { const [x, y] = Q((i + .5) / n); W2.li.push({ h: el('circle', { cx: x, cy: y + 14, r: 26, fill: '#FFE07F', opacity: .42 }, g), b: el('circle', { cx: x, cy: y + 14, r: 9, fill: '#FFF6C9' }, g) }); }
});

// kites, two on each side of the map pin
const KITES = [['ig', '#E1306C', '#FFB13D', 40, 190, 110], ['fb', '#1877F2', '#F5F5F0', 190, 96, 240], ['yt', '#FF0033', '#FFE07F', 520, 92, 440], ['tt', '#16181D', '#25D3C8', 716, 176, 588]].map(([n, a, b, x, y, ax]) => {
  const g = el('g'), o = { g, x, y, ax, s: el('path', { fill: 'none', stroke: '#FFF8E8', 'stroke-width': 3.5 }, g), tail: el('path', { fill: 'none', stroke: b === '#F5F5F0' ? a : b, 'stroke-width': 7, 'stroke-linecap': 'round' }, g), k: el('g', {}, g) };
  el('path', { d: 'M0,-86 L64,-18 L0,86 L-64,-18Z', fill: a }, o.k); el('path', { d: 'M0,-86 L64,-18 L0,-18Z M0,86 L-64,-18 L0,-18Z', fill: b, opacity: .28 }, o.k);
  el('path', { d: 'M0,-86 V86 M-64,-18 H64', stroke: '#FFF8E8', 'stroke-width': 3 }, o.k); soc(n, 0, -18, .92, o.k); return o;
});

const tick = badge(svg, 596, 330, 56);
const droid = buildDroid(svg);
// LimeDroid answers the customer once WhatsApp is on
const chat = el('g'); RR(700, 470, 330, 92, 32, '#D6F7B8', chat); el('path', { d: 'M800,552 l-8,46 l50,-42Z', fill: '#D6F7B8' }, chat);
TX('Yes, we open!', 865, 531, 43, NAVY, chat, { w: 700, a: 'middle' }).setAttribute('font-family', 'DM Sans');
// every tick brings a customer
const BIRDS = [[230, 302, 1], [290, 806, 1], [470, 302, -1], [285, 896, -1], [412, 806, -1], [540, 577, -1], [385, 900, -1], [640, 486, -1], [124, 677, 1]].map(([x, y, d], i) => ({ o: kis(svg, .95), x, y, d, i, t1: -9, on: false }));

const SKY = ['#4B5596', '#5C68AE', '#7A82C4', '#A796C4', '#D3AFC0', '#F3C9B4', '#FFDDB8', '#FFEBD2', '#FFF8EC', '#FFFFFF'];
const part = [...Array(10)].map(() => ({ on: false, t: -9 }));
let sky = 0, lastTick = -9, joy = -9, now = 0;
const U = (i, f = 2.4, z = .62) => { const p = part[i], s = now - p.t; return p.on ? Math.min(spring(s, f, z), 1.3) : 1 - eOut(clamp(s / .3)); };
const flat = (i, d) => { const p = part[i], s = clamp((now - p.t) / d); return p.on ? s : 1 - clamp((now - p.t) / .25); };
const ease = x => x * x * (3 - 2 * x);

function draw(t, snap) {
  now = t;
  const n = part.filter(p => p.on).length;
  sky = snap ? n : sky + (n - sky) * .07;
  const lo = Math.min(8, Math.floor(sky)), day = sky / 9, tint = mix(SKY[lo], SKY[lo + 1], sky - lo);
  const open = U(3), shut = clamp(Math.max(ease(flat(3, .7)), ease(flat(5, .5))));
  frameWorld(t % 600, { dark: tint, burst: 0, sun: [760, lerp(860, 190, ease(day))], stars: clamp(1 - day * 2), shut, awn: clamp(open, 0, 1.2), sign: ease(flat(3, .45)), h: [open, open, open, open], bunt: -9 });
  WD.clouds.forEach(o => set(o.g, { transform: `translate(${(o.x + 30 * Math.sin(t * .06 + o.k * 2)).toFixed(1)},${o.y})` }));
  set(W2.moon, { transform: `translate(820,${(120 + 500 * day).toFixed(1)})`, opacity: clamp(1 - day * 2.4).toFixed(2) });
  // 1 map pin
  const pu = flat(1, .32), settle = part[1].on ? now - part[1].t - .32 : -1, sq = settle > 0 ? .2 * Math.exp(-settle * 7) * Math.cos(settle * 24) : 0;
  show(W2.pin, pu > 0); set(W2.pin, { transform: `translate(350,${(lerp(-420, 292, pu * pu) - (settle > .6 ? 6 * (1 - Math.cos(settle * 2.6)) : 0)).toFixed(1)}) scale(${(1 + sq).toFixed(3)},${(1 - sq).toFixed(3)})` });
  W2.pr.forEach((e, i) => { const q = settle / 1.5 + i * .5, k = q - Math.floor(q), on = settle > 0 && settle < 4.5 && !snap; show(e, on); if (on) set(e, { cx: 350, cy: 292, rx: (30 + 300 * eOut(k)).toFixed(1), ry: (7 + 46 * eOut(k)).toFixed(1), opacity: (.8 * (1 - k)).toFixed(3) }); });
  // 2 verified, 4 painted sign, 5 shelves, 6 chalkboard, 7 chat
  const b = U(2, 3); show(tick.g, b > .01); set(tick.g, { transform: about(tick.x, tick.y, Math.max(.01, b), Math.max(.01, b), -8) });
  paint(ease(flat(4, .9)));
  goods(U(5, 3), U(5, 2.4), U(5, 2));
  const c = U(6); show(W2.ch, c > .01); set(W2.ch, { transform: about(124, 896, Math.max(.01, c)) }); chalk(part[6].on ? now - part[6].t : 9, .25, 1.1);
  const w = U(7, 3); show(chat, w > .01); set(chat, { transform: about(800, 590, Math.max(.01, w)) });
  // 8 kites
  KITES.forEach((o, i) => { const s = now - part[8].t - i * .13, u = part[8].on ? spring(s, .95, .72) : 1 - eOut(clamp((now - part[8].t) / .35)), vis = u > .01 && (!part[8].on || s > 0); show(o.g, vis); if (!vis) return;
    const x = lerp(o.ax, o.x, u) + 11 * Math.sin(t * 1.3 + i * 2), y = lerp(400, o.y, u) + 8 * Math.sin(t * 1.8 + i), r = 8 * Math.sin(t * 1.5 + i * 1.4), k = clamp(u * 2) * .9, bx = x - Math.sin(rad(r)) * 86 * k, by = y + Math.cos(rad(r)) * 86 * k;
    set(o.k, { transform: `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(2)}) scale(${k.toFixed(3)})` });
    set(o.s, { d: `M${x.toFixed(1)},${(y - 18).toFixed(1)} Q${((x + o.ax) / 2 + 14).toFixed(1)},${((y + 400) / 2 + 20).toFixed(1)} ${o.ax},400` });
    set(o.tail, { d: poly([...Array(13)].map((_, j) => [bx + 13 * Math.sin(t * 5 - j * .8 + i) * j / 12 - j * 1.5, by + j * 5 * k])) }); });
  // 9 lights
  const l = flat(9, 1); show(W2.lg, l > 0); W2.li.forEach((o, i) => { const u = clamp(l * 1.6 - (i / W2.li.length) * .6); set(o.b, { opacity: u.toFixed(2) }); set(o.h, { opacity: (u * (.38 + .08 * Math.sin(t * 3 + i * 1.7))).toFixed(3) }); });
  BIRDS.forEach(o => { if (!o.on) return show(o.o.b, false); kisFly(o.o, t, o.t1, o.i % 2 ? -320 : 980, 60 + o.i % 3 * 120, o.x, o.y, o.d, o.i); });
  // LimeDroid: worried in the dark, hops on every tick, jumps when all nine are on
  const hop = (a, d, h) => { const q = (t - a) / d; return q > 0 && q < 1 ? h * Math.sin(Math.PI * q) : 0; };
  const lift = hop(lastTick, .45, 70) + hop(joy + .4, .5, 130) + hop(joy + 1, .5, 130), pain = n ? 0 : 1, cheer = t - joy < 2.6 && t > joy ? 1 : 0, look = t - lastTick < 1.4 ? [-11, -5] : [10 * Math.sin(t * .5), 2];
  const q = t % 3.7, lid = q < .14 ? Math.sin(Math.PI * q / .14) : 0;
  poseDroid(droid, { x: 800, y: G + 12, sc: .62, lift, sq: .012 * Math.sin(t * 3), tilt: -3 * pain + 1.4 * Math.sin(t * 2), look, armL: cheer ? [235, 92] : t - lastTick < 1.2 ? [205, 92] : [118, 82], armR: cheer ? [-55 + 14 * Math.sin(t * 14), 92] : [62, 80], lid: Math.max(lid, .42 * pain), pain, happy: n ? 1 : 0, droop: 34 * pain + 3 * Math.sin(t * 2.4), led: n === 9 ? 'lime' : n ? 'calm' : 'red', t, tap: 0 });
  document.documentElement.style.setProperty('--night', (1 - day).toFixed(3));
}

const still = matchMedia('(prefers-reduced-motion: reduce)'), box = svgEl.parentNode;
let seen = false, raf = 0, prev = 0;
const clock = () => performance.now() / 1000 + 20;
// The whole shop, kites to pavement and LimeDroid with his speech bubble (x -60 to 1050), always fits in the part of the
// scene the tick list does not cover. Any extra width shows more street.
function view() { const r = box.getBoundingClientRect(); if (!r.width) return;
  const b = [...document.querySelectorAll('.board')].map(e => e.getBoundingClientRect()).find(e => e.width), free = b && b.left > r.left + 200 ? b.left - r.left - 12 : r.width;
  const k = Math.min(r.height / 1010, free / 1110), w = r.width / k, h = r.height / k, x = Math.max(-250, 495 - free / k / 2); // the drawn street starts at -250
  svgEl.setAttribute('viewBox', `${x.toFixed(0)} ${(950 - h).toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}`); }
function loop(ms) { raf = seen && !still.matches && !document.hidden ? requestAnimationFrame(loop) : 0; if (ms - prev < 30) return; prev = ms; draw(clock()); }
const wake = () => { if (still.matches) { part.forEach(p => { p.t = -99; }); BIRDS.forEach(o => { o.t1 = -99; }); lastTick = joy = -99; draw(40, true); } else if (!raf && seen) raf = requestAnimationFrame(loop); };
window.Shop = {
  view,
  // the client's own name on the sign: one line, or two when the name is long. The juice logo and juice board are not theirs, so they go.
  async name(raw) { const name = raw.trim().toUpperCase(); try { await document.fonts.load('62px Anton', name); } catch { /* falls back to the next font */ }
    const signs = [...svg.querySelectorAll('text')].filter(e => e.textContent === 'YOUR SHOP'), w = name.split(/\s+/);
    signs.forEach(e => { const fit = lines => { e.replaceChildren(...lines.map(l => { const s = document.createElementNS(NS, 'tspan'); s.textContent = l; return s; })); set(e, { 'font-size': 60, 'letter-spacing': 2 }); return Math.min(/[^\x00-\x7f]/.test(name) ? 48 : 60, 60 * 350 / Math.max(...[...e.children].map(s => s.getComputedTextLength()))); };
      let z = fit([name]), two = false; if (z < 40 && w.length > 1) { const cut = w.slice(1).map((_, i) => [w.slice(0, i + 1).join(' '), w.slice(i + 1).join(' ')]).sort((a, b) => Math.max(a[0].length, a[1].length) - Math.max(b[0].length, b[1].length))[0], z2 = Math.min(33, fit(cut)); if (z2 > z) { z = z2; two = true; } else z = fit([name]); }
      set(e, { 'font-size': z.toFixed(1), 'letter-spacing': (2 * z / 60).toFixed(2) }); [...e.children].forEach((s, i) => set(s, { x: 350, y: (346 + z * .43 + (two ? (i - .5) * 36 : 0)).toFixed(1) }));
      if (e.getAttribute('fill') === 'none') set(e, { fill: '#2A2430', stroke: 'none' }); });
    [...W2.sign.children].forEach(e => { if (e.tagName === 'g') show(e, false); });
    const board = [...W2.ch.querySelectorAll('text')]; ['COME', 'IN', 'We are on', 'Google'].forEach((x, i) => { if (board[i]) board[i].textContent = x; }); draw(clock(), true); },
  // parts already done when a client comes back: no replay, they are just there
  start(list) { part.forEach((p, i) => { p.on = list.includes(i); p.t = -99; }); BIRDS.forEach((o, k) => { o.on = k < list.length; o.t1 = -99; }); draw(clock(), true); },
  set(i, on) { const t = clock(); part[i].on = on; part[i].t = t; if (on) lastTick = t; const n = part.filter(p => p.on).length; if (n === 9) joy = t;
    BIRDS.forEach((o, k) => { const want = k < n; if (want && !o.on) o.t1 = t + 1.1; o.on = want; }); wake(); },
  // for pictures: everything settled
  pose(list) { part.forEach((p, i) => { p.on = list.includes(i); p.t = -99; }); BIRDS.forEach((o, k) => { o.on = k < list.length; o.t1 = -99; }); seen = false; lastTick = joy = -99; draw(41, true); },
  part: WD, droid
};
new ResizeObserver(view).observe(box); view(); draw(clock(), true);
new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(box);
document.addEventListener('visibilitychange', wake); still.addEventListener('change', wake);
