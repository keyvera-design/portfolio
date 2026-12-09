/* StyleDrop prototype: screens, sheets and actions.
   Built from the StyleDrop Figma file (RgIyHjeaMfbqxm1YQOJM48): getting started, quiz, home, search,
   profile, feed, cart + checkout, stylist booking, wish list and closet. */
{
  const I = {
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 20 20 4"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.3 3.8-5 7-5s5.8 1.7 7 5"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    apple: '<path stroke="none" fill="currentColor" d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.8-.8-3-.8C6.9 7.2 5.4 8.2 4.6 9.7c-1.7 2.9-.4 7.2 1.2 9.5.8 1.1 1.7 2.4 2.9 2.4 1.2-.1 1.6-.8 3-.8s1.8.8 3 .7c1.3 0 2-1.1 2.8-2.3.9-1.3 1.2-2.5 1.2-2.6 0 0-2.4-.9-2.3-4zM14.2 5.6c.6-.8 1.1-1.8 1-2.9-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2-.5 2.7-1.3z"/>',
    google: '<path stroke="none" fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path stroke="none" fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/><path stroke="none" fill="#FBBC05" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2z"/><path stroke="none" fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10C7.2 7.7 9.4 6 12 6z"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/>',
    feed: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9h8M8 12.5h8M8 16h5"/>',
    closet: '<path d="M12 7.5a2 2 0 1 1 2-2c0 1.2-2 1.6-2 3"/><path d="M12 8.5 3.4 15.6c-.6.5-.3 1.4.5 1.4h16.2c.8 0 1.1-.9.5-1.4z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    cart: '<path d="M3.5 5h2.2l2 10.2h10.6L20.5 8H7"/><circle cx="9" cy="19" r="1.3"/><circle cx="17" cy="19" r="1.3"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    share: '<path d="M12 15V4m0 0L8 8m4-4 4 4"/><path d="M6 11v8h12v-8"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="m14 6-6 6 6 6"/>', right: '<path d="m10 6 6 6-6 6"/>', up: '<path d="m6 15 6-6 6 6"/>', down: '<path d="m6 9 6 6 6-6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    edit: '<path d="m14.5 5.5 4 4L9 19H5v-4z"/><path d="M5 21h14"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.5"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>',
    history: '<path d="M4 12a8 8 0 1 0 2.4-5.7M4 5v4h4"/><path d="M12 8v4l3 2"/>',
    folder: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M12 10.5v5M9.5 13h5"/>',
    folderOk: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" fill="currentColor"/><path d="m9.3 13.2 2 2 3.6-3.8" stroke="#fff"/>',
    people: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M17.5 8v6M14.5 11h6"/>',
    at: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.3"/><path d="M15.3 12v1.2a2.2 2.2 0 0 0 4.4 0V12"/>',
    mail: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="m4 7 8 6 8-6"/>',
    phone: '<path d="M6.5 4h3l1.5 4-2 1.2a10 10 0 0 0 5.8 5.8L16 13l4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z"/>',
    dollar: '<circle cx="12" cy="12" r="8.5"/><path d="M14.8 9.2c-.4-1-1.5-1.6-2.8-1.6-1.6 0-2.8.8-2.8 2.1 0 2.9 5.8 1.6 5.8 4.4 0 1.3-1.3 2.2-3 2.2-1.4 0-2.6-.7-3-1.8M12 6v1.6M12 16.3V18"/>',
    pin: '<path d="M12 20.5s-6.5-5.6-6.5-10.8a6.5 6.5 0 0 1 13 0c0 5.2-6.5 10.8-6.5 10.8z"/><circle cx="12" cy="9.8" r="2.4"/>',
    truck: '<path d="M3.5 6.5h10v9h-10zM13.5 9.5h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>',
    hanger: '<path d="M12 7.5a2 2 0 1 1 2-2c0 1.2-2 1.6-2 3"/><path d="M12 8.5 3.4 15.6c-.6.5-.3 1.4.5 1.4h16.2c.8 0 1.1-.9.5-1.4z"/>',
    sub: '<circle cx="12" cy="10" r="5.5"/><path d="M9 14.5 8 20l4-2 4 2-1-5.5"/>',
    box: '<path d="m12 3.5 8 4v9l-8 4-8-4v-9z"/><path d="m4 7.5 8 4 8-4M12 11.5v9"/>',
    card: '<rect x="3.5" y="6" width="17" height="12.5" rx="2"/><path d="M3.5 10h17M7 15h3"/>',
    bell: '<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    chat: '<path d="M4.5 12a7.5 7.5 0 1 1 3.3 6.2L4 19.5l1.2-3.6A7.4 7.4 0 0 1 4.5 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>',
    tag: '<path d="M3.5 12V4.5h7.5l9.5 9.5-7.5 7.5z"/><circle cx="8" cy="9" r="1.3"/>',
    gift: '<rect x="4" y="8.5" width="16" height="11" rx="1"/><path d="M4 12.5h16M12 8.5v11M12 8.5c-2.5 0-4.5-1-4.5-2.5S10 4 12 8.5c2-4.5 4.5-4 4.5-2.5S14.5 8.5 12 8.5"/>',
  };
  const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const playIcon = '<svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>';
  const money = (n) => `$${Math.round(n * 100) / 100}`;

  /* ---------- content (from the Figma screens) ---------- */
  const STYLISTS = {
    ava: { name: 'Ava Sterling', img: 'img/ava.jpg', hero: 'img/ava-hero.jpg', tags: ['Minimalist', 'Modern'], bio: 'Expert in clean lines and understated sophistication', rate: '5.0', n: 233 },
    sophie: { name: 'Sophie Bennet', img: 'img/sophie.jpg', hero: 'img/sophie.jpg', tags: ['Minimalist', 'Modern'], bio: 'Casual capsules built around one great jacket', rate: '4.3', n: 547 },
    maya: { name: 'Maya Torres', img: 'img/maya.jpg', hero: 'img/maya.jpg', tags: ['Minimalist', 'Modern'], bio: 'Warm palettes and relaxed tailoring for every day', rate: '4.7', n: 326 },
  };
  const REC = {
    Work: [['', 'img/cap-work.jpg'], ['WORK', 'img/rec-work2.jpg']],
    Sport: [['', 'img/rec-sport1.jpg'], ['SPORT', 'img/rec-sport2.jpg']],
    Casual: [['CASUAL', 'img/winter.jpg'], ['CASUAL', 'img/insp-1.jpg']],
    Party: [['PARTY', 'img/c-4.jpg'], ['PARTY', 'img/c-5.jpg']],
  };
  const ITEMS = {
    tee: { name: 'White T-Shirt', by: 'Basic White T-Shirt by Noah Stone', price: 29.9, img: 'img/p-tee.jpg', size: 'Large', color: 'White' },
    boots: { name: 'Leather Boots', by: "Basic Black Leather boots by Original's", price: 145, img: 'img/p-boots.jpg', size: '38 EU', color: 'Black' },
    jeans: { name: 'Low-Rise Wide-Leg Jeans', by: 'From Look #0547', price: 64.9, img: 'img/j-1.jpg', size: 'X-Small', color: 'Blue' },
    blazer: { name: 'Dark Brown Wool Blazer', by: 'By Ava Sterling', price: 199.9, img: 'img/blazer.jpg', size: 'Large', color: 'Brown' },
    bracelet: { name: 'Gold Bracelet', by: 'Minimal Gold', price: 129.9, img: 'img/m-bracelet.jpg', size: 'One size', color: 'Gold' },
    pendant: { name: 'Gold Pendant', by: 'Minimal Gold', price: 110.01, img: 'img/m-pendant.jpg', size: 'One size', color: 'Gold' },
    goldset: { name: 'Minimal Gold Earrings', by: 'Office look', price: 159.9, img: 'img/miss-1.jpg', size: 'One size', color: 'Gold' },
    bag: { name: 'Minimal Cream Bag', by: 'Office look', price: 67.9, img: 'img/miss-2.jpg', size: 'One size', color: 'Cream' },
    loafers: { name: 'Black Leather Loafers', by: 'Office look', price: 129.9, img: 'img/miss-3.jpg', size: '38 EU', color: 'Black' },
  };
  const SHOES = [
    ['Nova Slip-On Sneakers', 'Minimal leather slip-ons with a sleek silhouette and soft lining.', 89.9, 'img/sh-1.jpg'],
    ['Terra Suede Boots', 'Sturdy suede ankle boots with a rugged sole and warm lining.', 129, 'img/sh-2.jpg'],
    ['Aero Knit Runners', 'Lightweight knitted sneakers with breathable fabric and cushioning.', 99, 'img/sh-3.jpg'],
    ['Vela Classic Loafers', 'Timeless leather loafers with a refined profile and flexible sole.', 119.9, 'img/sh-4.jpg'],
    ['Noir Pointed Heels', 'Elegant pointed heels with a high shine and sculpted heel.', 109.9, 'img/sh-5.jpg'],
    ['Cloud Walk Sandals', 'Comfort-first sandals with ultra-soft straps and a cushioned sole.', 78, 'img/sh-6.jpg'],
  ];
  const RECENT = ['Leather boots', 'Oversized blazer', 'Sandals', 'Tote bag', 'White T-shirt'];
  const SIZES = ['XX-SMALL', 'X-SMALL', 'SMALL', 'MEDIUM', 'LARGE', 'X-LARGE', 'XX-LARGE', '3X-LARGE', '4X-LARGE'];
  const COLLECTIONS = [['Accessories', 'img/col-1.jpg'], ['Work', 'img/col-2.jpg'], ['Party', 'img/col-3.jpg'], ['Travel', 'img/col-4.jpg']];
  const SESSIONS = [
    ['quick', 'Quick Style Refresh', 39, 'Perfect for getting instant outfit advice or help styling your existing capsule. Includes 25-minute chat + style notes.'],
    ['capsule', 'Capsule Creation Session', 79, 'A full 1:1 styling experience. Get a curated capsule and detailed recommendations for your lifestyle or occasion. Includes 45-minute video session + personalized lookbook.'],
    ['premium', 'Premium Ongoing Styling', 149, 'Continuous support and capsule updates from your stylist. Includes 2 video sessions/month + on-demand chat + seasonal updates.'],
  ];
  const AVAILABLE = [1, 15, 16, 20, 30];
  const TIMES = { Morning: ['9:41 AM', '10:41 AM', '11:41 AM'], Noon: ['12:41 PM', '1:41 PM', '2:41 PM'] };
  const CARDS0 = [{ num: '1209', name: 'Aycan Doganlar', exp: '08/24', tone: 'red' },
    { num: '3282', name: 'Aycan Doganlar', exp: '12/23', tone: 'violet' },
    { num: '5531', name: 'Aycan Doganlar', exp: '03/26', tone: 'blue' }];
  const OWN = [['White T-Shirt', 'img/o-1.jpg'], ['White Sneakers', 'img/o-2.jpg'], ['White Polka-Dot Cardigan', 'img/o-3.jpg'], ['White Silk Top', 'img/o-4.jpg'], ['Black Trousers', 'img/o-5.jpg']];
  const OWN_ALL = [['White T-Shirt', 'o-1'], ['White Silk Top', 'o-4'], ['White Sneakers', 'o-2'], ['White Polka-Dot Cardigan', 'o-3'], ['Dark Brown Blazer', 'a-1'], ['Black Leather Bag', 'a-2'], ['Black Jeans', 'a-3'], ['Cream Shorts', 'a-4'], ['Cream Blazer', 'a-5'], ['Black Jacket', 'a-6'], ['Blue Jeans', 'a-7'], ['Black Sweater', 'a-8'], ['Cream Dress', 'a-9'], ['Cream Knit Cardigan', 'a-10'], ['Brown Sport Shoes', 'a-11'], ['Black Loafers', 'a-12']];
  const SORTS = ['All', 'Shoes', 'Tops', 'Bottoms', 'Accessories'];

  P.initState = () => {
    P.state = {
      qi: 0, quiz: {}, occasion: 'Work', liked: { 'pc-jacket': true, 'cap-chick': true }, following: {},
      q: '', searchTab: 'Stylist', searching: false,
      playing: false, saved: false, folder: null, newName: '', extraCol: null, item: 'jeans', size: 'X-SMALL',
      cart: [{ id: 'tee', qty: 1 }, { id: 'boots', qty: 1 }], swiped: null,
      cards: CARDS0.map((c) => ({ ...c })), card: 1, address: 0, addresses: ['202 Wayne St,<br>Durand, MI, 48429'], paid: null,
      stylist: 'ava', session: 'capsule', date: 1, time: '9:41 AM', booked: false,
      sort: 'All', closetFull: true, missing: { goldset: true, bag: true, loafers: true }, notif: true,
    };
  };
  const S = () => P.state;
  const count = () => S().cart.reduce((n, c) => n + c.qty, 0);
  const subtotal = () => S().cart.reduce((n, c) => n + ITEMS[c.id].price * c.qty, 0);
  const discount = () => subtotal() * 0.2;
  const fee = () => (S().cart.length ? 15 : 0);
  const total = () => subtotal() - discount() + fee();

  /* ---------- shared pieces ---------- */
  const tabbar = (cur, glass) => `<nav class="tabbar ${glass ? 'glass' : ''}">
    ${[['home', 'Home'], ['feed', 'Feed'], ['closet', 'Closet'], ['search', 'Search'], ['cart', 'Cart']]
      .map(([k, l]) => `<button type="button" ${k === 'search' ? 'data-act="openSearch"' : `data-tab="${k}"`} aria-current="${cur === k}">${ic(k)}${l}${k === 'cart' && count() ? `<span class="badge">${count()}</span>` : ''}</button>`).join('')}
  </nav>`;
  const nav = (title, sub, right = '<span></span>', back = 'data-back') => `<header class="nav"><button type="button" ${back} aria-label="Back">${ic('back')}</button><h2 class="disp">${title}${sub ? `<small>${sub}</small>` : ''}</h2>${right}</header>`;
  const heart = (k, cls = 'heart') => `<button type="button" class="${cls}" data-act="like" data-arg="${k}" aria-pressed="${!!S().liked[k]}" aria-label="Save">${ic('heart', 'sm')}</button>`;
  const emptyArt = (icon) => `<div class="eart"><img src="img/empty.png" alt=""><span>${ic(icon)}</span></div>`;
  const x = `<button type="button" class="sh-x" data-close aria-label="Close">${ic('x')}</button>`;
  const kb = (a, b, c) => `<div class="kb" aria-hidden="true"><div class="kb-s"><span>${a}</span><span>${b}</span><span>${c}</span></div>
    ${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r, i) => `<div class="kb-r">${i === 2 ? '<i class="w">⇧</i>' : ''}${[...r].map((k) => `<i>${k}</i>`).join('')}${i === 2 ? '<i class="w">⌫</i>' : ''}</div>`).join('')}
    <div class="kb-r"><i class="w2">123</i><i class="sp">space</i><i class="w2">return</i></div></div>`;

  /* ---------- getting started, registration, quiz ---------- */
  // Splash and quiz intro are the Figma frames themselves; hot spots sit over their buttons.
  P.screens.splash = {
    render: () => `<div class="baked" data-splash>${[1, 2, 3, 4].map((i) => `<img src="img/splash-${i}-b.jpg" alt="" class="${i === 1 ? 'on' : ''}">`).join('')}
      <button type="button" class="hot" style="top:690px;height:46px" data-go="signup" aria-label="Get started"></button></div>`,
  };
  const logo = '<div class="sd-logo">StyleDrop</div>';
  const field = (ph, eye) => `<label class="fld"><input placeholder="${ph}" ${eye ? 'type="password"' : ''}>${eye ? ic('eye', 'sm') : ''}</label>`;
  P.screens.signup = {
    render: () => `<div class="reg">${logo}<div class="reg-b">
      <button type="button" class="sso dark" data-sheet="apple">${ic('apple')}Continue with Apple</button>
      <button type="button" class="sso" data-act="google">${ic('google')}Continue with Google</button>
      <button type="button" class="sso" data-go="account">${ic('mail')}Continue with Email</button>
      <p class="reg-l">Already have an account? <button type="button" data-go="login">Login</button></p></div></div>`,
  };
  P.screens.account = {
    render: () => `<header class="nav"><button type="button" data-back aria-label="Back">${ic('back')}</button><span></span><span></span></header>
      <div class="reg top">${logo}<h2 class="disp">Create account</h2>${field('Email address')}${field('Password', 1)}${field('Confirm password', 1)}
      <button type="button" class="btn" data-go="profileSetup">Create an account</button></div>`,
  };
  P.screens.login = {
    render: () => `<header class="nav"><button type="button" data-back aria-label="Back">${ic('back')}</button><span></span><span></span></header>
      <div class="reg top">${logo}<h2 class="disp">Nice to see you again</h2>
      <label class="fld g"><input placeholder="Email"></label><label class="fld g"><input type="password" placeholder="Enter password">${ic('eye', 'sm')}</label>
      <div class="rem"><label><input type="checkbox"><i></i>Remember me</label><button type="button">Forgot password?</button></div>
      <button type="button" class="btn" data-act="skipQuiz">Sign in</button><hr>
      <button type="button" class="sso dark" data-sheet="apple">${ic('apple')}Continue with Apple</button>
      <button type="button" class="sso" data-act="google">${ic('google')}Continue with Google</button>
      <p class="reg-l">Don't have an account? <button type="button" data-go="account">Sign up now</button></p></div>`,
  };
  const sel = (ph) => `<label class="fld sel"><select><option>${ph}</option></select>${ic('down', 'sm')}</label>`;
  P.screens.profileSetup = {
    render: (s) => `<div class="scroll"><div class="reg top np">${logo}<h2 class="disp">Complete your style profile</h2>
      <label class="fld g"><input placeholder="Full Name"></label>${sel('Country/Region')}${sel('Primary Language')}
      <h3 class="sz-h">Choose your sizes</h3><div class="sz-t">${['US', 'EU'].map((u) => `<button type="button" data-act="unit" data-arg="${u}" aria-pressed="${(s.unit || 'US') === u}">${u}</button>`).join('')}</div>
      ${sel('Top size')}${sel('Bottom size')}${sel('Shoes size')}</div></div>
      <div class="cta"><button type="button" class="btn" data-go="offer">Save the details</button></div>`,
  };
  P.sheets.apple = () => `<div class="apple"><div class="ah"><b>Apple ID</b><button type="button" data-close aria-label="Close">${ic('x', 'sm')}</button></div>
    <p>Create an account for StyleDrop using your Apple ID “eva.hunt@icloud.com”</p>
    <div class="arow">${ic('user', 'sm')}<div><b>Name</b><small>Eva Hunt</small></div></div>
    <div class="arow">${ic('mail', 'sm')}<div><b>Share My Email</b><small>eva.hunt@icloud.com</small></div><i></i></div>
    <div class="arow"><span></span><div><b>Hide My Email</b><small>Forward To: eva.hunt@icloud.com</small></div><i class="on"></i></div>
    <button type="button" class="abtn" data-act="appleOk">Continue</button></div>`;
  P.screens.offer = {
    render: () => `<div class="baked"><img src="img/s-quiz-b.jpg" alt="" class="on">
      <button type="button" class="hot" style="top:719px;height:45px" data-act="quizStart" aria-label="Start the quiz"></button>
      <button type="button" class="hot" style="top:774px;height:45px" data-act="skipQuiz" aria-label="Skip"></button></div>`,
  };
  const QUIZ = [
    ['q-1', 'q-2', 'q-3', 'q-4'], ['q-5', 'q-6', 'q-7', 'q-8'],
    ['c-1', 'c-2', 'c-3', 'c-4'], ['insp-1', 'insp-2', 'insp-3', 'cap-work'],
  ];
  P.screens.quiz = {
    render: (s) => {
      const val = s.quiz[s.qi];
      return `<div class="qz"><h1>What’s your style?</h1><p>Select one option that fits your personal style</p><small>${s.qi + 1}/${QUIZ.length}</small>
        <div class="pick">${QUIZ[s.qi].map((k) => `<button type="button" data-act="answer" data-arg="${k}" aria-checked="${val === k}"><img src="img/${k}.jpg" alt=""></button>`).join('')}</div></div>
        <div class="cta two-b"><button type="button" class="btn" data-act="quizNext" ${val ? '' : 'disabled'}>Next</button><button type="button" class="btn out" data-act="quizSkipStep">Skip</button></div>`;
    },
  };

  /* ---------- home ---------- */
  P.screens.home = {
    render: (s) => `<header class="homebar"><button type="button" data-go="wish" aria-label="Wish list">${ic('heart')}</button><button type="button" class="s" data-act="openSearch">${ic('search', 'sm')}Search ...</button><button type="button" class="av" data-go="profile" aria-label="Your profile"><img src="img/eva.jpg" alt=""></button></header>
      <div class="scroll">
        <h2 class="h disp">Recommended for you</h2>
        <div class="hs recs">${REC[s.occasion].map(([l, img], i) => `<div class="capcard"><button type="button" data-go="capsule" class="ci"><img src="${img}" alt=""></button>${l ? `<span>${l}</span>` : ''}${i === 0 ? heart('rec-' + s.occasion) : ''}</div>`).join('')}</div>
        <div class="tabs">${Object.keys(REC).map((t) => `<button type="button" data-act="occasion" data-arg="${t}" aria-pressed="${s.occasion === t}">${t}</button>`).join('')}</div>
        <h2 class="h disp">Top 5 stylist collaborations</h2>
        <div class="hs">
          <div class="collab"><div><b>Clara Monroe</b><small>capsules by</small><p>Modern Chick Style</p><button type="button" class="btn" data-go="capsule">See the capsules</button></div><img src="img/clara.jpg" alt=""></div>
          <div class="collab"><div><b>Ava Sterling</b><small>capsules by</small><p>Quiet Minimal</p><button type="button" class="btn" data-act="openStylist" data-arg="ava">See the capsules</button></div><img src="img/ava.jpg" alt=""></div>
        </div>
        <h2 class="h disp">Subscription options</h2>
        <div class="hs">
          <button type="button" class="sub" data-act="soon" data-arg="Event capsules"><b class="disp">Event<br>capsule</b><p>One-time capsule tailored for special moments — from parties to business events.</p><small>Ideal when you need the right outfit for the right moment.</small></button>
          <button type="button" class="sub" data-act="soon" data-arg="Seasonal capsules"><b class="disp">Seasonal<br>capsule</b><p>Get a new capsule every season — 5–7 curated pieces to refresh your wardrobe with the latest trends.</p><small>Perfect for staying on trend all year.</small></button>
        </div>
        <h2 class="h disp">Your inspiration</h2>
        <div class="insp">${[['insp-a', 'img/insp-coat1.jpg'], ['insp-b', 'img/insp-coat2.jpg']].map(([k, img]) => `<div><button type="button" data-go="feedLook" class="ci"><img src="${img}" alt=""></button>${heart(k, 'heart top')}</div>`).join('')}</div>
      </div>${tabbar('home')}`,
  };

  /* ---------- search ---------- */
  P.screens.search = {
    render: (s) => {
      const q = s.q.trim().toLowerCase();
      const shoes = q.startsWith('sho');
      const sugg = q && !shoes ? ['Shirts', 'Shoes', 'T Shirts', 'Shorts'].filter((w) => w.toLowerCase().replace(' ', '').includes(q.replace(' ', '')) || q === 'sh') : [];
      const tabs = shoes ? ['Items', 'Stylist', 'Capsules'] : ['Stylist', 'Capsules', 'Items'];
      const tab = tabs.includes(s.searchTab) ? s.searchTab : tabs[0];
      const list = tab === 'Items'
        ? (shoes ? SHOES : SHOES.slice(0, 3)).map(([n, d, p, img]) => `<div class="srow item"><img src="${img}" alt=""><div><b>${n}</b><small>${d}</small><em>${money(p)}</em></div><button type="button" class="rc" data-act="soon" data-arg="Shoe sizes" aria-label="Add to cart">${ic('cart', 'sm')}</button></div>`).join('')
        : tab === 'Stylist'
          ? Object.entries(STYLISTS).map(([k, st]) => `<div class="srow"><button type="button" class="ci" data-act="openStylist" data-arg="${k}"><img src="${st.img}" alt=""></button><div><b>${st.name}</b><span class="tagrow">${st.tags.map((t) => `<i>${t}</i>`).join('')}</span><button type="button" class="btn xs ${s.following[k] ? 'out' : ''}" data-act="follow" data-arg="${k}">${s.following[k] ? '✓ Followed' : '+ Follow'}</button></div><small class="rt">★ ${st.rate} <span>(${st.n})</span></small></div>`).join('')
          : [['Casual Winter Capsule', 'Sophie Bennet', 'img/winter.jpg', 130.8], ['Work Chick Capsule', 'Ava Sterling', 'img/cap-work.jpg', 219.9], ['Work Classic Capsule', 'Ava Sterling', 'img/rec-work2.jpg', 219.9]].map(([n, by, img, p]) => `<div class="srow item"><button type="button" class="ci" data-go="capsule"><img src="${img}" alt=""></button><div><b>${n}</b><small>by ${by}</small><em>${money(p)}</em></div></div>`).join('');
      return `<header class="homebar"><label class="s on">${ic('search', 'sm')}<input class="sq" value="${s.q}" aria-label="Search"></label><button type="button" class="av" data-go="profile" aria-label="Your profile"><img src="img/eva.jpg" alt=""></button></header>
        <div class="scroll">
        ${!q ? `<ul class="recent">${RECENT.map((r) => `<li><button type="button" data-act="searchFor" data-arg="${r}">${ic('history', 'sm')}${r.toUpperCase()}</button></li>`).join('')}</ul>` : ''}
        ${sugg.length ? `<div class="sugg">${sugg.map((w) => `<button type="button" data-act="searchFor" data-arg="${w}">${w.replace(new RegExp(q, 'i'), (m) => `<b>${m}</b>`)}</button>`).join('')}</div>` : ''}
        <div class="stabs">${tabs.map((t) => `<button type="button" data-act="searchTab" data-arg="${t}" aria-pressed="${tab === t}">${t}</button>`).join('')}</div>
        <div class="slist">${list}</div></div>
        ${s.searching ? `<div class="kbwrap"><div class="kb-bar"><span>${ic('up', 'sm')}${ic('down', 'sm')}</span><button type="button" data-act="kbDone">Done</button></div>${kb(q ? `“${s.q}”` : 'Hi', q ? 'ah' : 'I', q ? 'shirt' : 'Ok')}</div>` : tabbar('search')}`;
    },
  };

  /* ---------- profile ---------- */
  P.screens.profile = {
    render: (s) => `${nav('Your profile', '', `<button type="button" data-act="soon" data-arg="Share" aria-label="Share">${ic('share')}</button>`)}<div class="scroll prof">
      <div class="pcard"><img class="pav" src="img/eva.jpg" alt=""><h3>Eva Hunt</h3><div class="tagrow c"><i>Minimal</i><i>Neutral</i><i>Tailored</i></div>
        <ul class="plist">${[['at', '@evahunt54'], ['mail', 'evahunt54@mail.com'], ['phone', '(345) 6789900'], ['dollar', 'USD'], ['pin', '1 Sherif Khimshiashvili St']].map(([i, t]) => `<li><span class="pi">${ic(i, 'sm')}</span>${t}</li>`).join('')}</ul>
        <button type="button" class="obtn" data-act="soon" data-arg="Edit profile">Edit profile</button></div>
      <button type="button" class="pbox" data-sheet="delivery"><div class="ph"><span class="pi">${ic('truck', 'sm')}</span><div><b>Delivery</b><small>On the way</small></div></div><div class="track"><i></i></div></button>
      <div class="pbox"><div class="ph"><span class="pi">${ic('hanger', 'sm')}</span><b>My Measurements</b></div><p>Tops M · Bottoms 28 · Shoes 38</p></div>
      <div class="pbox"><div class="ph"><span class="pi">${ic('heart', 'sm')}</span><b>Style Preferences</b></div><p>Minimal / Workwear / Beige tones</p><button type="button" class="btn sm2" data-act="quizStart">Retake style quiz</button></div>
      <div class="pbox"><div class="ph"><span class="pi">${ic('sub', 'sm')}</span><b>Subscriptions &amp; Capsules</b></div><p>Active Capsule: "Fall 2025 Capsule"</p><button type="button" class="btn sm2" data-act="soon" data-arg="Subscriptions">Manage subscription</button></div>
      <div class="pbox"><div class="ph"><span class="pi">${ic('box', 'sm')}</span><b>Orders</b></div><p>Order #1042</p><p>Order #1041</p><p>Order #1040</p><button type="button" class="btn sm2" data-act="soon" data-arg="Orders">See all</button></div>
      <div class="pbox"><div class="ph"><span class="pi">${ic('card', 'sm')}</span><b>Payment methods</b></div><p>Saved Visa card •••• 2416</p><button type="button" class="btn sm2" data-act="soon" data-arg="Payment methods">See all</button></div>
      <div class="pbox row"><div class="ph"><span class="pi">${ic('bell', 'sm')}</span><b>Push Notifications</b></div><button type="button" class="tog" role="switch" aria-checked="${s.notif}" data-act="notif" aria-label="Push notifications"><i></i></button></div>
      <button type="button" class="pbox" data-act="soon" data-arg="Support chat"><div class="ph"><span class="pi">${ic('chat', 'sm')}</span><b class="blue">Support Chat</b></div></button>
    </div>`,
  };
  P.sheets.delivery = () => `<div class="dl">${x}<h3 class="disp">Delivery information</h3>
    <div class="dl-a">${ic('pin')}<span>10565 Bramlea Road, Brampton,<br>ON L6R 3P4</span></div>
    <ol class="dl-t"><li><b>24 Rustaveli Ave St</b><small>UK, Liverpool</small></li><li class="on"><b>1 Sherif Khimshiashvili St</b><small>UK, London</small></li></ol>
    <div class="dl-c"><img src="img/courier.jpg" alt=""><div><b>Aleksandr V.</b><small>Courier</small></div><div class="r"><b>Will deliver</b><small>24.04.25 12:30</small></div></div></div>`;

  /* ---------- feed ---------- */
  P.screens.feed = {
    render: () => `${nav('Your feed', 'Find your style', `<button type="button" data-go="wish" aria-label="Wish list">${ic('heart')}</button>`, 'data-tab="home"')}<div class="scroll">
      <h2 class="h disp">Your stylists</h2>
      <div class="stylists">${Object.entries(STYLISTS).map(([k, st]) => `<button type="button" data-act="openStylist" data-arg="${k}"><img src="${st.img}" alt=""><b>${st.name.replace(' ', '<br>')}</b><em>VIEW PROFILE</em></button>`).join('')}</div>
      <h2 class="h disp">Inspiration feed</h2>
      <div class="ifeed"><div class="col">${[['f1', 'img/insp-1.jpg', 'tall'], ['f3', 'img/c-4.jpg', '']].map(([k, img, c]) => `<div class="icc ${c}"><button type="button" class="ci" data-go="feedLook"><img src="${img}" alt=""></button>${heart(k, 'heart top')}<button type="button" class="seeit" data-go="capsule">See the items</button></div>`).join('')}</div>
        <div class="col">${[['f2', 'img/insp-2.jpg'], ['f4', 'img/insp-3.jpg'], ['f5', 'img/c-3.jpg']].map(([k, img]) => `<div class="icc"><button type="button" class="ci" data-go="feedLook"><img src="${img}" alt=""></button>${heart(k, 'heart top')}<button type="button" class="seeit" data-go="capsule">See the items</button></div>`).join('')}</div></div>
    </div>${tabbar('feed')}`,
  };

  P.screens.capsule = {
    render: (s) => `${nav('Your feed', 'Find your style', `<button type="button" data-act="like" data-arg="capsule" aria-pressed="${!!s.liked.capsule}" class="hd" aria-label="Save">${ic('heart')}</button>`)}<div class="scroll">
      <p class="season">Winter 2026</p>
      <div class="car" data-car>${['img/winter.jpg', 'img/insp-1.jpg', 'img/c-5.jpg', 'img/insp-3.jpg'].map((src, i) => `<div><button type="button" class="ci" data-go="feedLook"><img src="${src}" alt=""></button>${i === 0 ? heart('cap-winter', 'heart top') : ''}</div>`).join('')}</div>
      <div class="dots">${[0, 1, 2, 3].map((i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
      <div class="ttl"><h1>Casual Winter Capsule<br>by Sophie Bennet</h1><b>$130.8</b></div>
      <div class="part">Part of Winter 2026 Capsule</div>
      <div class="sep">Buy Items Separately</div>
      <div class="hs pieces">${[['hoodie', 'Grey Oversized Hoodie', 48, 'img/b-hoodie.jpg'], ['sneak', 'White Leather Sneakers', 82.8, 'img/b-sneakers.jpg'], ['jeans', 'Wide-Leg Jeans', 64.9, 'img/j-1.jpg']].map(([k, n, p, img]) => `<div class="piece"><button type="button" class="ci" data-act="openItem" data-arg="jeans"><img src="${img}" alt=""></button>${heart('pc-' + k, 'heart top')}<small>${n}</small><b>${money(p)}</b></div>`).join('')}</div>
    </div><div class="cta"><button type="button" class="btn" data-act="openItem" data-arg="jeans">Shop this capsule</button></div>`,
  };

  P.screens.feedLook = {
    light: true,
    render: (s) => `<div class="feed ${s.playing ? 'playing' : ''}">
      <img class="bg" src="img/look.jpg" alt="Model walking in a beige blazer, white tee and jeans"><div class="shade"></div><h1 class="lt">Look #0547</h1>
      <button type="button" class="tap" data-act="play" aria-label="${s.playing ? 'Pause' : 'Play'}"></button>
      <span class="play" aria-hidden="true">${playIcon}</span>
      <button type="button" class="lback" data-back aria-label="Back">${ic('back')}</button>
      <button type="button" class="save" data-act="saveLook" aria-pressed="${s.saved}">Save the look ${ic('heart', 'sm')}</button>
      <div class="items">${[0, 1, 2, 3, 4].map((i) => `<button type="button" data-act="openItem" data-arg="jeans" aria-label="Item ${i + 1}" style="background-position:${i * 25}% 50%"></button>`).join('')}</div>
      ${tabbar('feed', true)}</div>`,
  };

  P.sheets.item = (s) => {
    const it = ITEMS[s.item];
    return `<div class="pi-s">${x}<h3 class="disp">${it.name}</h3><div class="pr"><b>${money(it.price)}</b>${heart('it-' + s.item, 'hd')}</div>
    <div class="thumbs">${[1, 2, 3, 4, 5].map((i) => `<img src="img/j-${i}.jpg" alt="">`).join('')}</div>
    <div class="szs">${SIZES.map((z) => `<button type="button" data-act="size" data-arg="${z}" aria-pressed="${s.size === z}">${z}</button>`).join('')}</div>
    <button type="button" class="btn" data-act="addItem" data-arg="${s.item}">Add to cart</button></div>`;
  };
  P.sheets.collections = (s) => `<div class="cols"><div class="cl-h"><img src="img/eva.jpg" alt=""><div><b>Saved</b><small>Private</small></div><button type="button" class="hd" data-act="saveLook" aria-pressed="${s.saved}" aria-label="Unsave">${ic('heart')}</button></div>
    <h3 class="disp">Collections</h3>
    <ul>${COLLECTIONS.concat(s.extraCol ? [[s.extraCol, 'img/col-new.jpg']] : []).map(([n, img]) => `<li><img src="${img}" alt=""><div><b>${n}</b><small>Private</small></div><button type="button" class="fold" data-act="toFolder" data-arg="${n}" aria-pressed="${s.folder === n}" aria-label="Save to ${n}">${ic(s.folder === n ? 'folderOk' : 'folder')}</button></li>`).join('')}</ul>
    <button type="button" class="btn" data-act="newCollection">Create new collection</button></div>`;
  P.sheets.newCol = (s) => `<div class="ncol">${x}<h3 class="disp">Create new collection</h3><img src="img/col-new.jpg" alt="">
    <label>Collection Name<input class="nc-in" value="${s.newName}" aria-label="Collection name"></label>
    <button type="button" class="addp" data-act="soon" data-arg="Shared collections">${ic('people')}<div><b>Add people to collection</b><small>Save to a collection together</small></div></button>
    <button type="button" class="btn" data-act="saveCollection" ${s.newName.trim() ? '' : 'disabled'}>Save</button></div>`;

  /* ---------- cart + checkout ---------- */
  const cartRow = (c, i) => {
    const it = ITEMS[c.id];
    return `<div class="crow ${S().swiped === i ? 'open' : ''}" data-i="${i}">
      <div class="cr-acts"><button type="button" data-act="cartWish" data-arg="${i}" aria-label="Move to wish list">${ic('heart')}</button><button type="button" data-act="cartRemove" data-arg="${i}" aria-label="Remove">${ic('trash')}</button></div>
      <div class="cr-s"><img src="${it.img}" alt=""><div><b>${it.name}</b><small>${it.by}</small><em>${money(it.price)}</em><span class="meta">Size: ${it.size}<br>Color: ${it.color}</span>
        <div class="qty"><button type="button" data-act="qty" data-arg="${i}:-1" aria-label="Less">${ic('minus', 'sm')}</button><span>${c.qty}</span><button type="button" data-act="qty" data-arg="${i}:1" aria-label="More">${ic('plus', 'sm')}</button></div></div></div></div>`;
  };
  P.screens.cart = {
    render: (s) => s.cart.length
      ? `${nav('Cart', 'Your cart', `<button type="button" data-sheet="shipping" aria-label="Delivery information">${ic('info')}</button>`, 'data-tab="home"')}<div class="scroll">
        <div class="clist">${s.cart.map(cartRow).join('')}</div>
        <div class="osum"><h3 class="disp">Order summary</h3><div><span>Subtotal</span><span>${money(subtotal())}</span></div><div><span>Discount (-20%)</span><span class="red">-${money(discount())}</span></div><div><span>Delivery Fee</span><span>${money(fee())}</span></div>
          <div class="tot"><span>Total</span><span>${money(total())}</span></div>
          <div class="code"><label>${ic('tag', 'sm')}<input placeholder="Add promo code" aria-label="Promo code"></label><button type="button" data-act="soon" data-arg="Promo codes">Apply</button></div>
          <div class="code"><label>${ic('gift', 'sm')}<input placeholder="Add gift cart" aria-label="Gift card"></label><button type="button" data-act="soon" data-arg="Gift cards">Apply</button></div></div>
        </div><div class="cta"><button type="button" class="btn" data-go="checkout">Go to checkout</button></div>${tabbar('cart')}`
      : `${nav('Cart', 'Your cart', '<span></span>', 'data-tab="home"')}<div class="empty">${emptyArt('cart')}<b>YOUR CART IS EMPTY.</b><p>And that means it's time to start shopping!</p></div>
        <div class="cta"><button type="button" class="btn" data-tab="home">Shop by capsules</button><button type="button" class="btn out" data-act="openSearch" data-arg="Items">Shop by items</button></div>${tabbar('cart')}`,
  };
  P.sheets.shipping = () => `<div class="info">${x}<h3 class="disp">Delivery information</h3>
    <h4>Processing Time:</h4><p>Orders are processed within 24–48 hours. Once your capsule ships, you'll receive a tracking link via email and in your profile.</p>
    <h4>Returns:</h4><p>You can return or exchange any unworn items within 14 days of delivery. We cover return shipping for all capsule subscribers.</p>
    <h4>Need help?</h4><p>Contact our support team at <a>support@styledrop.com</a></p></div>`;

  P.screens.checkout = {
    render: (s) => `${nav('Check out', 'Complete your order')}<div class="scroll">
      <div class="colist">${s.cart.map((c) => { const it = ITEMS[c.id]; return `<div class="coi"><div><b>${it.name}</b><small>Special Design</small><span>${money(it.price * c.qty)} <i>In stock</i></span></div><img src="${it.img}" alt=""></div>`; }).join('')}</div>
      <h4 class="ch">Shipping address</h4>
      ${s.addresses.map((a, i) => `<button type="button" class="addr" data-act="setAddress" data-arg="${i}"><span>${a}</span><i class="radio" aria-checked="${s.address === i}"></i></button>`).join('')}
      <button type="button" class="lnk" data-sheet="newAddress">Change</button>
      <h4 class="ch">Notes</h4><textarea class="notes" placeholder="Include comments or requests about your order..." aria-label="Notes"></textarea>
      <div class="payh"><h3 class="disp">Payment</h3><button type="button" data-sheet="newCard">${ic('plus', 'sm')}New Card</button></div>
      <div class="cards" data-cards>${s.cards.map((c, i) => `<div class="vcard ${c.tone}" data-i="${i}"><b>VISA</b><span class="n">••••&nbsp;&nbsp;&nbsp;••••&nbsp;&nbsp;&nbsp;••••&nbsp;&nbsp;&nbsp;&nbsp;${c.num}</span><div><small>Card Holder</small><span>${c.name}</span></div><div class="r"><small>Expires</small><span>${c.exp}</span></div></div>`).join('')}</div>
      <div class="cdots">${s.cards.map((c, i) => `<i class="${i === s.card ? 'on' : ''}"></i>`).join('')}</div>
    </div><div class="cta"><button type="button" class="btn" data-act="submitOrder">Submit</button></div>`,
  };
  P.sheets.newCard = () => `<div class="form">${x}<h3 class="disp">Add new card</h3>
    <label>Name on card<input class="f-name" value="Aycan Doganlar"></label><label>Card Number<input class="f-num" value="1234  4567  7890  1234" inputmode="numeric"></label>
    <div class="two-i"><label>Date<input value="02/24"></label><label>CVV<input value="•••"></label></div>
    <button type="button" class="btn" data-act="addCard">Add card</button></div>`;
  P.sheets.newAddress = () => `<div class="form">${x}<h3 class="disp">Add new address</h3>
    <label>Address (House No. Building Street Area)<input class="f-addr" value="77 Rothschild Blvd"></label><label>City<input class="f-city" value="Tel Aviv"></label>
    <div class="two-i"><label>Entrance<input value="B"></label><label>Apartment<input value="12"></label></div>
    <button type="button" class="btn" data-act="addAddress">Add address</button></div>`;
  P.screens.paid = {
    render: (s) => `<div class="success"><button type="button" class="x" data-act="doneOrder" aria-label="Close">${ic('x')}</button>
      <img src="img/party.png" alt=""><h1 class="disp">Payment success!</h1><p>Your payment has been successfully done.</p>
      <div class="rec"><div><span>PAYMENT DATE</span><b>APRIL 1, 2025</b></div><div><span>PAYMENT TIME</span><b>9:41 AM</b></div><div><span>PRICE</span><b>$ ${s.paid}</b></div><div><span>PAYMENT METHOD</span><b>CREDIT CARD</b></div></div>
      <div class="one"><button type="button" data-act="soon" data-arg="Order details">${ic('edit', 'sm')}ORDER DETAILS</button></div>
      <div style="flex:1"></div><div class="cta"><button type="button" class="btn" data-act="doneOrder">Continue shopping</button></div></div>`,
  };

  /* ---------- stylist + booking ---------- */
  P.screens.stylist = {
    render: (s) => {
      const st = STYLISTS[s.stylist];
      const f = !!s.following[s.stylist];
      return `${nav(st.name, 'Stylist', `<button type="button" data-act="soon" data-arg="Share" aria-label="Share">${ic('share')}</button>`)}<div class="scroll">
        <div class="sthero"><img src="${st.hero}" alt=""></div>
        <div class="stcard"><div class="strow"><h1 class="disp">${st.name}</h1><span class="tagrow">${st.tags.map((t) => `<i>${t}</i>`).join('')}</span></div>
          <div class="acts"><button type="button" class="btn ${f ? '' : 'out'}" data-act="follow">${f ? `${ic('ok', 'sm')} Followed` : '+ Follow'}</button><button type="button" class="btn" data-sheet="sessions">Book a session</button>
          ${heart('st-' + s.stylist, 'like')}</div>
          <div class="bio"><span>${st.bio}</span><small>★ ${st.rate} <span>(${st.n})</span></small></div>
          <h2 class="h disp" style="margin:16px 0 10px">Capsules by ${st.name}</h2></div>
        <div class="cgrid"><div class="cc"><img class="a" src="img/c-1.jpg" alt=""><img class="c" src="img/c-4.jpg" alt=""><img class="e" src="img/cap-work.jpg" alt=""></div><div class="cc"><img class="b" src="img/c-2.jpg" alt=""><img class="b" src="img/c-3.jpg" alt=""><img class="d" src="img/c-5.jpg" alt=""></div></div>
      </div>`;
    },
  };
  P.sheets.sessions = () => `<div class="ses">${x}<h3 class="disp">Book a session<small>Session options</small></h3>
    ${SESSIONS.map(([k, n, p, d]) => `<div class="so"><div class="so-h"><b class="disp">${n}</b><b class="disp">$${p}</b></div><p>${d}</p><button type="button" class="btn xs" data-act="pickSession" data-arg="${k}">Book now</button></div>`).join('')}</div>`;
  P.sheets.book = (s) => {
    const lead = 2; // April 2025 starts on a Tuesday
    const cells = Array.from({ length: lead }, () => '<span></span>').join('') +
      Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
        const av = AVAILABLE.includes(d);
        return `<button type="button" class="${av ? 'av' : ''} ${d === 15 && s.date !== 15 ? 'today' : ''}" ${av ? `data-act="date" data-arg="${d}"` : 'disabled'} aria-checked="${s.date === d}">${d}</button>`;
      }).join('');
    return `<div class="bk">${x}<h3 class="disp">Book now</h3>
      <p>Personal guidance from our expert stylists — tailored to your lifestyle, body type, and capsule goals.</p>
      <h4>What's Included:</h4><ul><li>45-minute live consultation via video or chat</li><li>Digital moodboard &amp; outfit inspiration PDF</li><li>Access to stylist support for 7 days after your session</li></ul>
      <div class="mon"><button type="button" data-act="soon" data-arg="Other months" aria-label="Previous month">${ic('left')}</button>April 2025<button type="button" data-act="soon" data-arg="Other months" aria-label="Next month">${ic('right')}</button></div>
      <div class="cal">${['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((d) => `<small>${d}</small>`).join('')}${cells}</div>
      <div class="slots">${Object.entries(TIMES).map(([g, ts]) => `<h5>${g}</h5><div>${ts.map((t) => `<button type="button" data-act="time" data-arg="${t}" aria-checked="${s.time === t}">${t}</button>`).join('')}</div>`).join('')}</div>
      <div style="height:14px"></div><button type="button" class="btn" data-act="toConfirm">Book</button></div>`;
  };
  const sesPrice = () => (SESSIONS.find((r) => r[0] === S().session)[2] + 0.55).toFixed(2);
  const recBox = (s, cls = 'rec') => `<div class="${cls}"><div><span>DATE</span><b>APRIL ${s.date}, 2025</b></div><div><span>TIME</span><b>${s.time}</b></div><div><span>PRICE</span><b>$${sesPrice()}</b></div><div><span>STYLIST</span><b>${STYLISTS[s.stylist].name.toUpperCase()}</b></div></div>`;
  P.sheets.confirm = (s) => `<div class="cf">${x}<h3 class="disp">Confirmation</h3><p class="lead">Please review and make sure all the information is accurate</p>
    <div class="cfbox"><div class="cf-s"><img src="img/c-1.jpg" alt=""><div><small>First Session</small><b class="disp">${STYLISTS[s.stylist].name}</b><small>Apr ${s.date} · ${s.time}</small></div></div>${recBox(s, 'rec flat')}
    <div class="one"><button type="button" data-act="editSession">${ic('edit', 'sm')}EDIT SESSION</button></div></div>
    <h4>Cancellation Policy</h4><p class="pol">Please avoid cancelling within 72 hours of your appointment time to help us manage our schedule and offer the best availability to all clients.</p>
    <h4>Notes</h4><textarea class="notes" placeholder="Include comments or requests about your booking..." aria-label="Notes"></textarea>
    <button type="button" class="btn" data-act="confirmBooking">Confirm</button></div>`;
  P.screens.booked = {
    render: (s) => `<div class="success"><button type="button" class="x" data-act="doneBooking" aria-label="Close">${ic('x')}</button>
      <img src="img/party.png" alt=""><h1 class="disp">You did it!</h1><p>You booked a session with ${STYLISTS[s.stylist].name}</p>
      ${recBox(s)}
      <div class="two"><button type="button" data-act="addCal">${ic('cal', 'sm')}ADD TO CALENDAR</button><button type="button" data-act="editSession">${ic('edit', 'sm')}EDIT SESSION</button></div>
      <div style="flex:1"></div><div class="cta"><button type="button" class="btn" data-act="doneBooking">Continue shopping</button></div></div>`,
  };

  /* ---------- wish list ---------- */
  const LOVED = [['cap-chick', 'Work Chick Capsule', 'img/wl-1.jpg'], ['cap-classic', 'Work Classic Capsule', 'img/wl-2.jpg']];
  const PIECES = [['pc-jacket', 'Leather Jacket', 'img/pc-jacket.jpg'], ['pc-cardigan', 'Wool Cardigan', 'img/pc-cardigan.jpg'], ['pc-sandals', 'Leather Sandals', 'img/pc-sandals.jpg'], ['pc-blazer', 'Brown Blazer', 'img/blazer.jpg']];
  P.screens.wish = {
    render: (s) => {
      if (!Object.values(s.liked).some(Boolean)) return `${nav('Wish list', 'Your wishlist')}<div class="empty">${emptyArt('heart')}<b>YOUR WISHLIST IS EMPTY.</b><p>And that means it's time to start shopping!</p></div>
        <div class="cta"><button type="button" class="btn" data-tab="home">Shop by capsules</button><button type="button" class="btn out" data-act="openSearch" data-arg="Items">Shop by items</button></div>${tabbar('')}`;
      return `${nav('Wish list')}<div class="scroll">
        <h2 class="h disp">Your boards</h2>
        <div class="boards"><button type="button" data-go="moodboard"><img src="img/board-1.jpg" alt=""><b>My moodboard</b><small>4 items</small></button><button type="button" data-go="moodboard"><img src="img/board-2.jpg" alt=""><b>Travel</b><small>6 items</small></button></div>
        <div class="pad"><button type="button" class="btn sm2" data-go="moodboard">See all</button></div>
        <h2 class="h disp">Capsules you loved</h2>
        <div class="car loved" data-car>${LOVED.map(([k, n, img]) => `<div><div class="lv"><div class="lv-h"><div><b>${n}</b><small>by Ava Sterling</small></div><span>$219.9 ${heart(k, 'hd')}</span></div><img src="${img}" alt=""><button type="button" class="btn xs" data-act="openStylist" data-arg="ava">See the capsule</button></div></div>`).join('')}</div>
        <div class="dots dark">${LOVED.map((r, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
        <h2 class="h disp">Pieces you saved</h2>
        <div class="saved">${PIECES.map(([k, n, img]) => `<div><button type="button" class="ci" data-go="product"><img src="${img}" alt=""></button>${heart(k, 'heart top')}<b>${n}</b><small>Joshua Sanders</small></div>`).join('')}</div>
      </div>${tabbar('')}`;
    },
  };
  P.screens.moodboard = {
    render: () => `${nav('My moodboard', 'Your folder')}<div class="scroll"><div class="mood">${['c-1', 'insp-2', 'c-5', 'insp-3', 'winter', 'cap-work'].map((k, i) => `<div><button type="button" class="ci" data-go="product"><img src="img/${k}.jpg" alt=""></button>${heart('mb-' + i, 'heart top')}</div>`).join('')}</div></div>${tabbar('')}`,
  };
  P.screens.product = {
    render: (s) => `${nav('Brown blazer', '', `<button type="button" data-act="soon" data-arg="Share" aria-label="Share">${ic('share')}</button>`)}<div class="scroll prod">
      <h2 class="disp pt">Dark brown wool blazer</h2>
      <div class="car" data-car>${['img/blazer.jpg', 'img/insp-coat1.jpg', 'img/insp-coat2.jpg', 'img/c-1.jpg'].map((src) => `<div><img src="${src}" alt=""></div>`).join('')}</div>
      <div class="dots dark">${[0, 1, 2, 3].map((i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
      <div class="pp"><b>Dark Brown Wool Blazer</b><b>$199.90</b></div>
      <p class="pdesc">A classic wool blazer in a rich dark brown shade, tailored for a clean, structured silhouette with a soft, fluid drape. Effortlessly elevates both formal and casual looks.</p>
      <h4 class="ch">Choose your size</h4><div class="szs sm">${['SMALL', 'MEDIUM', 'LARGE', 'X-LARGE'].map((z) => `<button type="button" data-act="size" data-arg="${z}" aria-pressed="${s.size === z}">${z}</button>`).join('')}</div>
      <h4 class="ch">Details</h4><ul class="det"><li>100% premium wool</li><li>Notched lapels</li><li>Single-breasted fit</li><li>Fully lined interior</li><li>Two front flap pockets</li><li>Suitable for work, evenings and smart casual</li></ul>
      <h4 class="ch">You also may like this</h4>
      <div class="hs pieces">${['bracelet', 'pendant'].map((k) => { const it = ITEMS[k]; return `<div class="piece mini"><img src="${it.img}" alt="">${heart('pr-' + k, 'heart top')}<small>${it.name}</small><em>Minimal Gold</em><b>${money(it.price)}</b><button type="button" class="btn xs" data-act="addItem" data-arg="${k}">Add</button></div>`; }).join('')}</div>
    </div><div class="cta"><button type="button" class="btn" data-act="addItem" data-arg="blazer">Add to cart</button></div>`,
  };

  /* ---------- closet ---------- */
  P.screens.closet = {
    render: (s) => {
      if (!s.closetFull) return `${nav('Your closet', 'Your closet', '<span></span>', 'data-tab="home"')}<div class="empty">${emptyArt('hanger')}<b>YOUR CLOSET IS EMPTY.</b><p>And that means it's time to start shopping!</p></div>
        <div class="cta"><button type="button" class="btn" data-tab="home">Shop by capsules</button><button type="button" class="btn out" data-act="openSearch" data-arg="Items">Shop by items</button></div>${tabbar('closet')}`;
      const office = [['Minimal White Shirt', 'img/off-1.jpg', 'own'], ['Minimal Cream Blazer', 'img/off-2.jpg', 'own'], ['Minimal Black Trousers', 'img/off-3.jpg', 'own'], ['Minimal Gold Earrings', 'img/miss-1.jpg', 'goldset'], ['Minimal Cream Bag', 'img/miss-2.jpg', 'bag'], ['Black Leather Loafers', 'img/miss-3.jpg', 'loafers']];
      const missing = Object.values(s.missing).filter(Boolean).length;
      return `${nav('Your closet', 'Your closet', '<span></span>', 'data-tab="home"')}<div class="scroll">
        <h2 class="h disp">You own</h2>
        <div class="hs own">${OWN.map(([n, img]) => `<div><img src="${img}" alt=""><small>${n}</small></div>`).join('')}</div>
        <div class="pad"><button type="button" class="btn sm2" data-go="closetAll">See all</button></div>
        <h2 class="h disp">Your folders</h2>
        <div class="boards"><button type="button" data-go="moodboard"><img src="img/fold-1.jpg" alt=""><b>Casual mood</b><small>4 items</small></button><button type="button" data-go="moodboard"><img src="img/fold-2.jpg" alt=""><b>Work/Office</b><small>18 items</small></button></div>
        <div class="pad"><button type="button" class="btn sm2" data-act="soon" data-arg="New folder">Create new</button></div>
        <h2 class="h disp">Office look</h2>
        <div class="office">${office.map(([n, img, k]) => { const has = k === 'own' || !s.missing[k]; return `<div class="${has ? 'has' : 'miss'}"><span class="oim"><img src="${img}" alt=""><i class="ck">${has ? ic('ok', 'sm') : ''}</i></span><small>${n}</small><em>${k === 'own' ? 'In your closet' : s.missing[k] ? money(ITEMS[k].price) : 'In your cart'}</em></div>`; }).join('')}</div>
        <div class="pad">${missing ? `<button type="button" class="btn sm2" data-sheet="missing">Add ${missing} missing item${missing > 1 ? 's' : ''}</button>` : '<p class="allset">Office look complete ✓</p>'}</div>
        <h2 class="h disp">Mix &amp; match</h2>
        <div class="mix">${[['Casual Basic', 'img/mix-1.jpg'], ['Resort Chic', 'img/mix-2.jpg']].map(([n, img]) => `<button type="button" data-go="capsule"><img src="${img}" alt=""><b>${n}</b><small>3 of 5 items in your closet</small></button>`).join('')}</div>
      </div>${tabbar('closet')}`;
    },
  };
  P.sheets.missing = (s) => {
    const ks = Object.keys(s.missing).filter((k) => s.missing[k]);
    const sum = ks.reduce((n, k) => n + ITEMS[k].price, 0);
    return `<div class="miss-s"><h3 class="disp">You have ${ks.length} missing items</h3><p class="lead">Office look Capsule 2024</p>
      <div class="mrow">${ks.map((k) => `<div><span class="oim"><img src="${ITEMS[k].img}" alt=""><i class="ck on">${ic('ok', 'sm')}</i></span><small>${ITEMS[k].name}</small><b>${money(ITEMS[k].price)}</b></div>`).join('')}</div>
      <div class="mt"><span>TOTAL</span><b>${money(sum)}</b></div><button type="button" class="btn" data-act="addMissing">Add to cart</button></div>`;
  };
  P.screens.closetAll = {
    render: (s) => {
      const map = { Shoes: ['a-11', 'a-12', 'o-2'], Tops: ['o-1', 'o-4', 'o-3', 'a-8', 'a-10'], Bottoms: ['a-3', 'a-4', 'a-7'], Accessories: ['a-2'] };
      const list = OWN_ALL.filter(([, k]) => s.sort === 'All' || map[s.sort].includes(k));
      return `${nav('Your closet', 'Your closet')}<div class="scroll">
        <label class="s2">${ic('search', 'sm')}<input placeholder="Search" aria-label="Search your closet"></label>
        <div class="ownh"><h2 class="disp">You own</h2><button type="button" class="sortb" data-sheet="sort">${ic('filter', 'sm')}${s.sort === 'All' ? 'Sort by' : s.sort}${ic('down', 'sm')}</button></div>
        <div class="ogrid">${list.map(([n, k]) => `<div><img src="img/${k}.jpg" alt=""><small>${n}</small></div>`).join('')}</div>
      </div>`;
    },
  };
  P.sheets.sort = (s) => `<div class="sort-s">${x}<h3>Sort by</h3>${SORTS.map((o) => `<button type="button" data-act="sortBy" data-arg="${o}"><span>${o.toUpperCase()}</span><i class="cb" aria-checked="${s.sort === o}">${s.sort === o ? ic('ok', 'sm') : ''}</i></button>`).join('')}</div>`;

  /* ---------- actions ---------- */
  const A = P.actions;
  A.soon = (w) => P.toast(`${w} isn't part of this prototype`);
  A.like = (k) => {
    const on = !S().liked[k];
    S().liked[k] = on;
    P.set();
    P.toast(on ? 'Product added to your wishlist' : 'Removed from your wishlist', { label: 'Undo', run: () => { S().liked[k] = !on; P.set(); } });
  };
  A.occasion = (t) => P.set({ occasion: t });
  A.quizStart = () => { P.set({ qi: 0, quiz: {} }); P.go('quiz'); };
  A.skipQuiz = () => P.reset('home');
  A.answer = (k) => { S().quiz[S().qi] = k; P.set(); };
  A.quizSkipStep = () => A.quizNext(true);
  A.unit = (u) => P.set({ unit: u });
  A.google = () => { P.toast('Signed in with Google'); P.go('profileSetup'); };
  A.appleOk = () => { P.closeSheet(); P.go('profileSetup'); };
  A.quizNext = () => { if (S().qi < QUIZ.length - 1) P.set({ qi: S().qi + 1 }); else { P.reset('home'); P.toast('Your capsules are ready'); } };
  A.quizBack = () => { if (S().qi > 0) P.set({ qi: S().qi - 1 }); else P.back(); };

  const focusSearch = () => setTimeout(() => {
    const el = document.querySelector('.view.on .sq') || document.querySelector('.sq');
    if (el && S().searching) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
  }, 60);
  A.openSearch = (tab) => { P.set({ q: '', searching: !tab, searchTab: tab || 'Stylist' }); P.reset('search'); focusSearch(); };
  A.searchFor = (w) => P.set({ q: w, searching: false, searchTab: w.toLowerCase().startsWith('sho') ? 'Items' : S().searchTab });
  A.searchTab = (t) => P.set({ searchTab: t });
  A.kbDone = () => P.set({ searching: false });
  A.follow = (k = S().stylist) => {
    S().following[k] = !S().following[k];
    P.set();
    if (S().following[k]) P.toast(`Now following ${STYLISTS[k].name}`, { label: 'Undo', run: () => { S().following[k] = false; P.set(); } });
  };
  A.openStylist = (k) => { P.set({ stylist: k }); P.go('stylist'); };
  A.notif = () => P.set({ notif: !S().notif });

  A.play = () => P.set({ playing: !S().playing });
  A.saveLook = () => {
    if (S().saved) { P.set({ saved: false, folder: null }); P.closeSheet(); return; }
    P.set({ saved: true });
    P.toast('5 products saved in your wish list', { label: 'Collections', run: () => P.sheet('collections') });
  };
  A.toFolder = (n) => {
    P.set({ folder: n, saved: true });
    setTimeout(() => { P.closeSheet(); P.toast(`Saved to ${n} folder`, { label: 'Undo', run: () => P.set({ folder: null }) }); }, 450);
  };
  A.newCollection = () => { P.set({ newName: '' }); P.sheet('newCol'); setTimeout(() => document.querySelector('.nc-in')?.focus(), 350); };
  A.saveCollection = () => { const n = S().newName.trim(); P.set({ extraCol: n }); P.sheet('collections'); setTimeout(() => A.toFolder(n), 300); };
  A.openItem = (k) => { P.set({ item: k, size: 'X-SMALL' }); P.sheet('item'); };
  A.size = (z) => P.set({ size: z });
  A.addItem = (k) => {
    const c = S().cart.find((r) => r.id === k);
    if (c) c.qty += 1; else S().cart.push({ id: k, qty: 1 });
    P.closeSheet();
    P.set();
    P.toast(`${ITEMS[k].name} added to cart`, { label: 'View cart', run: () => P.reset('cart') });
  };

  A.qty = (arg) => {
    const [i, d] = arg.split(':').map(Number);
    const c = S().cart[i];
    c.qty += d;
    if (c.qty < 1) { c.qty = 1; A.cartRemove(i); return; }
    P.set();
  };
  A.cartRemove = (i) => {
    const row = S().cart.splice(+i, 1)[0];
    P.set({ swiped: null });
    P.toast(`${ITEMS[row.id].name} removed`, { label: 'Undo', run: () => { S().cart.splice(+i, 0, row); P.set(); } });
  };
  A.cartWish = (i) => { const row = S().cart.splice(+i, 1)[0]; S().liked['it-' + row.id] = true; P.set({ swiped: null }); P.toast('Moved to your wish list'); };
  A.setAddress = (i) => P.set({ address: +i });
  const scrollCards = () => { const el = document.querySelector('.view.on [data-cards]'); if (el) el.scrollTo({ left: S().card * (el.firstElementChild.offsetWidth + 12), behavior: 'smooth' }); };
  A.addCard = () => {
    const name = document.querySelector('.f-name')?.value || 'Aycan Doganlar';
    const num = (document.querySelector('.f-num')?.value || '1234').replace(/\D/g, '').slice(-4);
    S().cards.splice(S().card + 1, 0, { num, name, exp: '02/24', tone: 'dark' });
    P.closeSheet();
    P.set({ card: S().card + 1 });
    setTimeout(scrollCards, 80);
    P.toast('Card added');
  };
  A.addAddress = () => {
    const a = document.querySelector('.f-addr')?.value || '77 Rothschild Blvd';
    const c = document.querySelector('.f-city')?.value || 'Tel Aviv';
    S().addresses.push(`${a},<br>${c}`);
    P.closeSheet();
    P.set({ address: S().addresses.length - 1 });
  };
  A.submitOrder = () => {
    const btn = document.querySelector('.view.on .cta .btn');
    if (btn) { btn.textContent = 'Processing…'; btn.disabled = true; }
    setTimeout(() => { P.set({ paid: total().toFixed(2).replace('.', ',') }); P.go('paid', { modal: true }); }, 900);
  };
  A.doneOrder = () => { S().cart = []; P.reset('home'); };

  A.pickSession = (k) => { P.set({ session: k }); P.sheet('book'); };
  A.date = (d) => P.set({ date: +d });
  A.time = (t) => P.set({ time: t });
  A.toConfirm = () => P.sheet('confirm');
  A.editSession = () => { if (S().booked) { P.set({ booked: false }); P.back(); } setTimeout(() => P.sheet('book'), 300); };
  A.confirmBooking = () => { P.closeSheet(); P.set({ booked: true }); setTimeout(() => P.go('booked', { modal: true }), 250); };
  A.addCal = () => P.toast('Added to your calendar');
  A.doneBooking = () => P.reset('home');

  A.addMissing = () => {
    const ks = Object.keys(S().missing).filter((k) => S().missing[k]);
    ks.forEach((k) => { S().cart.push({ id: k, qty: 1 }); S().missing[k] = false; });
    P.closeSheet();
    P.set();
    P.toast(`${ks.length} items added to cart`, { label: 'View cart', run: () => P.reset('cart') });
  };
  A.sortBy = (o) => { P.set({ sort: o }); setTimeout(P.closeSheet, 250); };

  /* ---------- live inputs + gestures ---------- */
  document.addEventListener('input', (e) => {
    if (e.target.matches('.sq')) { S().q = e.target.value; P.set(); focusSearch(); }
    if (e.target.matches('.nc-in')) { S().newName = e.target.value; const b = document.querySelector('[data-act="saveCollection"]'); if (b) b.disabled = !e.target.value.trim(); }
  });
  document.addEventListener('focusin', (e) => { if (e.target.matches('.sq') && !S().searching) { S().searching = true; P.set(); focusSearch(); } });

  // Carousel dots follow the scroll position.
  document.addEventListener('scroll', (e) => {
    const car = e.target.closest?.('[data-car]');
    if (car) {
      const i = Math.round(car.scrollLeft / car.clientWidth);
      car.nextElementSibling?.querySelectorAll('i').forEach((d, j) => d.classList.toggle('on', j === i));
    }
    const cards = e.target.closest?.('[data-cards]');
    if (cards) {
      const i = Math.round(cards.scrollLeft / (cards.firstElementChild.offsetWidth + 12));
      S().card = i;
      cards.nextElementSibling?.querySelectorAll('i').forEach((d, j) => d.classList.toggle('on', j === i));
    }
  }, true);

  // Swipe a cart row left to reveal wish list + delete.
  let sw = null;
  document.addEventListener('pointerdown', (e) => {
    const row = e.target.closest('.crow');
    if (!row || e.target.closest('.cr-acts, .qty')) return;
    sw = { row, x: e.clientX, y: e.clientY, dx: 0, open: row.classList.contains('open') };
  });
  document.addEventListener('pointermove', (e) => {
    if (!sw) return;
    const k = sw.row.getBoundingClientRect().width / sw.row.offsetWidth || 1;
    sw.dx = (e.clientX - sw.x) / k;
    if (Math.abs(sw.dx) < 6 || Math.abs(e.clientY - sw.y) > 30) return;
    const base = sw.open ? -112 : 0;
    const el = sw.row.querySelector('.cr-s');
    el.style.transition = 'none';
    el.style.transform = `translateX(${Math.max(-130, Math.min(0, base + sw.dx))}px)`;
  });
  document.addEventListener('pointerup', () => {
    if (!sw) return;
    const el = sw.row.querySelector('.cr-s');
    el.style.transition = ''; el.style.transform = '';
    if (Math.abs(sw.dx) > 6) {
      const open = sw.open ? sw.dx < 40 : sw.dx < -40;
      S().swiped = open ? +sw.row.dataset.i : null;
      document.querySelectorAll('.crow').forEach((r) => r.classList.toggle('open', open && r === sw.row));
    }
    sw = null;
  });

  P.flows = [
    { id: 'quiz', label: 'Sign up and style quiz', desc: 'Splash carousel, sign up with Apple or email, your sizes, then four style picks', start: () => P.reset('splash') },
    { id: 'tour', label: 'Home and search', desc: 'Recommended capsules by occasion, search stylists and items, your profile', start: () => P.reset('home') },
    { id: 'feed', label: 'Feed to collection', desc: 'Open a look, save it to a collection, pick a size and add to cart', start: () => P.reset('feed') },
    { id: 'checkout', label: 'Cart and checkout', desc: 'Change quantities, swipe a row, add a card or address, pay', start: () => P.reset('cart') },
    { id: 'stylist', label: 'Book a stylist', desc: 'Follow Ava Sterling, choose a session, a date and a time, confirm', start: () => { P.reset('home'); P.set({ stylist: 'ava' }); P.go('stylist'); } },
    { id: 'closet', label: 'Wish list and closet', desc: 'Boards, saved pieces, your closet and the missing items of a look', start: () => P.reset('closet') },
  ];
  // Splash carousel: the four Figma photos cross-fade like the onboarding spec says.
  setInterval(() => {
    const imgs = [...document.querySelectorAll('[data-splash] img')];
    if (!imgs.length) return;
    const i = imgs.findIndex((x) => x.classList.contains('on'));
    imgs[i].classList.remove('on'); imgs[(i + 1) % imgs.length].classList.add('on');
  }, 2600);
  P.boot();
}
