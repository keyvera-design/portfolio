// Generates the globe's land texture and country outlines from Natural Earth (world-atlas).
// Run: node scripts/globe-data.mjs  → public/about/land.png, src/data/country-shapes.json
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import sharp from 'sharp';

const W = 4096, H = 2048;
const land = JSON.parse(readFileSync('node_modules/world-atlas/land-50m.json', 'utf8'));
const countries = JSON.parse(readFileSync('node_modules/world-atlas/countries-10m.json', 'utf8'));
const x = (lng) => ((lng + 180) / 360) * W, y = (lat) => ((90 - lat) / 180) * H;
const ringPath = (r) => 'M' + r.map(([lng, lat]) => `${x(lng).toFixed(1)},${y(lat).toFixed(1)}`).join('L') + 'Z';
const polys = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []);

// land mask: white land on black, equirectangular, same orientation as cobe's built-in texture
const lf = feature(land, land.objects.land);
const d = (lf.features ?? [lf]).flatMap((f) => polys(f.geometry)).flatMap((p) => p.map(ringPath)).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%"/><path fill="#fff" fill-rule="evenodd" d="${d}"/></svg>`;
await sharp(Buffer.from(svg)).greyscale().png({ palette: true, colors: 2 }).toFile('public/about/land.png');

// outlines (outer rings, lat/lng) of the countries on the map
const want = { Israel: 'Israel', Belarus: 'Belarus', 'Sri Lanka': 'Sri Lanka', Hungary: 'Hungary', Armenia: 'Armenia', Spain: 'Spain', Japan: 'Japan', Iceland: 'Iceland', Italy: 'Italy', 'United Kingdom': 'United Kingdom', Australia: 'Australia', 'New Zealand': 'New Zealand' };
const out = {};
for (const f of feature(countries, countries.objects.countries).features) {
  const name = Object.keys(want).find((k) => want[k] === f.properties.name);
  if (!name) continue;
  out[name] = polys(f.geometry).map((p) => p[0].map(([lng, lat]) => [+lat.toFixed(3), +lng.toFixed(3)]));
}
writeFileSync('src/data/country-shapes.json', JSON.stringify(out));
console.log('land.png', W, 'x', H, '| shapes:', Object.entries(out).map(([k, v]) => `${k} ${v.map((r) => r.length).join('+')} pts`).join(', '));
