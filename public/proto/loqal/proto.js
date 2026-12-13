/* Shared prototype engine. Edit here, then run prototypes/sync.sh.
 *
 * An app defines:
 *   P.state            – mutable app state
 *   P.screens[name]    – { render(state) => html, light?: bool (white status bar) }
 *   P.sheets[name]     – (state) => html
 *   P.actions[name]    – (arg, el, event) => void
 *   P.flows            – [{ id, label, desc, start() }] shown in the side panel, deep-linkable by #id
 * then calls P.boot(defaultFlowId).
 *
 * Markup hooks (event delegation):
 *   data-go="screen"   push a screen        data-modal="screen"  present a screen from the bottom
 *   data-back          pop                   data-tab="screen"    replace the whole stack (tab bar)
 *   data-sheet="name"  open a sheet          data-close           close the sheet
 *   data-act="action" data-arg="…"          call P.actions[action](arg, el, event)
 */
(() => {
  const P = (window.P = { state: {}, screens: {}, sheets: {}, actions: {}, flows: [] });
  const $ = (s, r = document) => r.querySelector(s);
  let stack = []; // [{ name, el, modal }]
  let openSheet = null;
  let toastTimer = 0;

  const area = () => $('.screen-area');
  const views = () => $('.views');

  function paint(entry) {
    const def = P.screens[entry.name];
    const sc = entry.el.querySelector('.scroll');
    const top = sc ? sc.scrollTop : 0;
    entry.el.innerHTML = def.render(P.state);
    const sc2 = entry.el.querySelector('.scroll');
    if (sc2) sc2.scrollTop = top;
  }

  function chrome() {
    const top = stack[stack.length - 1];
    const light = !!(top && P.screens[top.name].light) && !openSheet;
    $('.statusbar').classList.toggle('light', light);
    $('.home-ind').classList.toggle('light', light);
  }

  function make(name, cls) {
    const el = document.createElement('section');
    el.className = 'view ' + (cls || '');
    el.dataset.screen = name;
    const entry = { name, el };
    paint(entry);
    views().appendChild(el);
    return entry;
  }

  P.go = (name, { modal = false } = {}) => {
    const prev = stack[stack.length - 1];
    const entry = make(name, modal ? 'enter-up' : 'enter-right');
    entry.modal = modal;
    stack.push(entry);
    entry.el.offsetWidth;
    entry.el.classList.remove('enter-up', 'enter-right');
    if (prev && !modal) prev.el.classList.add('under');
    chrome();
  };

  P.back = () => {
    if (stack.length < 2) return;
    const entry = stack.pop();
    const prev = stack[stack.length - 1];
    entry.el.classList.add(entry.modal ? 'enter-up' : 'enter-right');
    prev.el.classList.remove('under');
    paint(prev);
    setTimeout(() => entry.el.remove(), 520);
    chrome();
  };

  /** Pop back to the first screen called `name` in the stack (or reset to it). */
  P.backTo = (name) => {
    const i = stack.findIndex((s) => s.name === name);
    if (i < 0) return P.reset(name);
    while (stack.length > i + 2) stack.splice(stack.length - 2, 1)[0].el.remove();
    if (stack.length > i + 1) P.back();
  };

  P.reset = (name) => {
    P.closeSheet(true);
    stack.forEach((s) => s.el.remove());
    stack = [make(name, 'instant')];
    chrome();
  };

  /** Re-render the visible screen (and sheet) after a state change. */
  P.set = (patch = {}) => {
    Object.assign(P.state, patch);
    stack.forEach(paint);
    if (openSheet) $('.sheet').innerHTML = P.sheets[openSheet](P.state);
  };

  P.sheet = (name) => {
    openSheet = name;
    $('.sheet').innerHTML = P.sheets[name](P.state);
    $('.sheet').scrollTop = 0;
    $('.sheet-layer').classList.add('open');
    chrome();
  };

  P.closeSheet = (instant) => {
    if (!openSheet) return;
    openSheet = null;
    const layer = $('.sheet-layer');
    if (instant) layer.classList.add('instant');
    layer.classList.remove('open');
    if (instant) setTimeout(() => layer.classList.remove('instant'));
    chrome();
  };

  P.toast = (text, action) => {
    const t = $('.toast');
    t.innerHTML = `<span>${text}</span>${action ? `<button type="button">${action.label}</button>` : ''}`;
    if (action) t.querySelector('button').onclick = () => { t.classList.remove('show'); action.run(); };
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  };

  /** Simulated Face ID confirmation, then `done()`. */
  P.faceid = (done) => {
    const f = $('.faceid');
    f.classList.remove('done');
    f.classList.add('show');
    setTimeout(() => f.classList.add('done'), 900);
    setTimeout(() => { f.classList.remove('show'); done(); }, 1500);
  };

  const fmt = (n) => '$' + n.toFixed(2);
  P.fmt = fmt;

  function onClick(e) {
    const el = e.target.closest('[data-go],[data-modal],[data-back],[data-tab],[data-sheet],[data-close],[data-act]');
    if (!el || !area().contains(el)) return;
    if (el.dataset.act) return P.actions[el.dataset.act]?.(el.dataset.arg, el, e);
    if (el.dataset.go) return P.go(el.dataset.go);
    if (el.dataset.modal) return P.go(el.dataset.modal, { modal: true });
    if ('back' in el.dataset) return P.back();
    if (el.dataset.tab) return P.reset(el.dataset.tab);
    if (el.dataset.sheet) return P.sheet(el.dataset.sheet);
    if ('close' in el.dataset) return P.closeSheet();
  }

  function fit() {
    const embed = document.body.classList.contains('embed');
    const narrow = innerWidth <= 820;
    const availH = embed ? innerHeight * 0.88 : innerHeight - 48; // embedded: leave air around the phone
    const availW = (narrow || embed ? innerWidth : innerWidth - 440) - (embed ? 0 : 32);
    const s = Math.max(0.45, Math.min(1, availH / 868, availW / 414));
    document.documentElement.style.setProperty('--s', s.toFixed(3));
  }

  function startFlow(id) {
    const flow = P.flows.find((f) => f.id === id) || P.flows[0];
    document.querySelectorAll('.flows button').forEach((b) => b.setAttribute('aria-current', b.dataset.flow === flow.id));
    flow.start();
  }

  P.boot = () => {
    const embed = /embed/.test(location.search + location.hash);
    // the page that embeds us can force the theme (?theme=light|dark) so the frame matches it
    const forced = new URLSearchParams(location.search).get('theme');
    if (forced === 'light' || forced === 'dark') document.documentElement.dataset.theme = forced;
    document.body.classList.toggle('embed', embed);
    $('.flows').innerHTML = P.flows
      .map((f) => `<li><button type="button" data-flow="${f.id}"><b>${f.label}</b><span>${f.desc}</span></button></li>`)
      .join('');
    $('.flows').addEventListener('click', (e) => {
      const b = e.target.closest('[data-flow]');
      if (!b) return;
      if (location.hash.slice(1) === b.dataset.flow) startFlow(b.dataset.flow);
      else location.hash = b.dataset.flow;
    });
    $('.restart')?.addEventListener('click', () => { P.initState(); startFlow(location.hash.replace(/^#(embed-)?/, '')); });
    area().addEventListener('click', onClick);
    $('.sheet-layer .backdrop').addEventListener('click', () => P.closeSheet());
    addEventListener('resize', fit);
    addEventListener('load', fit);
    new ResizeObserver(fit).observe(document.documentElement);
    addEventListener('hashchange', () => startFlow(location.hash.replace(/^#(embed-)?/, '')));
    // iPhone 16 Pro hardware buttons on the frame (styled in device.css)
    document.querySelectorAll('.device').forEach((d) => d.insertAdjacentHTML('beforeend', '<i class="hw l action"></i><i class="hw l vol-up"></i><i class="hw l vol-down"></i><i class="hw r side"></i><i class="hw r cam"></i>'));
    fit();
    P.initState();
    startFlow(location.hash.replace(/^#(embed-)?/, ''));
  };
})();
