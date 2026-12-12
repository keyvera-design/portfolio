// Interactive globe for the About page (Figma: "Interactive globe — Portfolio (monochrome)").
// cobe draws the globe; pins are real <button>s placed from cobe's marker anchors.
// Zoom works like a maps app: the globe grows towards the cursor or pinch until the map fills the
// whole area, getting denser (more, smaller dots) so countries keep their real outline up close.
// cobe is vendored in src/vendor/cobe.js with a small shader patch to allow those dense maps.
import createGlobe from '../vendor/cobe.js';
import { typeLabel, markHtml, type Place, type PlaceType } from '../data/about';
import { latticeDots, countryView } from '../data/countries';

type Filter = PlaceType;

const TAU = Math.PI * 2;
const AUTO_SPEED = (4 * Math.PI) / 180; // 4°/s
const IDLE_RESUME = 8000;
const CLUSTER_PX = 48;
const CLUSTER_SPLIT_PX = 58; // hysteresis: a cluster only splits once its pins are clearly apart
const MIN_ZOOM = 1;
const MAX_ZOOM = 16;
const FIT = 1.1; // a selected country fills about half of the circle
const BASE_SAMPLES = 36000; // map dots at zoom 1
const FILL = 1.1; // cobe's globe is 0.8 of the canvas height at scale 1; this makes it ~0.88
const MAX_LOD = 4; // each level has 4× the dots (half the spacing): up to 36000·256 ≈ 9.2M
const THETA_MAX = (60 * Math.PI) / 180;
const PINK: [number, number, number] = [0.95, 0.16, 0.5];
const DOT_SIZE = 0.0118 * Math.sqrt(32000); // × 1/√samples: same footprint as cobe's own map dot

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** cobe angles that bring a location to the centre of the globe. */
const anglesFor = (lat: number, lng: number) => [Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2), (lat * Math.PI) / 180];
const nearest = (from: number, to: number) => from + ((((to - from) % TAU) + TAU + Math.PI) % TAU) - Math.PI;

