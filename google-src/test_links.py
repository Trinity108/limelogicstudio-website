"""Checks the private guide links on a running site.  test_links.py <base-url> <good-token> [off-token]
Local: ./deploy.sh --stage, then npx wrangler pages dev dist --port 8799"""
import sys
import urllib.error
import urllib.request

B, good, off = sys.argv[1].rstrip('/'), sys.argv[2], (sys.argv[3:] or [None])[0]
fails = 0


class Stay(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a):
        return None


op = urllib.request.build_opener(Stay)


def get(path, rng=None):
    q = urllib.request.Request(B + path, headers={'User-Agent': 'link-test', **({'Range': rng} if rng else {})})
    try:
        r = op.open(q, timeout=60)
    except urllib.error.HTTPError as e:
        r = e
    return r.status, {k.lower(): v for k, v in r.headers.items()}, r.read()


def ok(name, yes, info=''):
    global fails
    fails += not yes
    print('PASS' if yes else 'FAIL', name, info)


G = f'/google/c/{good}/'
s, h, b = get('/google/')
ok('public page opens', s == 200, s)
ok('public page names no clip 2 to 9', not any(f'clip-{n}'.encode() in b for n in range(2, 10)))
s, h, b = get(G)
ok('good link opens', s == 200 and b.count(b'<video') == 9, s)
ok('good link hidden from search, never stored', 'noindex' in h.get('x-robots-tag', '') and 'no-store' in h.get('cache-control', '') and h.get('referrer-policy') == 'no-referrer')
ok('link without the last slash still lands', get(G[:-1])[0] == 302)
full = get(G + 'clip-5.mp4')
ok('clip plays for a client', full[0] == 200 and full[1]['content-type'] == 'video/mp4' and b'ftyp' in full[2][:16], len(full[2]))
n = len(full[2])
for rng, want in (('bytes=0-1', full[2][:2]), ('bytes=1000-', full[2][1000:]), ('bytes=-500', full[2][-500:]), (f'bytes={n - 10}-{n + 99}', full[2][-10:])):
    s, h, b = get(G + 'clip-5.mp4', rng)
    ok('iPhone byte range ' + rng, s == 206 and b == want, h.get('content-range'))
ok('range past the end refused', get(G + 'clip-5.mp4', f'bytes={n + 5}-')[0] == 416)
for p in [f'/google/guide-files/clip-{i}.mp4' for i in range(1, 10)] + ['/google/guide-files/', '/google/guide-files/poster-2.webp', '/google//guide-files/clip-2.mp4', '/google/guide-files%2Fclip-2.mp4', '/google/%67uide-files/clip-2.mp4',
          '/google/c/', '/google/c/wrong/', '/google/c/wrong/clip-2.mp4', '/google/c/constructor/', '/google/c/__proto__/', G + 'clip-10.mp4', G + '../../guide-files/clip-2.mp4',
          '/private/google-clients.json', '/google-src/client.py', '/functions/google/c/[[path]].js', '/assets/google/clip-2-v1.mp4']:
    s, h, b = get(p)
    # an unknown path on this site can answer with a page; what matters is that no clip and no client detail comes out
    ok('shut ' + p, b'ftyp' not in b[:16] and good.encode() not in b and b'<video' not in b and not h.get('content-type', '').startswith(('video', 'image/webp')), s)
ok('folder name never shown to a client', b'guide-files' not in get(G)[2] and 'guide-files' not in str(get(G + 'clip-2.mp4')[1]))
if off:
    ok('switched-off link is dead', get(f'/google/c/{off}/')[0] == 404)
    ok('switched-off clips are dead', get(f'/google/c/{off}/clip-3.mp4')[0] == 404)
print('VERDICT', 'FAIL' if fails else 'PASS', fails)
sys.exit(bool(fails))
