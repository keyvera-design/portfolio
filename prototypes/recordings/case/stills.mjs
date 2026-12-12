// Captures single phones from the prototypes as transparent 2x PNGs for the case-study tiles.
// usage: node case/stills.mjs   (prototypes served on :4400)
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const OUT = '../../src/assets/work/case';
fs.mkdirSync(OUT, { recursive: true });
const sd = 'http://localhost:4400/styledrop/?embed', lq = 'http://localhost:4400/loqal/?embed', lb = 'http://localhost:4400/loqal-before/?embed';
const S = {
  'sd-offer': [sd + '#quiz', [['js', "P.reset('offer')"]]],
  'sd-quiz': [sd + '#quiz', [['js', "P.reset('offer')"], ['tap', '[data-act=quizStart]'], ['tap', '[data-act=answer][data-arg=q-2]']]],
  'sd-home': [sd + '#tour', []],
  'sd-feed': [sd + '#feed', []],
  'sd-look': [sd + '#feed', [['tap', '[data-go=feedLook]'], ['wait', 1500]]],
  'sd-capsule': [sd + '#tour', [['tap', '[data-go=capsule]']]],
  'sd-stylist': [sd + '#stylist', []],
  'sd-book': [sd + '#stylist', [['tap', '[data-sheet=sessions]'], ['tap', '[data-act=pickSession]'], ['tap', '[data-act=time]']]],
  'sd-booked': [sd + '#stylist', [['tap', '[data-sheet=sessions]'], ['tap', '[data-act=pickSession]'], ['tap', '[data-act=time]'], ['tap', '[data-act=toConfirm]'], ['tap', '[data-act=confirmBooking]'], ['wait', 1200]]],
  'sd-wish': [sd + '#closet', [['js', "P.go('wish')"]]],
  'sd-closet': [sd + '#closet', [['js', "P.go('closet')"]]],
  'sd-moodboard': [sd + '#closet', [['js', "P.go('moodboard')"]]],
  'lq-home': [lq + '#browse', []],
  'lb-cart': [lb + '#checkout', []],
  'lb-checkout': [lb + '#checkout', [['tap', '[data-go=checkout]']]],
  'lb-delivery': [lb + '#checkout', [['tap', '[data-go=checkout]'], ['tap', '[data-sheet=delivery]']]],
  'lq-cart': [lq + '#checkout', []],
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
  await p.addStyleTag({ content: 'html,body{background:transparent!important}.device{box-shadow:none!important}.toast{display:none!important}*{caret-color:transparent}' });
  await p.evaluate(() => document.documentElement.style.setProperty('--s', '1'));
  await sleep(900);
  for (const [k, a] of steps) {
    if (k === 'js') { await p.evaluate(a); await sleep(900); }
    else if (k === 'wait') await sleep(a);
    else if (k === 'tap') {
      const h = await p.evaluateHandle((sel) => [...document.querySelectorAll(sel)].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height && !e.closest('[inert]'); }).at(-1) || null, a);
      if (!(await h.evaluate((e) => !!e))) throw new Error(name + ': not found ' + a);
      await h.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      await sleep(300);
      await h.click();
      await sleep(1100);
    }
  }
  await sleep(500);
  await (await p.$('.device')).screenshot({ path: `${OUT}/${name}.png`, omitBackground: true });
  console.log('ok', name);
}
await b.close();
