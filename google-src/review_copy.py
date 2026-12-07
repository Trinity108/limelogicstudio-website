"""Single-file copies of the public page and one client guide, to open straight from the Desktop. Nothing goes online.
review_copy.py <local base> <token> <out folder>   (site running with wrangler pages dev)"""
import base64
import re
import sys
import urllib.request

B, tok, out = sys.argv[1:4]


def get(p):
    return urllib.request.urlopen(B + p, timeout=60).read()


def uri(p, kind):
    return f'data:{kind};base64,' + base64.b64encode(get(p)).decode()


css = re.sub(r"url\('\.\.(/assets/[^']+)'\)", lambda m: "url('" + uri(m[1], 'font/woff2' if m[1].endswith('woff2') else 'image/svg+xml') + "')", get('/css/google.css').decode())


def make(path, name, vids):
    h = get(path).decode()
    h = re.sub(r'<link rel="(?:icon|apple-touch-icon|preload)"[^>]*>', '', h)
    h = re.sub(r'<link rel="stylesheet"[^>]*>', lambda m: '<style>' + css + '</style>', h)
    js = ''.join('<script>' + get(s).decode() + '</script>' for s in re.findall(r'<script src="([^"?]+)', h))
    h = re.sub(r'<script src=[^>]*></script>', '', h)
    h = re.sub(r'(src|poster)="(/assets/google/[^"]+\.webp|poster-\d\.webp)"', lambda m: f'{m[1]}="' + uri(m[2] if m[2][0] == '/' else path + m[2], 'image/webp') + '"', h)
    h = h.replace('href="/', 'href="https://limelogicstudio.com/')
    blobs = ''
    for i, v in enumerate(vids):
        h = h.replace(f'<source src="{v}" type="video/mp4">', '').replace(f' src="{v}"', f' data-v="{i}"')
        blobs += f'<script type="text/plain" id="v{i}">' + base64.b64encode(get(v if v[0] == '/' else path + v)).decode() + '</script>'
    h = h.replace('id="clip1"', 'id="clip1" data-v="0"')
    play = ("<script>document.querySelectorAll('[data-v]').forEach(v=>{const b=atob(document.getElementById('v'+v.dataset.v).textContent),a=new Uint8Array(b.length);"
            "for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);v.src=URL.createObjectURL(new Blob([a],{type:'video/mp4'}))})</script>")
    h = h.replace('</body>', blobs + play + js + '</body>')
    with open(f'{out}/{name}.html', 'w') as f:
        f.write(h)
    print(name, len(h) // 1_000_000, 'MB')


make('/google/', '1 OPEN THIS - the public Google page', ['/assets/google/clip-1-v1.mp4'])
make(f'/google/c/{tok}/', '2 THEN THIS - what a paying client sees', [f'clip-{n}.mp4' for n in range(1, 10)])
