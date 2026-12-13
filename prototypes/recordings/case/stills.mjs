// Captures single phones from the prototypes as transparent 2x PNGs for the case-study tiles.
// usage: node case/stills.mjs   (prototypes served on :4400)
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const OUT = '../../src/assets/work/case';
fs.mkdirSync(OUT, { recursive: true });
const sd = 'http://localhost:4400/styledrop-feed/index.html?embed', lq = 'http://localhost:4400/loqal/?embed', lb = 'http://localhost:4400/loqal-before/?embed';
// the LOQAL case now shows the improved prototype (loqal-next); lq-* and lb-* stay for the previous checkout
const lqn = 'http://localhost:4400/loqal-next/?embed';
const gifts = [['js', 'P.actions.openSearch()'], ['js', "P.actions.srGo('gifts')"]];
// StyleDrop comes from the newer single-file prototype: its phone is .phone, with a 9px bezel drawn as a shadow
const add = (i, size) => [['tap', `.look[data-i='0'] .thumb[data-item='${i}']`], ...(size ? [['tap', `#sheetBody .size:nth-child(${size})`]] : []), ['tap', '#add'], ['tap', '#keep']];
const S = {
  'sd-offer': [sd + '#quiz', []],
  'sd-quiz': [sd + '#quiz', [['tap', '[data-q=start]'], ['tap', "#qzView [data-o='2']"]]],
  'sd-home': [sd + '#home', []],
  // second look, paused half way: she stands in the middle, her face clear of the status bar, the progress bar half full
  'sd-feed': [sd + '#feed', [['js', "{ const r = document.querySelector('#reel'); r.scrollTop = r.clientHeight }"], ['wait', 300],
    // the local server can't seek, so let it play to the 2s mark and pause there
    ['js', "(async () => { const v = document.querySelectorAll('.look video')[1]; await new Promise((r) => { const t = setInterval(() => { if (v.currentTime >= 2) { v.pause(); clearInterval(t); r(); } }, 20); }); })()"]]],
  'sd-item': [sd + '#feed', [['tap', ".look[data-i='0'] .thumb[data-item='1']"], ['tap', '#sheetBody .size:nth-child(2)'], ['wait', 600]]],
  'sd-added': [sd + '#feed', [['tap', ".look[data-i='0'] .thumb[data-item='1']"], ['tap', '#sheetBody .size:nth-child(2)'], ['tap', '#add'], ['wait', 600]]],
  'sd-stylist': [sd + '#home', [['js', "go('stylist', 'Clara Monroe')"]]],
  'sd-book': [sd + '#home', [['js', "go('stylist', 'Clara Monroe')"], ['tap', '.sact [data-book]'], ['tap', "#sheetBody [data-s='1']"], ['tap', "#sheetBody [data-d='15']"], ['tap', "#sheetBody [data-t='11:41 AM']"]]],
  'sd-booked': [sd + '#home', [['js', "go('stylist', 'Clara Monroe')"], ['tap', '.sact [data-book]'], ['tap', "#sheetBody [data-s='1']"], ['tap', '#bkGo'], ['tap', '#bkOk'], ['wait', 800]]],
  'sd-cart': [sd + '#feed', [...add(1, 2), ...add(0, 3), ['js', "go('cart')"]]],
  'sd-closet': [sd + '#closet', []],
  'sd-profile': [sd + '#profile', []],
  'lq-home': [lq + '#browse', []],
  'lb-cart': [lb + '#checkout', []],
  'lb-checkout': [lb + '#checkout', [['tap', '[data-go=checkout]']]],
  'lb-delivery': [lb + '#checkout', [['tap', '[data-go=checkout]'], ['tap', '[data-sheet=delivery]']]],
  'lq-cart': [lq + '#checkout', []],
  'lqn-home': [lqn + '#browse', []],
  'lqn-home-dark': [lqn + '&dark#browse', []],
  'lqn-search': [lqn + '#browse', [['js', 'P.state.cart = []; P.set({})'], ...gifts, ['tap', '[data-act=srAdd][data-arg=honey]'], ['tap', '[data-act=srAdd][data-arg=notes]']]],
  'lqn-item': [lqn + '#item', [['wait', 900]]],
  'lqn-cart': [lqn + '#checkout', []],
  'lqn-checkout': [lqn + '#checkout', [['tap', '[data-act=checkout]']]],
  'lqn-applepay': [lqn + '#checkout', [['tap', '[data-act=checkout]'], ['js', "document.querySelector('[data-screen=checkout] .scroll').scrollTop = 400"], ['tap', '[data-act=confirmPay]']]],
  'lqn-placed': [lqn + '#checkout', [['tap', '[data-act=checkout]'], ['tap', '[data-act=confirmPay]'], ['tap', '[data-act=sideButton]'], ['wait', 3500]]],
  'lqn-offer': [lqn + '#plus', [['tap', '[data-act=plan][data-arg=yearly]']]],
  'lqn-plus-pay': [lqn + '#plus', [['tap', '[data-act=plan][data-arg=yearly]'], ['tap', '[data-act=startTrial]']]],
  'lqn-welcome': [lqn + '#plus', [['tap', '[data-act=plan][data-arg=yearly]'], ['tap', '[data-act=startTrial]'], ['tap', '.sheet [data-act=confirmPay]'], ['wait', 3400], ['tap', '[data-act=plusOk]'], ['wait', 1200]]],
  'lqn-wish': [lqn + '#browse', [['js', "P.go('wish')"]]],
  'lqn-track': [lqn + '#browse', [['js', "P.actions.track('TXN-788410071')"], ['wait', 1200]]],
  'lqn-profile': [lqn + '#profile', []],
  'lq-delivery': [lq + '#checkout', [['tap', '[data-act=checkout]'], ['tap', '[data-sheet=delivery]']]],
  'lq-pay': [lq + '#checkout', [['tap', '[data-act=checkout]'], ['tap', '[data-go=confirm]'], ['tap', '[data-act=confirmPay]']]],
  'lq-success': [lq + '#checkout', [['tap', '[data-act=checkout]'], ['tap', '[data-go=confirm]'], ['tap', '[data-act=confirmPay]'], ['tap', '[data-act=sideButton]'], ['wait', 3500]]],
  'lq-offer': [lq + '#plus', [['tap', '[data-act=plan][data-arg=yearly]']]],
  'lq-plus-pay': [lq + '#plus', [['tap', '[data-act=plan][data-arg=yearly]'], ['tap', '[data-act=pay][data-arg=plus]']]],
  'lq-welcome': [lq + '#plus', [['tap', '[data-act=plan][data-arg=yearly]'], ['tap', '[data-act=pay][data-arg=plus]'], ['tap', '[data-act=confirmPay]'], ['wait', 3500]]],
};
const only = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--hide-scrollbars', '--force-color-profile=srgb'] });
const p = await b.newPage();
await p.setViewport({ width: 600, height: 1000, deviceScaleFactor: 2 });
for (const [name, [url, steps]] of Object.entries(S)) {
  if (only.length && !only.includes(name)) continue;
  await p.goto('about:blank');
  await p.goto(url, { waitUntil: 'networkidle0' });
  await p.addStyleTag({ content: 'html,body{background:transparent!important}.device{box-shadow:0 0 0 .5px rgba(0,0,0,.6)!important}.toast{display:none!important}*{caret-color:transparent}' });
  await p.evaluate(() => document.documentElement.style.setProperty('--s', '1'));
  await sleep(900);
  for (const [k, a] of steps) {
    if (k === 'js') { await p.evaluate(a); await sleep(900); }
    else if (k === 'wait') await sleep(a);
    else if (k === 'tap') {
      const h = await p.evaluateHandle((sel) => [...document.querySelectorAll(sel)].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height && !e.closest('[inert]'); }).at(-1) || null, a);
      if (!(await h.evaluate((e) => !!e))) throw new Error(name + ': not found ' + a);
      // scroll only when the target is off screen, and never the phone itself (scrollIntoView would shift it)
      await h.evaluate((e) => { const r = e.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 60) e.scrollIntoView({ block: 'center' }); const ph = document.querySelector('.phone'); if (ph) ph.scrollTop = 0; });
      await sleep(300);
      await h.click();
      await sleep(1100);
    }
  }
  await p.evaluate(() => { const ph = document.querySelector('.phone'); if (ph) ph.scrollTop = 0; });
  await sleep(500);
  // the frame plus the side buttons, which stick out 3px on each side
  const r = await (await p.$('.device')).boundingBox();
  await p.screenshot({ path: `${OUT}/${name}.png`, omitBackground: true, clip: { x: r.x - 4, y: r.y, width: r.width + 8, height: r.height } });
  console.log('ok', name);
}
await b.close();
