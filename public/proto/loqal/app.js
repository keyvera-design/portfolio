/* LOQAL prototype: screens, sheets and actions.
   Cart and checkout follow "Flow 4 Cart and CheckOut New" (Figma file Gwk2GZFRK3zQQq8b8cAhsm, node 34:4809).
   The previous checkout lives in ../loqal-before for the before/after comparison. */
{
  const I = {
    home: '<path d="M4 10.5 12 4l8 6.5V20H4z"/><path d="M10 20v-5h4v5"/>',
    user: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18.5c1.4-2 3.3-3 5.5-3s4.1 1 5.5 3"/>',
    cart: '<path d="M5 9h14l-1.2 10H6.2z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/><path d="M8 13h8"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    filter: '<path d="M4 5h16l-6 7.5V19l-4-1.5v-5z"/>',
    down: '<path d="m7 10 5 5 5-5"/>',
    right: '<path d="m10 6 6 6-6 6"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    share: '<path d="M12 15V4m0 0L8 8m4-4 4 4"/><path d="M6 11v8h12v-8"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    bag: '<path d="M6 8h12l-1 12H7z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    spark: '<path d="M12 4v4M12 16v4M4 12h4M16 12h4M7 7l2 2M15 15l2 2M7 17l2-2M15 9l2-2"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    ticket: '<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M10 7v10" stroke-dasharray="2 2"/>',
    gem: '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16 3-16"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    dots: '<circle cx="12" cy="5.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="18.5" r="1.2"/>',
    trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/><path d="M10.5 11v5M13.5 11v5"/>',
    store: '<path d="M4 9h16l-1.5-4h-13z"/><path d="M5 9v10h14V9M9 19v-5h6v5"/>',
    download: '<path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M5 19h14"/>',
  };
  const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const tick = '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const { fmt } = P;

  /* Store products (home → store grid) and the new cart's sample basket share one catalog. */
  const PRODUCTS = {
    coffee: { name: 'Cold Brew Coffee Pack', v: '500 gr', price: 20, was: 25, img: 'img/c-coffee.jpg', store: 'cafe' },
    honey: { name: 'Colombian Honey', v: '500 gr', price: 25, img: 'img/c-honey.jpg', store: 'cafe' },
    italy: { name: 'Little Italy Blend', v: '6 × 250ml', price: 23.9, was: 25, img: 'img/c-italy.jpg', store: 'cafe' },
    notes: { name: 'Daily Notes Soft Faux Leather Lined Notebook', v: 'Paper', price: 19.21, img: 'img/c-notes.jpg', store: 'books' },
    flesh: { name: 'Flesh', v: 'David Szalay', price: 15.99, img: 'img/c-flesh.jpg', store: 'books' },
    kettle: { name: 'Mint Calm Electric Kettle', v: 'Mint', price: 45.9, was: 109, img: 'img/t-kettle.jpg', card: 'img/p-kettle.jpg', rate: '4.8 (12)', cat: 'Home', store: 'brews' },
    watch: { name: 'Mint Calm E-Watch', v: '42 mm', price: 220.8, was: 300, img: 'img/t-watch.jpg', card: 'img/t-watch.jpg', rate: '4.6 (31)', cat: 'Smartphones', store: 'brews' },
    spray: { name: 'Bodyspray Mint Flavored', v: '150 ml', price: 19.9, img: 'img/t-spray.jpg', card: 'img/t-spray.jpg', rate: '4.4 (8)', cat: 'Home', store: 'brews' },
    parfume: { name: 'Textile Parfume', v: '250 ml', price: 34.9, img: 'img/p-parfume.jpg', card: 'img/p-parfume.jpg', rate: '2.2 (2)', cat: 'Home', store: 'brews' },
  };
  const STORE_ITEMS = ['kettle', 'watch', 'spray', 'parfume'];
  const STORES = {
    cafe: { name: 'Cafe Levinsky', days: [[10, 'Tue'], [11, 'Wed'], [17, 'Tue'], [18, 'Wed'], [19, 'Thu']] },
    books: { name: 'Rothschild Books', days: [[14, 'Sat'], [16, 'Mon'], [17, 'Tue'], [18, 'Wed'], [19, 'Thu']] },
    brews: { name: 'HomeBrews TLV', days: [[12, 'Thu'], [13, 'Fri'], [15, 'Sun'], [16, 'Mon'], [17, 'Tue']] },
  };
  const SLOTS = ['11:00–14:00', '14:00–17:00', '17:00–20:00', '20:00–23:00'];
  const FEE = 14.9;
  const ADDRESSES = [
    { id: 'home', label: 'Rothschild Blvd 49, Apt 4', sub: 'Tel Aviv-Yafo, 6688120', tag: 'HOME' },
    { id: 'work', label: 'Dizengoff St 50', sub: 'Tel Aviv-Yafo, 6433222', tag: 'WORK' },
  ];
  const POINTS = [
    { id: 'p1', name: '49 Rothschild Blvd', when: 'Mar 12, 14:30', km: '0.3 km', x: 170, y: 104 },
    { id: 'p2', name: '63 Ben Yehuda', when: 'Mar 12, 16:30', km: '0.7 km', x: 86, y: 56 },
    { id: 'p3', name: '10 Jaffa Road', when: 'Mar 13, 14:30', km: '2.3 km', x: 60, y: 118 },
    { id: 'p4', name: '120 Hanassi Avenue', when: 'Mar 14, 16:30', km: '8.7 km', x: 276, y: 40 },
  ];
  const HOURS = [['Sunday', '12:00–15:00', '16:00–20:00'], ['Monday', '09:00–15:00', '16:00–20:00'], ['Tuesday', '12:00–15:00', '16:00–20:00'], ['Wednesday', '09:00–15:00', '16:00–20:00'], ['Thursday', '12:00–15:00', '16:00–20:00'], ['Friday', '09:00–14:00', '']];

  P.initState = () => {
    P.state = {
      cart: [
        { id: 'coffee', qty: 1, on: true },
        { id: 'honey', qty: 1, on: false },
        { id: 'italy', qty: 1, on: false },
        { id: 'notes', qty: 1, on: false },
        { id: 'flesh', qty: 1, on: true },
      ],
      wish: [], cat: 'All', storeId: 'fox', storeTab: 'Products', chip: 'All', liked: {},
      promo: null, promoText: '', promoErr: false,
      edit: null, editQty: 1,
      dmode: 'together', pmode: 'store', point: 'p1', viewPoint: 'p1',
      day: {}, slot: {}, address: 'home', newAddress: null,
      cards: [], pay: 'apple', plan: 'yearly', plus: false, plusFrom: null, payFor: 'order',
    };
  };

  const S = () => P.state;
  const sel = () => S().cart.filter((c) => c.on);
  const count = () => S().cart.reduce((n, c) => n + c.qty, 0);
  const selCount = () => sel().reduce((n, c) => n + c.qty, 0);
  const itemsTotal = () => sel().reduce((n, c) => n + (PRODUCTS[c.id].was || PRODUCTS[c.id].price) * c.qty, 0);
  const discount = () => sel().reduce((n, c) => n + ((PRODUCTS[c.id].was || PRODUCTS[c.id].price) - PRODUCTS[c.id].price) * c.qty, 0);
  const promoOff = () => (S().promo ? Math.round((itemsTotal() - discount()) * 10) / 100 : 0);
  const subtotal = () => itemsTotal() - discount() - promoOff();
  const fee = () => (S().dmode === 'pickup' || S().plus ? 0 : FEE);
  const orderTotal = () => subtotal() + fee();
  const planPrice = () => (S().plan === 'yearly' ? 130.8 : 14.9);
  const storesIn = (list = sel()) => [...new Set(list.map((c) => PRODUCTS[c.id].store))];
  const dayOf = (k) => STORES[k].days[S().day[k] || 0];
  const slotOf = (k) => SLOTS[S().slot[k] || 0];
  const lastStore = () => storesIn().reduce((a, k) => (dayOf(k)[0] > dayOf(a)[0] ? k : a), storesIn()[0]);
  const addr = () => ADDRESSES.find((a) => a.id === S().address) || S().newAddress || ADDRESSES[0];
  const point = (id = S().point) => POINTS.find((p) => p.id === id);
  const methods = () => [{ id: 'apple', label: 'Apple Pay', logo: 'pay' }, { id: 'mc', label: 'Mastercard •••• 9393', logo: 'mc' }, ...S().cards];
  const method = () => methods().find((m) => m.id === S().pay) || methods()[0];

  const tabbar = (cur) => `<nav class="tabbar">
    ${[['home', 'Home', 'home'], ['user', 'Profile', 'profile'], ['cart', 'Cart', 'cart'], ['heart', 'Wish List', 'wish']]
      .map(([i, l, s]) => `<button type="button" ${s === 'profile' ? `data-act="soon" data-arg="${l}"` : `data-tab="${s}"`} aria-current="${cur === s}">${ic(i)}${l}${s === 'cart' && count() ? `<span class="badge">${count()}</span>` : ''}</button>`).join('')}
  </nav>`;
  const topbar = () => `<header class="top"><div class="logo"><i></i>LOQAL</div><button type="button" class="addr" data-act="soon" data-arg="Location picker">${S().address === 'home' ? 'Rotschild, 49' : addr().label.split(',')[0]}${ic('down', 'sm')}</button></header>`;
  const nav = (title, sub, right = '', back = 'data-back') => `<header class="nav"><button type="button" ${back} aria-label="Back">${ic('back')}</button><h2>${title}${sub ? `<small>${sub}</small>` : ''}</h2>${right || '<span></span>'}</header>`;
  const heart = (key) => `<button type="button" class="heart" data-act="like" data-arg="${key}" aria-pressed="${!!S().liked[key]}" aria-label="Save">${ic('heart', 'sm')}</button>`;
  const radio = (on) => `<span class="radio ${on ? 'on' : ''}"></span>`;
  /* Simple vector street map with LOQAL pins; `pins` = [{x, y, on}] in a 340×150 box. */
  const map = (pins, h = 150) => `<div class="map" style="height:${h}px"><svg viewBox="0 0 340 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="340" height="150" fill="#eceef1"/><path d="M228 0h112v70c-30 6-58-4-84 10-20 11-28-30-28-80z" fill="#dfe6ef"/>
    <rect x="120" y="24" width="56" height="34" rx="4" fill="#dcebdc"/><rect x="18" y="80" width="40" height="28" rx="4" fill="#dcebdc"/>
    <g stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"><path d="M-10 70 350 92M60 -10 30 160M150 -10 196 160M-10 132 350 118M250 -10 300 160"/></g>
    <g stroke="#fff" stroke-width="3" fill="none"><path d="M-10 30 350 40M100 -10 110 160M220 -10 236 160M-10 104 340 64"/></g>
    <g font-size="7" fill="#9aa0a8" font-family="Inter,sans-serif" letter-spacing=".5"><text x="128" y="72">NEVE TZEDEK</text><text x="236" y="112">FLORENTIN</text><text x="40" y="24">KEREM</text></g>
    ${pins.map((p) => `<g transform="translate(${p.x} ${p.y})"><path d="M0 0c-7-8-11-12-11-18a11 11 0 0 1 22 0c0 6-4 10-11 18z" fill="${p.on ? 'var(--acc)' : '#6b6b73'}"/><circle cy="-18" r="5.5" fill="none" stroke="#fff" stroke-width="2"/><path d="m2.5-15 3 3" stroke="#fff" stroke-width="2"/></g>`).join('')}
  </svg></div>`;

  /* ---------- screens ---------- */
  /* ---------- home (Figma "Flow 2 Home", node 34:2058) ---------- */
  /* Places shown on home: `sm` is the small featured-card crop, `img` the wide list photo. */
  const PLACES = {
    cafe: { name: 'Cafe Levinsky', type: 'Food & Beverage', badge: 'Popular', rate: '4.8', km: '0.4 km', when: '15-25 min', sm: 'img/store-cafe.jpg', img: 'img/store-cafe.jpg', about: 'A Levinsky Market cafe roasting its own beans and bottling cold brew every morning.' },
    books: { name: 'Rothschild Books', type: 'Books & Stationery', rate: '4.8', km: '1.1 km', when: 'Est. delivery Mar, 27', sm: 'img/store-books.jpg', img: 'img/h-books2.jpg', about: 'An independent bookshop on Rothschild Blvd with new fiction, notebooks and stationery.' },
    fox: { name: 'FOX Home', type: 'Home', badge: 'Popular', rate: '4.8', km: '0.4 km', when: '15-25 min', sm: 'img/hs-fox.jpg', img: 'img/h-fox.jpg', about: 'Bedding, kitchenware and home textiles, packed the same day.' },
    pottery: { name: 'HomeMade Pottery', type: 'Craft', badge: 'NEW', rate: '4.6', km: '0.7 km', when: 'Est. delivery Mar, 14', sm: 'img/hs-pottery.jpg', img: 'img/h-pottery.jpg', about: 'Hand-thrown bowls, cups and plates from a small Jaffa studio.' },
    pixel: { name: 'PixelZone TLV', type: 'Electronics & gadgets', rate: '4.8', km: '2.1 km', when: 'Est. delivery Apr, 3', sm: 'img/hs-pixel.jpg', img: 'img/h-pixel.jpg', about: 'Headphones, speakers and small gadgets with local warranty.' },
    speedfit: { name: 'SpeedFit TLV', type: 'Sportswear & equipment', badge: 'Popular', rate: '4.8', km: '1.2 km', when: '15-25 min', sm: 'img/hs-speedfit.jpg', img: 'img/h-speedfit.jpg', about: 'Running, gym and team sportswear from local and global brands.' },
    nest: { name: 'NestHaven TLV', type: 'Home décor & furniture', rate: '4.8', km: '0.8 km', when: 'Est. delivery Mar, 27', sm: 'img/hs-nest.jpg', img: 'img/h-nest.jpg', about: 'Sofas, lamps and decor from Israeli designers.' },
    bakery: { name: 'Artisan Bakehouse', type: 'Bakery', rate: '4.8', km: '1.2 km', when: '15-25 min', sm: 'img/h-bakery.jpg', img: 'img/h-bakery.jpg', about: 'Stone-oven bread and pastries, baked through the day.' },
    autopark: { name: 'AutoPark TLV', type: 'Cars and Mirrors', rate: '4.6', km: '1.2 km', when: 'Est. delivery Mar, 14', sm: 'img/h-car.jpg', img: 'img/h-car.jpg', about: 'Car accessories, mirrors and care products.' },
  };
  const CATS = ['All', 'Home', 'Beauty', 'Cars', 'Kids', 'Books'];
  const FEATURED = { All: ['cafe', 'books', 'fox', 'pottery', 'speedfit'], Home: ['fox', 'pottery', 'books', 'nest'], Beauty: [], Cars: ['autopark'], Kids: ['speedfit'], Books: ['books'] };
  const TRENDING = { All: ['bakery', 'autopark'], Home: ['bakery', 'autopark'], Beauty: ['bakery'], Cars: ['autopark'], Kids: ['bakery'], Books: ['bakery'] };
  const ALL_FEATURED = ['fox', 'pottery', 'books', 'pixel', 'speedfit'];
  const ALL_TRENDING = ['bakery', 'autopark', 'nest', 'pixel', 'speedfit'];
  const badge = (p) => (p.badge ? `<span class="bdg ${p.badge === 'NEW' ? 'new' : ''}">${p.badge}</span>` : '');
  const clock = '<svg class="ic xs" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
  const starI = '<svg class="st" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/></svg>';
  const featCard = (id) => { const p = PLACES[id]; return `<button type="button" class="store" data-act="openStore" data-arg="${id}"><span class="sim"><img src="${p.sm}" alt="">${badge(p)}</span><div><b>${p.name}</b><small>${p.type}</small><div class="meta"><span>${starI} ${p.rate}</span><small>${p.km}</small></div></div></button>`; };
  const bigCard = (id, list) => { const p = PLACES[id]; return `<article class="trend"><button type="button" class="tr-hit" data-act="openStore" data-arg="${id}" aria-label="Open ${p.name}"></button><span class="tim"><img src="${list ? p.img : p.sm}" alt="">${list ? badge(p) : ''}</span>${heart(id)}<div class="body"><b>${p.name}</b><span class="rate">★ ${p.rate}</span><small>${p.type}</small><div class="when"><span>${clock} ${p.when}</span><span>${p.km}</span></div></div></article>`; };

  P.screens.home = {
    render: (s) => {
      const feat = FEATURED[s.cat] || [], trend = TRENDING[s.cat] || [];
      return `${topbar()}<div class="scroll home">
      <div class="hello"><h1>Good morning,<br><span>Alex</span></h1><img src="img/alex.jpg" alt=""></div>
      <button type="button" class="search" data-act="soon" data-arg="Search">${ic('search')}<span>Search for products, sellers...</span>${ic('filter')}</button>
      <div class="headline"><h3>Find everything <span>local.</span></h3><p>Support businesses near you with curated goods delivered to your door</p></div>
      ${s.plus
        ? `<button type="button" class="premium member" data-act="soon" data-arg="Membership"><div><em>LOQAL+</em><b>You're a member</b><small>$0 delivery fees on eligible orders</small></div>${ic('right')}</button>`
        : `<button type="button" class="premium" data-act="openPlus" data-arg="home"><div><em>PREMIUM</em><b>$0 delivery fees</b><small>Free for 30 days, then $14.90/month</small></div>${ic('right')}</button>`}
      <div class="sec"><h4>Categories</h4></div>
      <div class="chips">${CATS.map((c) => `<button type="button" class="chip" data-act="cat" data-arg="${c}" aria-pressed="${s.cat === c}">${c}</button>`).join('')}</div>
      <div class="sec"><h4>Featured Stores</h4><button type="button" data-go="featured">View all</button></div>
      ${feat.length ? `<div class="hs">${feat.map(featCard).join('')}</div>` : `<p class="nocat">No featured ${s.cat.toLowerCase()} stores near you yet.</p>`}
      <div class="sec"><h4>Trending Near You</h4><button type="button" data-go="trending">View all</button></div>
      ${trend.map((id) => bigCard(id, false)).join('')}
      ${s.plus ? '' : `<button type="button" class="getplus" data-act="openPlus" data-arg="home"><span class="bolt"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg></span><div><b>Get LOQAL+</b><small>Free delivery on every order for ₪39/month</small></div><span class="pill">Try free</span></button>`}
      <div class="sell"><b>Sell on LOQAL</b><p>Join thousands of local sellers and reach customers in your neighborhood.</p><button type="button" class="btn" data-act="soon" data-arg="Seller sign-up">Start Selling</button></div>
    </div>${tabbar('home')}`;
    },
  };

  const listScreen = (title, ids) => ({
    render: () => `${nav(title)}<div class="scroll home">
      <button type="button" class="search" data-act="soon" data-arg="Search" style="margin-top:14px">${ic('search')}<span>Search for products, sellers...</span>${ic('filter')}</button>
      <div class="sec"><h4>${title}</h4></div>
      ${ids.map((id) => bigCard(id, true)).join('')}
      <div style="height:6px"></div>
    </div>${tabbar('')}`,
  });
  P.screens.featured = listScreen('Featured Stores', ALL_FEATURED);
  P.screens.trending = listScreen('Trending Near You', ALL_TRENDING);

  P.screens.store = {
    render: (s) => {
      const st = PLACES[s.storeId] || PLACES.fox;
      const list = STORE_ITEMS.map((id) => [id, PRODUCTS[id]]).filter(([, p]) => s.chip === 'All' || p.cat === s.chip);
      const inCart = (id) => s.cart.some((c) => c.id === id);
      const body = {
        Products: `<div class="chips">${['All', 'Home', 'Smartphones', 'Laptops', 'Headphones'].map((c) => `<button type="button" class="chip mono" data-act="chip" data-arg="${c}" aria-pressed="${s.chip === c}">${c}</button>`).join('')}</div>
          <div class="grid">${list.length ? list.map(([id, p]) => `<article class="prod"><img src="${p.card}" alt="">${heart(id)}<div class="b"><b>${p.name}</b><div class="row"><span class="price">${fmt(p.price)}</span><button type="button" class="add ${inCart(id) ? 'in' : ''}" data-act="add" data-arg="${id}" aria-label="Add to cart">${ic(inCart(id) ? 'ok' : 'plus', 'sm')}</button></div><small style="font-size:11px;color:var(--mute)">★ ${p.rate}</small></div></article>`).join('') : '<p class="about" style="grid-column:1/-1">Nothing in this category yet.</p>'}</div>`,
        About: `<p class="about">${st.about} Orders are packed by the seller and handed to a LOQAL courier the same day.</p>`,
        Reviews: [['Noa K.', '★★★★★', 'Arrived the same evening, beautifully packed.'], ['Daniel R.', '★★★★☆', 'Great service, courier called ahead.'], ['Maya S.', '★★★★★', 'Love supporting a local shop.']].map(([n, r, t]) => `<div class="review"><b>${n}</b> <span class="star">${r}</span><p>${t}</p></div>`).join(''),
      }[s.storeTab];
      return `${nav(st.name, 'Store', `<button type="button" class="plain" data-act="soon" data-arg="Share" aria-label="Share">${ic('share')}</button>`)}<div class="scroll">
        <div class="hero"><img src="${st.img}" alt=""></div>
        <div class="sname"><h1>${st.name}</h1>${ic('search')}<small>${st.type}, ${st.km} away</small>
          <div class="rv"><div><b>Reviews <span>(324)</span></b><br><small>Highly recommend store</small></div><b>★${st.rate} <span>(1.9K)</span></b></div></div>
        <div class="stats"><div>${ic('box')}<div><small>Products available</small><b>142 items</b></div></div><div>${ic('receipt')}<div><small>Total sold</small><b>8,429 items</b></div></div><div>${ic('pin')}<div><small>Location</small><b>Tel-Aviv, Israel</b></div></div></div>
        <div class="seg">${['Products', 'About', 'Reviews'].map((t) => `<button type="button" data-act="storeTab" data-arg="${t}" aria-pressed="${s.storeTab === t}">${t}</button>`).join('')}</div>
        ${body}
        <p class="fine" style="margin:0 0 18px">Sample products for the prototype.</p>
      </div>${tabbar('home')}`;
    },
  };

  /* ---------- cart (new) ---------- */
  const cartRow = (c, i) => {
    const p = PRODUCTS[c.id];
    return `<div class="citem" data-i="${i}">
      <div class="swipe-acts"><button type="button" class="sw-wish" data-act="toWish" data-arg="${i}" aria-label="Move to Wish List">${ic('heart')}</button><button type="button" class="sw-del" data-act="remove" data-arg="${i}" aria-label="Delete">${ic('trash')}</button></div>
      <div class="slide">
        <button type="button" class="check" data-act="toggle" data-arg="${i}" aria-checked="${c.on}" aria-label="Select ${p.name}">${tick}</button>
        <img src="${p.img}" alt="">
        <div class="ci-b"><b>${p.name}</b><small>${p.v}</small>
          <div class="pr"><span>${fmt(p.price * c.qty)}</span>${p.was ? `<s>${fmt(p.was * c.qty)}</s>` : ''}${c.qty > 1 ? `<em>× ${c.qty}</em>` : ''}</div>
          <button type="button" class="ci-store" data-act="soon" data-arg="${STORES[p.store].name}">${STORES[p.store].name} ›</button></div>
        <button type="button" class="more" data-act="edit" data-arg="${i}" aria-label="Edit ${p.name}">${ic('dots')}</button>
      </div></div>`;
  };

  P.screens.cart = {
    render: (s) => {
      const header = nav('Your Cart', '', '', 'data-tab="home"');
      if (!s.cart.length) {
        return `${header}<div class="scroll"><div class="empty"><span class="empty-ic">${ic('bag', 'lg')}</span><b>Your cart is empty</b><small>Items you add from stores show up here</small>
          <button type="button" class="btn" data-tab="home" style="margin-top:18px">Browse stores</button></div></div>${tabbar('cart')}`;
      }
      const all = s.cart.every((c) => c.on);
      const n = selCount();
      return `${header}<div class="scroll cart">
        <div class="cmeta"><span>${count()} item${count() > 1 ? 's' : ''} from ${storesIn(s.cart).length} store${storesIn(s.cart).length > 1 ? 's' : ''}</span>
          <button type="button" class="selall" data-act="selAll" aria-checked="${all}">${all ? 'Deselect All' : 'Select All'} <span class="check">${tick}</span></button></div>
        <div class="clist">${s.cart.map(cartRow).join('')}</div>
        ${n ? `<div class="promo ${s.promoErr ? 'err' : ''} ${s.promo ? 'ok' : ''}">
            <span class="promo-ic">${ic('ticket')}</span>
            <input type="text" class="promo-in" value="${s.promo || s.promoText}" placeholder="Enter promo code" autocomplete="off" autocapitalize="characters" spellcheck="false" ${s.promo ? 'readonly' : ''} aria-label="Promo code">
            ${s.promo ? `<button type="button" class="applied" data-act="clearPromo" aria-label="Remove promo code">Applied</button>` : `<button type="button" class="apply" data-act="promo">Apply</button>`}
          </div>
          ${s.promoErr ? '<p class="promo-msg err">This code is invalid or expired. Try LOQAL10</p>' : ''}
          ${s.promo ? `<p class="promo-msg ok">10% off applied — you save ${fmt(promoOff())}</p>` : ''}
          <div class="osum"><h4>Order Summary</h4>
            <div><span>Items total</span><span>${fmt(itemsTotal())}</span></div>
            ${discount() ? `<div><span>Discount</span><span>-${fmt(discount())}</span></div>` : ''}
            ${s.promo ? `<div><span>Promocode</span><span>-${fmt(promoOff())}</span></div>` : ''}
            <div class="t"><span>Total</span><span>${itemsTotal() !== subtotal() ? `<s>${fmt(itemsTotal())}</s>` : ''}${fmt(subtotal())}</span></div>
          </div>` : '<p class="hint">Select items to check out. Swipe a row left to save it for later or delete it.</p>'}
      </div>
      <div class="cta cart-cta"><button type="button" class="btn ${n ? '' : 'off'}" data-act="checkout">Check Out${n ? ` (${n})` : ''}</button></div>${tabbar('cart')}`;
    },
  };

  P.screens.wish = {
    render: (s) => `${nav('Wish List', '', '', 'data-tab="home"')}<div class="scroll">
      ${s.wish.length
        ? `<div class="clist">${s.wish.map((id, i) => { const p = PRODUCTS[id]; return `<div class="witem"><img src="${p.img}" alt=""><div class="ci-b"><b>${p.name}</b><small>${p.v}</small><div class="pr"><span>${fmt(p.price)}</span></div></div><button type="button" class="btn sm" data-act="wishToCart" data-arg="${i}">Move to cart</button></div>`; }).join('')}</div>`
        : `<div class="empty"><span class="empty-ic">${ic('bag', 'lg')}</span><b>Nothing saved yet</b><small>Swipe a cart item left and tap the heart</small></div>`}
    </div>${tabbar('wish')}`,
  };

  /* ---------- delivery options ---------- */
  const deliveryLabel = (s) => ({ together: 'Deliver together', separate: 'Deliver separately', pickup: s.pmode === 'store' ? 'Pick up from the store' : 'Pick up at a delivery point' })[s.dmode];
  const whenLabel = (s) => {
    if (s.dmode === 'pickup') return s.pmode === 'store' ? 'Ready from 14:30 today' : point().when;
    if (s.dmode === 'together') { const k = lastStore(); return `March ${dayOf(k)[0]}, ${slotOf(k)}`; }
    return storesIn().map((k) => `March ${dayOf(k)[0]}, ${slotOf(k)}`).join(' and ');
  };
  const whereLabel = (s) => {
    if (s.dmode === 'pickup') return s.pmode === 'store' ? 'Cafe Levinsky, Rothschild Blvd 49' : `${point().name}, ${point().km} away`;
    return `${addr().label}<br>${addr().sub}`;
  };

  P.screens.checkout = {
    render: (s) => `${nav('Delivery Options')}<div class="scroll">
      <div class="thumbs">${sel().map((c) => `<img src="${PRODUCTS[c.id].img}" alt="">`).join('')}<span>${selCount()} items from ${storesIn().length} store${storesIn().length > 1 ? 's' : ''}</span></div>
      <div class="rows">
        <button type="button" class="rowbtn" data-sheet="delivery"><span class="ib">${ic('truck')}</span><div><b>Delivery Options</b><small>${deliveryLabel(s)}, ${fee() ? fmt(fee()) : 'free'}</small></div>${ic('right', 'chev')}</button>
        <button type="button" class="rowbtn" ${s.dmode === 'pickup' ? 'data-act="soon" data-arg="Pickup hours are set by the point"' : 'data-sheet="time"'}><span class="ib y">${ic('clock')}</span><div><b>Day and Time</b><small>${whenLabel(s)}</small></div>${ic('right', 'chev')}</button>
        <button type="button" class="rowbtn" ${s.dmode === 'pickup' ? 'data-sheet="delivery"' : 'data-sheet="address"'}><span class="ib p">${ic('pin')}</span><div><b>${s.dmode === 'pickup' ? 'Pick-up point' : 'Address'}</b><small>${whereLabel(s)}</small></div>${ic('right', 'chev')}</button>
      </div>
      ${s.plus ? `<div class="plusline">${ic('gem', 'sm')}<span><b>LOQAL+</b> applied: delivery is free on this order</span></div>` : ''}
    </div><div class="cta"><button type="button" class="btn" data-go="confirm">Continue</button></div>`,
  };

  P.screens.pickup = {
    render: (s) => `${nav('Select PickUp Point')}<div class="scroll">
      ${map(POINTS.map((p) => ({ x: p.x, y: p.y, on: p.id === s.viewPoint })), 210)}
      <div class="psearch">${ic('search')}<input type="search" class="pt-search" placeholder="Street, postcode..." autocomplete="off" aria-label="Search pick-up points"></div>
      <div class="plist">${POINTS.map((p, i) => `<button type="button" class="opt pt" data-act="viewPoint" data-arg="${p.id}" data-name="${p.name.toLowerCase()}" aria-checked="${s.viewPoint === p.id}">${radio(s.viewPoint === p.id)}<div><b>${p.name}</b><small>${p.when} • ${p.km} away</small></div>${i === 0 ? '<span class="near">NEAREST</span>' : ''}</button>`).join('')}
        <p class="pt-none" hidden>No pick-up points match. Try "Rothschild".</p></div>
    </div><div class="cta"><button type="button" class="btn" data-act="confirmPoint">Confirm</button></div>`,
  };

  P.screens.newAddress = {
    render: () => `${topbar()}<div class="scroll"><h1 class="ftitle">Add delivery address</h1><form class="form card" data-form="address" onsubmit="return false">
      <label>First Name<input name="first" value="Alex" autocomplete="off"></label>
      <label>Last Name<input name="last" value="Torres" autocomplete="off"></label>
      <label class="full">Address<input name="street" value="Rothschild Blvd 49, Tel-Aviv" autocomplete="off"></label>
      <label>Apartment<input name="apt" value="4" autocomplete="off"></label>
      <label>ZIP Code<input name="zip" value="4929060" inputmode="numeric" autocomplete="off"></label>
    </form></div><div class="cta"><button type="button" class="btn" data-act="saveAddress">Continue</button></div>`,
  };

  /* ---------- payment ---------- */
  const logo = (m) => (m.logo === 'pay' ? '<span class="logo-pay"> Pay</span>' : m.logo === 'mc' ? '<span class="logo-mc"></span>' : '<span class="logo-visa">VISA</span>');
  P.screens.confirm = {
    render: (s) => `${nav('Confirm payment')}<div class="scroll">
      <div class="card ototal">
        <div class="big"><span>Order Total</span><b>${fmt(orderTotal())}</b></div>
        <div><span>Items</span><span>${selCount()} items</span></div>
        <div class="thumbs flat">${sel().map((c) => `<img src="${PRODUCTS[c.id].img}" alt="">`).join('')}</div>
        <div><span>Subtotal</span><span>${fmt(itemsTotal())}</span></div>
        ${discount() + promoOff() ? `<div><span>Discount</span><span class="green">-${fmt(discount() + promoOff())}</span></div>` : ''}
        <div><span>Delivery</span><span>${fee() ? fmt(fee()) : `<span class="green">Free</span>`}</span></div>
      </div>
      <div class="card daddr"><h4>${s.dmode === 'pickup' ? 'Pick-up point' : 'Delivery Address'}</h4><b>Alex Torres</b>
        <p>${s.dmode === 'pickup' ? whereLabel(s) : `${addr().label}<br>${addr().sub}<br>Israel`}</p><small>${deliveryLabel(s)}<br>${whenLabel(s)}</small></div>
      <button type="button" class="card paymeth" data-act="pay" data-arg="order">${logo(method())}<b>${method().label}</b>${ic('right', 'chev')}</button>
      <div style="height:16px"></div>
    </div><div class="cta two"><button type="button" class="btn" data-act="confirmPay">Confirm &amp; Pay</button><button type="button" class="btn grey" data-back>Cancel</button></div>`,
  };

  P.screens.addCard = {
    render: () => `${nav('Add Card')}<div class="scroll"><h1 class="ftitle">Add payment Method</h1><form class="form card one" data-form="card" onsubmit="return false">
      <label class="full">Card Number<input name="num" value="4242 4242 4242 7742" inputmode="numeric" autocomplete="off"></label>
      <label class="full">Cardholder Name<input name="name" value="Alex Torres" autocomplete="off"></label>
      <label>Expiry Date<input name="exp" value="09/27" autocomplete="off"></label>
      <label>CVC/CVV<input name="cvc" value="123" inputmode="numeric" autocomplete="off"></label>
      <label class="full">Email<input name="email" value="alex@example.com" autocomplete="off"></label>
      <p class="fine full" style="text-align:left;margin:0">Sample card for the prototype. Nothing is charged.</p>
    </form></div><div class="cta"><button type="button" class="btn" data-act="saveCard">Continue</button></div>`,
  };

  P.screens.success = {
    render: (s) => `<div class="scroll result">
      <div class="res-ic ok"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16.5 9"/></svg></div>
      <h1>Payment Successful</h1><p>Your payment has been processed successfully. You will receive a confirmation email shortly</p>
      <div class="card receipt">
        <div class="big"><span>Amount</span><b>${fmt(s.paid || 0)}</b></div>
        <div><span>Order Number</span><span>TXN-789123456</span></div>
        <div><span>Payment Method</span><span>${s.paidWith || 'Apple Pay'}</span></div>
        <div><span>Date</span><span>Mar 1, 13:46</span></div>
        <div><span>Estimated delivery</span><span>${s.paidWhen || ''}</span></div>
        <div><span>${s.dmode === 'pickup' ? 'Pick-up' : 'Address'}</span><span class="r">${s.paidWhere || ''}</span></div>
        <button type="button" class="dl" data-act="soon" data-arg="Receipt download">${ic('download', 'sm')} Download Receipt</button>
      </div>
      <p class="help">Need help? Contact our support team at<br><a href="#" onclick="return false">support@loqal.app</a></p>
    </div><div class="cta"><button type="button" class="btn" data-act="finish">Return to Store</button></div>`,
  };

  P.screens.failed = {
    render: () => `<div class="scroll result fail">
      <div class="res-ic bad"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17"/></svg></div>
      <h1>Payment Failed</h1><p>We couldn't process your payment. Please check your payment details and try again</p>
      <p class="help">Need help? Contact our support team at<br><a href="#" onclick="return false">support@loqal.app</a></p>
    </div><div class="cta two"><button type="button" class="btn" data-act="retry">Try Again</button><button type="button" class="btn link" data-act="finishFail">Return to Store</button></div>`,
  };

  P.screens.plus = {
    render: (s) => `<div class="scroll plus" style="position:relative">
      <button type="button" class="x" data-act="closePlus" aria-label="Close">${ic('x')}</button>
      <div class="head"><h1><span>Zero delivery fees.</span><br>Cancel anytime</h1><p>Pick a plan. Try a month on us</p></div>
      <div class="perks">${[['spark', '30% off service fee'], ['truck', 'Free delivery on eligible orders'], ['bag', 'Up to 30% off service fees'], ['box', '50% off first 3 orders'], ['gem', 'Early deal access']].map(([i, t]) => `<div>${ic(i)}${t}</div>`).join('')}</div>
      <div class="plan-h"><h2>Select a plan</h2><p>30 days free, then $14.90/month per month. Auto-renews monthly until cancelled.</p></div>
      <button type="button" class="plan" data-act="plan" data-arg="monthly" aria-checked="${s.plan === 'monthly'}"><div><b>Monthly</b><small>$14.90</small></div><span class="end">$14.90 <span class="radio"></span></span></button>
      <button type="button" class="plan" data-act="plan" data-arg="yearly" aria-checked="${s.plan === 'yearly'}"><div><b>Yearly <span class="off">-27%</span></b><small>$130.80/year</small></div><span class="end">then $10.88 <span class="radio"></span></span></button>
      <div class="pad" style="padding-top:8px"><button type="button" class="btn" data-act="pay" data-arg="plus">Start 30-day free trial</button>
      <p class="terms">By continuing, you agree to the <a href="#" onclick="return false">Terms and Conditions</a></p></div><div style="height:30px"></div>
    </div>`,
  };

  P.screens.welcome = {
    render: () => `<div class="scroll welcome"><img src="img/plus-art.png" alt="">
      <div class="txt"><h1>Welcome to <span>LOQAL+</span><br>Thanks for signing up</h1>
      <p>Discover exclusive deals and member-only prices on your favorite products</p><p>Look for the LOQAL+ badge to find the best offers near you</p><p>Start shopping now and save on every purchase</p></div></div>
      <div class="cta" style="background:transparent;box-shadow:none"><button type="button" class="btn" data-act="plusDone">Go Shopping</button></div>`,
  };

  /* ---------- sheets ---------- */
  const head = (t) => `<div class="sh-h"><h3>${t}</h3><button type="button" data-close aria-label="Close">${ic('x')}</button></div>`;
  const price = (s) => (s.plus ? `<span class="free">FREE <s>${fmt(FEE)}</s></span>` : `<span class="fee">${fmt(FEE)}</span>`);
  const dot = (k) => `<i class="dot ${k}"></i>`;

  P.sheets.edit = (s) => {
    const c = s.cart[s.edit]; if (!c) return '';
    const p = PRODUCTS[c.id];
    return `${head(p.name)}
      <div class="edit-row"><b>${fmt(p.price * s.editQty)}</b><span class="step"><button type="button" data-act="editQty" data-arg="-1" aria-label="Less">−</button><span>${s.editQty}</span><button type="button" data-act="editQty" data-arg="1" aria-label="More">+</button></span></div>
      <button type="button" class="linkrow" data-act="toWish" data-arg="${s.edit}">${ic('heart', 'sm')} Move to wish list</button>
      <button type="button" class="btn" data-act="saveEdit">Save</button>`;
  };

  P.sheets.delivery = (s) => {
    const multi = storesIn().length > 1;
    const ks = storesIn();
    return `${head('Delivery Options')}
    ${multi ? `<button type="button" class="dopt" data-act="setMode" data-arg="separate" aria-checked="${s.dmode === 'separate'}">${radio(s.dmode === 'separate')}<div><b>Deliver separately</b>${ks.map((k, i) => `<small>${dot('c' + i)}Delivery ${i + 1} — March ${dayOf(k)[0]}</small>`).join('')}</div>${price(s)}</button>` : ''}
    <button type="button" class="dopt" data-act="setMode" data-arg="together" aria-checked="${s.dmode === 'together'}">${radio(s.dmode === 'together')}<div><b>Deliver ${multi ? 'together' : 'to my address'}</b><small>${dot('c2')}All — March ${dayOf(lastStore())[0]}</small></div>${price(s)}</button>
    <div class="dopt ${s.dmode === 'pickup' ? 'open' : ''}" aria-checked="${s.dmode === 'pickup'}">
      <button type="button" class="dhead" data-act="setMode" data-arg="pickup">${radio(s.dmode === 'pickup')}<div><b>Pick Up</b><small>${dot('c0')}See the options</small></div><span class="free">FREE</span></button>
      ${s.dmode === 'pickup' ? `<div class="seg2"><button type="button" data-act="setPmode" data-arg="store" aria-pressed="${s.pmode === 'store'}">From the store</button><button type="button" data-act="setPmode" data-arg="point" aria-pressed="${s.pmode === 'point'}">Delivery Point</button></div>
        ${s.pmode === 'store'
          ? `<div class="pinfo"><span>${ic('pin', 'sm')} Rothschild Blvd 49, Cafe Levinsky</span><span>${ic('clock', 'sm')} From 14:30 Today</span></div>${map([{ x: 170, y: 100, on: true }], 120)}`
          : `<div class="ptcard"><button type="button" class="pt-main" data-act="pointInfo"><span class="pt-ic">${ic('pin', 'sm')}</span><div><b>${point().name}</b><small>${point().when} • ${point().km}</small></div>${s.point === 'p1' ? '<span class="near">NEAREST</span>' : ''}${ic('right', 'chev')}</button>
             <button type="button" class="pt-new" data-act="openPickup"><span>${ic('plus', 'sm')}</span>Select another point</button></div>`}` : ''}
    </div>
    ${s.plus ? '' : `<button type="button" class="premium sm" data-act="openPlus" data-arg="checkout"><div><em>PREMIUM</em><b>$0 delivery fees</b><small>Free for 30 days, then $14.90/month</small></div>${ic('right')}</button>`}
    <button type="button" class="btn" data-close style="margin-top:12px">Continue</button>`;
  };

  P.sheets.pointInfo = (s) => `${head('Information')}
    <div class="pi-h"><b>${point().name}, 28005</b><small>${point().km} away</small></div>
    <div class="hours">${HOURS.map(([d, a, b]) => `<div><span>${d}</span><span>${a}${b ? `<br>${b}` : ''}</span></div>`).join('')}</div>
    <p class="keep">Kept for 3 days after it arrives</p>
    <button type="button" class="btn" data-act="backToDelivery">Continue</button>`;

  P.sheets.time = (s) => {
    const groups = s.dmode === 'separate' ? storesIn().map((k) => ({ key: k, title: STORES[k].name, items: sel().filter((c) => PRODUCTS[c.id].store === k) })) : [{ key: lastStore(), title: 'Deliver Together', items: sel() }];
    return `${head('Date &amp; Time')}
      ${groups.map((g) => `<div class="tgroup"><b class="tg-t">${g.title}</b>
        <div class="days">${STORES[g.key].days.map(([d, w], i) => `<button type="button" class="day" data-act="setDay" data-arg="${g.key}:${i}" aria-checked="${(s.day[g.key] || 0) === i}"><b>${d}</b><small>${w}</small></button>`).join('')}</div>
        <div class="slots">${SLOTS.map((t, i) => `<button type="button" class="slot" data-act="setSlot" data-arg="${g.key}:${i}" aria-checked="${(s.slot[g.key] || 0) === i}">${t}</button>`).join('')}</div>
        <div class="tthumbs">${g.items.map((c) => `<img src="${PRODUCTS[c.id].img}" alt="">`).join('')}</div></div>`).join('')}
      <button type="button" class="btn" data-close>Continue</button>`;
  };

  P.sheets.address = (s) => `${head('Delivery Address')}
    ${[...ADDRESSES, ...(s.newAddress ? [s.newAddress] : [])].map((a) => `<button type="button" class="opt" data-act="setAddress" data-arg="${a.id}" aria-checked="${s.address === a.id}">${radio(s.address === a.id)}<div><b>${a.label}</b><small>${a.sub}</small></div><span class="atag">${a.tag}</span></button>`).join('')}
    <button type="button" class="opt" data-act="addAddress"><span class="addic">${ic('plus', 'sm')}</span><div><b>Add New Address</b></div></button>
    <button type="button" class="btn" data-close style="margin-top:6px">Continue</button>`;

  P.sheets.payment = (s) => {
    const amount = s.payFor === 'plus' ? planPrice() : orderTotal();
    return `${head('Select payment method')}
      ${methods().map((m) => `<button type="button" class="pm" data-act="setPay" data-arg="${m.id}" aria-checked="${s.pay === m.id}">${logo(m)}<b>${m.label}</b>${radio(s.pay === m.id)}</button>`).join('')}
      <button type="button" class="pm" data-act="addCard"><span class="logo-add">+</span><b>Add new Card</b>${radio(false)}</button>
      <button type="button" class="btn" data-act="${s.payFor === 'plus' ? 'confirmPay' : 'pickedPay'}" style="margin-top:6px">Pay ${fmt(amount)}</button>
      ${s.payFor === 'plus' ? `<p class="fine">30 days free. ${s.plan === 'yearly' ? '$130.80/year' : '$14.90/month'} after the trial. Cancel anytime.</p>` : '<p class="fine">Tip: the Mastercard is declined in this prototype, to show the failed state.</p>'}`;
  };

  /* Apple Pay system sheet (simulated). */
  P.sheets.applepay = (s) => `<div class="ap">
    <div class="ap-h"><span class="ap-logo"> Pay</span><button type="button" data-close aria-label="Cancel">${ic('x', 'sm')}</button></div>
    <div class="ap-card"><span class="ap-cc"></span><b>Apple Card</b><span>•••• 5032</span></div>
    <button type="button" class="ap-row" data-act="soon" data-arg="Other cards">Other Cards &amp; Pay Later Options ${ic('right', 'sm')}</button>
    <div class="ap-sum"><small>Pay LOQAL</small><b>${fmt(s.payFor === 'plus' ? planPrice() : orderTotal())}</b></div>
    <button type="button" class="ap-confirm" data-act="sideButton"><span class="ap-side">${ic('right', 'sm')}</span>Confirm with Side Button</button>
  </div>`;

  /* ---------- actions ---------- */
  const A = P.actions;
  A.soon = (what) => P.toast(`${what} isn't part of this prototype`);
  A.cat = (c) => P.set({ cat: c });
  A.openStore = (id) => { P.set({ storeId: id, storeTab: 'Products', chip: 'All' }); P.go('store'); };
  A.chip = (c) => P.set({ chip: c });
  A.storeTab = (t) => P.set({ storeTab: t });
  A.like = (k) => { S().liked[k] = !S().liked[k]; P.set(); if (S().liked[k]) P.toast('Saved to your Wish List'); };
  A.add = (id) => {
    const c = S().cart.find((x) => x.id === id);
    if (c) { c.qty += 1; c.on = true; } else S().cart.push({ id, qty: 1, on: true });
    P.set();
    P.toast(`${PRODUCTS[id].name} added`, { label: 'View cart', run: () => P.reset('cart') });
  };
  A.toggle = (i) => { if (swiped()) return; S().cart[i].on = !S().cart[i].on; P.set({ promoErr: false }); };
  A.selAll = () => { const all = S().cart.every((c) => c.on); S().cart.forEach((c) => (c.on = !all)); P.set(); };
  const undoable = (i, text, extra = () => {}) => {
    const removed = S().cart.splice(i, 1)[0];
    P.closeSheet();
    P.set();
    P.toast(text, { label: 'Undo', run: () => { S().cart.splice(i, 0, removed); extra(removed); P.set(); } });
    return removed;
  };
  A.remove = (i) => undoable(+i, 'Item deleted');
  A.toWish = (i) => {
    const id = S().cart[+i].id;
    S().wish.unshift(id);
    undoable(+i, 'Moved to your Wish List', () => { const n = S().wish.indexOf(id); if (n >= 0) S().wish.splice(n, 1); });
  };
  A.wishToCart = (i) => { const id = S().wish.splice(+i, 1)[0]; A.add(id); };
  A.edit = (i) => { if (swiped()) return; P.set({ edit: +i, editQty: S().cart[+i].qty }); P.sheet('edit'); };
  A.editQty = (d) => P.set({ editQty: Math.max(1, Math.min(9, S().editQty + +d)) });
  A.saveEdit = () => { S().cart[S().edit].qty = S().editQty; P.closeSheet(); P.set(); };
  A.promo = () => {
    const input = document.querySelector('[data-screen=cart] .promo-in');
    const v = (input?.value || '').trim().toUpperCase();
    if (!v) { input?.focus(); return; }
    if (v === 'LOQAL10') P.set({ promo: v, promoText: v, promoErr: false });
    else P.set({ promo: null, promoText: v, promoErr: true });
  };
  A.clearPromo = () => P.set({ promo: null, promoText: '', promoErr: false });
  A.checkout = () => {
    if (!selCount()) { P.toast('Select at least one item'); return; }
    if (S().dmode === 'separate' && storesIn().length < 2) S().dmode = 'together';
    S().payFor = 'order';
    P.go('checkout');
  };
  A.setMode = (m) => P.set({ dmode: m });
  A.setPmode = (m) => P.set({ pmode: m });
  A.pointInfo = () => P.sheet('pointInfo');
  A.backToDelivery = () => P.sheet('delivery');
  A.openPickup = () => { P.closeSheet(); P.set({ viewPoint: S().point }); P.go('pickup'); };
  A.viewPoint = (id) => P.set({ viewPoint: id });
  A.confirmPoint = () => { P.set({ point: S().viewPoint, dmode: 'pickup', pmode: 'point' }); P.back(); setTimeout(() => P.sheet('delivery'), 380); };
  A.setDay = (arg) => { const [k, i] = arg.split(':'); S().day[k] = +i; P.set(); };
  A.setSlot = (arg) => { const [k, i] = arg.split(':'); S().slot[k] = +i; P.set(); };
  A.setAddress = (id) => P.set({ address: id });
  A.addAddress = () => { P.closeSheet(); P.go('newAddress'); };
  A.saveAddress = () => {
    const f = new FormData(document.querySelector('[data-form=address]'));
    const a = { id: 'new', label: `${f.get('street').split(',')[0]}, Apt ${f.get('apt')}`, sub: `Tel Aviv-Yafo, ${f.get('zip')}`, tag: 'NEW' };
    P.set({ newAddress: a, address: 'new' });
    P.back();
    P.toast('Address saved');
  };
  A.pay = (what) => { P.set({ payFor: what }); P.sheet('payment'); };
  A.setPay = (k) => P.set({ pay: k });
  A.pickedPay = () => { P.closeSheet(); setTimeout(A.confirmPay, 300); };
  A.addCard = () => { P.closeSheet(); P.go('addCard'); };
  A.saveCard = () => {
    const f = new FormData(document.querySelector('[data-form=card]'));
    const last = String(f.get('num')).replace(/\D/g, '').slice(-4) || '0000';
    const id = 'card' + last;
    if (!S().cards.some((c) => c.id === id)) S().cards.push({ id, label: `Visa •••• ${last}`, logo: 'visa' });
    P.set({ pay: id });
    P.back();
    P.toast('Card added');
  };
  const placeOrder = () => {
    const s = S();
    P.set({
      paid: orderTotal(), paidWith: method().id === 'apple' ? 'Apple Pay' : method().label.replace('Mastercard ', '').replace('Visa ', ''),
      paidWhen: s.dmode === 'pickup' ? (s.pmode === 'store' ? 'Today from 14:30' : point().when) : (s.dmode === 'together' ? `Mar ${dayOf(lastStore())[0]}` : storesIn().map((k) => `Mar ${dayOf(k)[0]}`).join(' & ')),
      paidWhere: s.dmode === 'pickup' ? (s.pmode === 'store' ? 'Rothschild Blvd 49, Cafe Levinsky' : point().name) : `${addr().label},<br>${addr().sub}`,
    });
    P.go('success', { modal: true });
  };
  A.confirmPay = () => {
    if (S().payFor === 'plus') {
      P.closeSheet();
      return P.faceid(() => { P.set({ plus: true }); P.go('welcome'); });
    }
    if (S().pay === 'apple') { P.set({ payFor: 'order' }); return P.sheet('applepay'); }
    const b = document.querySelector('[data-screen=confirm] [data-act=confirmPay]');
    if (b) { b.textContent = 'Processing…'; b.disabled = true; }
    setTimeout(S().pay === 'mc' ? () => P.go('failed', { modal: true }) : placeOrder, 1100);
  };
  A.sideButton = () => { P.closeSheet(); P.faceid(placeOrder); };
  A.retry = () => { P.back(); setTimeout(() => P.sheet('payment'), 420); };
  A.finishFail = () => P.reset('home');
  A.finish = () => {
    S().cart = S().cart.filter((c) => !c.on);
    P.set({ promo: null, promoText: '', promoErr: false });
    P.reset('home');
    P.toast('Order TXN-789123456 is confirmed');
  };
  A.openPlus = (from) => { P.closeSheet(); P.set({ plusFrom: from }); P.go('plus', { modal: true }); };
  A.closePlus = () => P.back();
  A.plan = (p) => P.set({ plan: p });
  A.plusDone = () => {
    if (S().plusFrom === 'checkout') {
      P.backTo('checkout');
      P.toast('LOQAL+ applied. Delivery is now free');
    } else {
      P.reset('home');
      P.toast('Welcome to LOQAL+');
    }
  };

  /* ---------- swipe-to-reveal on cart rows ---------- */
  const OPEN = -116;
  let drag = null, lastSwipe = 0;
  const swiped = () => Date.now() - lastSwipe < 250;
  const closeRows = (except) => document.querySelectorAll('.citem.open').forEach((r) => { if (r !== except) { r.classList.remove('open'); r.querySelector('.slide').style.transform = ''; } });
  document.addEventListener('pointerdown', (e) => {
    const slide = e.target.closest('.citem .slide');
    if (!slide) { if (!e.target.closest('.swipe-acts')) closeRows(); return; }
    const row = slide.parentElement;
    const scale = slide.getBoundingClientRect().width / slide.offsetWidth || 1;
    drag = { row, slide, x: e.clientX, y: e.clientY, base: row.classList.contains('open') ? OPEN : 0, scale, moved: false, id: e.pointerId };
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = (e.clientX - drag.x) / drag.scale, dy = (e.clientY - drag.y) / drag.scale;
    if (!drag.moved) { if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; } if (Math.abs(dx) < 6) return; drag.moved = true; closeRows(drag.row); drag.slide.style.transition = 'none'; }
    drag.dx = Math.max(OPEN - 24, Math.min(0, drag.base + dx));
    drag.slide.style.transform = `translateX(${drag.dx}px)`;
  });
  const endDrag = () => {
    if (!drag) return;
    if (drag.moved) {
      lastSwipe = Date.now();
      const open = drag.dx < OPEN / 2;
      drag.slide.style.transition = '';
      drag.slide.style.transform = open ? `translateX(${OPEN}px)` : '';
      drag.row.classList.toggle('open', open);
    } else if (drag.base) { lastSwipe = Date.now(); closeRows(); }
    drag = null;
  };
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);

  /* promo: Enter applies; typing clears the error. Pick-up search filters the list in place. */
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('.promo-in')) { e.preventDefault(); A.promo(); } });
  document.addEventListener('input', (e) => {
    if (e.target.matches('.promo-in')) { S().promoText = e.target.value; if (S().promoErr) { S().promoErr = false; e.target.closest('.promo').classList.remove('err'); document.querySelector('.promo-msg.err')?.remove(); } }
    if (e.target.matches('.pt-search')) {
      const q = e.target.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll('.plist .pt').forEach((b) => { const ok = !q || b.dataset.name.includes(q); b.hidden = !ok; shown += ok; });
      document.querySelector('.pt-none').hidden = !!shown;
    }
  });

  /* ---------- flows (side panel + #hash) ---------- */
  P.flows = [
    { id: 'checkout', label: 'New checkout', desc: 'Cart with selection and promo code → delivery options → confirm → Apple Pay', start: () => P.reset('cart') },
    { id: 'pickup', label: 'Pick up instead', desc: 'Free pick-up from the store or a delivery point on the map', start: () => { P.reset('cart'); P.set({ dmode: 'pickup', pmode: 'point' }); P.go('checkout'); setTimeout(() => P.sheet('delivery'), 520); } },
    { id: 'plus', label: 'LOQAL+ subscription', desc: 'Offer next to the fee, plan choice, payment, welcome', start: () => { P.reset('home'); P.set({ plusFrom: 'home' }); P.go('plus', { modal: true }); } },
    { id: 'browse', label: 'Browse from home', desc: 'Home → store → add to cart, the full path', start: () => P.reset('home') },
  ];
  P.boot();
}
