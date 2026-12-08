// Uses the page like a visitor and takes pictures.  node test_page.mjs <base> <sample token> <out folder> [ordinary client token]
import { createRequire } from 'node:module';
const { chromium } = createRequire('/Users/homebass/Projects/limelogic-style-swatches/package.json')('playwright');
const [base, token, out, plain] = process.argv.slice(2); let fails = 0;
const ok = (n, y, i = '') => { if (!y) fails++; console.log(y ? 'PASS' : 'FAIL', n, i); };
const br = await chromium.launch();
const facts = p => p.evaluate(() => {
  const small = [], tiny = [];
  document.querySelectorAll('body *').forEach(e => { if (e.closest('svg') || !e.getClientRects().length) return; const own = [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim()); if (own && parseFloat(getComputedStyle(e).fontSize) < 18) small.push(e.tagName + ':' + e.textContent.trim().slice(0, 20)); });
  document.querySelectorAll('a,button,summary,label:has(input)').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && !e.classList.contains('skip') && r.height < 42) tiny.push(Math.round(r.height) + ':' + e.textContent.trim().slice(0, 24)); });
  return { wide: document.documentElement.scrollWidth - innerWidth, small, tiny, broken: [...document.images].filter(i => i.complete && !i.naturalWidth).length };
});
for (const [name, w, h, touch] of [['phone360', 360, 740, true], ['phone390', 390, 844, true], ['tablet', 820, 1180, true], ['laptop', 1366, 768, false], ['desk', 1920, 1080, false]]) {
  const cx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: touch ? 2 : 1, hasTouch: touch, permissions: ['clipboard-read', 'clipboard-write'] });
  const p = await cx.newPage(), errs = [], posts = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); p.on('request', r => { if (/cloudflareinsights\.com/.test(r.url())) return; /* Cloudflare's own page counter, on the live site only */ if (r.method() !== 'GET' || !r.url().startsWith(base) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) posts.push(r.url()); });
  await p.goto(base + '/google/'); await p.waitForTimeout(900); await p.screenshot({ path: `${out}/${name}-1hero.png` });
  const f = await facts(p); ok(name + ' no sideways scroll', f.wide <= 0, f.wide); ok(name + ' no text under 18 px', !f.small.length, f.small.join('|')); ok(name + ' tap targets', !f.tiny.length, f.tiny.join('|')); ok(name + ' pictures load', !f.broken);
  const shot = async n => { await p.evaluate(() => document.getElementById('check').scrollIntoView({ behavior: 'instant' })); await p.waitForTimeout(2600); await p.screenshot({ path: `${out}/${name}-${n}.png` }); };
  await shot('2dark');
  const boxes = p.locator('#ticks input');
  for (const i of [0, 2, 4, 6]) await boxes.nth(i).check();
  ok(name + ' tick says why', await p.textContent('#why') === 'They message you straight from Google.'); ok(name + ' reason is on screen while ticking', await p.locator('#why').evaluate(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }));
  ok(name + ' reason never covers the shop', await p.evaluate(() => document.getElementById('why').getBoundingClientRect().bottom <= document.querySelector('.scene').getBoundingClientRect().top + 1)); ok(name + ' every reason fits its strip', await p.evaluate(() => { const w = document.getElementById('why'), was = w.textContent, r = [...document.querySelectorAll('#ticks input')].every(b => { w.textContent = b.dataset.do + ' so ' + b.dataset.so + '.'; return w.scrollHeight <= w.clientHeight; }); w.textContent = was; return r; }));
  ok(name + ' next step with its reason', (await p.textContent('#result')).includes('Next, get verified so your changes show on Google.'));
  ok(name + ' every box has a reason', await boxes.evaluateAll(b => b.every(x => x.dataset.do && x.dataset.so)));
  ok(name + ' count', await p.textContent('#count') === '4 of 9', await p.textContent('#result')); await shot('3four');
  const m4 = decodeURIComponent((await p.getAttribute('#wa-us', 'href')).split('text=')[1]); ok(name + ' message lists what is left', m4.includes('get verified') && !m4.includes('set my hours') && m4 === await p.textContent('#typed'));
  for (const i of [1, 3, 5, 7, 8]) await boxes.nth(i).check();
  await shot('4all'); ok(name + ' all nine', (await p.textContent('#result')).startsWith("All nine") && await p.isHidden('#finish'));
  await boxes.nth(3).uncheck(); ok(name + ' empty box says why', await p.textContent('#why') === 'Add your logo and cover photo so they know what to look for when they reach.'); ok(name + ' one left', (await p.textContent('#result')).startsWith('One step left'), await p.textContent('#result'));
  await p.fill('#wa-n', '868 555 0123'); ok(name + ' wa link', await p.textContent('#wa-l') === 'https://wa.me/18685550123');
  await p.click('[data-copy=wa-l]'); ok(name + ' wa copied', await p.evaluate(() => navigator.clipboard.readText()) === 'https://wa.me/18685550123');
  if (name === 'laptop') for (const [v, want] of [['5550123', '18685550123'], ['1-868-555-0123', '18685550123'], ['+1 (868) 555-0123', '18685550123'], ['+44 7700 900123', '447700900123'], ['00447700900123', '447700900123'], ['555', null], ['+1 868 555', null], ['', null]]) {
    await p.fill('#wa-n', v); const vis = await p.isVisible('#wa-o'); ok('number ' + v, want ? await p.textContent('#wa-l') === 'https://wa.me/' + want : !vis); }
  await p.fill('#wa-n', '868 555 0123');
  for (const k of ['food', 'salon', 'shop', 'mechanic', 'services']) {
    await p.locator(`[name=kind][value=${k}]`).check({ force: true }); await p.click('#eg-use'); const v = await p.inputValue('#de-t');
    ok(`${name} example ${k}`, v === await p.textContent('#eg-t') && v.startsWith('[Business name]') && v.length < 750 && !/juice/i.test(v) && /blanks left/.test(await p.textContent('#de-m')), v.length); }
  await p.locator('.tools').screenshot({ path: `${out}/${name}-5eg.png` });
  ok(name + ' 70% credited to Google, above the prices', await p.evaluate(() => { const f = document.querySelector('.proof'); return f.textContent.includes('Google says') && !!(f.compareDocumentPosition(document.getElementById('pick')) & 4); }));
  ok(name + ' no juice on the public page', !/juice/i.test(await p.evaluate(() => document.querySelector('.tools').innerText + document.querySelector('#de-t').placeholder)));
  await p.fill('#de-t', 'My own words.'); ok(name + ' warns before replacing their words', await p.textContent('#eg-use') === 'Replace my words with this' && await p.textContent('#de-m') === '');
  await p.fill('#de-t', 'x'.repeat(760)); ok(name + ' over limit', (await p.textContent('#de-n')) === '760 of 750. Cut 10.');
  await p.fill('#de-t', 'We make fresh juice. See www.shop.com'); ok(name + ' web address warning', (await p.textContent('#de-m')).length > 0);
  await p.fill('#de-t', 'We make fresh juice and hot lunch, Monday to Friday.');
  await p.locator('.chalk input').nth(1).check({ force: true }); ok(name + ' price picked', (await p.textContent('#typed')).includes('TT$950'));
  for (const [n, s] of [['5tools', '.tools'], ['6prices', '.prices']]) { await p.locator(s).screenshot({ path: `${out}/${name}-${n}.png` }); }
  await p.evaluate(() => scrollTo({ top: 1e6, behavior: 'instant' })); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${name}-7foot.png` });
  ok(name + ' nothing sent anywhere', !posts.length, posts.join(' ')); ok(name + ' no errors', !errs.length, errs.join(' | '));
  await p.goto(`${base}/google/c/${token}/`); await p.waitForTimeout(900); await p.screenshot({ path: `${out}/${name}-8start.png` });
  ok(name + ' sample says DEMO', (await p.textContent('.demo')).includes('This is a sample.'));
  const chk = async w => { const g = await facts(p); ok(`${name} guide ${w} fits`, g.wide <= 0 && !g.small.length && !g.tiny.length && !g.broken, JSON.stringify(g)); }; await chk('start');
  ok(name + ' guide opens on the start screen', await p.isVisible('#start') && !(await p.locator('.step:visible').count()));
  await p.click('#begin'); const on = n => p.locator(`#clip-${n}`); const press = n => on(n).locator('.done').click();
  await p.waitForTimeout(300); ok(name + ' guide step 1 only', await p.locator('.step .done:visible').count() === 1); await press(1);
  await p.waitForTimeout(200); ok(name + ' guide done brings step 2', await on(2).locator('.done').isVisible()); await on(2).locator('.skip-step').click(); await press(3); await press(4);
  await p.waitForTimeout(2400); await p.screenshot({ path: `${out}/${name}-9step5.png`, fullPage: true }); await chk('step 5');
  if (w >= 1000) ok(name + ' guide step 5 buttons on the first screen', await on(5).locator('.done').evaluate(e => e.getBoundingClientRect().bottom <= innerHeight), await on(5).locator('.done').evaluate(e => [Math.round(e.getBoundingClientRect().bottom), innerHeight].join('/')));
  await p.click('[data-copy=sv1]'); ok(name + ' guide copy', (await p.evaluate(() => navigator.clipboard.readText())).startsWith('Hot lunch') && await p.locator('.paste li.did').count() === 1);
  await on(5).locator('.sound').click(); await p.waitForTimeout(900); ok(name + ' guide clip plays', await on(5).locator('video').evaluate(v => !v.paused && v.currentTime > 0));
  await p.click('.rail li:nth-child(6) a'); await p.waitForTimeout(300); ok(name + ' guide leaving a step stops its clip', await on(5).locator('video').evaluate(v => v.paused)); await p.screenshot({ path: `${out}/${name}-9step6.png` });
  await p.goBack(); await p.waitForTimeout(200); ok(name + ' guide back button works', await on(5).locator('.done').isVisible());
  await p.goto(`${base}/google/`); await p.goto(`${base}/google/c/${token}/`); await p.waitForTimeout(400); ok(name + ' guide remembers, lands on skipped step 2', await on(2).locator('.done').isVisible() && await p.locator('.rail .did').count() === 3);
  await press(2); for (const n of [5, 6, 7, 8, 9]) await press(n); await p.waitForTimeout(3200); ok(name + ' guide ends open', await p.isVisible('#end') && await p.locator('.rail .did').count() === 9);
  if (w >= 1000) ok(name + ' guide end panel clear of LimeDroid', await p.evaluate(() => Shop.droid.g.getBoundingClientRect().right < document.querySelector('#end').getBoundingClientRect().left + 20)); await p.screenshot({ path: `${out}/${name}-9end.png` }); await chk('end');
  await p.click('.rail li:nth-child(3) a'); await on(3).locator('.skip-step').click(); ok(name + ' guide can un-tick', await p.locator('.rail .did').count() === 8);
  ok(name + ' guide no errors', !errs.length, errs.join(' | '));
  if (plain) { await p.goto(`${base}/google/c/${plain}/`); ok(name + ' a real client never sees DEMO', !(await p.locator('.demo').count()) && !/demo|sample/i.test(await p.textContent('body'))); }
  if (name === 'phone360') { await p.goto(`${base}/google/c/nope/`); await p.screenshot({ path: `${out}/${name}-x-gone.png` }); }
  await cx.close();
}
await br.close(); console.log('VERDICT', fails ? 'FAIL' : 'PASS', fails);
