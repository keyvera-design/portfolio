/* LOQAL prototype, improved copy (loqal-next): screens, sheets and actions.
   Copy of ../loqal reworked after Mobbin references; the original stays as designed.
   Cart and checkout follow "Flow 4 Cart and CheckOut New" (Figma file Gwk2GZFRK3zQQq8b8cAhsm, node 34:4809).
   The previous checkout lives in ../loqal-before for the before/after comparison. */
{
  const I = {
    home: '<path d="M4 10.5 12 4l8 6.5V20H4z"/><path d="M10 20v-5h4v5"/>',
    user: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18.5c1.4-2 3.3-3 5.5-3s4.1 1 5.5 3"/>',
    cart: '<path d="M5 9h14l-1.2 10H6.2z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/><path d="M8 13h8"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    fill: '<path d="M17 17 7 7M7 15V7h8"/>',
    refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4"/>',
    sort: '<path d="M7 4v16M3.5 16.5 7 20l3.5-3.5M17 20V4M13.5 7.5 17 4l3.5 3.5"/>',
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
    minus: '<path d="M5 12h14"/>',
    ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    dots: '<circle cx="12" cy="5.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="18.5" r="1.2"/>',
    trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/><path d="M10.5 11v5M13.5 11v5"/>',
    store: '<path d="M4 9h16l-1.5-4h-13z"/><path d="M5 9v10h14V9M9 19v-5h6v5"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    download: '<path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M5 19h14"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    phone: '<path d="M6 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5.5a2 2 0 0 1 2-2z"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h3"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    logout: '<path d="M10 4H5v16h5"/><path d="M15 8l4 4-4 4M19 12H9"/>',
    send: '<path d="M4 12 20 4l-5 16-3-7z"/><path d="m12 13 8-9"/>',
    history: '<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4M12 8v4.5l3 1.5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  };
  const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const tick = '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const { fmt } = P;

  /* Store products (home → store grid) and the new cart's sample basket share one catalog. */
  const PRODUCTS = {
    coffee: { name: 'Cold Brew Coffee Pack', v: '500 gr', price: 20, was: 25, img: 'img/u/p-coffee.jpg', rate: '4.9', cat: 'Coffee', store: 'cafe' },
    honey: { name: 'Colombian Honey', v: '500 gr', price: 25, img: 'img/u/p-honey.jpg', rate: '4.8', cat: 'Coffee', store: 'cafe' },
    italy: { name: 'Little Italy Blend', v: '6 × 250ml', price: 23.9, was: 25, img: 'img/u/p-italy.jpg', rate: '4.7', cat: 'Cold brew', store: 'cafe' },
    notes: { name: 'Daily Notes Soft Faux Leather Lined Notebook', v: 'Paper', price: 19.21, img: 'img/u/p-notes.jpg', rate: '4.6', cat: 'Stationery', store: 'books' },
    flesh: { name: 'Flesh', v: 'David Szalay', price: 15.99, img: 'img/u/p-flesh.jpg', rate: '4.8', cat: 'Fiction', store: 'books' },
    kettle: { name: 'Mint Calm Electric Kettle', v: 'Mint', price: 45.9, was: 109, img: 'img/u/p-kettle.jpg', card: 'img/u/p-kettle.jpg', rate: '4.8', cat: 'Kitchen', store: 'brews' },
    watch: { name: 'Mint Calm E-Watch', v: '42 mm', price: 220.8, was: 300, img: 'img/u/p-watch.jpg', card: 'img/u/p-watch.jpg', rate: '4.6', cat: 'Gadgets', store: 'brews' },
    spray: { name: 'Bodyspray Mint Flavored', v: '150 ml', price: 19.9, img: 'img/u/p-spray.jpg', card: 'img/u/p-spray.jpg', rate: '4.4', cat: 'Care', store: 'brews' },
    parfume: { name: 'Textile Parfume', v: '250 ml', price: 34.9, img: 'img/u/p-parfume.jpg', card: 'img/u/p-parfume.jpg', rate: '4.2', cat: 'Care', store: 'brews' },
  };
  const STORE_ITEMS = ['kettle', 'watch', 'spray', 'parfume'];
  const STORES = {
    cafe: { name: 'Cafe Levinsky', days: [[10, 'Tue'], [11, 'Wed'], [17, 'Tue'], [18, 'Wed'], [19, 'Thu']] },
    books: { name: 'Rothschild Books', days: [[14, 'Sat'], [16, 'Mon'], [17, 'Tue'], [18, 'Wed'], [19, 'Thu']] },
    brews: { name: 'FOX Home', days: [[12, 'Thu'], [13, 'Fri'], [15, 'Sun'], [16, 'Mon'], [17, 'Tue']] },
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
        { id: 'honey', qty: 1, on: true },
        { id: 'italy', qty: 1, on: true },
        { id: 'notes', qty: 1, on: true },
        { id: 'flesh', qty: 1, on: true },
      ],
      wish: [], cat: 'All', storeId: 'fox', storeTab: 'Products', chip: 'All', liked: { kettle: true, parfume: true, honey: true, watch: true, notes: true, pottery: true, bakery: true, cafe: true }, lf: {}, wtab: 'items', wf: 'all',
      lists: [{ id: 'gifts', name: 'Gift ideas', items: ['honey', 'notes', 'parfume'] }, { id: 'kitchen', name: 'New flat', items: ['kettle', 'watch'] }],
      promo: null, promoText: '', promoErr: false,
      edit: null, editQty: 1,
      dmode: 'together', pmode: 'store', point: 'p1', viewPoint: 'p1',
      day: {}, slot: {}, address: 'home', newAddress: null,
      cards: [], pay: 'apple', plan: 'yearly', plus: false, plusFrom: null, payFor: 'order',
      me: { name: 'Alex Torres', email: 'alex@example.com', phone: '+972 52 555 0142' }, out: false,
      orders: [
        { id: 'TXN-788410071', name: 'Cafe Levinsky and Rothschild Books', stores: ['cafe', 'books'], av: 'img/u/store-cafe.jpg', date: 'Today', status: 'On the way', active: true, live: true, when: 'Arriving in 18 min', items: ['italy', 'notes'], total: 58.01 },
        { id: 'TXN-781204553', name: 'Cafe Levinsky', av: 'img/u/store-cafe.jpg', date: 'Mar 2', status: 'Delivered', items: ['coffee', 'honey'], total: 59.9 },
        { id: 'TXN-779901820', name: 'Rothschild Books', av: 'img/u/store-books.jpg', date: 'Feb 21', status: 'Picked up', items: ['flesh', 'notes'], total: 35.2 },
        { id: 'TXN-776540112', name: 'FOX Home', av: 'img/u/store-fox.jpg', date: 'Feb 9', status: 'Delivered', items: ['kettle'], total: 60.8, paidWith: 'Mastercard •••• 9393' },
      ],
      trackId: null, receiptId: null, q: '', qDone: false, srTab: 'all', srF: {}, srSort: 'rel', recent: ['candles', 'cold brew', 'notebook'], notif: { orders: true, deals: false, news: true },
      note: 'door', noteText: '', itemId: 'kettle', itemTrail: [], itemQty: 1, itemStore: null, notify: {}, chat: [], apOther: false, apCard: 'apple', sellerSent: null, shareWhat: null,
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
  /* a cart line remembers the store it was added from (`st`); sample lines fall back to the product's store */
  const sk = (c) => c.st || PRODUCTS[c.id].store;
  const ST = (k) => STORES[k] || { name: PLACES[k] ? PLACES[k].name : k, days: STORES.brews.days };
  const storesIn = (list = sel()) => [...new Set(list.map((c) => sk(c)))];
  const dayOf = (k) => ST(k).days[S().day[k] || 0];
  const slotOf = (k) => SLOTS[S().slot[k] || 0];
  const lastStore = () => storesIn().reduce((a, k) => (dayOf(k)[0] > dayOf(a)[0] ? k : a), storesIn()[0]);
  const LOC = { id: 'loc', label: 'Rothschild Blvd 51', sub: 'Tel Aviv-Yafo, where you are now', tag: 'CURRENT' };
  const addr = () => (S().address === 'loc' ? LOC : ADDRESSES.find((a) => a.id === S().address) || S().newAddress || ADDRESSES[0]);
  const noteLabel = (s) => ({ door: 'Leave at the door', hand: 'Hand it to me', call: 'Call when outside' }[s.note] + (s.noteText ? `, ${s.noteText}` : ''));
  const point = (id = S().point) => POINTS.find((p) => p.id === id);
  const methods = () => [{ id: 'apple', label: 'Apple Pay', logo: 'pay' }, { id: 'mc', label: 'Mastercard •••• 9393', logo: 'mc' }, ...S().cards];
  const method = () => methods().find((m) => m.id === S().pay) || methods()[0];

  const tabbar = (cur) => `<nav class="tabbar">
    ${[['home', 'Home', 'home'], ['user', 'Profile', 'profile'], ['cart', 'Cart', 'cart'], ['heart', 'Wish List', 'wish']]
      .map(([i, l, s]) => `<button type="button" data-tab="${s}" aria-current="${cur === s}">${ic(i)}${l}${s === 'cart' && count() ? `<span class="badge">${count()}</span>` : ''}</button>`).join('')}
  </nav>`;
  const topbar = () => `<header class="top"><div class="logo"><i></i>LOQAL</div><button type="button" class="addr" data-sheet="address">${S().address === 'home' ? 'Rotschild, 49' : addr().label.split(',')[0]}${ic('down', 'sm')}</button></header>`;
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
  /* ---------- home, lists and store: redesigned in this copy after Mobbin references ----------
     Home (Uber Eats, Postmates, Deliveroo, Bolt Food): address as the header, filled search, category pills with icons,
     round "Stores near you", one LOQAL+ card, a "Popular this week" carousel, then every store as a list (Keeta).
     Store (Bolt Food, Glovo, Keeta): full-bleed cover with round buttons, an info card with three facts,
     search inside the store, category pills, 2-column grid with + on the photo, a "View cart" bar (Bolt Food, Keeta). */
  const PLACES = {
    cafe: { name: 'Cafe Levinsky', type: 'Coffee and pantry', cat: 'Food', badge: 'Popular', rate: 4.8, n: '1.9K', km: 0.4, when: '15-25 min', sm: 'img/u/store-cafe.jpg', img: 'img/u/store-cafe.jpg', about: 'A Levinsky Market cafe roasting its own beans and bottling cold brew every morning.' },
    books: { name: 'Rothschild Books', type: 'Books and stationery', cat: 'Books', rate: 4.8, n: '640', km: 1.1, when: '25-35 min', sm: 'img/u/store-books.jpg', img: 'img/u/store-books.jpg', about: 'An independent bookshop on Rothschild Blvd with new fiction, notebooks and stationery.' },
    fox: { name: 'FOX Home', type: 'Home and kitchen', cat: 'Home', badge: 'Popular', rate: 4.8, n: '1.2K', km: 0.4, when: '15-25 min', sm: 'img/u/store-fox.jpg', img: 'img/u/store-fox.jpg', about: 'Bedding, kitchenware and home textiles, packed the same day.' },
    pottery: { name: 'HomeMade Pottery', type: 'Ceramics studio', cat: 'Home', badge: 'New', rate: 4.6, n: '85', km: 0.7, when: 'Tomorrow', sm: 'img/u/store-pottery.jpg', img: 'img/u/store-pottery.jpg', about: 'Hand-thrown bowls, cups and plates from a small Jaffa studio.' },
    pixel: { name: 'PixelZone TLV', type: 'Gadgets', cat: 'Tech', rate: 4.7, n: '410', km: 2.1, when: '35-50 min', sm: 'img/u/store-pixel.jpg', img: 'img/u/store-pixel.jpg', about: 'Headphones, speakers and small gadgets with local warranty.' },
    speedfit: { name: 'SpeedFit TLV', type: 'Sportswear', cat: 'Sport', badge: 'Popular', rate: 4.8, n: '920', km: 1.2, when: '20-30 min', sm: 'img/u/store-speedfit.jpg', img: 'img/u/store-speedfit.jpg', about: 'Running, gym and team sportswear from local and global brands.' },
    nest: { name: 'NestHaven TLV', type: 'Furniture and decor', cat: 'Home', rate: 4.8, n: '300', km: 0.8, when: 'Tomorrow', sm: 'img/u/store-nest.jpg', img: 'img/u/store-nest.jpg', about: 'Sofas, lamps and decor from Israeli designers.' },
    bakery: { name: 'Artisan Bakehouse', type: 'Bakery', cat: 'Food', rate: 4.9, n: '2.3K', km: 1.2, when: '15-25 min', sm: 'img/u/store-bakery.jpg', img: 'img/u/store-bakery.jpg', about: 'Stone-oven bread and pastries, baked through the day.' },
    autopark: { name: 'AutoPark TLV', type: 'Car accessories', cat: 'Cars', rate: 4.6, n: '150', km: 1.2, when: 'Tomorrow', sm: 'img/u/store-autopark.jpg', img: 'img/u/store-autopark.jpg', about: 'Car accessories, mirrors and care products.' },
  };
  const CI = {
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    cup: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5v2.5M11 3.5v2.5"/>',
    sofa: '<path d="M4 11V9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v2"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M5 17v2M19 17v2"/>',
    book: '<path d="M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0-2 2z"/><path d="M5 20a2 2 0 0 0 2 2h12v-4"/>',
    plug: '<rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M10 17.5h4"/>',
    ball: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17"/>',
    car: '<path d="M4 16v-4l2-5h12l2 5v4z"/><path d="M4 12h16"/><circle cx="7.5" cy="16.5" r="1.5"/><circle cx="16.5" cy="16.5" r="1.5"/>',
  };
  const cic = (n) => `<svg class="ic sm" viewBox="0 0 24 24" aria-hidden="true">${CI[n]}</svg>`;
  const CATS = [['All', 'grid'], ['Food', 'cup'], ['Home', 'sofa'], ['Books', 'book'], ['Tech', 'plug'], ['Sport', 'ball'], ['Cars', 'car']];
  const ORDER = ['cafe', 'fox', 'bakery', 'books', 'pottery', 'speedfit', 'nest', 'pixel', 'autopark'];
  const inCat = (id) => S().cat === 'All' || PLACES[id].cat === S().cat;
  const starI = '<svg class="st" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/></svg>';
  const clockI = '<svg class="ic xs" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
  const feeLine = () => (S().plus ? '<span class="h-free">$0 delivery</span>' : `<span>${fmt(FEE)} delivery</span>`);
  const meta = (p) => `<div class="h-meta"><span>${starI}${p.rate.toFixed(1)}</span><span>${clockI}${p.when}</span><span>${p.km} km</span></div>`;
  const shortAddr = () => (S().address === 'home' ? 'Rothschild Blvd 49' : addr().label.split(',')[0]);

  const nearCard = (id) => { const p = PLACES[id]; return `<button type="button" class="h-near" data-act="openStore" data-arg="${id}"><span class="h-ring"><img src="${p.sm}" alt=""></span><b>${p.name.split(' ')[0]}</b><small>${p.when}</small></button>`; };
  const popCard = (id) => { const p = PLACES[id]; return `<article class="h-pop"><button type="button" class="hit" data-act="openStore" data-arg="${id}" aria-label="Open ${p.name}"></button>
    <span class="h-pim"><img src="${p.img}" alt="">${p.badge ? `<em class="h-bdg ${p.badge === 'New' ? 'new' : ''}">${p.badge}</em>` : ''}</span>${heart(id)}
    <b>${p.name}</b><div class="h-meta"><span>${starI}${p.rate.toFixed(1)} (${p.n})</span>${feeLine()}<span>${p.when}</span></div></article>`; };
  const rowCard = (id) => { const p = PLACES[id]; return `<article class="h-row"><button type="button" class="hit" data-act="openStore" data-arg="${id}" aria-label="Open ${p.name}"></button>
    <img src="${p.sm}" alt=""><div><b>${p.name}</b><small>${p.type}</small>${meta(p)}${p.badge === 'New' ? '<em class="h-tag">New on LOQAL</em>' : S().plus ? '<em class="h-tag plus">$0 delivery with LOQAL+</em>' : ''}</div>${heart(id)}</article>`; };

  P.screens.home = {
    render: (s) => {
      const ids = ORDER.filter(inCat);
      const near = [...ids].sort((a, b) => PLACES[a].km - PLACES[b].km).slice(0, 6);
      const pop = ids.filter((id) => PLACES[id].rate >= 4.8).slice(0, 4);
      return `<header class="h-top"><button type="button" class="h-addr" data-sheet="address"><i class="h-pin"></i><span><small>Deliver to</small><b>${shortAddr()} ${ic('down', 'sm')}</b></span></button>
        <button type="button" class="h-ava" data-tab="profile"><img src="img/u/alex.jpg" alt="Profile"></button></header>
      <div class="scroll h2">
      <button type="button" class="h-search" data-act="openSearch">${ic('search')}<span>Stores, products, gifts</span></button>
      <div class="h-grid">${[['offers', 'Offers'], ...CATS.filter(([c]) => c !== 'All').map(([c]) => [c, c]), ['more', 'All stores']].map(([k, t]) => {
        const badge = { Food: ['15 min', ''], Tech: ['New', 'n'], offers: ['-58%', 'n'] }[k];
        const art = k === 'offers' ? '<span class="hg-pct">%</span>' : k === 'more' ? '<span class="hg-more"><i></i><i></i><i></i><i></i></span>' : `<img src="img/3d/${k.toLowerCase()}.png" alt="">`;
        const act = k === 'offers' ? 'data-act="openDeals"' : k === 'more' ? 'data-go="featured"' : `data-act="cat" data-arg="${k}"`;
        return `<button type="button" class="hg ${k === 'offers' ? 'hg-off' : ''}" ${act}><span class="hg-t">${art}${badge ? `<em class="${badge[1]}">${badge[0]}</em>` : ''}</span>${t}</button>`;
      }).join('')}</div>
      ${s.plus
        ? `<div class="h-member">${ic('gem', 'sm')}<span><b>LOQAL+</b> is on: $0 delivery on every store below</span></div>`
        : `<button type="button" class="h-photo" data-act="openPlus" data-arg="home"><img src="img/u/courier.jpg" alt=""><span class="hph-t"><em>30 days free</em><b>$0 delivery from every store</b><span class="hph-b">Try LOQAL+</span></span></button>`}
      ${ids.length ? `
      ${s.orders.some((o) => !o.active) ? `<div class="h-sec"><h3>Order again</h3><button type="button" data-go="orders" aria-label="All orders">${ic('right', 'sm')}</button></div>
      <div class="h-again">${s.orders.filter((o) => !o.active).map((o) => `<div class="ag"><button type="button" class="ag-tap" data-act="receipt" data-arg="${o.id}"><span class="ag-h"><img src="${o.av}" alt=""><span><b>${o.name}</b><small>${o.date}, ${o.items.length} item${o.items.length > 1 ? 's' : ''}</small></span></span>
        <span class="ag-im">${o.items.map((k) => `<img src="${PRODUCTS[k].img}" alt="">`).join('')}</span></button>
        <div class="ag-f"><b>${fmt(o.total)}</b><button type="button" data-act="reorder" data-arg="${o.id}">Reorder</button></div></div>`).join('')}</div>` : ''}
      <div class="h-sec"><h3>Stores near you</h3><button type="button" data-go="featured" aria-label="All stores near you">${ic('right', 'sm')}</button></div>
      <div class="h-nears">${near.map(nearCard).join('')}</div>
      <div class="h-one"><span class="h-one-avs">${['cafe', 'books', 'fox'].map((k) => `<img src="${PLACES[k].sm}" alt="">`).join('')}</span><div><b>Many stores, one order</b><small>Add from any shops on LOQAL, pay once and get it all in one delivery</small></div></div>
      ${pop.length ? `<div class="h-sec"><h3>Popular this week</h3><button type="button" data-go="trending" aria-label="All popular stores">${ic('right', 'sm')}</button></div>
      <div class="h-pops">${pop.map(popCard).join('')}</div>` : ''}
      <div class="h-sec"><h3>All stores <span>${ids.length}</span></h3></div>
      <div class="h-rows">${ids.map(rowCard).join('')}</div>`
      : `<p class="nocat">No ${s.cat.toLowerCase()} stores near you yet.</p>`}
      <button type="button" class="h-sell" data-go="seller"><span class="ib">${ic('store', 'sm')}</span><div><b>Sell on LOQAL</b><small>Reach customers in your neighbourhood</small></div>${ic('right', 'chev')}</button>
    </div>${tabbar('home')}`;
    },
  };

  /* "See all" lists with quick filters (Keeta, foodpanda). */
  const FILTERS = [['top', 'Rating 4.8+'], ['near', 'Under 1 km'], ['fast', 'Under 30 min']];
  const passes = (id) => { const p = PLACES[id], f = S().lf || {}; return (!f.top || p.rate >= 4.8) && (!f.near || p.km < 1) && (!f.fast || /min/.test(p.when)); };
  const listScreen = (title, ids) => ({
    render: (s) => {
      const list = ids.filter(passes);
      return `${nav(title)}<div class="scroll h2">
      <div class="h-filters">${FILTERS.map(([k, l]) => `<button type="button" class="h-filter" data-act="lf" data-arg="${k}" aria-pressed="${!!(s.lf || {})[k]}">${l}</button>`).join('')}</div>
      <div class="h-rows">${list.length ? list.map(rowCard).join('') : '<p class="nocat">No stores match these filters.</p>'}</div>
    </div>${tabbar('')}`;
    },
  });
  P.screens.featured = listScreen('Stores near you', [...ORDER].sort((a, b) => PLACES[a].km - PLACES[b].km));
  P.screens.trending = listScreen('Popular this week', [...ORDER].sort((a, b) => PLACES[b].rate - PLACES[a].rate));

  const CAT_NOTE = { Food: 'Coffee, honey and fresh bakes from cafes near you', Home: 'Kitchen, decor and ceramics', Books: 'New and used books, notebooks', Tech: 'Gadgets, accessories and repairs', Sport: 'Running, gym and outdoor gear', Cars: 'Parts, care and accessories' };
  P.screens.category = {
    render: (s) => {
      const c = s.catView || 'Food';
      const ids = [...ORDER].filter((id) => PLACES[id].cat === c).sort((a, b) => PLACES[a].km - PLACES[b].km);
      const list = ids.filter(passes);
      const prods = Object.keys(PRODUCTS).filter((k) => ids.includes(placeOf(k)));
      return `${nav(c)}<div class="scroll h2">
      <div class="ct-hero"><img src="img/3d/${c.toLowerCase()}.png" alt=""><div><b>${ids.length} store${ids.length > 1 ? 's' : ''} near you</b><small>${CAT_NOTE[c] || ''}</small></div></div>
      ${prods.length ? `<div class="h-sec"><h3>Popular in ${c}</h3></div><div class="ct-prods">${prods.map((k) => prodCard(k, true)).join('')}</div>` : ''}
      <div class="h-sec"><h3>Stores<span>${list.length}</span></h3></div>
      <div class="h-filters">${FILTERS.map(([k, l]) => `<button type="button" class="h-filter" data-act="lf" data-arg="${k}" aria-pressed="${!!(s.lf || {})[k]}">${l}</button>`).join('')}</div>
      <div class="h-rows">${list.length ? list.map(rowCard).join('') : '<p class="nocat">No stores match these filters.</p>'}</div>
      <p class="ct-one">${ic('bag', 'sm')}<span>Mix ${c.toLowerCase()} with anything from other stores: it all comes in one order</span></p>
    </div>${S().cart.length ? cartBar(s) : ''}${tabbar('home')}`;
    },
  };

  const STORE_PRODUCTS = { cafe: ['coffee', 'honey', 'italy'], books: ['notes', 'flesh'] };
  const productsOf = (id) => STORE_PRODUCTS[id] || STORE_ITEMS;
  const qtyIn = (pid, st) => S().cart.filter((c) => c.id === pid && sk(c) === st).reduce((a, c) => a + c.qty, 0);
  P.screens.store = {
    render: (s) => {
      const id = s.storeId, st = PLACES[id] || PLACES.fox;
      const pids = productsOf(id);
      const cats = ['All', ...new Set(pids.map((k) => PRODUCTS[k].cat))];
      const chip = cats.includes(s.chip) ? s.chip : 'All';
      const list = pids.filter((k) => chip === 'All' || PRODUCTS[k].cat === chip);
      const mine = s.cart.filter((c) => sk(c) === id);
      const n = mine.reduce((a, c) => a + c.qty, 0), sum = mine.reduce((a, c) => a + PRODUCTS[c.id].price * c.qty, 0);
      return `<div class="scroll st2">
        <div class="st-cover"><img src="${st.img}" alt=""><div class="st-btns"><button type="button" class="rb" data-back aria-label="Back">${ic('back')}</button><span></span>
          <button type="button" class="rb" data-act="share" aria-label="Share">${ic('share', 'sm')}</button>
          <button type="button" class="rb rb-heart" data-act="like" data-arg="${id}" aria-pressed="${!!s.liked[id]}" aria-label="Save store">${ic('heart', 'sm')}</button></div></div>
        <div class="st-card"><img class="st-av" src="${st.sm}" alt="">
          <h1>${st.name}</h1><button type="button" class="st-more" data-sheet="storeInfo">${st.type}, ${st.km} km away. More info ${ic('right', 'xs')}</button>
          <div class="st-stats"><div><b>${starI}${st.rate.toFixed(1)}</b><small>${st.n} ratings</small></div><div><b>${st.when}</b><small>delivery</small></div><div><b>${s.plus ? '$0' : fmt(FEE)}</b><small>${s.plus ? 'with LOQAL+' : 'delivery fee'}</small></div></div></div>
        ${s.plus ? '' : `<button type="button" class="st-deal" data-act="openPlus" data-arg="home">${ic('gem', 'sm')}<span>$0 delivery from ${st.name} with <b>LOQAL+</b></span>${ic('right', 'sm')}</button>`}
        <div class="st-search">${ic('search', 'sm')}<input type="search" class="st-q" placeholder="Search ${st.name}" autocomplete="off" aria-label="Search this store"></div>
        <div class="h-cats st-cats">${cats.map((c) => `<button type="button" class="h-cat" data-act="chip" data-arg="${c}" aria-pressed="${chip === c}">${c}</button>`).join('')}</div>
        <div class="grid2">${list.map((k) => { const p = PRODUCTS[k], q = qtyIn(k, id); return `<article class="pr2" data-name="${p.name.toLowerCase()}">
          <span class="pr2-im"><img src="${p.card || p.img}" alt="" data-act="openItem" data-arg="${k}">${heart(k)}<button type="button" class="pr2-add ${q ? 'in' : ''}" data-act="addHere" data-arg="${k}" aria-label="Add ${p.name}">${q ? q : ic('plus', 'sm')}</button></span>
          <div class="pr2-p"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s>` : ''}</div><span class="pr2-n" data-act="openItem" data-arg="${k}">${p.name}</span><small>${p.v}${p.rate ? `, ${starI}${p.rate}` : ''}</small></article>`; }).join('')}
          <p class="nocat st-none" hidden>Nothing here matches. Try "mint".</p></div>
        <div style="height:${n ? 86 : 16}px"></div>
      </div>
      ${n ? `<button type="button" class="st-cart" data-tab="cart"><span class="n">${n}</span><b>View cart</b><span>${fmt(sum)}</span></button>` : ''}${tabbar('home')}`;
    },
  };

  P.sheets.storeInfo = (s) => {
    const st = PLACES[s.storeId] || PLACES.fox;
    return `${head(st.name)}
      <p class="si-about">${st.about} Orders are packed by the seller and handed to a LOQAL courier the same day.</p>
      <div class="si-rows"><div>${ic('pin', 'sm')}<span>Rothschild Blvd ${10 + Math.round(st.km * 20)}, Tel Aviv</span></div><div>${ic('clock', 'sm')}<span>Open today 09:00–20:00</span></div></div>
      <h4 class="si-h">${starI} ${st.rate.toFixed(1)} from ${st.n} ratings</h4>
      ${[['Noa K.', 'Arrived the same evening, beautifully packed.'], ['Daniel R.', 'The courier called ahead. Great service.'], ['Maya S.', 'Love supporting a shop around the corner.']].map(([n, t]) => `<div class="si-rev"><b>${n}</b><p>${t}</p></div>`).join('')}
      <button type="button" class="btn" data-close>Back to the store</button>`;
  };

  /* ---------- cart (new) ---------- */
  /* Improved copy, after Mobbin references:
     - items grouped by store with a store-level select (Erewhon, Grab), since every store ships on its own;
     - inline quantity stepper with a bin at 1 (DoorDash, Snoonu, Careem) instead of a ⋮ sheet;
     - promo code folded into one row until needed (Snoonu "Apply Voucher", Glovo);
     - total pinned next to the button so it never scrolls away (Swiggy, Careem). */
  const stepper = (c, i) => `<span class="qty"><button type="button" data-act="qty" data-arg="${i}:-1" aria-label="${c.qty > 1 ? 'Less' : 'Remove'}">${c.qty > 1 ? '−' : ic('trash', 'xs')}</button><span>${c.qty}</span><button type="button" data-act="qty" data-arg="${i}:1" aria-label="More">+</button></span>`;
  const cartRow = (c, i) => {
    const p = PRODUCTS[c.id];
    return `<div class="citem" data-i="${i}">
      <div class="swipe-acts"><button type="button" class="sw-wish" data-act="toWish" data-arg="${i}" aria-label="Move to Wish List">${ic('heart')}</button><button type="button" class="sw-del" data-act="remove" data-arg="${i}" aria-label="Delete">${ic('trash')}</button></div>
      <div class="slide">
        <button type="button" class="check" data-act="toggle" data-arg="${i}" aria-checked="${c.on}" aria-label="Select ${p.name}">${tick}</button>
        <img src="${p.img}" alt="">
        <div class="ci-b"><b data-act="openItem" data-arg="${c.id}">${p.name}</b><small>${p.v}</small>
          <div class="pr"><span>${fmt(p.price * c.qty)}</span>${p.was ? `<s>${fmt(p.was * c.qty)}</s>` : ''}${stepper(c, i)}</div>
          <button type="button" class="ci-save" data-act="toWish" data-arg="${i}">${ic('heart', 'xs')}Save for later</button></div>
      </div></div>`;
  };
  const STORE_AV = { cafe: 'img/u/store-cafe.jpg', books: 'img/u/store-books.jpg', brews: 'img/u/store-fox.jpg' };
  const storeGroup = (k) => {
    const rows = S().cart.map((c, i) => [c, i]).filter(([c]) => sk(c) === k);
    const all = rows.every(([c]) => c.on);
    const n = rows.reduce((a, [c]) => a + c.qty, 0);
    const sum = rows.reduce((a, [c]) => a + PRODUCTS[c.id].price * c.qty, 0);
    const pl = PLACES[k] || PLACES.fox;
    return `<section class="cgroup">
      <div class="cg-h"><button type="button" class="check" data-act="selStore" data-arg="${k}" aria-checked="${all}" aria-label="Select all from ${ST(k).name}">${tick}</button>
        <img class="cg-av" src="${STORE_AV[k] || PLACES[k].sm}" alt=""><div><b>${ST(k).name}</b><small>${n} item${n > 1 ? 's' : ''}, ${fmt(sum)}</small></div>
        <button type="button" class="cg-add" data-act="openStore" data-arg="${PLACES[k] ? k : 'fox'}">Add more</button></div>
      ${rows.map(([c, i]) => cartRow(c, i)).join('')}
    </section>`;
  };

  /* Cart, pass 2 (Instacart, Gopuff, Swiggy, Faire, 7-Eleven on Mobbin): the order card on top says what LOQAL is
     about, one order from several stores and one courier; then where it goes, the LOQAL+ saving, the stores with
     their items, "Add to the same delivery" suggestions, Saved for later, and the summary. Everything starts
     selected; the checkboxes stay for leaving something out of this order. */
  const slowest = (ks) => { const w = ks.map((k) => (PLACES[k] || PLACES.fox).when); if (w.includes('Tomorrow')) return 'tomorrow'; const m = Math.max(...w.map((x) => +x.split('-')[1].replace(/\D/g, ''))); return `${m - 10}-${m} min`; };
  /* Order card, after Shopee's delivery card: estimated arrival with a big line and the courier on the right, a row
     of step icons on one line (stores pack, courier collects, on the way, at your door), then Pick-up and Delivery
     rows with coloured markers. */
  const orderCard = (s) => {
    const ks = storesIn(s.cart), on = storesIn();
    const eta = on.length ? (slowest(on) === 'tomorrow' ? 'tomorrow' : slowest(on)) : null;
    const steps = [['bag', 'Stores pack'], ['truck', 'Courier collects'], ['pin', 'On the way'], ['home', 'At your door']];
    return `<div class="co-card sp">
      <div class="sp-top"><div><small>${eta ? `Estimated arrival ${eta === 'tomorrow' ? 'tomorrow' : `in ${eta}`}` : 'Select items to see the arrival time'}</small>
        <b>${ks.length > 1 ? `One courier collects from ${ks.length} stores` : `Delivered from ${ST(ks[0]).name}`}</b></div><img src="img/u/courier.jpg" alt=""></div>
      <div class="sp-steps">${steps.map(([i, t], n) => `${n ? `<span class="sp-l ${n === 1 ? 'half' : ''}"></span>` : ''}<span class="sp-s ${n === 0 ? 'on' : ''}" title="${t}">${ic(i, 'xs')}</span>`).join('')}</div>
      <div class="sp-cap"><span>Stores pack</span><span>At your door</span></div>
      <div class="sp-rows">
        <div class="sp-r"><span class="sp-d pick"></span><div><small>Pick-up</small><b>${ks.map((k) => ST(k).name).join(', ')}</b><em>${ks.map((k) => `<img src="${STORE_AV[k] || PLACES[k].sm}" alt="">`).join('')}</em></div></div>
        <div class="sp-r"><span class="sp-d drop">${ic('pin', 'xs')}</span><div><small>Delivery</small><b>${addr().label}</b><span>${addr().sub}</span></div><button type="button" data-sheet="address">Change</button></div>
      </div>
    </div>`;
  };
  const plusNudge = (s) => (s.plus
    ? `<div class="co-plus on">${ic('gem', 'sm')}<span><b>$0 delivery with LOQAL+</b> on this whole order</span></div>`
    : `<button type="button" class="co-plus" data-act="openPlus" data-arg="cart">${ic('gem', 'sm')}<span><b>Save ${fmt(FEE)} on this order</b> with LOQAL+, try it free for 30 days</span>${ic('right', 'chev')}</button>`);
  const upsell = (s) => {
    const inCart = new Set(s.cart.map((c) => c.id)), ks = storesIn(s.cart);
    const list = Object.keys(PRODUCTS).filter((k) => !inCart.has(k) && !wishItems().includes(k) && INFO[k].stock > 0).sort((a, b) => ks.includes(PRODUCTS[b].store) - ks.includes(PRODUCTS[a].store)).slice(0, 6);
    if (!list.length) return '';
    return `<div class="cu"><div class="cu-h"><h4>Add to the same delivery</h4><small>From any store, it comes with this order</small></div>
      <div class="sr-pr">${list.map((k) => { const p = PRODUCTS[k]; return `<article class="sr-pc"><span class="pr2-im"><img src="${p.card || p.img}" alt="" data-act="openItem" data-arg="${k}"><button type="button" class="pr2-add" data-act="cartAdd" data-arg="${k}" aria-label="Add ${p.name}">${ic('plus', 'sm')}</button></span><div class="pr2-p"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s>` : ''}</div><span class="pr2-n" data-act="openItem" data-arg="${k}">${p.name}</span><small class="cu-st">${ST(p.store).name}</small></article>`; }).join('')}</div></div>`;
  };
  const savedLater = (s) => {
    const items = wishItems().filter((k) => !s.cart.some((c) => c.id === k) && INFO[k].stock > 0).slice(0, 3);
    if (!items.length) return '';
    return `<div class="cs"><div class="cu-h row"><h4>Saved for later</h4><button type="button" data-tab="wish">See all</button></div>
      ${items.map((k) => { const p = PRODUCTS[k]; return `<div class="cs-row"><img src="${p.img}" alt="" data-act="openItem" data-arg="${k}"><div data-act="openItem" data-arg="${k}"><b>${p.name}</b><small>${fmt(p.price)}, ${ST(p.store).name}</small></div><button type="button" class="cs-mv" data-act="wishToCart" data-arg="${k}">Move to cart</button></div>`; }).join('')}</div>`;
  };

  P.screens.cart = {
    render: (s) => {
      const header = nav('Your Cart', '', '', 'data-tab="home"');
      if (!s.cart.length) {
        return `${header}<div class="scroll"><div class="empty"><span class="empty-ic">${ic('bag', 'lg')}</span><b>Your cart is empty</b><small>Items you add from stores show up here</small>
          <button type="button" class="btn" data-tab="home" style="margin-top:18px">Browse stores</button></div>${upsell(s)}${savedLater(s)}</div>${tabbar('cart')}`;
      }
      const all = s.cart.every((c) => c.on);
      const n = selCount();
      const promoOpen = s.promoOpen || s.promo || s.promoErr;
      return `${header}<div class="scroll cart">
        ${orderCard(s)}${plusNudge(s)}
        <div class="cmeta"><span>${count()} item${count() > 1 ? 's' : ''} from ${storesIn(s.cart).length} store${storesIn(s.cart).length > 1 ? 's' : ''}</span>
          <button type="button" class="selall" data-act="selAll" aria-checked="${all}">${all ? 'Deselect all' : 'Select all'} <span class="check">${tick}</span></button></div>
        <div class="clist">${storesIn(s.cart).map(storeGroup).join(`<div class="cg-join"><span>${ic('ok', 'xs')}Same courier, no extra delivery fee</span></div>`)}</div>
        ${upsell(s)}${savedLater(s)}
        ${n ? `${promoOpen ? `<div class="promo ${s.promoErr ? 'err' : ''} ${s.promo ? 'ok' : ''}">
            <span class="promo-ic">${ic('ticket')}</span>
            <input type="text" class="promo-in" value="${s.promo || s.promoText}" placeholder="Enter promo code" autocomplete="off" autocapitalize="characters" spellcheck="false" ${s.promo ? 'readonly' : ''} aria-label="Promo code">
            ${s.promo ? `<button type="button" class="applied" data-act="clearPromo" aria-label="Remove promo code">Applied</button>` : `<button type="button" class="apply" data-act="promo">Apply</button>`}
          </div>
          ${s.promoErr ? '<p class="promo-msg err">This code is invalid or expired. Try LOQAL10</p>' : ''}
          ${s.promo ? `<p class="promo-msg ok">10% off applied, you save ${fmt(promoOff())}</p>` : ''}`
          : `<button type="button" class="promo-row" data-act="openPromo"><span class="promo-ic">${ic('ticket')}</span><b>Add a promo code</b>${ic('right', 'chev')}</button>`}
          <div class="osum"><h4>Order Summary</h4>
            <div><span>Items total</span><span>${fmt(itemsTotal())}</span></div>
            ${discount() ? `<div><span>Discount</span><span class="green">-${fmt(discount())}</span></div>` : ''}
            ${s.promo ? `<div><span>Promo code</span><span class="green">-${fmt(promoOff())}</span></div>` : ''}
            <div><span>Delivery</span><span>${s.plus ? '<span class="green">Free with LOQAL+</span>' : 'One fee for all stores, at checkout'}</span></div>
            <div class="t"><span>Subtotal</span><span>${fmt(subtotal())}</span></div>
          </div>` : '<p class="hint">Select items to check out. Swipe a row left to save it for later or delete it.</p>'}
      </div>
      <div class="cta cart-cta paybar"><div class="pb-t"><b>${n ? fmt(subtotal()) : fmt(0)}</b><small>${n ? `${n} item${n > 1 ? 's' : ''}, ${storesIn().length} store${storesIn().length > 1 ? 's' : ''}` : 'Nothing selected'}</small></div><button type="button" class="btn ${n ? '' : 'off'}" data-act="checkout">Check out</button></div>${tabbar('cart')}`;
    },
  };

  /* Wish List, pass 2 (ASOS, SHEIN, UNIQLO, Thrive Market, Shop, Crate & Barrel on Mobbin).
     Items: chips to narrow by price drop, low stock or a list; every card says what changed (price drop, only N left,
     out of stock with Notify me, already in the cart); "Add all to cart" says how many stores that is, since on LOQAL
     it is still one order (Thrive Market's "Add all"). Lists: named collections with a photo collage (Shop, Crate &
     Barrel, ASOS Boards). Stores: the shops you follow. Below the grid, more from the stores you saved from. */
  const wishItems = () => [...new Set([...S().wish, ...Object.keys(S().liked).filter((k) => S().liked[k] && PRODUCTS[k])])];
  const wishStores = () => Object.keys(S().liked).filter((k) => S().liked[k] && PLACES[k]);
  const inCartQty = (k) => S().cart.filter((c) => c.id === k).reduce((a, c) => a + c.qty, 0);
  const wTag = (k) => {
    const p = PRODUCTS[k], st = INFO[k].stock;
    if (!st) return '<span class="w-tag out">Out of stock</span>';
    if (st <= 3) return `<span class="w-tag low">Only ${st} left</span>`;
    if (p.was) return `<span class="w-tag drop">${ic('down', 'xs')}${Math.round((1 - p.price / p.was) * 100)}% off</span>`;
    return '';
  };
  const wFilter = (s, items) => {
    const f = s.wf;
    if (f === 'sale') return items.filter((k) => PRODUCTS[k].was);
    if (f === 'low') return items.filter((k) => INFO[k].stock && INFO[k].stock <= 3);
    const list = s.lists.find((l) => l.id === f);
    return list ? items.filter((k) => list.items.includes(k)) : items;
  };
  const wCard = (k) => {
    const p = PRODUCTS[k], st = INFO[k].stock, q = inCartQty(k), pl = PLACES[p.store === 'brews' ? 'fox' : p.store];
    return `<article class="pr2 w-card"><span class="pr2-im ${st ? '' : 'dim'}"><img src="${p.card || p.img}" alt="" data-act="openItem" data-arg="${k}">${heart(k)}${wTag(k)}</span>
      <div class="pr2-p"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s>` : ''}</div><span class="pr2-n" data-act="openItem" data-arg="${k}">${p.name}</span>
      <small class="w-st"><img src="${pl.sm}" alt="">${pl.name}</small>
      ${!st ? `<button type="button" class="w-add ghost ${S().notify[k] ? 'on' : ''}" data-act="wNotify" data-arg="${k}">${S().notify[k] ? `${ic('ok', 'sm')} We'll tell you` : `${ic('bell', 'sm')} Notify me`}</button>`
        : q ? `<button type="button" class="w-add in" data-tab="cart">${ic('ok', 'sm')} In cart${q > 1 ? `, ${q}` : ''}</button>`
        : `<button type="button" class="w-add" data-act="wAdd" data-arg="${k}">${ic('bag', 'sm')} Add to cart</button>`}</article>`;
  };
  const collage = (ids) => `<span class="wl-col">${[0, 1, 2].map((i) => (ids[i] ? `<img src="${PRODUCTS[ids[i]].card || PRODUCTS[ids[i]].img}" alt="">` : '<i></i>')).join('')}</span>`;

  P.screens.wish = {
    render: (s) => {
      const items = wishItems(), stores = wishStores();
      const empty = (t, d) => `<div class="empty"><span class="empty-ic">${ic('heart', 'lg')}</span><b>${t}</b><small>${d}</small><button type="button" class="btn" data-tab="home" style="margin-top:18px;width:auto;padding:0 22px">Browse stores</button></div>`;
      const shown = wFilter(s, items);
      const addable = shown.filter((k) => INFO[k].stock && !inCartQty(k));
      const addStores = new Set(addable.map((k) => PRODUCTS[k].store)).size;
      const from = new Set(items.map((k) => PRODUCTS[k].store));
      const more = Object.keys(PRODUCTS).filter((k) => !items.includes(k) && from.has(PRODUCTS[k].store) && INFO[k].stock).slice(0, 6);
      const tabs = [['items', 'Items', items.length], ['lists', 'Lists', s.lists.length], ['stores', 'Stores', stores.length]];
      let body;
      if (s.wtab === 'items') {
        body = items.length ? `<div class="sr-chips w-chips">${[['all', 'All'], ['sale', 'Price drop'], ['low', 'Low stock'], ...s.lists.map((l) => [l.id, l.name])].map(([k, t]) => `<button type="button" class="sr-chip ${s.wf === k ? 'on' : ''}" data-act="wf" data-arg="${k}" aria-pressed="${s.wf === k}">${t}</button>`).join('')}</div>
          ${shown.length ? `<div class="grid2">${shown.map(wCard).join('')}</div>` : '<p class="w-none">Nothing saved here yet</p>'}
          ${more.length ? `<div class="cu w-more"><div class="cu-h"><h4>More from stores you saved from</h4></div><div class="sr-pr">${more.map((k) => { const p = PRODUCTS[k]; return `<article class="sr-pc"><span class="pr2-im"><img src="${p.card || p.img}" alt="" data-act="openItem" data-arg="${k}">${heart(k)}</span><div class="pr2-p"><b>${fmt(p.price)}</b></div><span class="pr2-n" data-act="openItem" data-arg="${k}">${p.name}</span><small class="cu-st">${ST(p.store).name}</small></article>`; }).join('')}</div></div>` : ''}
          <div style="height:${addable.length ? 90 : 20}px"></div>`
          : empty('No saved items yet', 'Tap the heart on a product to keep it here');
      } else if (s.wtab === 'lists') {
        body = `<div class="wl-grid">${s.lists.map((l) => `<button type="button" class="wl" data-act="openList" data-arg="${l.id}">${collage(l.items)}<b>${l.name}</b><small>${l.items.length} item${l.items.length === 1 ? '' : 's'}${l.items.length ? `, from ${new Set(l.items.map((k) => PRODUCTS[k].store)).size} store${new Set(l.items.map((k) => PRODUCTS[k].store)).size > 1 ? 's' : ''}` : ''}</small></button>`).join('')}
          <button type="button" class="wl wl-new" data-act="newList"><span class="wl-col">${ic('plus')}</span><b>New list</b><small>For a gift, a move, a party</small></button></div>`;
      } else {
        body = stores.length ? `<p class="w-sub">New items from these stores show up on Home first</p><div class="h-rows">${stores.map(rowCard).join('')}</div>` : empty('No saved stores yet', 'Tap the heart on a store to follow it');
      }
      return `${nav('Wish List', '', '', 'data-tab="home"')}<div class="scroll w2">
      <div class="sr-tabs w-tabs">${tabs.map(([k, t, n]) => `<button type="button" data-act="wtab" data-arg="${k}" aria-pressed="${s.wtab === k}">${t} <span>${n}</span></button>`).join('')}</div>
      ${body}
    </div>${s.wtab === 'items' && addable.length ? `<button type="button" class="st-cart w-all" data-act="addAllWish"><span class="n">${addable.length}</span><b>Add all to cart<small>${addStores > 1 ? `${addStores} stores, still one order` : 'One tap, one order'}</small></b><span>${fmt(addable.reduce((a, k) => a + PRODUCTS[k].price, 0))}</span></button>` : ''}${tabbar('wish')}`;
    },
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

  /* Improved copy: one checkout screen instead of Delivery Options + Confirm payment, after Mobbin references
     (DoorDash, Uber Eats, Wolt): Delivery / Pick up switch on top, map with the address, delivery choice as cards,
     items per store with their own arrival day, payment row, full summary, and "Pay $X" as the only button.
     LOQAL+ moves to a saving line above the button, next to the fee it removes (DoorDash, Uber Eats). */
  const arrival = (k) => {
    const s = S();
    if (s.dmode === 'pickup') return s.pmode === 'store' ? 'Ready today from 14:30' : `Ready ${point().when}`;
    const d = s.dmode === 'together' ? dayOf(lastStore()) : dayOf(k);
    const t = s.dmode === 'together' ? slotOf(lastStore()) : slotOf(k);
    return `Arrives ${d[1]}, March ${d[0]}, ${t}`;
  };
  const feeTag = (s) => (s.plus ? `<span class="free">Free <s>${fmt(FEE)}</s></span>` : `<span class="fee">${fmt(FEE)}</span>`);
  P.screens.checkout = {
    render: (s) => {
      const ks = storesIn();
      const multi = ks.length > 1;
      const pick = s.dmode === 'pickup';
      return `${nav('Checkout')}<div class="scroll co">
      <div class="seg dp"><button type="button" data-act="setMode" data-arg="${s.lastD || 'together'}" aria-pressed="${!pick}">${ic('truck', 'sm')} Delivery</button><button type="button" data-act="setMode" data-arg="pickup" aria-pressed="${pick}">${ic('bag', 'sm')} Pick up <em>Free</em></button></div>
      ${pick ? `<div class="co-sec">
          <div class="seg2"><button type="button" data-act="setPmode" data-arg="store" aria-pressed="${s.pmode === 'store'}">From the store</button><button type="button" data-act="setPmode" data-arg="point" aria-pressed="${s.pmode === 'point'}">Delivery point</button></div>
          ${s.pmode === 'store'
            ? `${map([{ x: 170, y: 100, on: true }], 110)}<div class="line"><span class="ib">${ic('store', 'sm')}</span><div><b>Cafe Levinsky</b><small>Rothschild Blvd 49, ready from 14:30 today</small></div></div>`
            : `${map(POINTS.map((p) => ({ x: p.x, y: p.y, on: p.id === s.point })), 110)}<button type="button" class="line" data-act="openPickup"><span class="ib">${ic('pin', 'sm')}</span><div><b>${point().name}</b><small>${point().when}, ${point().km} away</small></div>${ic('right', 'chev')}</button>
               <button type="button" class="line sub" data-act="pointInfo"><span class="ib">${ic('clock', 'sm')}</span><div><b>Opening hours</b><small>Kept for 3 days after it arrives</small></div>${ic('right', 'chev')}</button>`}
        </div>`
      : `<div class="co-sec">
          ${map([{ x: 170, y: 104, on: true }], 110)}
          <button type="button" class="line" data-sheet="address"><span class="ib">${ic('pin', 'sm')}</span><div><b>${addr().label}</b><small>${addr().sub}</small></div>${ic('right', 'chev')}</button>
          <button type="button" class="line sub" data-sheet="courierNote"><span class="ib">${ic('user', 'sm')}</span><div><b>${noteLabel(s).split(', ')[0]}</b><small>${s.noteText || 'Add a note for the courier'}</small></div>${ic('right', 'chev')}</button>
        </div>
        <h4 class="co-h">When</h4>
        <div class="dcards">
          ${multi ? `<button type="button" class="dcard" data-act="setMode" data-arg="together" aria-checked="${s.dmode === 'together'}"><b>Together</b><small>All on March ${dayOf(lastStore())[0]}</small>${feeTag(s)}</button>
          <button type="button" class="dcard" data-act="setMode" data-arg="separate" aria-checked="${s.dmode === 'separate'}"><b>As ready</b><small>${ks.map((k) => `March ${dayOf(k)[0]}`).join(' and ')}</small>${feeTag(s)}</button>`
          : `<button type="button" class="dcard" aria-checked="true"><b>Standard</b><small>March ${dayOf(lastStore())[0]}</small>${feeTag(s)}</button>`}
        </div>
        <button type="button" class="line card-line" data-sheet="time"><span class="ib">${ic('clock', 'sm')}</span><div><b>Day and time</b><small>${whenLabel(s)}</small></div>${ic('right', 'chev')}</button>`}
      <h4 class="co-h">Your order</h4>
      <div class="co-sec">${ks.map((k) => { const items = sel().filter((c) => sk(c) === k); return `<div class="co-store"><div><b>${ST(k).name}</b><small>${arrival(k)}</small></div><div class="tthumbs">${items.map((c) => `<img src="${PRODUCTS[c.id].img}" alt="">`).join('')}</div></div>`; }).join('')}</div>
      <h4 class="co-h">Payment</h4>
      <button type="button" class="line card-line" data-act="pay" data-arg="order">${logo(method())}<div><b>${method().label}</b></div>${ic('right', 'chev')}</button>
      <div class="osum">
        <div><span>Items total</span><span>${fmt(itemsTotal())}</span></div>
        ${discount() + promoOff() ? `<div><span>Discounts</span><span class="green">-${fmt(discount() + promoOff())}</span></div>` : ''}
        <div><span>Delivery</span><span>${fee() ? fmt(fee()) : s.plus && s.dmode !== 'pickup' ? `<s class="was">${fmt(FEE)}</s><span class="green">Free with LOQAL+</span>` : `<span class="green">Free</span>`}</span></div>
        <div class="t"><span>Total</span><span>${fmt(orderTotal())}</span></div>
      </div>
      <p class="fine" style="margin:-6px 24px 18px">${s.pay === 'mc' ? 'The Mastercard is declined in this prototype, to show the failed state.' : 'Sample order. Nothing is charged.'}</p>
    </div>
    <div class="cta">
      ${!s.plus && fee() ? `<button type="button" class="savebar" data-act="openPlus" data-arg="checkout">${ic('gem', 'sm')}<span>Save ${fmt(FEE)} on this order with <b>LOQAL+</b></span><em>Try free</em>${ic('right', 'sm')}</button>` : ''}
      <button type="button" class="btn" data-act="confirmPay">Pay ${fmt(orderTotal())}</button></div>`;
    },
  };

  P.screens.pickup = {
    render: (s) => `${nav('Select PickUp Point')}<div class="scroll">
      ${map(POINTS.map((p) => ({ x: p.x, y: p.y, on: p.id === s.viewPoint })), 210)}
      <div class="psearch">${ic('search')}<input type="search" class="pt-search" placeholder="Street, postcode..." autocomplete="off" aria-label="Search pick-up points"></div>
      <div class="plist">${POINTS.map((p, i) => `<button type="button" class="opt pt" data-act="viewPoint" data-arg="${p.id}" data-name="${p.name.toLowerCase()}" aria-checked="${s.viewPoint === p.id}">${radio(s.viewPoint === p.id)}<div><b>${p.name}</b><small>${p.when} • ${p.km} away</small></div>${i === 0 ? '<span class="near">NEAREST</span>' : ''}</button>`).join('')}
        <p class="pt-none" hidden>No pick-up points match. Try "Rothschild".</p></div>
    </div><div class="cta"><button type="button" class="btn" data-act="confirmPoint">Confirm</button></div>`,
  };

  /* New address, after Mobbin references (Glovo, Wolt): map with the pin on top, grouped fields, a label choice. */
  P.screens.newAddress = {
    render: (s) => `${nav('New address')}<div class="scroll na">
      ${map([{ x: 170, y: 96, on: true }], 170)}<p class="na-hint">${ic('pin', 'sm')} Move the map to place the pin on your door</p>
      <form class="na-form" data-form="address" onsubmit="return false">
        <label class="full">Street and number<input name="street" value="Rothschild Blvd 49, Tel-Aviv" autocomplete="off"></label>
        <label>Apartment<input name="apt" value="4" autocomplete="off"></label>
        <label>ZIP code<input name="zip" value="4929060" inputmode="numeric" autocomplete="off"></label>
        <label class="full">Note for the courier<input name="note" placeholder="Entrance code, floor" autocomplete="off"></label>
      </form>
      <h4 class="co-h">Save as</h4>
      <div class="na-tags">${['Home', 'Work', 'Other'].map((t) => `<button type="button" class="h-cat" data-act="naTag" data-arg="${t}" aria-pressed="${(s.naTag || 'Other') === t}">${t}</button>`).join('')}</div>
    </div><div class="cta"><button type="button" class="btn" data-act="saveAddress">Save address</button></div>`,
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

  /* Improved copy: an order screen, not a payment receipt (Starbucks, sweetgreen, Amazon): what happens next,
     a status track, and one row per store with its own arrival, since each store ships on its own. */
  P.screens.success = {
    render: (s) => {
      const steps = s.dmode === 'pickup' ? ['Placed', 'Packing', 'Ready'] : ['Placed', 'Packing', 'On the way', 'Delivered'];
      return `<div class="scroll placed">
      <div class="pl-h"><div class="res-ic ok sm"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16.5 9"/></svg></div>
        <h1>Order placed</h1><p>Order TXN-789123456. The receipt is on its way to alex@example.com</p></div>
      <div class="card track"><div class="track-h"><b>${s.dmode === 'pickup' ? 'We\'ll tell you when it\'s ready' : 'The stores are packing your order'}</b></div>
        <ol class="steps">${steps.map((t, i) => `<li class="${i === 0 ? 'past' : i === 1 ? 'now' : ''}"><i></i><span>${t}</span></li>`).join('')}</ol></div>
      <div class="card pl-stores">${(s.paidStores || []).map((x) => `<div class="co-store"><div><b>${x.name}</b><small>${x.when}</small></div><div class="tthumbs">${x.imgs.map((m) => `<img src="${m}" alt="">`).join('')}</div></div>`).join('')}</div>
      <div class="card pl-sum">
        <div><span>${s.dmode === 'pickup' ? 'Pick up at' : 'Deliver to'}</span><span class="r">${s.paidWhere || ''}</span></div>
        <div><span>Paid with ${s.paidWith || 'Apple Pay'}</span><b>${fmt(s.paid || 0)}</b></div>
        <button type="button" class="dl" data-act="receipt" data-arg="TXN-789123456">${ic('download', 'sm')} Download receipt</button>
      </div>
      <p class="help">Need help? <button type="button" class="lnk" data-go="support">Chat with support</button></p>
    </div><div class="cta two"><button type="button" class="btn" data-act="track" data-arg="TXN-789123456">Track order</button><button type="button" class="btn link" data-act="finish">Back to home</button></div>`;
    },
  };

  /* Failed payment: says what happened and that nothing was charged, offers another method (Uber Eats, DoorDash). */
  P.screens.failed = {
    render: () => `<div class="scroll placed fail2">
      <div class="pl-h"><div class="res-ic bad sm"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17"/></svg></div>
        <h1>Payment didn't go through</h1><p>Your Mastercard •••• 9393 was declined. No money was taken, and your cart is still here.</p></div>
      <div class="card pl-sum"><div><span>Usually it's one of these</span><span></span></div><ul class="f-list"><li>The card has expired or is blocked</li><li>The bank asked to confirm the payment</li><li>There isn't enough on the card</li></ul></div>
      <p class="help">Still stuck? <button type="button" class="lnk" data-go="support">Chat with support</button></p>
    </div><div class="cta two"><button type="button" class="btn" data-act="retry">Choose another method</button><button type="button" class="btn link" data-act="finishFail">Back to home</button></div>`,
  };

  /* Improved copy, after Mobbin references (DoorDash DashPass, Blue Apron+, talabat pro, Gopuff FAM):
     a personal saving up top, four distinct perks with one line each (the old list said "service fee" twice),
     plans side by side in the same unit (per month), a trial timeline with the reminder and the first charge date,
     the button pinned with a way out ("Not now"). */
  /* LOQAL+ follows the Figma flow "Flow 8. SubscripshionNew": offer sheet with perks and a plan choice,
     a short loading state, the payment method sheet, an "all set" alert, then "Welcome to LOQAL+".
     One change from Figma: "Up to 30% off service fees" repeated "30% off service fee", so that line
     now says what makes LOQAL different, one delivery fee for an order from several stores. */
  const PERKS = [['spark', '30% off service fee'], ['truck', 'Free delivery on eligible orders'], ['store', 'One fee for an order from several stores'], ['box', '50% off first 3 orders'], ['gem', 'Early deal access']];
  P.screens.plus = {
    render: (s) => `<div class="p3-back"></div><div class="p3">
      <button type="button" class="p3-x" data-act="closePlus" aria-label="Close">${ic('x')}</button>
      <div class="scroll p3-in">
        <h1><span>Zero delivery fees.</span>Cancel anytime</h1>
        <p class="p3-sub">Pick a plan. Try a month on us</p>
        <ul class="p3-perks">${PERKS.map(([i, t]) => `<li>${ic(i, 'sm')}${t}</li>`).join('')}</ul>
        <h2>Select a plan</h2>
        <p class="p3-sub">30 days free, then the plan you pick. Renews until you cancel in Profile</p>
        <button type="button" class="p3-plan" data-act="plan" data-arg="monthly" aria-checked="${s.plan === 'monthly'}"><div><b>Monthly</b><small>$14.90</small></div><span>$14.90</span>${radio(s.plan === 'monthly')}</button>
        <button type="button" class="p3-plan" data-act="plan" data-arg="yearly" aria-checked="${s.plan === 'yearly'}"><div><b>Yearly <em>-27%</em></b><small>$130.80/year</small></div><span>then $10.90</span>${radio(s.plan === 'yearly')}</button>
      </div>
      <div class="p3-cta"><button type="button" class="btn" data-act="startTrial">${s.plusBusy ? '<i class="spin"></i>' : 'Start 30-day free trial'}</button>
        <p>By continuing, you agree to the<br><button type="button" class="lnk acc" data-sheet="terms">Terms and Conditions</button></p></div>
    </div>
    ${s.plusAlert ? `<div class="ios-alert"><div><b>You're all set</b><p>Your purchase was successful.</p><button type="button" data-act="plusOk">OK</button></div></div>` : ''}`,
  };

  P.screens.welcome = {
    render: (s) => `<div class="scroll wel3">
      <div class="wel3-art"><img src="img/plus-art.png" alt=""><button type="button" class="wel3-x" data-act="plusDone" aria-label="Close"></button></div>
      <h1>Welcome to <span>LOQAL+</span><br>Thanks for signing up</h1>
      <p>Discover member-only prices from the stores around you</p>
      <p>Look for the LOQAL+ badge to find the best offers near you</p>
      <p>Delivery is free from today. ${s.plan === 'yearly' ? '$130.80/year' : '$14.90/month'} from March 31, and we'll remind you on March 28</p>
    </div><div class="cta"><button type="button" class="btn" data-act="plusDone">${s.plusFrom === 'checkout' ? 'Back to checkout' : 'Go shopping'}</button></div>`,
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
    const groups = s.dmode === 'separate' ? storesIn().map((k) => ({ key: k, title: ST(k).name, items: sel().filter((c) => sk(c) === k) })) : [{ key: lastStore(), title: 'Deliver Together', items: sel() }];
    return `${head('Date &amp; Time')}
      ${groups.map((g) => `<div class="tgroup"><b class="tg-t">${g.title}</b>
        <div class="days">${ST(g.key).days.map(([d, w], i) => `<button type="button" class="day" data-act="setDay" data-arg="${g.key}:${i}" aria-checked="${(s.day[g.key] || 0) === i}"><b>${d}</b><small>${w}</small></button>`).join('')}</div>
        <div class="slots">${SLOTS.map((t, i) => `<button type="button" class="slot" data-act="setSlot" data-arg="${g.key}:${i}" aria-checked="${(s.slot[g.key] || 0) === i}">${t}</button>`).join('')}</div>
        <div class="tthumbs">${g.items.map((c) => `<img src="${PRODUCTS[c.id].img}" alt="">`).join('')}</div></div>`).join('')}
      <button type="button" class="btn" data-close>Continue</button>`;
  };

  /* Address sheet, after Mobbin references (Wolt, Glovo, Careem): current location first, saved places with a
     home / work icon, tap to choose and close, one button to add a new address. */
  P.sheets.address = (s) => `${head('Where should we deliver?')}
    <button type="button" class="ad-row" data-act="useLocation" aria-checked="${s.address === 'loc'}"><span class="ib">${ic('pin', 'sm')}</span><div><b>Use current location</b><small>${s.address === 'loc' ? LOC.label : 'Recommended'}</small></div>${s.address === 'loc' ? ic('ok', 'ad-ok') : ''}</button>
    ${[...ADDRESSES, ...(s.newAddress ? [s.newAddress] : [])].map((a) => `<button type="button" class="ad-row" data-act="setAddress" data-arg="${a.id}" aria-checked="${s.address === a.id}"><span class="ib">${ic(a.id === 'home' ? 'home' : a.id === 'work' ? 'store' : 'pin', 'sm')}</span><div><b>${a.tag[0] + a.tag.slice(1).toLowerCase()}</b><small>${a.label}, ${a.sub}</small></div>${s.address === a.id ? ic('ok', 'ad-ok') : ''}</button>`).join('')}
    <button type="button" class="btn grey" data-act="addAddress" style="margin-top:10px">${ic('plus', 'sm')} Add a new address</button>`;

  P.sheets.payment = (s) => {
    const amount = s.payFor === 'plus' ? planPrice() : orderTotal();
    return `${head('Select payment method')}
      ${methods().map((m) => `<button type="button" class="pm" data-act="setPay" data-arg="${m.id}" aria-checked="${s.pay === m.id}">${logo(m)}<b>${m.label}</b>${radio(s.pay === m.id)}</button>`).join('')}
      <button type="button" class="pm" data-act="addCard"><span class="logo-add">+</span><b>Add new Card</b>${radio(false)}</button>
      <button type="button" class="btn" data-act="${s.payFor === 'plus' ? 'confirmPay' : 'pickedPay'}" style="margin-top:6px">${s.payFor === 'plus' ? 'Start free trial' : 'Done'}</button>
      ${s.payFor === 'plus' ? `<p class="fine">$0 today. ${s.plan === 'yearly' ? '$130.80/year' : '$14.90/month'} from March 31. Cancel anytime.</p>` : `<p class="fine">You pay ${fmt(amount)} on the next step. The Mastercard is declined in this prototype.</p>`}`;
  };

  /* Apple Pay system sheet (simulated). */
  P.sheets.applepay = (s) => `<div class="ap">
    <div class="ap-h"><span class="ap-logo"> Pay</span><button type="button" data-close aria-label="Cancel">${ic('x', 'sm')}</button></div>
    <div class="ap-card"><span class="ap-cc ${s.apCard === 'visa' ? 'v' : ''}"></span><b>${s.apCard === 'visa' ? 'Visa Debit' : 'Apple Card'}</b><span>•••• ${s.apCard === 'visa' ? '1180' : '5032'}</span></div>
    <button type="button" class="ap-row" data-act="apOther">Other Cards &amp; Pay Later Options ${ic(s.apOther ? 'down' : 'right', 'sm')}</button>
    ${s.apOther ? `<div class="ap-list">${[['apple', 'Apple Card', '5032'], ['visa', 'Visa Debit', '1180']].map(([k, n, d]) => `<button type="button" class="ap-opt" data-act="apCard" data-arg="${k}"><span class="ap-cc ${k === 'visa' ? 'v' : ''}"></span><b>${n}</b><span>•••• ${d}</span>${s.apCard === k ? ic('ok', 'sm') : ''}</button>`).join('')}</div>` : ''}
    <div class="ap-sum"><small>Pay LOQAL</small><b>${fmt(s.payFor === 'plus' ? planPrice() : orderTotal())}</b></div>
    <button type="button" class="ap-confirm" data-act="sideButton"><span class="ap-side">${ic('right', 'sm')}</span>Confirm with Side Button</button>
  </div>`;

  /* ---------- pass 3: everything that used to say "isn't part of this prototype" ----------
     Profile (Shipt, Gopuff, Keeta, Wolt), orders with Receipt and Reorder (DoorDash, foodpanda, Snoonu),
     live tracking (Glovo, Careem, foodpanda), search with recent and suggested lists (Skip, foodpanda),
     support chat with quick replies (Glovo, Gymshark), seller sign-up (Shopee, YouTube Studio). */
  const ME = () => S().me;
  const row = (icon, title, sub, attrs, right = '') => `<button type="button" class="pf-row" ${attrs}><span class="ib">${ic(icon, 'sm')}</span><div><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>${right}${ic('right', 'chev')}</button>`;
  const orderById = (id) => S().orders.find((o) => o.id === id) || S().orders[0];
  const active = () => S().orders.find((o) => o.active);
  const itemsLine = (o) => `${o.items.length} ${o.items.length === 1 ? 'item' : 'items'}, ${fmt(o.total)}`;

  P.screens.profile = {
    render: (s) => s.out
      ? `<div class="scroll pf"><div class="empty"><span class="empty-ic">${ic('user', 'lg')}</span><b>You're logged out</b><small>Log in to see your orders, addresses and LOQAL+</small><button type="button" class="btn" data-act="login" style="margin-top:18px;width:auto;padding:0 28px">Log in</button></div></div>${tabbar('profile')}`
      : `<div class="scroll pf">
      <header class="pf-top"><img src="img/u/alex.jpg" alt=""><div><h1>${ME().name}</h1><small>${ME().email}</small></div><button type="button" class="pf-edit" data-go="details">Edit</button></header>
      <div class="pf-tiles">
        <button type="button" data-go="orders">${ic('receipt')}<b>Orders</b>${active() ? '<i class="pf-dot"></i>' : ''}</button>
        <button type="button" data-tab="wish">${ic('heart')}<b>Wish List</b></button>
        <button type="button" data-go="support">${ic('chat')}<b>Help</b></button>
      </div>
      ${active() ? `<button type="button" class="pf-live" data-act="track" data-arg="${active().id}"><span class="pf-pulse"></span><div><b>${active().status}</b><small>${active().name}, ${active().when.toLowerCase()}</small></div><span class="pf-tr">Track</span></button>` : ''}
      ${s.plus
        ? `<button type="button" class="pf-plus on" data-sheet="plusManage"><span class="hp-badge sm">${ic('gem')}</span><div><b>LOQAL+ member</b><small>Free until March 31, then ${s.plan === 'yearly' ? '$130.80/year' : '$14.90/month'}</small></div>${ic('right', 'chev')}</button>`
        : `<button type="button" class="pf-plus" data-act="openPlus" data-arg="profile"><span class="hp-badge sm">${ic('gem')}</span><div><b>Get $0 delivery with LOQAL+</b><small>30 days free, then $14.90/month</small></div>${ic('right', 'chev')}</button>`}
      <h4 class="pf-h">Account</h4>
      <div class="pf-list">
        ${row('user', 'Personal details', ME().phone, 'data-go="details"')}
        ${row('pin', 'Addresses', addr().label, 'data-go="addresses"')}
        ${row('card', 'Payment methods', method().label, 'data-go="payments"')}
        ${row('bell', 'Notifications', Object.values(s.notif).filter(Boolean).length + ' of 3 on', 'data-go="notifs"')}
      </div>
      <h4 class="pf-h">More</h4>
      <div class="pf-list">
        ${row('store', 'Sell on LOQAL', 'Open a shop for your neighbourhood', 'data-go="seller"')}
        ${row('chat', 'Help and support', 'Chat with us, usually under 2 min', 'data-go="support"')}
        ${row('doc', 'Terms and privacy', '', 'data-sheet="terms"')}
      </div>
      <button type="button" class="pf-out" data-sheet="logout">${ic('logout', 'sm')} Log out</button>
      <p class="pf-ver">LOQAL 2.4.0</p>
    </div>${tabbar('profile')}`,
  };

  P.screens.details = {
    render: () => `${nav('Personal details')}<div class="scroll na">
      <div class="pd-ava"><img src="img/u/alex.jpg" alt=""><button type="button" data-act="photo">Change photo</button></div>
      <form class="na-form" data-form="me" onsubmit="return false">
        <label class="full">Full name<input name="name" value="${ME().name}" autocomplete="off"></label>
        <label class="full">Email<input name="email" value="${ME().email}" inputmode="email" autocomplete="off"></label>
        <label class="full">Phone<input name="phone" value="${ME().phone}" inputmode="tel" autocomplete="off"></label>
      </form>
      <p class="pd-note">We use your phone only so the courier can reach you.</p>
    </div><div class="cta"><button type="button" class="btn" data-act="saveMe">Save</button></div>`,
  };

  const allAddr = (s) => [...ADDRESSES, ...(s.newAddress ? [s.newAddress] : []), ...(s.address === 'loc' ? [LOC] : [])];
  P.screens.addresses = {
    render: (s) => `${nav('Addresses')}<div class="scroll pf-sub">
      <p class="pf-cap">Tap an address to deliver there by default</p>
      <div class="pf-list">${allAddr(s).map((a) => `<button type="button" class="ad-row" data-act="pickAddress" data-arg="${a.id}" aria-checked="${s.address === a.id}"><span class="ib">${ic(a.id === 'home' ? 'home' : a.id === 'work' ? 'store' : 'pin', 'sm')}</span><div><b>${a.tag[0] + a.tag.slice(1).toLowerCase()}</b><small>${a.label}, ${a.sub}</small></div>${s.address === a.id ? ic('ok', 'ad-ok') : ''}</button>`).join('')}</div>
      <button type="button" class="btn grey" data-go="newAddress" style="margin-top:14px">${ic('plus', 'sm')} Add a new address</button>
    </div>`,
  };

  P.screens.payments = {
    render: (s) => `${nav('Payment methods')}<div class="scroll pf-sub">
      <p class="pf-cap">The default method is used at checkout</p>
      <div class="pf-list">${methods().map((m) => `<button type="button" class="pm" data-act="setPay" data-arg="${m.id}" aria-checked="${s.pay === m.id}">${logo(m)}<b>${m.label}</b>${s.pay === m.id ? '<span class="pf-def">Default</span>' : ''}${radio(s.pay === m.id)}</button>`).join('')}</div>
      <button type="button" class="btn grey" data-go="addCard" style="margin-top:14px">${ic('plus', 'sm')} Add a card</button>
      <p class="pf-cap" style="margin-top:14px">Mastercard •••• 9393 is declined in this prototype, to show the failed payment screen</p>
    </div>`,
  };

  const NOTIFS = [['orders', 'Order updates', 'Packing, courier on the way, delivered'], ['deals', 'Deals from stores you follow', 'At most one a week'], ['news', 'New stores near you', 'When a shop opens within 2 km']];
  P.screens.notifs = {
    render: (s) => `${nav('Notifications')}<div class="scroll pf-sub"><div class="pf-list">
      ${NOTIFS.map(([k, t, d]) => `<button type="button" class="nt-row" data-act="notif" data-arg="${k}" role="switch" aria-checked="${!!s.notif[k]}"><div><b>${t}</b><small>${d}</small></div><span class="sw"></span></button>`).join('')}
    </div><p class="pf-cap">Order updates also come by SMS when the app is closed</p></div>`,
  };

  /* Orders: the live one on top, then past orders with Receipt and Reorder (DoorDash, foodpanda). */
  const avOf = (k) => STORE_AV[k] || (PLACES[k] || PLACES.fox).sm;
  const storeAv = (o) => (o.stores && o.stores.length > 1 ? `<span class="or-avs">${o.stores.slice(0, 3).map((k) => `<img src="${avOf(k)}" alt="">`).join('')}</span>` : `<img class="or-av" src="${o.av}" alt="">`);
  const storesTag = (o) => (o.stores && o.stores.length > 1 ? `<span class="or-multi">${o.stores.length} stores, one order</span>` : '');
  P.screens.orders = {
    render: (s) => `${nav('Orders')}<div class="scroll or">
      ${active() ? `<h4 class="pf-h">In progress</h4>${s.orders.filter((o) => o.active).map((o) => `<article class="card or-card live">
        <div class="or-h">${storeAv(o)}<div><b>${o.name}</b><small>${o.date}, ${itemsLine(o)}</small></div><span class="or-st now">${o.status}</span></div>${storesTag(o)}
        <p class="or-when">${o.when}</p>
        <div class="or-ims">${o.items.map((k) => `<img src="${PRODUCTS[k].img}" alt="">`).join('')}</div>
        <div class="or-btns"><button type="button" class="btn sm" data-act="track" data-arg="${o.id}">Track order</button><button type="button" class="btn sm grey" data-go="support">Get help</button></div></article>`).join('')}` : ''}
      <h4 class="pf-h">Past orders</h4>
      ${s.orders.filter((o) => !o.active).map((o) => `<article class="card or-card">
        <div class="or-h">${storeAv(o)}<div><b>${o.name}</b><small>${o.date}, ${itemsLine(o)}</small></div><span class="or-st">${o.status}</span></div>
        <p class="or-items">${o.items.map((k) => PRODUCTS[k].name).join(', ')}</p>
        <div class="or-btns"><button type="button" class="btn sm grey" data-act="receipt" data-arg="${o.id}">${ic('receipt', 'sm')} Receipt</button><button type="button" class="btn sm grey" data-act="reorder" data-arg="${o.id}">${ic('cart', 'sm')} Reorder</button></div></article>`).join('')}
    </div>`,
  };

  /* Live tracking: ETA first, a progress bar, the courier with message and call, then the two stops (Glovo, Careem). */
  P.screens.track = {
    render: (s) => {
      const o = orderById(s.trackId);
      const pick = o.pickup, live = o.live;
      return `<div class="tr-map">
        <svg viewBox="0 0 360 330" aria-hidden="true">
          <rect width="360" height="330" fill="#eef0f3"/>
          <g fill="#fff"><rect x="0" y="70" width="360" height="16"/><rect x="0" y="200" width="360" height="22"/><rect x="96" y="0" width="16" height="330"/><rect x="236" y="0" width="20" height="330"/><path d="M0 300 L360 150 L360 164 L0 316z"/></g>
          <g fill="#e2f1e4"><rect x="20" y="100" width="60" height="80" rx="6"/><rect x="270" y="236" width="74" height="70" rx="6"/></g>
          <g fill="#e4e6ea"><rect x="124" y="100" width="96" height="84" rx="6"/><rect x="124" y="236" width="96" height="40" rx="6"/><rect x="270" y="96" width="74" height="90" rx="6"/><rect x="20" y="236" width="60" height="50" rx="6"/></g>
          ${!live ? '' : '<path id="route" d="M104 96 L104 211 L246 211 L246 286" fill="none" stroke="#e8583c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 9"/>'}
        </svg>
        <span class="tr-pin st" style="left:${(104 / 360) * 100}%;top:${(96 / 330) * 100}%">${ic('store', 'sm')}</span>${o.stores && o.stores.length > 1 ? `<span class="tr-pin st" style="left:${(104 / 360) * 100}%;top:${(211 / 330) * 100}%">${ic('store', 'sm')}</span>` : ''}
        ${pick ? '' : `<span class="tr-pin home" style="left:${(246 / 360) * 100}%;top:${(286 / 330) * 100}%">${ic('home', 'sm')}</span>${live ? `<span class="tr-bike">${ic('truck', 'sm')}</span>` : ''}`}
        <button type="button" class="rb tr-x" data-back aria-label="Close">${ic('x', 'sm')}</button>
        <button type="button" class="tr-help" data-go="support">Help</button>
      </div>
      <div class="scroll tr">
        <div class="tr-eta"><small>${live ? 'Arriving in' : pick ? 'Ready for pick-up' : 'Arrives'}</small><h1>${live ? '18 min' : o.whenShort}</h1><p>${live ? (o.stores && o.stores.length > 1 ? `Noa collected from ${o.stores.length} stores and is on the way` : `${o.name} handed your order to Noa`) : (o.stores && o.stores.length > 1 ? `${o.stores.length} stores are packing your order` : `${o.name} is packing your order`)}</p>
          <div class="tr-bar"><i class="on"></i>${live ? '<i class="on"></i><i class="now"></i>' : '<i class="now"></i><i></i>'}<i></i></div></div>
        ${!live ? '' : `<div class="card tr-courier"><img src="img/u/courier.jpg" alt=""><div><small>Your courier</small><b>Noa, on a bike</b></div>
          <button type="button" class="rb grey" data-go="support" aria-label="Message">${ic('chat', 'sm')}</button><button type="button" class="rb grey" data-act="call" aria-label="Call">${ic('phone', 'sm')}</button></div>`}
        <div class="card tr-stops">
          ${(o.stores || [null]).map((k) => { const n = k ? o.items.filter((i) => PRODUCTS[i].store === k).length : o.items.length; return `<div class="tr-stop"><span class="ib">${ic('store', 'sm')}</span><div><b>${k ? ST(k).name : o.name}</b><small>${n} ${n === 1 ? 'item' : 'items'}, ${live ? 'collected' : 'packing now'}</small></div></div>`; }).join('')}
          <div class="tr-stop"><span class="ib">${ic(pick ? 'bag' : 'home', 'sm')}</span><div><b>${pick ? 'You pick up' : addr().label}</b><small>${pick ? 'Show order number ' + o.id.slice(-4) : noteLabel(s)}</small></div></div>
        </div>
        <button type="button" class="btn grey" data-act="shareEta" style="margin:12px 12px 24px;width:calc(100% - 24px)">${ic('share', 'sm')} Share live tracking</button>
      </div>`;
    },
  };

  /* Search, three states.
     1. Empty: recent searches with Clear all, then suggested searches as plain rows (Skip, the style reference).
     2. Typing: suggestions with the typed part in bold, matching stores with their photo, and "Search for" (Wolt, Uber Eats).
     3. Results, after Enter or a tap: tabs All / Stores / Products with counts, filter chips and a sort sheet
        (talabat, DoorDash, Zomato). In All every store is a card with its matching products in a row under it
        (talabat), so items from several shops can go into the cart straight from the results: on LOQAL they
        still arrive as one order. A "View cart" bar shows what the cart holds and from how many stores. */
  const SUGGEST = ['Gifts under $50', 'Coffee and pantry', 'Home textiles', 'New on LOQAL', 'Fiction and notebooks', 'Ceramics'];
  const SUGGEST_Q = { 'Gifts under $50': 'gift', 'Coffee and pantry': 'coffee', 'Home textiles': 'home', 'New on LOQAL': 'new', 'Fiction and notebooks': 'book', Ceramics: 'ceramic' };
  const TERMS = ['coffee', 'cold brew', 'coffee beans', 'honey', 'kettle', 'electric kettle', 'notebook', 'books', 'fiction', 'candles', 'ceramics', 'cups', 'bread', 'pastries', 'perfume', 'body spray', 'smartwatch', 'headphones', 'running shoes', 'sofa', 'lamps', 'car care', 'gifts', 'home textiles'];
  const placeOf = (k) => (PRODUCTS[k].store === 'brews' ? 'fox' : PRODUCTS[k].store);
  const mins = (id) => { const w = PLACES[id].when; return /^\d/.test(w) ? parseInt(w, 10) : 999; };
  const SORTS = [['rel', 'Relevance'], ['fast', 'Fastest delivery'], ['rate', 'Top rated'], ['price', 'Price, low to high']];
  const SRF = [['fast', 'Under 30 min'], ['top', 'Rated 4.8+'], ['cheap', 'Under $50']];
  const findAll = (q) => {
    q = q.toLowerCase().trim();
    const words = q.split(/\s+/).filter(Boolean);
    const hit = (txt) => words.every((w) => txt.toLowerCase().includes(w.replace(/s$/, '')));
    const f = S().srF;
    let prods = Object.keys(PRODUCTS).filter((k) => { const p = PRODUCTS[k]; return hit(`${p.name} ${p.cat} ${p.v} ${INFO[k] ? INFO[k].desc : ''} ${PLACES[placeOf(k)].name}${/^gifts?$/.test(q) && p.price < 50 ? ' gift' : ''}${p.was ? ' deals offers sale' : ''}`); });
    let stores = ORDER.filter((id) => { const p = PLACES[id]; return hit(`${p.name} ${p.type} ${p.cat} ${p.badge || ''} ${p.about || ''}`) || prods.some((k) => placeOf(k) === id); });
    if (f.fast) stores = stores.filter((id) => { const m = PLACES[id].when.match(/\d+/g); return m && +m[m.length - 1] <= 30; });
    if (f.top) stores = stores.filter((id) => PLACES[id].rate >= 4.8);
    prods = prods.filter((k) => stores.includes(placeOf(k)) && (!f.cheap || PRODUCTS[k].price < 50) && (!f.top || +PRODUCTS[k].rate >= 4.8));
    const by = S().srSort;
    if (by === 'fast') stores.sort((a, b) => mins(a) - mins(b));
    if (by === 'rate') { stores.sort((a, b) => PLACES[b].rate - PLACES[a].rate); prods.sort((a, b) => PRODUCTS[b].rate - PRODUCTS[a].rate); }
    if (by === 'price') { prods.sort((a, b) => PRODUCTS[a].price - PRODUCTS[b].price); const lo = (id) => Math.min(999, ...prods.filter((k) => placeOf(k) === id).map((k) => PRODUCTS[k].price)); stores.sort((a, b) => lo(a) - lo(b)); }
    if (by === 'rel') stores.sort((a, b) => prods.filter((k) => placeOf(k) === b).length - prods.filter((k) => placeOf(k) === a).length);
    return { stores, prods };
  };
  const bold = (t, q) => { const i = t.toLowerCase().indexOf(q.toLowerCase()); return i < 0 ? t : `${t.slice(0, i)}<b>${t.slice(i, i + q.length)}</b>${t.slice(i + q.length)}`; };
  const typeahead = (q) => {
    const ql = q.toLowerCase().trim();
    const terms = [...new Set([...TERMS, ...Object.values(PRODUCTS).map((p) => p.name.toLowerCase())])].filter((t) => t.includes(ql)).sort((a, b) => a.indexOf(ql) - b.indexOf(ql) || a.length - b.length).slice(0, 5);
    const stores = ORDER.filter((id) => (PLACES[id].name + ' ' + PLACES[id].type).toLowerCase().split(/\s+/).some((w) => w.startsWith(ql.split(/\s+/)[0]))).slice(0, 3);
    return `<button type="button" class="ta-row ta-go" data-act="srGo" data-arg="${q.replace(/"/g, '&quot;')}">${ic('search', 'sm')}<span>Search for "<b>${q.replace(/</g, '&lt;')}</b>"</span></button>
      ${terms.map((t) => `<div class="ta-line"><button type="button" class="ta-row" data-act="srGo" data-arg="${t}">${ic('search', 'sm')}<span class="ta-t">${bold(t, ql)}</span></button><button type="button" class="ta-fill" data-act="srFill" data-arg="${t}" aria-label="Use ${t}">${ic('fill', 'sm')}</button></div>`).join('')}
      ${stores.length ? `<h4 class="sr-h">Stores</h4>${stores.map((id) => { const p = PLACES[id]; return `<button type="button" class="sr-row" data-act="openStore" data-arg="${id}"><img src="${p.sm}" alt="" class="round"><div><b>${bold(p.name, ql)}</b><small>${p.type}, ${p.when}</small></div></button>`; }).join('')}` : ''}`;
  };
  const prodCard = (k, small) => { const p = PRODUCTS[k], q = S().cart.filter((c) => c.id === k).reduce((a, c) => a + c.qty, 0); return `<article class="${small ? 'sr-pc' : 'pr2'}"><span class="pr2-im"><img src="${p.card || p.img}" alt="" data-act="openItem" data-arg="${k}">${small ? '' : heart(k)}<button type="button" class="pr2-add ${q ? 'in' : ''}" data-act="srAdd" data-arg="${k}" aria-label="Add ${p.name}">${q || ic('plus', 'sm')}</button></span><div class="pr2-p"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s>` : ''}</div><span class="pr2-n" data-act="openItem" data-arg="${k}">${p.name}</span>${small ? '' : `<small>${PLACES[placeOf(k)].name}</small>`}</article>`; };
  const storeHead = (id) => { const p = PLACES[id]; return `<button type="button" class="sr-st" data-act="openStore" data-arg="${id}"><img src="${p.sm}" alt=""><div><b>${p.name}</b><small>${starI}${p.rate.toFixed(1)} (${p.n}), ${p.when}, ${p.km} km</small></div>${p.badge ? `<span class="sr-badge">${p.badge}</span>` : ''}${ic('right', 'chev')}</button>`; };
  const results = (s) => {
    const q = s.q.trim(), { stores, prods } = findAll(q), tab = s.srTab, nf = SRF.filter(([k]) => s.srF[k]).length;
    const bar = `<div class="sr-bar"><div class="sr-tabs">${[['all', 'All', stores.length + prods.length], ['stores', 'Stores', stores.length], ['products', 'Products', prods.length]].map(([k, t, n]) => `<button type="button" data-act="srTab" data-arg="${k}" aria-pressed="${tab === k}">${t} <span>${n}</span></button>`).join('')}</div>
      <div class="sr-chips"><button type="button" class="sr-chip ${s.srSort !== 'rel' ? 'on' : ''}" data-sheet="srSort">${ic('sort', 'xs')}${s.srSort === 'rel' ? 'Sort' : SORTS.find(([k]) => k === s.srSort)[1]}</button>${SRF.map(([k, t]) => `<button type="button" class="sr-chip ${s.srF[k] ? 'on' : ''}" data-act="srFilter" data-arg="${k}" aria-pressed="${!!s.srF[k]}">${t}${s.srF[k] ? ic('x', 'xs') : ''}</button>`).join('')}</div></div>`;
    if (!stores.length && !prods.length) return `${bar}<div class="sr-none"><b>Nothing for "${q.replace(/</g, '&lt;')}"${nf ? ' with these filters' : ''}</b><small>${nf ? 'Try fewer filters' : 'Try a store name, or words like coffee, kettle, books'}</small>${nf ? '<button type="button" class="btn grey" data-act="srReset">Clear filters</button>' : ''}</div>
      <div class="sr-sec"><h4>Popular near you</h4></div>${ORDER.filter((id) => PLACES[id].badge === 'Popular').map(storeHead).join('')}`;
    const many = new Set(prods.map(placeOf)).size > 1;
    return `${bar}
      ${tab !== 'stores' && many ? `<div class="sr-one">${ic('bag', 'sm')}<p><b>Found in ${new Set(prods.map(placeOf)).size} stores</b>Add from each one: it all comes in one order and one delivery</p></div>` : ''}
      ${tab === 'all' ? stores.map((id) => { const mine = prods.filter((k) => placeOf(k) === id); return `<section class="sr-grp">${storeHead(id)}${mine.length ? `<div class="sr-pr">${mine.map((k) => prodCard(k, true)).join('')}</div>` : ''}</section>`; }).join('') : ''}
      ${tab === 'stores' ? `<div class="sr-stores">${stores.map((id) => { const p = PLACES[id]; return `<button type="button" class="sr-sc" data-act="openStore" data-arg="${id}"><img src="${p.img}" alt=""><b>${p.name}</b><small>${starI}${p.rate.toFixed(1)}, ${p.when}, ${p.type}</small></button>`; }).join('')}</div>` : ''}
      ${tab === 'products' ? (prods.length ? `<div class="grid2 sr-grid">${prods.map((k) => prodCard(k)).join('')}</div>` : `<div class="sr-none"><b>No products match</b><small>These stores match by name, see them under Stores</small></div>`) : ''}
      <div style="height:90px"></div>`;
  };
  const cartBar = (s) => {
    const n = s.cart.reduce((a, c) => a + c.qty, 0); if (!n) return '';
    const sum = s.cart.reduce((a, c) => a + PRODUCTS[c.id].price * c.qty, 0), k = storesIn(s.cart).length;
    return `<button type="button" class="st-cart sr-cart" data-tab="cart"><span class="n">${n}</span><b>View cart<small>${k > 1 ? `${k} stores, one delivery` : ST(storesIn(s.cart)[0]).name}</small></b><span>${fmt(sum)}</span></button>`;
  };
  const emptyState = (s) => `${s.recent.length ? `<div class="sr-sec"><h4>Recent searches</h4><button type="button" data-act="clearRecent">Clear all</button></div>
        ${s.recent.map((r, i) => `<div class="sr-line"><button type="button" data-act="srGo" data-arg="${r}">${ic('history', 'sm')}<span>${r}</span></button><button type="button" class="sr-x" data-act="dropRecent" data-arg="${i}" aria-label="Remove">${ic('x', 'sm')}</button></div>`).join('')}` : ''}
        <div class="sr-sec"><h4>Suggested searches</h4></div>
        ${SUGGEST.map((t) => `<button type="button" class="sr-sug" data-act="srGo" data-arg="${SUGGEST_Q[t]}" data-label="${t}">${t}</button>`).join('')}`;
  const srBody = (s) => (!s.q.trim() ? emptyState(s) : s.qDone ? results(s) : typeahead(s.q));
  P.screens.search = {
    render: (s) => `<header class="sr-top"><button type="button" data-back aria-label="Back">${ic('back')}</button>
      <label class="sr-in">${ic('search', 'sm')}<input class="sr-q" value="${s.q.replace(/"/g, '&quot;')}" placeholder="Stores, products, gifts" autocomplete="off" enterkeyhint="search"><button type="button" class="sr-clear" data-act="srClear" aria-label="Clear" ${s.q ? '' : 'hidden'}>${ic('x', 'sm')}</button></label></header>
      <div class="scroll sr"><div class="sr-res">${srBody(s)}</div></div>${s.qDone && s.q.trim() ? cartBar(s) : ''}${tabbar('home')}`,
  };
  P.sheets.srSort = (s) => `${head('Sort by')}
    ${SORTS.map(([k, t]) => `<button type="button" class="opt" role="radio" aria-checked="${s.srSort === k}" data-act="srSort" data-arg="${k}"><span class="radio ${s.srSort === k ? 'on' : ''}"></span><b>${t}</b></button>`).join('')}`;

  /* Support chat: bot first, quick replies, a person on request (Glovo "Help with an order", Gymshark). */
  const BOT = {
    where: () => (active() ? `Your order from ${active().name} is on the way. Noa will be there in about 18 minutes.` : 'You have no orders on the way right now. Your last order, from Cafe Levinsky, was delivered on March 2.'),
    missing: () => 'Sorry about that. I\'ve refunded $25.00 for the Colombian Honey to your Mastercard. It shows up within 3 business days.',
    address: () => 'You can change it until the store hands the order to the courier. Write the new address here and I\'ll pass it on.',
    person: () => 'Connecting you to Dana from the support team. The wait is under 2 minutes right now.',
    text: () => 'Thanks. Dana from the team will answer here in a couple of minutes.',
  };
  const QUICK = [['where', 'Where is my order?'], ['missing', 'Something is missing'], ['address', 'Change the address'], ['person', 'Talk to a person']];
  P.screens.support = {
    render: (s) => `${nav('LOQAL support', '<span class="su-on"></span>Online, replies in 2 min')}
      <div class="scroll su">
        <p class="su-day">Today</p>
        <div class="msg bot"><span class="su-av">${ic('gem', 'sm')}</span><p>Hi ${ME().name.split(' ')[0]}, I'm the LOQAL helper. What's going on?</p></div>
        ${s.chat.map((m) => m.typing ? `<div class="msg bot"><span class="su-av">${ic('gem', 'sm')}</span><p class="typing"><i></i><i></i><i></i></p></div>` : `<div class="msg ${m.me ? 'me' : 'bot'}">${m.me ? '' : `<span class="su-av">${ic('gem', 'sm')}</span>`}<p>${m.t}</p>${m.track && active() ? `<button type="button" class="su-link" data-act="track" data-arg="${active().id}">Track order</button>` : ''}</div>`).join('')}
        ${s.chat.some((m) => m.typing) ? '' : `<div class="su-quick">${QUICK.filter(([k]) => !s.chat.some((m) => m.k === k)).map(([k, t]) => `<button type="button" data-act="ask" data-arg="${k}">${t}</button>`).join('')}</div>`}
      </div>
      <div class="su-bar"><input class="su-in" placeholder="Write a message" autocomplete="off" enterkeyhint="send"><button type="button" class="su-send" data-act="sendMsg" aria-label="Send">${ic('send', 'sm')}</button></div>`,
  };

  /* Seller sign-up: what you get, how it works, a short form, a clear "what happens next" (Shopee, YouTube Studio). */
  P.screens.seller = {
    render: (s) => s.sellerSent
      ? `${nav('Sell on LOQAL')}<div class="scroll placed"><div class="pl-h"><div class="res-ic ok sm"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16.5 9"/></svg></div>
          <h1>Thanks, we got it</h1><p>Someone from the LOQAL team will call ${s.sellerSent} within 2 business days to set up your shop.</p></div>
          <div class="card pl-sum"><div><span>What to have ready</span><span></span></div><ul class="f-list"><li>Photos of 5 to 10 products</li><li>Your opening hours</li><li>A bank account for payouts</li></ul></div></div>
        <div class="cta"><button type="button" class="btn" data-tab="home">Back to home</button></div>`
      : `<div class="scroll sl">
        <div class="sl-hero"><button type="button" class="rb" data-back aria-label="Back">${ic('back', 'sm')}</button><em>LOQAL for sellers</em><h1>Sell to your neighbours</h1><p>Your shop in front of people within 3 km, with couriers we send for you</p></div>
        <div class="sl-perks">
          <div><span class="ib">${ic('store', 'sm')}</span><b>Free to open</b><small>No monthly fee. 8% per order, nothing else</small></div>
          <div><span class="ib">${ic('truck', 'sm')}</span><b>In the same order as other shops</b><small>Customers add your products next to the cafe and the bookshop; one courier collects from all of you</small></div>
          <div><span class="ib">${ic('receipt', 'sm')}</span><b>Paid every week</b><small>Straight to your bank account</small></div>
        </div>
        <h4 class="co-h">How it works</h4>
        <ol class="sl-steps"><li><b>Tell us about your shop</b><small>Two minutes, below</small></li><li><b>We call you</b><small>And help add your first products</small></li><li><b>Go live</b><small>Usually within a week</small></li></ol>
        <form class="na-form" data-form="seller" onsubmit="return false">
          <label class="full">Shop name<input name="shop" placeholder="For example, Jaffa Ceramics" autocomplete="off"></label>
          <label class="full">What do you sell?<input name="what" placeholder="Bowls, cups, plates" autocomplete="off"></label>
          <label class="full">Phone<input name="phone" value="${ME().phone}" inputmode="tel" autocomplete="off"></label>
        </form>
        <div style="height:16px"></div>
      </div><div class="cta"><button type="button" class="btn" data-act="applySeller">Apply</button></div>`,
  };

  /* sheets for pass 3 */
  const NOTES = [['door', 'Leave at the door'], ['hand', 'Hand it to me'], ['call', 'Call when outside']];
  P.sheets.courierNote = (s) => `${head('Delivery instructions')}
    ${NOTES.map(([k, t]) => `<button type="button" class="pm" data-act="setNote" data-arg="${k}" aria-checked="${s.note === k}"><b>${t}</b>${radio(s.note === k)}</button>`).join('')}
    <label class="cn-l">Note for the courier<textarea class="cn-t" rows="2" placeholder="Entrance code, floor, a dog that barks">${s.noteText}</textarea></label>
    <button type="button" class="btn" data-act="saveNote" style="margin-top:12px">Save</button>`;
  P.sheets.receipt = (s) => {
    const o = orderById(s.receiptId);
    const sub = o.items.reduce((n, k) => n + PRODUCTS[k].price, 0);
    return `${head('Receipt')}
    <div class="rc"><div class="rc-h"><b>${o.name}</b><small>${o.id}, ${o.date}</small></div>
      ${o.items.map((k) => `<div><span>${PRODUCTS[k].name}</span><span>${fmt(PRODUCTS[k].price)}</span></div>`).join('')}
      <div class="rc-sep"></div>
      <div><span>Items</span><span>${fmt(sub)}</span></div>
      <div><span>Delivery</span><span>${o.total - sub > 0.01 ? fmt(o.total - sub) : 'Free'}</span></div>
      <div class="rc-t"><b>Total</b><b>${fmt(o.total)}</b></div>
      <small class="rc-pay">Paid with ${o.paidWith || 'Apple Pay'}</small></div>
    <button type="button" class="btn" data-act="saveReceipt">${ic('download', 'sm')} Save as PDF</button>`;
  };
  P.sheets.terms = () => `${head('Terms and privacy')}
    <div class="tm"><p><b>Orders.</b> Each store sells to you directly. LOQAL takes the order, the payment and the delivery.</p>
    <p><b>Refunds.</b> If something is missing or damaged, tell us within 48 hours in Help and we refund it to the same card.</p>
    <p><b>LOQAL+.</b> 30 days free, then billed monthly or yearly. Cancel in Profile at any time; it stays on until the end of the period.</p>
    <p><b>Your data.</b> We share your name, phone and address only with the store and the courier of each order.</p></div>
    <button type="button" class="btn grey" data-close>Close</button>`;
  P.sheets.logout = () => `${head('Log out of LOQAL?')}
    <p class="sh-p">Your cart and Wish List stay saved on this phone.</p>
    <button type="button" class="btn" data-act="logout">Log out</button><button type="button" class="btn link" data-close>Cancel</button>`;
  P.sheets.plusManage = (s) => `${head('LOQAL+')}
    <div class="rc"><div><span>Plan</span><span>${s.plan === 'yearly' ? 'Yearly, $10.90/month' : 'Monthly, $14.90/month'}</span></div><div><span>Free trial ends</span><span>March 31</span></div><div><span>Saved so far</span><span class="green">$44.70 on 3 orders</span></div></div>
    <button type="button" class="btn grey" data-act="plan" data-arg="${s.plan === 'yearly' ? 'monthly' : 'yearly'}">Switch to ${s.plan === 'yearly' ? 'monthly' : 'yearly'}</button>
    <button type="button" class="btn link danger" data-act="cancelPlus">Cancel membership</button>`;
  P.sheets.share = (s) => {
    const name = s.shareWhat || PLACES[s.storeId]?.name || 'LOQAL';
    return `${head('Share')}
    <div class="sh-card"><img src="${PLACES[s.storeId] && !s.shareWhat ? PLACES[s.storeId].sm : 'img/u/alex.jpg'}" alt=""><div><b>${name}</b><small>loqal.app/${s.shareWhat ? 'track/7891' : s.storeId}</small></div></div>
    <div class="sh-apps">${[['copy', 'Copy link'], ['chat', 'Messages'], ['mail', 'Mail'], ['dots', 'More']].map(([i, t]) => `<button type="button" data-act="shared" data-arg="${t}"><span>${ic(i)}</span>${t}</button>`).join('')}</div>`;
  };

  /* ---------- item page ----------
     Follows Figma "Flow 9. Product page": photo, name and rating, price, stock state (low stock, or out of
     stock with Notify me), description, delivery estimate, key features, returns/shipping/warranty, the
     store card, more from the store, and a quantity stepper with Add to cart.
     Added after Mobbin (Uber Eats, Wolt, Bolt Food item sheets): the price total on the button, and a line
     that says this item joins the same order as what is already in the cart from other stores. */
  const INFO = {
    coffee: { desc: 'Single-origin beans roasted at the cafe every Monday, coarse ground for cold brew. Makes about 4 litres.', feats: ['Roasted this week', 'Coarse ground', 'Makes 4 litres', 'Resealable bag'], stock: 12 },
    honey: { desc: 'Raw wildflower honey from a small Colombian cooperative, unheated and unfiltered.', feats: ['Raw and unfiltered', 'Glass jar', 'Fair trade', 'No additives'], stock: 2 },
    italy: { desc: 'Six bottles of the cafe\'s house cold brew, smooth and low in acid. Keep in the fridge.', feats: ['Ready to drink', 'Low acid', '6 × 250 ml', 'Keeps 10 days'], stock: 8 },
    notes: { desc: 'A soft faux leather notebook with 192 lined pages, an elastic band and a ribbon marker.', feats: ['192 lined pages', 'A5 size', 'Elastic closure', 'Ribbon marker'], stock: 15 },
    flesh: { desc: 'The novel by David Szalay, in hardcover. Picked by the Rothschild Books team this month.', feats: ['Hardcover', 'Staff pick', '368 pages', 'English edition'], stock: 4 },
    kettle: { desc: 'Minimalist electric kettle with a soft mint accent and matte finish. Fast heating, quiet operation and a comfortable handle.', feats: ['Ergonomic handle', 'Fast water heating', 'Quiet operation', 'Automatic shut-off'], stock: 2 },
    watch: { desc: 'A light smartwatch with a mint strap, heart rate and sleep tracking, and a week of battery.', feats: ['7-day battery', 'Heart rate', 'Sleep tracking', 'Water resistant'], stock: 0 },
    spray: { desc: 'A fresh mint body spray in a refillable amber bottle.', feats: ['Refillable bottle', 'Fresh mint', '150 ml', 'Vegan'], stock: 20 },
    parfume: { desc: 'A soft linen scent for sofas, curtains and bedding. Two sprays last a day.', feats: ['Linen scent', '250 ml', 'Safe for fabrics', 'Refillable'], stock: 9 },
  };
  const REVIEWS = [['Noa K.', 5, 'Exactly like the photo, and it came the same evening.'], ['Daniel R.', 4, 'Good quality. Packed with care by the shop.']];
  const sellerOf = (k) => (S().itemStore && productsOf(S().itemStore).includes(k) ? S().itemStore : PRODUCTS[k].store === 'brews' ? 'fox' : PRODUCTS[k].store);
  const cartKey = (k) => (k === 'fox' ? 'brews' : k);
  const stars = (r) => `<span class="it-stars">${[1, 2, 3, 4, 5].map((i) => `<svg class="st ${i <= Math.round(r) ? 'on' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/></svg>`).join('')}</span>`;

  P.screens.item = {
    render: (s) => {
      const k = s.itemId, p = PRODUCTS[k], inf = INFO[k], st = sellerOf(k), place = PLACES[st] || PLACES.fox;
      const others = storesIn(s.cart).filter((x) => x !== cartKey(st) && x !== st).map((x) => ST(x).name);
      const more = productsOf(st).filter((x) => x !== k);
      const out = !inf.stock, q = s.itemQty;
      return `${nav(p.name, '', `<button type="button" data-act="share" aria-label="Share">${ic('share', 'sm')}</button>`)}<div class="scroll it">
        <div class="it-im"><img src="${p.card || p.img}" alt="">${heart(k)}</div>
        <div class="it-head"><div><small class="it-cat">${p.cat}</small><h1>${p.name}</h1></div>
          <div class="it-rate">${stars(+p.rate)}<small>${p.rate} (${(+p.rate * 67) | 0} reviews)</small></div></div>
        <div class="it-price"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s><em>-${Math.round((1 - p.price / p.was) * 100)}%</em>` : ''}</div>
        ${out ? '<p class="it-stock out">Out of stock</p>' : inf.stock <= 3 ? `<p class="it-stock low">Low stock <span>Only ${inf.stock} left</span></p>` : '<p class="it-stock ok">In stock</p>'}
        <p class="it-desc">${inf.desc}</p>
        <div class="it-chips"><span>${p.v}</span><span>${ic('truck', 'xs')} ${place.when === 'Tomorrow' ? 'Arrives tomorrow' : `Arrives in ${place.when}`}</span></div>
        ${out ? `<button type="button" class="btn ghost it-notify" data-act="notifyMe" aria-pressed="${!!s.notify[k]}">${s.notify[k] ? `${ic('ok', 'sm')} We'll tell you when it's back` : `${ic('bell', 'sm')} Notify me`}</button>` : ''}
        ${others.length && !out ? `<div class="it-one"><span class="h-one-avs">${[st, ...storesIn(s.cart).filter((x) => x !== cartKey(st))].slice(0, 3).map((x) => `<img src="${(PLACES[x] || PLACES.fox).sm}" alt="">`).join('')}</span><p><b>Joins your order with ${others.join(' and ')}</b>One checkout, one delivery</p></div>` : ''}
        <h4 class="it-h">Key features</h4>
        <ul class="it-feats">${inf.feats.map((f) => `<li>${f}</li>`).join('')}</ul>
        <div class="it-promise">
          <div>${ic('box', 'sm')}<p><b>30-day returns</b><small>The courier picks it up for free</small></p></div>
          <div>${ic('truck', 'sm')}<p><b>${s.plus ? 'Free delivery with LOQAL+' : `Delivery ${fmt(FEE)} per order`}</b><small>${s.plus ? 'On every store, every order' : 'Not per store, even with several shops'}</small></p></div>
          <div>${ic('ok', 'sm')}<p><b>Paid only when it ships</b><small>Out-of-stock items are never charged</small></p></div>
        </div>
        <h4 class="it-h">Reviews <span>${p.rate} ${starI}</span></h4>
        <div class="it-revs">${REVIEWS.map(([n, r, t]) => `<div><div class="it-rv-h"><b>${n}</b>${stars(r)}</div><p>${t}</p></div>`).join('')}</div>
        <button type="button" class="it-store" data-act="openStore" data-arg="${st}"><img src="${place.sm}" alt=""><div><b>${place.name}</b><small>${starI}${place.rate.toFixed(1)}, ${place.n} ratings, ${place.km} km</small></div><span>Visit store</span></button>
        ${more.length ? `<div class="h-sec"><h3>More from ${place.name}</h3></div>
        <div class="it-more">${more.map((x) => { const m = PRODUCTS[x]; return `<button type="button" class="it-mc" data-act="openItem" data-arg="${x}"><img src="${m.card || m.img}" alt=""><b>${fmt(m.price)}</b><span>${m.name}</span></button>`; }).join('')}</div>` : ''}
        <div style="height:20px"></div>
      </div>
      <div class="cta it-cta">${out
        ? `<button type="button" class="btn" disabled>Out of stock</button>`
        : `<span class="it-qty"><button type="button" data-act="itemQty" data-arg="-1" aria-label="Less" ${q < 2 ? 'disabled' : ''}>${ic('minus', 'sm')}</button><b>${q}</b><button type="button" data-act="itemQty" data-arg="1" aria-label="More">${ic('plus', 'sm')}</button></span>
           <button type="button" class="btn" data-act="addItem">Add to cart <span>${fmt(p.price * q)}</span></button>`}</div>`;
    },
  };

  /* ---------- actions ---------- */
  const A = P.actions;
  A.soon = (what) => P.toast(`${what} isn't part of this prototype`);
  A.cat = (c) => { P.set({ catView: c, lf: {} }); P.go('category'); };
  A.openStore = (id) => { P.set({ storeId: id, storeTab: 'Products', chip: 'All' }); P.go('store'); };
  A.chip = (c) => P.set({ chip: c });
  A.storeTab = (t) => P.set({ storeTab: t });
  const unwish = (k) => { const n = S().wish.indexOf(k); if (n >= 0) S().wish.splice(n, 1); };
  A.like = (k) => { S().liked[k] = !S().liked[k]; if (!S().liked[k]) unwish(k); P.set(); if (S().liked[k]) P.toast('Saved to your Wish List'); };
  const addTo = (id, st) => {
    const c = S().cart.find((x) => x.id === id && sk(x) === st);
    if (c) { c.qty += 1; c.on = true; } else S().cart.push({ id, st, qty: 1, on: true });
  };
  A.add = (id) => { addTo(id, PRODUCTS[id].store); P.set(); P.toast(`${PRODUCTS[id].name} added`, { label: 'View cart', run: () => P.reset('cart') }); };
  /* on the store page the "View cart" bar confirms the add, so no toast (Bolt Food, Keeta) */
  A.addHere = (id) => { addTo(id, S().storeId); P.set(); };
  A.openItem = (k) => {
    const top = [...document.querySelectorAll('[data-screen]')].pop()?.dataset.screen;
    if (top !== 'item') S().itemTrail = [];
    S().itemTrail.push(k);
    P.set({ itemId: k, itemQty: 1, itemStore: top === 'store' || top === 'item' ? (top === 'store' ? S().storeId : S().itemStore) : null });
    P.go('item');
  };
  /* each item page in the stack keeps its own product: going back restores the previous one */
  const baseBack = P.back;
  P.back = () => {
    const top = [...document.querySelectorAll('[data-screen]')].pop()?.dataset.screen;
    if (top === 'item' && S().itemTrail && S().itemTrail.length > 1) { S().itemTrail.pop(); S().itemId = S().itemTrail[S().itemTrail.length - 1]; S().itemQty = 1; }
    baseBack();
  };
  A.itemQty = (d) => P.set({ itemQty: Math.max(1, Math.min(9, S().itemQty + +d)) });
  A.addItem = () => {
    const k = S().itemId, st = sellerOf(k), n = S().itemQty;
    for (let i = 0; i < n; i++) addTo(k, st);
    P.set({ itemQty: 1 });
    P.toast(`${n > 1 ? n + ' × ' : ''}${PRODUCTS[k].name} added`, { label: 'View cart', run: () => P.reset('cart') });
  };
  A.notifyMe = () => { const k = S().itemId; S().notify[k] = !S().notify[k]; P.set(); if (S().notify[k]) P.toast('We\'ll send a notification when it\'s back'); };
  A.lf = (k) => { S().lf[k] = !S().lf[k]; P.set(); };
  A.wtab = (t) => P.set({ wtab: t });
  A.wf = (f) => P.set({ wf: S().wf === f && f !== 'all' ? 'all' : f });
  A.wAdd = (k) => { addTo(k, PRODUCTS[k].store); P.set(); P.toast(`${PRODUCTS[k].name} added`, { label: 'View cart', run: () => P.reset('cart') }); };
  A.wNotify = (k) => { S().notify[k] = !S().notify[k]; P.set(); if (S().notify[k]) P.toast('We\'ll send a notification when it\'s back'); };
  A.addAllWish = () => {
    const ks = wFilter(S(), wishItems()).filter((k) => INFO[k].stock && !inCartQty(k));
    const n = new Set(ks.map((k) => PRODUCTS[k].store)).size;
    ks.forEach((k) => addTo(k, PRODUCTS[k].store));
    P.set();
    P.toast(`${ks.length} items from ${n} store${n > 1 ? 's' : ''} added`, { label: 'View cart', run: () => P.reset('cart') });
  };
  A.openList = (id) => { P.set({ wtab: 'items', wf: id }); const sc = [...document.querySelectorAll('[data-screen=wish] .scroll')].pop(); if (sc) sc.scrollTop = 0; };
  A.newList = () => { const n = S().lists.length + 1; S().lists.push({ id: 'l' + n, name: `List ${n}`, items: [] }); P.set(); P.toast(`List ${n} created`); };
  A.toggle = (i) => { if (swiped()) return; S().cart[i].on = !S().cart[i].on; P.set({ promoErr: false }); };
  A.selStore = (k) => { const rows = S().cart.filter((c) => sk(c) === k); const all = rows.every((c) => c.on); rows.forEach((c) => (c.on = !all)); P.set({ promoErr: false }); };
  A.qty = (arg) => { if (swiped()) return; const [i, d] = arg.split(':').map(Number); const c = S().cart[i]; if (c.qty + d < 1) return A.remove(i); c.qty = Math.min(9, c.qty + d); P.set(); };
  A.openPromo = () => { P.set({ promoOpen: true }); setTimeout(() => document.querySelector('[data-screen=cart] .promo-in')?.focus(), 30); };
  A.selAll = () => { const all = S().cart.every((c) => c.on); S().cart.forEach((c) => (c.on = !all)); P.set(); };
  const undoable = (i, text, extra = () => {}) => {
    const removed = S().cart.splice(i, 1)[0];
    P.closeSheet();
    P.set();
    P.toast(text, { label: 'Undo', run: () => { S().cart.splice(i, 0, removed); extra(removed); P.set(); } });
    return removed;
  };
  A.remove = (i) => undoable(+i, 'Item deleted');
  A.cartAdd = (k) => { addTo(k, PRODUCTS[k].store); P.set(); P.toast(`${PRODUCTS[k].name} added to this order`); };
  A.toWish = (i) => {
    const id = S().cart[+i].id;
    const was = !!S().liked[id];
    S().wish.unshift(id); S().liked[id] = true;
    undoable(+i, 'Moved to your Wish List', () => { unwish(id); S().liked[id] = was; });
  };
  A.wishToCart = (id) => { unwish(id); S().liked[id] = false; A.add(id); };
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
  A.clearPromo = () => P.set({ promo: null, promoText: '', promoErr: false, promoOpen: false });
  A.checkout = () => {
    if (!selCount()) { P.toast('Select at least one item'); return; }
    if (S().dmode === 'separate' && storesIn().length < 2) S().dmode = 'together';
    S().payFor = 'order';
    P.go('checkout');
  };
  A.setMode = (m) => P.set(m === 'pickup' ? { dmode: m } : { dmode: m, lastD: m });
  A.setPmode = (m) => P.set({ pmode: m });
  A.pointInfo = () => P.sheet('pointInfo');
  A.backToDelivery = () => P.closeSheet();
  A.openPickup = () => { P.closeSheet(); P.set({ viewPoint: S().point }); P.go('pickup'); };
  A.viewPoint = (id) => P.set({ viewPoint: id });
  A.confirmPoint = () => { P.set({ point: S().viewPoint, dmode: 'pickup', pmode: 'point' }); P.back(); };
  A.setDay = (arg) => { const [k, i] = arg.split(':'); S().day[k] = +i; P.set(); };
  A.setSlot = (arg) => { const [k, i] = arg.split(':'); S().slot[k] = +i; P.set(); };
  A.setAddress = (id) => { P.set({ address: id }); setTimeout(P.closeSheet, 220); };
  A.naTag = (t) => P.set({ naTag: t });
  A.addAddress = () => { P.closeSheet(); P.go('newAddress'); };
  A.saveAddress = () => {
    const f = new FormData(document.querySelector('[data-form=address]'));
    const a = { id: 'new', label: `${f.get('street').split(',')[0]}, Apt ${f.get('apt')}`, sub: `Tel Aviv-Yafo, ${f.get('zip')}`, tag: (S().naTag || 'Other').toUpperCase() };
    P.set({ newAddress: a, address: 'new' });
    P.back();
    P.toast('Address saved');
  };
  A.pay = (what) => { P.set({ payFor: what }); P.sheet('payment'); };
  A.setPay = (k) => P.set({ pay: k });
  A.pickedPay = () => P.closeSheet();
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
      paidStores: storesIn().map((k) => ({ name: ST(k).name, when: arrival(k), imgs: sel().filter((c) => sk(c) === k).map((c) => PRODUCTS[c.id].img) })),
      paidWhere: s.dmode === 'pickup' ? (s.pmode === 'store' ? 'Rothschild Blvd 49, Cafe Levinsky' : point().name) : `${addr().label},<br>${addr().sub}`,
    });
    const ks = storesIn();
    S().orders = S().orders.filter((o) => o.id !== 'TXN-789123456');
    S().orders.unshift({ id: 'TXN-789123456', name: ks.map((k) => ST(k).name).join(ks.length > 2 ? ', ' : ' and '), stores: ks, av: STORE_AV[ks[0]] || (PLACES[ks[0]] || PLACES.fox).sm, date: 'Today', status: 'Packing', active: true, pickup: s.dmode === 'pickup', when: s.dmode === 'pickup' ? 'Ready from 14:30' : `Arrives ${S().paidWhen}`, whenShort: s.dmode === 'pickup' ? 'Today, 14:30' : S().paidWhen, items: sel().map((c) => c.id), total: orderTotal(), paidWith: S().paidWith });
    P.go('success', { modal: true });
  };
  A.confirmPay = () => {
    if (S().payFor === 'plus') {
      P.closeSheet();
      return P.faceid(() => P.set({ plus: true, plusAlert: true }));
    }
    if (S().pay === 'apple') { P.set({ payFor: 'order' }); return P.sheet('applepay'); }
    const b = document.querySelector('[data-screen=checkout] .cta [data-act=confirmPay]');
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
  A.startTrial = () => { if (S().plusBusy) return; P.set({ plusBusy: true }); setTimeout(() => { P.set({ plusBusy: false }); A.pay('plus'); }, 800); };
  A.plusOk = () => { P.set({ plusAlert: false }); P.go('welcome'); };
  A.plan = (p) => P.set({ plan: p });
  A.plusDone = () => {
    if (S().plusFrom === 'checkout') {
      P.backTo('checkout');
      P.toast('LOQAL+ applied. Delivery is now free');
    } else {
      P.reset(S().plusFrom === 'profile' ? 'profile' : S().plusFrom === 'cart' ? 'cart' : 'home');
      P.toast('Welcome to LOQAL+');
    }
  };

  /* ---------- pass 3 actions ---------- */
  A.login = () => { P.set({ out: false }); P.toast(`Welcome back, ${ME().name.split(' ')[0]}`); };
  A.logout = () => { P.closeSheet(); P.set({ out: true }); };
  A.photo = () => P.toast('Photo updated');
  A.saveMe = () => {
    const f = new FormData(document.querySelector('[data-form=me]'));
    P.set({ me: { name: f.get('name') || ME().name, email: f.get('email') || ME().email, phone: f.get('phone') || ME().phone } });
    P.back();
    P.toast('Details saved');
  };
  A.pickAddress = (id) => { P.set({ address: id }); P.toast('Default address changed'); };
  A.notif = (k) => { S().notif[k] = !S().notif[k]; P.set(); };
  A.track = (id) => { P.closeSheet(); P.set({ trackId: id }); P.go('track', { modal: true }); };
  A.call = () => P.toast('Calling Noa…');
  A.shareEta = () => { P.set({ shareWhat: 'Live tracking of your order' }); P.sheet('share'); };
  A.share = () => { P.set({ shareWhat: null }); P.sheet('share'); };
  A.shared = (how) => { P.closeSheet(); P.toast(how === 'Copy link' ? 'Link copied' : `Sent with ${how}`); };
  A.receipt = (id) => { P.set({ receiptId: id }); P.sheet('receipt'); };
  A.saveReceipt = () => { P.closeSheet(); P.toast('Receipt saved to Files'); };
  A.reorder = (id) => {
    orderById(id).items.forEach((k) => addTo(k, PRODUCTS[k].store));
    P.set();
    P.toast(`${orderById(id).items.length} ${orderById(id).items.length === 1 ? 'item' : 'items'} added to your cart`, { label: 'View cart', run: () => P.reset('cart') });
  };
  A.useLocation = () => { P.set({ address: 'loc' }); setTimeout(P.closeSheet, 220); P.toast('Delivering to your current location'); };
  A.setNote = (k) => P.set({ note: k, noteText: document.querySelector('.cn-t')?.value ?? S().noteText });
  A.saveNote = () => { S().noteText = document.querySelector('.cn-t').value.trim(); P.closeSheet(); P.set(); };
  A.apOther = () => P.set({ apOther: !S().apOther });
  A.apCard = (k) => P.set({ apCard: k, apOther: false });
  A.cancelPlus = () => { P.closeSheet(); P.set({ plus: false }); P.toast('LOQAL+ is off. Delivery fees are back from your next order'); };
  A.applySeller = () => {
    const f = new FormData(document.querySelector('[data-form=seller]'));
    if (!String(f.get('shop')).trim()) { const i = document.querySelector('[data-form=seller] [name=shop]'); i.focus(); i.closest('label').classList.add('err'); return; }
    P.set({ sellerSent: f.get('phone') || 'you' });
  };

  /* search */
  const focusSearch = () => setTimeout(() => { const i = document.querySelector('[data-screen=search] .sr-q'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 40);
  A.openSearch = () => { P.set({ q: '', qDone: false, srTab: 'all', srF: {}, srSort: 'rel' }); P.go('search'); focusSearch(); };
  A.sq = (q) => { P.set({ q, qDone: false }); focusSearch(); };
  A.srGo = (q) => { remember(q); P.set({ q, qDone: true, srTab: 'all' }); const sc = [...document.querySelectorAll('[data-screen=search] .scroll')].pop(); if (sc) sc.scrollTop = 0; };
  A.srFill = (q) => { P.set({ q: q + ' ', qDone: false }); focusSearch(); };
  A.srClear = () => { P.set({ q: '', qDone: false, srF: {}, srSort: 'rel' }); focusSearch(); };
  A.srTab = (t) => P.set({ srTab: t });
  A.openDeals = () => { A.openSearch(); setTimeout(() => { A.srGo('deals'); A.srTab('products'); document.querySelector('[data-screen=search] .sr-q')?.blur(); }, 60); };
  A.srFilter = (k) => { S().srF[k] = !S().srF[k]; P.set(); };
  A.srReset = () => P.set({ srF: {}, srSort: 'rel' });
  A.srSort = (k) => { P.set({ srSort: k }); P.closeSheet(); };
  A.srAdd = (k) => { addTo(k, PRODUCTS[k].store); P.set(); };
  A.clearRecent = () => P.set({ recent: [] });
  A.dropRecent = (i) => { S().recent.splice(+i, 1); P.set(); };
  const remember = (q) => { q = q.trim(); if (!q) return; S().recent = [q, ...S().recent.filter((r) => r !== q)].slice(0, 5); };

  /* support chat */
  const scrollChat = () => setTimeout(() => { const c = document.querySelector('[data-screen=support] .scroll'); if (c) c.scrollTop = c.scrollHeight; }, 30);
  const reply = (k, text) => {
    S().chat.push({ me: true, t: text, k }, { typing: true });
    P.set(); scrollChat();
    setTimeout(() => { S().chat = S().chat.filter((m) => !m.typing); S().chat.push({ t: BOT[k](), track: k === 'where' }); P.set(); scrollChat(); }, 900);
  };
  A.ask = (k) => reply(k, QUICK.find((q) => q[0] === k)[1]);
  A.sendMsg = () => { const i = document.querySelector('.su-in'); const t = i.value.trim(); if (!t) return; reply('text', t.replace(/</g, '&lt;')); };

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (e.target.matches('.su-in')) { e.preventDefault(); A.sendMsg(); }
    if (e.target.matches('.sr-q')) { e.preventDefault(); if (e.target.value.trim()) { e.target.blur(); A.srGo(e.target.value.trim()); } }
  });
  document.addEventListener('input', (e) => {
    if (e.target.matches('.sr-q')) {
      S().q = e.target.value;
      const scr = e.target.closest('[data-screen]');
      scr.querySelector('.sr-clear').hidden = !S().q;
      if (S().qDone || !S().q.trim()) { S().qDone = false; P.set(); focusSearch(); }
      else scr.querySelector('.sr-res').innerHTML = typeahead(S().q);
    }
    if (e.target.matches('[data-form=seller] input')) e.target.closest('label').classList.remove('err');
  });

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
    if (e.target.matches('.st-q')) {
      const q = e.target.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll('[data-screen=store] .pr2').forEach((b) => { const ok = !q || b.dataset.name.includes(q); b.hidden = !ok; shown += ok; });
      document.querySelector('[data-screen=store] .st-none').hidden = !!shown;
    }
    if (e.target.matches('.pt-search')) {
      const q = e.target.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll('.plist .pt').forEach((b) => { const ok = !q || b.dataset.name.includes(q); b.hidden = !ok; shown += ok; });
      document.querySelector('.pt-none').hidden = !!shown;
    }
  });

  /* ---------- flows (side panel + #hash) ---------- */
  // ?dark draws the app in its dark theme (only Home is drawn for it, for the case study)
  if (/[?&]dark\b/.test(location.search)) document.documentElement.classList.add('appdark');
  P.flows = [
    { id: 'checkout', label: 'Cart and checkout', desc: 'Cart grouped by store → one checkout screen → Apple Pay → order placed', start: () => P.reset('cart') },
    { id: 'pickup', label: 'Pick up instead', desc: 'Free pick-up from the store or a delivery point on the map', start: () => { P.reset('cart'); P.set({ dmode: 'pickup', pmode: 'point' }); P.go('checkout'); } },
    { id: 'plus', label: 'LOQAL+ subscription', desc: 'Offer next to the fee, plan choice, payment, welcome', start: () => { P.reset('home'); P.set({ plusFrom: 'home' }); P.go('plus', { modal: true }); } },
    { id: 'browse', label: 'Browse from home', desc: 'Home → store → add to cart, the full path', start: () => P.reset('home') },
    { id: 'profile', label: 'Profile and orders', desc: 'Profile, orders with reorder, live tracking, support chat', start: () => P.reset('profile') },
    { id: 'item', label: 'Item page', desc: 'Product details, stock states, add to the same order', start: () => { P.reset('home'); A.openStore('fox'); setTimeout(() => A.openItem('kettle'), 450); } },
    { id: 'search', label: 'Search', desc: 'Suggestions as you type, results by store, filters and sort', start: () => { P.reset('home'); A.openSearch(); } },
  ];
  P.boot();
}
