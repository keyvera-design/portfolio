// Records a scripted walkthrough of a prototype (embed mode) as a card-sized video.
// usage: node rec.mjs <script.json> [probe]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const cfg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const probe = process.argv[3] === 'probe';
const out = cfg.out;
const W = cfg.w || 1188, H = cfg.h || 1120;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--hide-scrollbars', '--force-color-profile=srgb'],
});
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
await page.goto(cfg.url, { waitUntil: 'networkidle0' });
await page.addStyleTag({ content: `
  html,body{height:100%;margin:0;overflow:hidden}
  body.embed{background:${cfg.bg} !important;display:grid;place-items:center}
  body.embed .stage{transform:translateY(${cfg.dy || 0}px)}
  .tapdot{position:fixed;z-index:99999;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;
    background:rgba(255,255,255,.55);border:3px solid rgba(0,0,0,.18);pointer-events:none;
    animation:tap .55s ease-out forwards}
  @keyframes tap{0%{transform:scale(.4);opacity:0}25%{transform:scale(1);opacity:1}100%{transform:scale(1.5);opacity:0}}
  *{caret-color:transparent}
` });
await page.evaluate((s) => {
  document.documentElement.style.setProperty('--s', s);
  removeEventListener('resize', () => {});
}, String(cfg.scale || 1.08));
// keep our scale even if fit() runs again
await page.evaluate((s) => { new MutationObserver(() => { if (document.documentElement.style.getPropertyValue('--s') !== s) document.documentElement.style.setProperty('--s', s); }).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] }); }, String(cfg.scale || 1.08));
await sleep(cfg.settle || 800);

async function visibleEl(sel) {
  return page.evaluateHandle((sel) => {
    const all = [...document.querySelectorAll(sel)].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height && !e.closest('[inert]'); });
    // prefer the top-most view / open sheet
    return all.at(-1) || null;
  }, sel);
}

async function tap(sel) {
  const h = await visibleEl(sel);
  if (!(await h.evaluate((e) => !!e))) throw new Error('not found: ' + sel);
  const inView = await h.evaluate((e) => { const r = e.getBoundingClientRect(); const sc = document.querySelector('.screen, .phone') || document.body; const pr = sc.getBoundingClientRect(); return r.top >= pr.top + 40 && r.bottom <= pr.bottom - 40; });
  if (!inView) { await h.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' })); await sleep(700); }
  const box = await h.boundingBox();
  const x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.evaluate((x, y) => { const d = document.createElement('div'); d.className = 'tapdot'; d.style.left = x + 'px'; d.style.top = y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 700); }, x, y);
  await sleep(140);
  await page.mouse.click(x, y);
}

async function scroll(dy, sel) {
  await page.evaluate((dy, sel) => {
    let el = sel ? [...document.querySelectorAll(sel)].at(-1) : null;
    if (!el) {
      const ph = document.querySelector('.phone') || document.body; const r = ph.getBoundingClientRect();
      el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      while (el && !(el.scrollHeight > el.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement;
    }
    el?.scrollBy({ top: dy, behavior: 'smooth' });
  }, dy, sel || null);
}

let rec;
if (!probe) rec = await page.screencast({ path: out + '.webm', ffmpegPath: '/opt/homebrew/bin/ffmpeg', fps: 30 });
let n = 0;
for (const st of cfg.steps) {
  const [k, a, b] = st;
  if (k === 'tap') { await tap(a); await sleep(b ?? 1100); }
  else if (k === 'scroll') { await scroll(a, st[3]); await sleep(b ?? 1000); }
  else if (k === 'wait') await sleep(a);
  else if (k === 'js') { await page.evaluate(a); await sleep(b ?? 900); }
  else if (k === 'list') console.log(n+1, await page.evaluate(() => [...document.querySelectorAll('[data-go],[data-act],[data-sheet],[data-back],[data-close]')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&!e.closest('[inert]')}).map(b=>Object.entries(b.dataset).map(([k,v])=>k+'='+v).join(',')+' "'+b.textContent.trim().slice(0,18)+'"').join(' | ')));
  else if (k === 'type') { await page.keyboard.type(a, { delay: 60 }); await sleep(b ?? 500); }
  if (probe) await page.screenshot({ path: `${out}-p${String(++n).padStart(2, '0')}.png` });
}
if (rec) await rec.stop();
await browser.close();
console.log('done', out);
