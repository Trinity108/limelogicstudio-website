// The private client guide: /google/c/<token>/ and its clips. One token per paying client, no password.
// private/ is not in git (this repo is public). deploy.sh puts the client list and the clips in place.
// Add a client or switch one off with google-src/client.py, then deploy.
import CLIENTS from '../../../private/google-clients.json';
import GUIDE from '../../../private/google-words.json';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const wa = text => 'https://wa.me/18687053555?text=' + encodeURIComponent(text);
const SAFE = { 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' };

const page = (title, body) => `<!doctype html><html lang="en-TT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="robots" content="noindex, nofollow"><meta name="referrer" content="no-referrer"><meta name="theme-color" content="#1F3468">
<link rel="icon" href="/assets/images/favicon.ico"><link rel="stylesheet" href="/css/google.css?v=20261207"></head><body>${body}<script src="/js/google.js?v=20261207" defer></script></body></html>`;
const html = (status, title, body) => new Response(page(title, body), { status, headers: { ...SAFE, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store' } });
const gone = () => html(404, 'This link is not working', `<main class="gone"><h1>This link is not working.</h1><p>Check that you opened the whole link we sent you. Still stuck? Message us and we'll send it again.</p><a class="btn" href="${wa('Hi, my Google guide link is not working.')}">Message us on WhatsApp</a></main>`);

const box = (title, id, text, button) => `<div class="paste"><h3>${title}</h3><p class="txt" id="${id}">${esc(text)}</p><button class="btn" type="button" data-copy="${id}">${button}</button></div>`;
const extras = {
  5: c => c.services?.length ? `<div class="paste"><h3>Your services</h3><ol>${c.services.map((s, i) => `<li><p class="txt" id="sv${i}">${esc(s)}</p><button class="btn" type="button" data-copy="sv${i}">Copy service ${i + 1}</button></li>`).join('')}</ol></div>` : '',
  6: c => c.description ? box('Your description', 'my-description', c.description, 'Copy description') : '',
  7: c => c.whatsapp ? box('Your WhatsApp link', 'my-whatsapp', 'https://wa.me/' + c.whatsapp, 'Copy link') : ''
};

function guide(c) {
  const steps = Object.keys(GUIDE.clips).map(Number).sort((a, b) => a - b).map(n => { const g = GUIDE.clips[n]; return `<li id="clip-${n}"><h2>${n} of 9: ${esc(g.title)}</h2>
<div class="frame"><video controls playsinline preload="none" width="1920" height="1080" poster="poster-${n}.webp" src="clip-${n}.mp4" aria-label="Clip ${n}, ${esc(g.title)}"></video></div>
${extras[n]?.(c) ?? ''}<details><summary>Read what it says</summary><p>${esc(g.words)}</p></details>
<a class="help" href="${wa(`Hi, I'm stuck on clip ${n}, ${g.title}.`)}" target="_blank" rel="noopener">Stuck? Message us about clip ${n}</a></li>`; }).join('');
  return html(200, `Google guide for ${c.name}`, `<header class="guide-top"><div class="top"><span class="logo"><img src="/assets/google/logo-v1.webp" width="458" height="184" alt="LimeLogic Media Lab"></span></div>
<div class="in"><h1>Put ${esc(c.name)} on Google</h1><p>Nine short clips. Watch one, do one, then come back for the next. Use a computer for the Google part.</p><p>This page is yours. Please don't share the link.</p></div></header>
<div class="wall"><main><ol class="steps">${steps}</ol></main></div>
<footer class="street"><p>Last checked against Google: ${esc(GUIDE.checked)}</p><p>LimeLogic Media Lab, Trinidad and Tobago</p></footer>`);
}

// iPhones only play video when the server answers byte ranges, so answer them here whatever the asset store does.
async function file(env, request, name) {
  const r = await env.ASSETS.fetch(new URL(`/google/guide-files/${GUIDE.dir}/${name}`, request.url));
  if (!r.ok) return gone();
  const h = new Headers({ ...SAFE, 'Content-Type': name.endsWith('.mp4') ? 'video/mp4' : 'image/webp', 'Cache-Control': 'private, max-age=3600', 'Accept-Ranges': 'bytes' });
  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
  if (!m || (!m[1] && !m[2])) return new Response(r.body, { headers: h });
  const buf = await r.arrayBuffer(), size = buf.byteLength;
  const a = m[1] ? +m[1] : Math.max(0, size - +m[2]), b = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (a > b || a >= size) return new Response(null, { status: 416, headers: { ...Object.fromEntries(h), 'Content-Range': `bytes */${size}` } });
  h.set('Content-Range', `bytes ${a}-${b}/${size}`); h.set('Content-Length', String(b - a + 1));
  return new Response(buf.slice(a, b + 1), { status: 206, headers: h });
}

export async function onRequestGet({ request, env, params }) {
  const [token = '', name = '', more] = params.path || [];
  const c = Object.hasOwn(CLIENTS, token) ? CLIENTS[token] : null;
  if (!c || c.off || more !== undefined) return gone();
  if (name) return /^(clip|poster)-[1-9]\.(mp4|webp)$/.test(name) ? file(env, request, name) : gone();
  const url = new URL(request.url);
  if (!url.pathname.endsWith('/')) return new Response(null, { status: 302, headers: { ...SAFE, Location: url.pathname + '/', 'Cache-Control': 'no-store' } });
  return guide(c);
}
