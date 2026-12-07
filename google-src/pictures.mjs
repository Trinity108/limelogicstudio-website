// Draws the share picture from the live shop.
// node google-src/pictures.mjs   (needs playwright; NODE_PATH or run from a folder that has it)
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path';
const require = createRequire('/Users/homebass/Projects/limelogic-style-swatches/package.json');
const { chromium } = require('playwright');
const root = path.join(path.dirname(new URL(import.meta.url).pathname), '..'), b64 = f => fs.readFileSync(path.join(root, f)).toString('base64');
const font = (n, f) => `@font-face{font-family:${n};src:url(data:font/woff2;base64,${b64('assets/fonts/' + f)});font-weight:100 1000}`;
const doc = (w, h, extra) => `<!doctype html><style>${font("'DM Sans'", 'DMSans-Variable.woff2')}${font('Anton', 'Anton-subset.woff2')}${font("'Clash Display'", 'ClashDisplay-Variable.woff2')}
body{margin:0}#b{position:relative;width:${w}px;height:${h}px;overflow:hidden}svg{width:100%;height:100%;display:block}</style><div id="b"><svg id="shop" preserveAspectRatio="xMidYMax slice"></svg>${extra}</div>`;
const br = await chromium.launch();
async function shot(w, h, extra, fn, out) {
  const p = await br.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => { throw e; });
  await p.setContent(doc(w, h, extra)); await p.evaluate(() => Promise.all(['400 40px Anton', '700 40px "Clash Display"', '700 40px "DM Sans"'].map(f => document.fonts.load(f))));
  await p.addScriptTag({ content: fs.readFileSync(path.join(root, 'js/google-shop.js'), 'utf8') }); await p.waitForTimeout(300); await p.evaluate(fn);
  await p.screenshot({ path: out }); await p.close(); console.log(out);
}
const tmp = process.argv[2] || '/tmp';
await shot(1200, 630, `<div style="position:absolute;right:56px;top:36px;width:520px;font:700 92px/.95 'Clash Display';color:#0D1B2A">Can people find you?</div>`,
  () => { Shop.pose([1, 2, 3, 4, 5, 6, 8]); Shop.part.clouds.forEach(o => { o.g.style.display = 'none'; }); document.getElementById('shop').setAttribute('viewBox', '-130 -60 1886 990'); }, tmp + '/og.png');
await br.close();