export function mountGlobe(root: HTMLElement) {
  const places: Place[] = JSON.parse(root.querySelector('[data-places]')!.textContent!);
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  const box = root.querySelector<HTMLElement>('[data-box]')!;
  const canvas = box.querySelector('canvas')!;
  const pinLayer = root.querySelector<HTMLElement>('[data-pins]')!;
  const tip = root.querySelector<HTMLElement>('[data-tip]')!;
  const overview = root.querySelector<HTMLElement>('[data-overview]')!;
  const detail = root.querySelector<HTMLElement>('[data-detail]')!;
  const live = root.querySelector<HTMLElement>('[data-live]')!;
  const countEl = root.querySelector<HTMLElement>('[data-count]')!;
  const ovTitle = root.querySelector<HTMLElement>('[data-ov-title]')!;
  const titles: Record<Filter, string> = { life: 'Where I’ve called home', work: 'Where I’ve worked', travel: 'Trips that stuck', dream: 'Next on my list' };
  const rows = [...root.querySelectorAll<HTMLButtonElement>('[data-row]')];
  const pins = new Map(places.map((p) => [p.id, pinLayer.querySelector<HTMLButtonElement>(`[data-pin="${p.id}"]`)!]));
  const clusterTpl = pinLayer.querySelector<HTMLButtonElement>('[data-cluster-tpl]')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- state: the camera eases towards its targets every frame (no jumps from wheel or drag events)
  let filter: Filter = 'life';
  let selected: string | null = null;
  let hovered: string | null = null;
  let anchor: { x: number; y: number } | null = null; // screen offset (px from centre) that zooming heads towards
  let [phi] = anglesFor(42, 32);
  let theta = 0.35, zoom = 1;
  let tPhi = phi, tTheta = theta, tZoom = zoom;
  let rate = 10; // easing speed: high for direct input, lower for camera flights
  let vel = 0; // drag inertia, rad/s
  let dragging = false;
  let pointerInside = false;
  let lastInteraction = -Infinity;
  let last = performance.now();
  const touch = () => (lastInteraction = performance.now());

  const visiblePlaces = () => places.filter((p) => p.type === filter);
  const order = () => visiblePlaces(); // timeline order = data order (newest first)

  // ---- markers: invisible ones carry the pin anchors (they must stay first and in order), pink dots fill a highlighted country
  const baseMarkers = places.map((p) => ({ location: [p.lat, p.lng] as [number, number], size: 0, id: p.id }));
  // the country's own map dots, recoloured by drawing a same-size pink dot exactly on top of each
  const dotCache = new Map<string, { location: [number, number]; size: number; color: [number, number, number] }[]>();
  // Building a country's dots is real work at high zoom (Australia: ~140k dots), so at most one
  // country is built per frame; until then it keeps showing its dots from the nearest level built.
  let builtThisFrame = false;
  const dotsFor = (c: string) => {
    const key = c + samples;
    if (!dotCache.has(key)) {
      if (builtThisFrame) {
        for (let l = lod; l >= 0; l--) { const k = c + BASE_SAMPLES * 4 ** l; if (dotCache.has(k)) return dotCache.get(k)!; }
        for (let l = lod + 1; l <= MAX_LOD; l++) { const k = c + BASE_SAMPLES * 4 ** l; if (dotCache.has(k)) return dotCache.get(k)!; }
        pending = true;
        return [];
      }
      builtThisFrame = true;
      const size = DOT_SIZE / Math.sqrt(samples);
      dotCache.set(key, latticeDots(c, samples).map((location) => ({ location, size, color: PINK })));
    }
    return dotCache.get(key)!;
  };
  let pending = false; // some country is still showing a stand-in; rebuild the markers next frame
  // level of detail: switch with a little hysteresis so the dots don't re-shuffle back and forth at a boundary
  let lod = 0, samples = BASE_SAMPLES;
  function updateLod() {
    const l2 = Math.log2(zoom);
    const next = l2 > lod + 1.1 ? Math.floor(l2 - 0.1) : l2 < lod - 0.1 ? Math.max(0, Math.floor(l2 + 0.1)) : lod;
    if (next === lod) return false;
    lod = clamp(next, 0, MAX_LOD);
    samples = BASE_SAMPLES * 4 ** lod;
    return true;
  }
  let lit = '';
  function updateHighlight() {
    const sel = places.find((p) => p.id === selected);
    // the shown tab's countries are always lit (Life: Israel and Belarus); a picked place lights only its own
    const countries = sel ? [sel.country] : [...new Set(visiblePlaces().map((p) => p.country))].sort();
    const key = countries.join('|') + samples;
    if (key === lit && !pending) return;
    lit = key;
    pending = false;
    builtThisFrame = false;
    globe.update({ markers: [...baseMarkers, ...countries.flatMap(dotsFor)], mapSamples: samples } as never);
  }

  // ---- theme: cobe's colours for light and dark pages
  const isDark = () => {
    const t = document.documentElement.dataset.theme;
    return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  };
  const palette = () => isDark()
    ? { dark: 1, diffuse: 1.4, mapBrightness: 5, baseColor: [0.32, 0.32, 0.35], markerColor: [0.95, 0.95, 0.96], glowColor: [0.12, 0.12, 0.14], arcColor: [0.85, 0.85, 0.88] }
    : { dark: 0, diffuse: 1.1, mapBrightness: 3, baseColor: [0.74, 0.74, 0.76], markerColor: [0.07, 0.07, 0.08], glowColor: [0.86, 0.86, 0.88], arcColor: [0.1, 0.1, 0.12] };

  // ---- globe
  const dpr = Math.min(2, devicePixelRatio || 1);
  let bw = box.clientWidth, bh = box.clientHeight;
  const radius = (z = zoom) => 0.4 * FILL * bh * z; // globe radius on screen, px
  /** Geographic point (radians) under a screen offset from the centre, for the current camera at zoom z. */
  function unproject(o: { x: number; y: number }, z: number) {
    const r = radius(z);
    let sx = o.x / r, sy = -o.y / r;
    const d = Math.hypot(sx, sy);
    if (d > 0.98) { sx *= 0.98 / d; sy *= 0.98 / d; }
    const sz = Math.sqrt(1 - sx * sx - sy * sy);
    const lat0 = theta, lng0 = 1.5 * Math.PI - phi; // inverse of anglesFor
    const e = [-Math.sin(lng0), Math.cos(lng0), 0];
    const n = [-Math.sin(lat0) * Math.cos(lng0), -Math.sin(lat0) * Math.sin(lng0), Math.cos(lat0)];
    const c = [Math.cos(lat0) * Math.cos(lng0), Math.cos(lat0) * Math.sin(lng0), Math.sin(lat0)];
    const w = [0, 1, 2].map((i) => sx * e[i] + sy * n[i] + sz * c[i]);
    return { lat: Math.asin(clamp(w[2], -1, 1)), lng: Math.atan2(w[1], w[0]) };
  }
  const globe = createGlobe(canvas, {
    devicePixelRatio: dpr, // cobe multiplies width/height by this itself
    width: bw,
    height: bh,
    phi,
    theta,
    ...palette(),
    scale: zoom * FILL,
    mapSamples: BASE_SAMPLES,
    mapBaseBrightness: 0,
    markers: baseMarkers,
    arcs: [],
    arcWidth: 0.7,
    arcHeight: 0.25,
    markerElevation: 0.004,
  } as never);

  document.addEventListener('themechange', () => globe.update(palette() as never));
  let running = false, raf = 0;
  function tick() {
    // one bad frame must not stop the loop: that froze the globe for good
    try { frame(); } catch (err) { console.error('globe frame failed', err); }
    if (running) raf = requestAnimationFrame(tick);
  }
  function frame() {
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!dragging) {
      if (hovered) vel = 0; // a hovered pin stays under the cursor
      if (Math.abs(vel) > 0.01) { tPhi += vel * dt; vel *= Math.exp(-dt * 4); } else vel = 0;
      const idle = now - lastInteraction > IDLE_RESUME;
      if (!reduce && !selected && !pointerInside && idle && !vel && tZoom < 1.3) tPhi += AUTO_SPEED * dt;
    }
    const k = reduce ? 1 : 1 - Math.exp(-dt * rate);
    phi += (tPhi - phi) * k;
    theta += (tTheta - theta) * k;
    const z0 = zoom;
    zoom = Math.exp(Math.log(zoom) + (Math.log(tZoom) - Math.log(zoom)) * k); // ease in log space: zooming out feels as even as zooming in
    if (anchor && zoom !== z0) {
      // keep the spot under the cursor in place: find what's under it before, then turn the globe until it's there again
      const g = unproject(anchor, z0);
      for (let i = 0; i < 3 && g; i++) {
        const h = unproject(anchor, zoom);
        if (!h) break;
        const dLng = ((g.lng - h.lng + 3 * Math.PI) % TAU) - Math.PI;
        const dPhi = -dLng, dTheta = g.lat - h.lat;
        phi += dPhi; tPhi += dPhi;
        theta = clamp(theta + dTheta, -THETA_MAX, THETA_MAX); tTheta = clamp(tTheta + dTheta, -THETA_MAX, THETA_MAX);
      }
    }
    updateLod();
    const state: Record<string, number> = { phi, theta, scale: zoom * FILL };
    if (bw !== box.clientWidth || bh !== box.clientHeight) {
      bw = box.clientWidth; bh = box.clientHeight;
      state.width = bw;
      state.height = bh;
    }
    globe.update(state as never);
    updateHighlight();
    placePins();
  }

  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !running) { running = true; last = performance.now(); raf = requestAnimationFrame(tick); }
    else if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); }
  }).observe(stage);
  requestAnimationFrame(() => stage.classList.add('is-ready'));

  // ---- pins from cobe's anchor elements (created in marker order)
  const anchors = () => [...(canvas.parentElement?.querySelectorAll<HTMLElement>(':scope > div') ?? [])];
  const clusterEls = new Map<string, HTMLButtonElement>();
  let groupsPrev: string[][] = [];

  function placePins() {
    const a = anchors();
    const css = getComputedStyle(document.documentElement);
    const w = box.clientWidth, h = box.clientHeight;
    const shown = new Set(visiblePlaces().map((p) => p.id));
    const pos = new Map<string, { x: number; y: number }>();
    places.forEach((p, i) => {
      const el = pins.get(p.id)!;
      const an = a[i];
      if (!an) return;
      const front = css.getPropertyValue(`--cobe-visible-${p.id}`).trim() !== '';
      const x = (parseFloat(an.style.left) / 100) * w;
      const y = (parseFloat(an.style.top) / 100) * h;
      const inView = x > 12 && y > 12 && x < w - 12 && y < h - 12;
      const on = front && inView && shown.has(p.id);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (el.classList.contains('is-off') === on) { el.classList.toggle('is-off', !on); el.tabIndex = on ? 0 : -1; }
      if (on) pos.set(p.id, { x, y });
    });

    // clusters with hysteresis: keep last frame's groups while their pins stay within CLUSTER_SPLIT_PX
    const groups: string[][] = [];
    const used = new Set<string>();
    for (const g of groupsPrev) {
      const keep = g.filter((id) => pos.has(id) && id !== selected);
      if (keep.length < 2) continue;
      const c = centre(keep, pos);
      if (keep.every((id) => Math.hypot(pos.get(id)!.x - c.x, pos.get(id)!.y - c.y) < CLUSTER_SPLIT_PX / 2)) {
        groups.push(keep); keep.forEach((id) => used.add(id));
      }
    }
    for (const [id, pt] of pos) {
      if (used.has(id)) continue;
      used.add(id);
      if (id === selected) continue;
      const g = groups.find((g) => { const c = centre(g, pos); return Math.hypot(c.x - pt.x, c.y - pt.y) < CLUSTER_PX; });
      if (g) g.push(id);
      else {
        const mate = [...pos.keys()].find((o) => !used.has(o) && o !== selected && Math.hypot(pos.get(o)!.x - pt.x, pos.get(o)!.y - pt.y) < CLUSTER_PX);
        if (mate) { groups.push([id, mate]); used.add(mate); }
      }
    }
    groupsPrev = groups;

    const clustered = new Set(groups.flat());
    pins.forEach((el, id) => { const c = clustered.has(id); if (el.classList.contains('is-clustered') !== c) el.classList.toggle('is-clustered', c); });
    const live = new Set<string>();
    for (const g of groups) {
      const key = [...g].sort().join(',');
      live.add(key);
      let c = clusterEls.get(key);
      if (!c) {
        c = clusterTpl.cloneNode(true) as HTMLButtonElement;
        c.removeAttribute('data-cluster-tpl');
        c.hidden = false;
        c.dataset.ids = key;
        c.querySelector('b')!.textContent = String(g.length);
        c.setAttribute('aria-label', `${g.length} places: ${g.map((id) => places.find((x) => x.id === id)!.city).join(', ')}`);
        pinLayer.append(c);
        clusterEls.set(key, c);
        requestAnimationFrame(() => c!.classList.remove('is-off'));
      }
      const ctr = centre(g, pos);
      c.style.transform = `translate3d(${ctr.x.toFixed(1)}px, ${ctr.y.toFixed(1)}px, 0)`;
    }
    for (const [key, c] of clusterEls) if (!live.has(key)) { c.remove(); clusterEls.delete(key); }
    if (hovered) positionTip(hovered);
  }
  const centre = (ids: string[], pos: Map<string, { x: number; y: number }>) => {
    let x = 0, y = 0;
    for (const id of ids) { x += pos.get(id)!.x; y += pos.get(id)!.y; }
    return { x: x / ids.length, y: y / ids.length };
  };

  // ---- camera
  function flyTo(lat: number, lng: number, z: number, speed = 5) {
    const [tp, tt] = anglesFor(lat, lng);
    tPhi = nearest(phi, tp);
    tTheta = clamp(tt, -THETA_MAX, THETA_MAX);
    tZoom = z;
    anchor = null;
    vel = 0;
    rate = speed;
  }
  function focus(p: Place | null) {
    if (p) { const v = countryView(p.country); flyTo(v.lat, v.lng, clamp(FIT / v.size, 2, MAX_ZOOM), 3.5); }
    else frameTab();
  }
  /** Frame the shown tab's places: Life opens on Israel and Belarus, spread-out tabs show the whole globe. */
  function frameTab(snap = false) {
    const list = visiblePlaces();
    if (!list.length) return;
    const rad = Math.PI / 180;
    const v = list.map((p) => [Math.cos(p.lat * rad) * Math.cos(p.lng * rad), Math.cos(p.lat * rad) * Math.sin(p.lng * rad), Math.sin(p.lat * rad)]);
    const c = [0, 1, 2].map((i) => v.reduce((s, x) => s + x[i], 0));
    const n = Math.hypot(...c) || 1;
    const lat = Math.asin(c[2] / n) / rad, lng = Math.atan2(c[1], c[0]) / rad;
    const spread = Math.max(...v.map((x) => Math.acos(clamp((x[0] * c[0] + x[1] * c[1] + x[2] * c[2]) / n, -1, 1))));
    const z = spread > 1.2 ? 1 : clamp(0.5 / Math.max(Math.sin(spread), 0.05), 1, 2.2);
    flyTo(lat, lng, z, 3);
    if (snap) { phi = tPhi; theta = tTheta; zoom = tZoom; }
  }
  function bringIntoView(p: Place) { flyTo(p.lat, p.lng, tZoom); }
  /** Zoom by a factor, towards a point (client coords) or the centre. */
  function zoomBy(f: number, speed = 12, at?: { x: number; y: number }) {
    tZoom = clamp(tZoom * f, MIN_ZOOM, MAX_ZOOM);
    rate = speed;
    if (at) {
      const r = box.getBoundingClientRect();
      anchor = { x: at.x - r.left - r.width / 2, y: at.y - r.top - r.height / 2 };
    } else anchor = null;
    touch();
  }

  // ---- selection / panel
  const dates = (p: Place) => (p.start ? (p.start === p.end ? p.start : `${p.start} – ${p.end}`) : p.end === 'now' ? 'Now' : '');
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

  function renderDetail(p: Place) {
    const list = order();
    const i = list.findIndex((x) => x.id === p.id);
    detail.innerHTML = `
      <div class="d-top">
        <button type="button" class="d-back" data-deselect>‹ All places</button>
        <div class="d-nav">
          <button type="button" data-step="-1" aria-label="Previous place">‹</button>
          <span>${i + 1} of ${list.length}</span>
          <button type="button" data-step="1" aria-label="Next place">›</button>
        </div>
      </div>
      <div class="d-head">
        <span class="mark mark--${p.type}" aria-hidden="true">${markHtml(p.mark)}</span>
        <div>${eyebrow(p) ? `<p class="d-eyebrow">${esc(eyebrow(p))}</p>` : ''}
        <h3 class="d-title">${esc(p.title)}</h3>
        ${detailSub(p) ? `<p class="d-sub">${esc(detailSub(p))}</p>` : ''}${dates(p) && !p.sub.toLowerCase().includes(dates(p).toLowerCase()) ? `<p class="d-sub">${dates(p)}</p>` : ''}</div>
      </div>
      <p class="d-summary">${esc(p.summary)}</p>
      ${p.stats ? `<dl class="d-stats">${p.stats.map(([v, l]) => `<div><dt>${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>` : ''}
      ${p.highlights ? `<ul class="d-list">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
      ${p.tags ? `<ul class="d-tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      ${p.link ? `<a class="d-cta" href="${p.link.href}">${esc(p.link.label)} →</a>` : ''}`;
  }

  /** The row subtitle without the city the eyebrow already shows ("Lupa, Petah Tikva" → "Lupa"). */
  /** City and country, minus whatever the title already says ("Colombo" over a "Sri Lanka" title). */
  function eyebrow(p: Place) {
    return [p.city, p.country].filter((x) => !p.title.includes(x)).join(', ');
  }
  function detailSub(p: Place) {
    if (p.sub === typeLabel[p.type] || p.sub === `${typeLabel[p.type]} trip`) return ''; // the tab already says it
    if (p.title.includes(p.city)) return p.sub;
    return p.sub.replace(new RegExp(`,?\\s*${p.city.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`), '').trim();
  }

  function select(id: string | null, opts: { fromUrl?: boolean } = {}) {
    selected = id;
    const p = places.find((x) => x.id === id) ?? null;
    root.classList.toggle('has-selection', !!p);
    pins.forEach((el, pid) => el.setAttribute('aria-pressed', String(pid === id)));
    rows.forEach((r) => r.setAttribute('aria-current', String(r.dataset.row === id)));
    if (p) {
      renderDetail(p);
      detail.hidden = false;
      overview.hidden = true;
      live.textContent = `${p.title}, ${p.city}. ${dates(p)}`;
    } else {
      detail.hidden = true;
      overview.hidden = false;
      live.textContent = 'Showing all places';
    }
    focus(p);
    lastInteraction = performance.now();
    if (!opts.fromUrl) {
      const url = new URL(location.href);
      p ? url.searchParams.set('place', p.id) : url.searchParams.delete('place');
      history.replaceState(null, '', url);
    }
  }

  function step(d: number) {
    const list = order();
    if (!list.length) return;
    const i = list.findIndex((x) => x.id === selected);
    select(list[(i + d + list.length) % list.length].id);
  }

  // ---- hover link between pins and rows
  function positionTip(id: string) {
    const el = pins.get(id)!;
    const p = places.find((x) => x.id === id)!;
    tip.innerHTML = `<b>${esc(p.org ?? p.city)}</b><span>${dates(p) || typeLabel[p.type]}</span>`;
    tip.style.transform = el.style.transform;
  }
  function hover(id: string | null, fromRow = false) {
    hovered = id;
    pins.forEach((el, pid) => el.classList.toggle('is-hover', pid === id));
    rows.forEach((r) => r.classList.toggle('is-hover', r.dataset.row === id));
    tip.classList.toggle('is-on', !!id && !pins.get(id!)!.classList.contains('is-off') && !pins.get(id!)!.classList.contains('is-clustered'));
    if (id) {
      positionTip(id);
      if (fromRow && !selected && pins.get(id)!.classList.contains('is-off')) bringIntoView(places.find((x) => x.id === id)!);
    }
  }

  // ---- filter
  function setFilter(f: Filter) {
    filter = f;
    root.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.filter === f)));
    const list = visiblePlaces();
    rows.forEach((r) => (r.hidden = !list.some((p) => p.id === r.dataset.row)));
    const countries = new Set(list.map((p) => p.country)).size;
    ovTitle.textContent = titles[f];
    countEl.textContent = `${list.length} ${list.length === 1 ? 'place' : 'places'} in ${countries} ${countries === 1 ? 'country' : 'countries'}`;
    if (selected && !list.some((p) => p.id === selected)) select(null);
    else if (!selected) frameTab(!stage.classList.contains('is-ready'));
    lastInteraction = performance.now();
  }

  // ---- events
  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const pin = t.closest<HTMLElement>('[data-pin]');
    const row = t.closest<HTMLElement>('[data-row]');
    const cl = t.closest<HTMLElement>('.cluster');
    const f = t.closest<HTMLElement>('[data-filter]');
    if (pin) return select(pin.dataset.pin === selected ? null : pin.dataset.pin!); // a second click on the open place zooms back out
    if (row) return select(row.dataset.row!);
    if (cl) {
      const ps = cl.dataset.ids!.split(',').map((id) => places.find((p) => p.id === id)!);
      // zoom towards the group; places a few km apart never separate, so at max zoom open the newest one
      if (tZoom < MAX_ZOOM / 1.5) {
        flyTo(ps.reduce((s, p) => s + p.lat, 0) / ps.length, ps.reduce((s, p) => s + p.lng, 0) / ps.length, MAX_ZOOM, 6);
        touch();
      } else select(places.find((p) => ps.includes(p))!.id);
      return;
    }
    if (f) return setFilter(f.dataset.filter as Filter);
    if (t.closest('[data-deselect]')) return select(null);
    const s = t.closest<HTMLElement>('[data-step]');
    if (s) return step(Number(s.dataset.step));
    const z = t.closest<HTMLElement>('[data-zoom]');
    if (z) return zoomBy(Number(z.dataset.zoom) > 0 ? 1.5 : 1 / 1.5, 8);
  });

  // pointerover/out also fire when moving between a pin and its icon inside it; only react when the pointer really enters or leaves a pin
  const pinOf = (n: EventTarget | null) => (n instanceof Element ? n.closest<HTMLElement>('[data-pin]') : null);
  pinLayer.addEventListener('pointerover', (e) => { const p = pinOf(e.target); if (p && p.dataset.pin !== hovered) hover(p.dataset.pin!); });
  pinLayer.addEventListener('pointerout', (e) => { const p = pinOf(e.target); if (p && pinOf(e.relatedTarget) !== p && hovered === p.dataset.pin) hover(null); });
  rows.forEach((r) => {
    r.addEventListener('pointerenter', () => hover(r.dataset.row!, true));
    r.addEventListener('pointerleave', () => hover(null));
  });
  pins.forEach((el, id) => { el.addEventListener('focus', () => hover(id)); el.addEventListener('blur', () => hover(null)); });

  // drag to spin with inertia, pinch or scroll to zoom, double-click to zoom in, click on empty globe deselects
  const ptrs = new Map<number, { x: number; y: number }>();
  let sx = 0, sy = 0, lx = 0, ly = 0, lt = 0, moved = 0, pinch0 = 0, zoom0 = 1;
  stage.addEventListener('pointerenter', () => (pointerInside = true));
  stage.addEventListener('pointerleave', () => (pointerInside = false));
  stage.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('[data-pin], .cluster, [data-zoom]')) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stage.setPointerCapture(e.pointerId);
    if (ptrs.size === 2) {
      const [p1, p2] = [...ptrs.values()];
      pinch0 = Math.hypot(p1.x - p2.x, p1.y - p2.y); zoom0 = tZoom;
      return;
    }
    dragging = true; vel = 0; moved = 0; rate = 14; anchor = null;
    sx = lx = e.clientX; sy = ly = e.clientY; lt = performance.now();
    stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove', (e) => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2 && pinch0) {
      const [p1, p2] = [...ptrs.values()];
      zoomBy((zoom0 * (Math.hypot(p1.x - p2.x, p1.y - p2.y) / pinch0)) / tZoom, 14, { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 });
      moved = 99;
      return;
    }
    if (!dragging) return;
    // the map stays under the finger: one globe radius of drag turns it one radian
    const k = 1 / radius(tZoom);
    const now = performance.now();
    const dx = e.clientX - lx, dy = e.clientY - ly;
    tPhi += dx * k;
    tTheta = clamp(tTheta + dy * k, -THETA_MAX, THETA_MAX);
    const dts = Math.max(0.008, (now - lt) / 1000);
    vel = vel * 0.6 + ((dx * k) / dts) * 0.4;
    lx = e.clientX; ly = e.clientY; lt = now;
    moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy));
    touch();
  });
  const end = (e: PointerEvent) => {
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinch0 = 0;
    if (!dragging || ptrs.size) return;
    dragging = false;
    stage.classList.remove('is-dragging');
    if (performance.now() - lt > 80) vel = 0; // released after holding still: no fling
    vel = clamp(vel, -6, 6);
    if (moved < 4) { vel = 0; if (selected) select(null); }
    if (reduce) vel = 0;
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('dblclick', (e) => { if (!(e.target as HTMLElement).closest('[data-pin], .cluster, [data-zoom]')) zoomBy(2, 8, { x: e.clientX, y: e.clientY }); });
  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    // trackpad pinch arrives as ctrl+wheel with small deltas; mouse wheels send big steps
    const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    zoomBy(Math.exp(-d * (e.ctrlKey ? 0.012 : 0.004)), 12, { x: e.clientX, y: e.clientY });
  }, { passive: false });

  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && selected) { e.preventDefault(); select(null); }
    if (selected && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !(e.target as HTMLElement).closest('[data-filter]')) {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    }
  });

  setFilter('life');
  const fromUrl = new URL(location.href).searchParams.get('place');
  if (fromUrl && places.some((p) => p.id === fromUrl)) select(fromUrl, { fromUrl: true });
}
