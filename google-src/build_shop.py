"""Join the guide's drawing code and scene.js into js/google-shop.js (one file, nothing global except window.Shop)."""
import os
import re

H = os.path.dirname(os.path.abspath(__file__))
P = '/Users/homebass/Projects/limelogic-google-profile-guide/parlour/'
lib = open(P + 'lib.js').read()
start = lib.index('const clamp=')
helpers = lib[start:lib.index('const svgEl=')] + lib[lib.index('function el('):lib.index('// A line of copy')]
screens = open(P + 'screens.js').read()
soc = screens[screens.index('function soc('):screens.index('function head(')]
soc = re.sub(r"\n  if\(n==='sms'\).*", '', soc)  # not used on the page
w2 = open(P + 'world2.js').read()
out = ("// Built by google-src/build_shop.py. Do not edit here.\n(()=>{\n"
       "const NS='http://www.w3.org/2000/svg',svgEl=document.getElementById('shop'),svg=svgEl;\n"
       "const LIME='#A9CC32',TEAL='#1D9790',NAVY='#0D1B2A',WHITE='#F5F5F0';\n"
       + helpers + open(P + 'droidkit.js').read() + open(P + 'world.js').read() + soc + w2 + open(H + '/scene.js').read() + '\n})();\n')
open(H + '/../js/google-shop.js', 'w').write(out)
print(len(out) // 1000, 'kB')
