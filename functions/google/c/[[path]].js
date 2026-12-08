// The private client guide: /google/c/<token>/ and its clips. One token per paying client, no password.
// private/ is not in git (this repo is public). deploy.sh puts the client list and the clips in place.
// Add a client or switch one off with google-src/client.py, then deploy.
import CLIENTS from '../../../private/google-clients.json';
import GUIDE from '../../../private/google-words.json';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const wa = text => 'https://wa.me/18687053555?text=' + encodeURIComponent(text);
const SAFE = { 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' };

const page = (title, body, attrs = '', scripts = []) => `<!doctype html><html lang="en-TT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="robots" content="noindex, nofollow"><meta name="referrer" content="no-referrer"><meta name="theme-color" content="#0D1B2A">
<link rel="icon" href="/assets/images/favicon.ico"><link rel="stylesheet" href="/css/google.css?v=20261208"><script>document.documentElement.className='js'</script></head><body${attrs}>${body}${scripts.map(f => `<script src="/js/${f}.js?v=20261208" defer></script>`).join('')}</body></html>`;
const html = (status, title, body, attrs, scripts) => new Response(page(title, body, attrs, scripts), { status, headers: { ...SAFE, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store' } });
const gone = () => html(404, 'This link is not working', `<main class="gone"><h1>This link is not working.</h1><p>Check that you opened the whole link we sent you. Still stuck? Message us and we'll send it again.</p><a class="btn" href="${wa('Hi, my Google guide link is not working.')}">Message us on WhatsApp</a></main>`);

// what goes beside the clip: the words to paste, or what the clip says when there is nothing to paste
const row = (id, text, what) => `<li><p class="txt" id="${id}">${esc(text)}</p><button class="btn" type="button" data-copy="${id}" aria-label="Copy ${what}">Copy</button></li>`;
const paste = (title, rows) => `<div class="paste"><h3>${title}</h3><ol>${rows}</ol></div>`;
const extras = {
  5: c => c.services?.length ? paste('Paste these, one at a time', c.services.map((t, i) => row('sv' + i, t, 'service ' + (i + 1))).join('')) : '',
  6: c => c.description ? paste('Paste this description', row('my-description', c.description, 'description')) : '',
  7: c => c.whatsapp ? paste('Paste this link', row('my-whatsapp', 'https://wa.me/' + c.whatsapp, 'WhatsApp link')) : ''
};

function guide(c) {
  const ns = Object.keys(GUIDE.clips).map(Number).sort((a, b) => a - b);
  const rail = ns.map(n => `<li><a href="#clip-${n}" title="${esc(GUIDE.clips[n].title)}">${n}</a></li>`).join('');
  const steps = ns.map(n => { const g = GUIDE.clips[n], x = extras[n]?.(c) ?? ''; return `<section class="step" id="clip-${n}" aria-labelledby="h-${n}">
<div class="watch"><h2 id="h-${n}" tabindex="-1">${n}. ${esc(g.title)}</h2><div class="frame"><video controls playsinline preload="none" width="1920" height="1080" poster="poster-${n}.webp" src="clip-${n}.mp4" aria-label="Clip ${n}, ${esc(g.title)}"></video>
<button class="sound" type="button"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M6 4l14 8-14 8z" fill="currentColor"/></svg>Watch</button></div></div>
<div class="side">${x}<details${x ? '' : ' open'}><summary>Read what it says</summary><p>${esc(g.words)}</p></details></div>
<div class="act"><button class="btn done" type="button">Done, next step</button><button class="btn plain skip-step" type="button">Skip for now</button><a class="help" href="${wa(`Hi, I'm stuck on clip ${n}, ${g.title}.`)}" target="_blank" rel="noopener">Stuck? Message us</a></div></section>`; }).join('');
  return html(200, `Google guide for ${c.name}`, `${c.demo ? '<p class="demo"><b>DEMO</b> This is a sample. Yours will have your own business name and words.</p>' : ''}<header class="gbar"><a href="#start"><img src="/assets/google/logo-v1.webp" width="458" height="184" alt="LimeLogic Media Lab, start of your guide"></a><nav aria-label="Steps"><ol class="rail">${rail}</ol></nav></header>
<main class="room"><div class="scene" aria-hidden="true"><svg id="shop" preserveAspectRatio="xMidYMax slice"></svg></div>
<section class="board" id="start"><h1 tabindex="-1">Let's open your shop on Google.</h1><p>Nine short steps. Watch the clip, do it on Google, then press Done. Your shop opens as you go.</p><p>Use a computer. You can stop any time and come back on the same computer.</p><a class="btn" id="begin" href="#clip-1">Start step 1</a><p class="small">This link is only for ${esc(c.name)}. Please don't share it.</p></section>
<section class="board" id="end"><h1 tabindex="-1">You're open!</h1><p>All nine steps are done. Search for ${esc(c.name)} and see what your customers see. Some changes take a few days to show.</p><a class="btn" href="https://www.google.com/search?q=${encodeURIComponent(c.name)}" target="_blank" rel="noopener">Search my business</a><a class="help" href="${wa('Hi, I finished all nine steps. Can you check my Google profile?')}" target="_blank" rel="noopener">Ask us to look at it</a></section>
${steps}</main><p class="said" id="said" role="status"></p>
<footer class="street"><p>Last checked against Google: ${esc(GUIDE.checked)}</p></footer>`, ` class="guide${c.demo ? ' is-demo' : ''}" data-view="start" data-name="${esc(c.name)}"`, ['google-shop', 'google', 'google-guide']);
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
