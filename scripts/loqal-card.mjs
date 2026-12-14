// Builds the LOQAL home-page card picture: two still phones from the case stills (new Home and the one-order
// cart), staggered and running off the bottom edge, on a transparent ground so the card colour shows through
// in both themes. Different on purpose from StyleDrop's card, which is one phone with a looping video.
// Run: node scripts/loqal-card.mjs  (writes src/assets/work/loqal-card.png, 1188x1120 = 2x the 594x560 card)
import sharp from 'sharp';

const W = 1188, H = 1120, PW = 480; // phone width at 2x
const dir = 'src/assets/work/case/';
const phone = async (f) => sharp(dir + f).resize({ width: PW }).png().toBuffer();
const shadow = async (buf) => {
  // a soft drop shadow from the phone's own outline
  const { width, height } = await sharp(buf).metadata();
  const pad = 80;
  const a = await sharp(buf).extractChannel('alpha').toBuffer();
  const black = await sharp({ create: { width, height, channels: 3, background: '#000' } }).joinChannel(a).png().toBuffer();
  return sharp({ create: { width: width + pad * 2, height: height + pad * 2, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: black, left: pad, top: pad }]).blur(28).ensureAlpha(0.22)
    .linear([1, 1, 1, 0.22], [0, 0, 0, 0]).png().toBuffer();
};
const [home, cart] = await Promise.all([phone('lqn-home.png'), phone('lqn-cart.png')]);
const [sHome, sCart] = await Promise.all([shadow(home), shadow(cart)]);
const L = { x: 84, y: 196 }, R = { x: 624, y: 330 };
// compose on a taller canvas (sharp can't place a layer past the edge), then keep the top W x H
const tall = await sharp({ create: { width: W, height: H + 600, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([
    { input: sHome, left: L.x - 80, top: L.y - 80 + 24 },
    { input: home, left: L.x, top: L.y },
    { input: sCart, left: R.x - 80, top: R.y - 80 + 24 },
    { input: cart, left: R.x, top: R.y },
  ])
  .png().toBuffer();
await sharp(tall).extract({ left: 0, top: 0, width: W, height: H }).png().toFile('src/assets/work/loqal-card.png');
console.log('ok');
