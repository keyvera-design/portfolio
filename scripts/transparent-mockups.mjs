// Makes the work-card mockups transparent so the card colour (light or dark) shows through.
// The exports have the phones on a flat card colour B with soft shadows. Starting from the image edges,
// flood through pixels that are B or B darkened (a shadow: p ≈ k·B) and turn them into black at alpha 1−k;
// the page-grey rounded corners become fully transparent. The flood stops at the phone bezels, so
// screen content is never touched.
// Run: node scripts/transparent-mockups.mjs  (reads and overwrites src/assets/work/{lupa,loqal,styledrop}.png)
import sharp from 'sharp';

const cards = { lupa: [227, 236, 211], loqal: [249, 222, 210], styledrop: [218, 218, 215] };
const PAGE = [244, 244, 245];

for (const [name, B] of Object.entries(cards)) {
  const file = `src/assets/work/${name}.png`;
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const out = Buffer.from(data);
  const seen = new Uint8Array(W * H);
  const shade = (i) => {
    const p = [data[i], data[i + 1], data[i + 2]];
    if (p.every((v, c) => Math.abs(v - PAGE[c]) <= 3)) return 0; // page corner → fully transparent
    const ks = p.map((v, c) => v / B[c]);
    const k = (ks[0] + ks[1] + ks[2]) / 3;
    if (k > 1.02 || k < 0.35) return -1; // lighter than the card, or bezel-dark: not background
    if (Math.max(...ks) - Math.min(...ks) > 0.035) return -1; // different hue: content, not a shadow
    return 1 - Math.min(1, k); // shadow darkness
  };
  const stack = [];
  // seed from the top and side edges only: in some exports the phones run off the bottom edge,
  // and their screens can share the card colour (Lupa's UI uses the same green)
  for (let x = 0; x < W; x++) stack.push(x);
  for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1);
  let n = 0;
  while (stack.length) {
    const j = stack.pop();
    if (seen[j]) continue;
    seen[j] = 1;
    const a = shade(j * 4);
    if (a < 0) continue;
    const i = j * 4;
    out[i] = out[i + 1] = out[i + 2] = 0;
    out[i + 3] = Math.round(Math.min(1, a * 1.15) * 255);
    n++;
    const x = j % W, y = (j / W) | 0;
    if (x > 0) stack.push(j - 1);
    if (x < W - 1) stack.push(j + 1);
    if (y > 0) stack.push(j - W);
    if (y < H - 1) stack.push(j + W);
  }
  await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png({ compressionLevel: 9 }).toFile(file + '.tmp');
  const { rename } = await import('node:fs/promises');
  await rename(file + '.tmp', file);
  console.log(name, `${((n / (W * H)) * 100).toFixed(1)}% made transparent`);
}
