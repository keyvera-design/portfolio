/* LOQAL prototype: screens, sheets and actions. Content follows the Figma case study (node 2:239). */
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
    star: '<path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    bag: '<path d="M6 8h12l-1 12H7z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    spark: '<path d="M12 4v4M12 16v4M4 12h4M16 12h4M7 7l2 2M15 15l2 2M7 17l2-2M15 9l2-2"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    tag: '<path d="M4 12V4h8l8 8-8 8z"/><circle cx="8.5" cy="8.5" r="1.3"/>',
    gem: '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16 3-16"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  };
  const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const tick = '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const { fmt } = P;

  const PRODUCTS = {
    kettle: { name: 'Mint Calm Electric Kettle', price: 45.9, was: 109, img: 'img/t-kettle.jpg', card: 'img/p-kettle.jpg', rate: '4.8 (12)', cat: 'Home' },
    watch: { name: 'Mint Calm E-Watch', price: 220.8, was: 300, img: 'img/t-watch.jpg', card: 'img/t-watch.jpg', rate: '4.6 (31)', cat: 'Smartphones' },
    spray: { name: 'Bodyspray Mint Flavored', price: 19.9, img: 'img/t-spray.jpg', card: 'img/t-spray.jpg', rate: '4.4 (8)', cat: 'Home' },
    parfume: { name: 'Textile Parfume', price: 34.9, img: 'img/p-parfume.jpg', card: 'img/p-parfume.jpg', rate: '2.2 (2)', cat: 'Home' },
  };
  const DELIVERY = {
    standard: { label: 'Standard delivery', sub: 'Est. 1–2 days from the seller', fee: 14.9 },
    express: { label: 'Express courier', sub: 'Today, within 3 hours', fee: 24.9 },
    pickup: { label: 'Pick up in store', sub: 'HomeBrews TLV, 1.2 km away', fee: 0 },
  };
  const ADDRESSES = [
    { id: 'home', label: 'Home', line: 'Rothschild Blvd 49, Apt 4, Tel Aviv-Yafo' },
    { id: 'work', label: 'Office', line: 'Dizengoff St 120, Floor 3, Tel Aviv-Yafo' },
  ];
  const DAYS = [['Today', 'Wed 4'], ['Tomorrow', 'Thu 5'], ['Fri', '6'], ['Sun', '8']];
  const SLOTS = ['10:00–12:00', '12:00–14:00', '14:00–16:00', '16:00–18:00', '18:00–20:00', '20:00–22:00'];
  const SERVICE = 3.9;

  P.initState = () => {
    P.state = {
      cart: [
        { id: 'kettle', qty: 2, on: true },
        { id: 'watch', qty: 1, on: true },
        { id: 'spray', qty: 1, on: false },
      ],
      cat: 'All', storeTab: 'Products', chip: 'All', liked: {},
      delivery: 'standard', day: 0, slot: 4, address: 'home',
      pay: 'apple', plan: 'yearly', plus: false, plusFrom: null, payFor: 'order',
      track: 1,
    };
  };

  const S = () => P.state;
  const line = (c) => PRODUCTS[c.id].price * c.qty;
  const selected = () => S().cart.filter((c) => c.on);
  const count = () => S().cart.reduce((n, c) => n + c.qty, 0);
  const subtotal = () => selected().reduce((n, c) => n + line(c), 0);
  const fee = () => (S().plus && S().delivery !== 'pickup' ? 0 : DELIVERY[S().delivery].fee);
  const service = () => (S().plus ? SERVICE * 0.7 : SERVICE);
  const total = () => subtotal() + fee() + service();
  const planPrice = () => (S().plan === 'yearly' ? 130.8 : 14.9);
  const when = () => `${DAYS[S().day][0]}, ${SLOTS[S().slot]}`;
  const addr = () => ADDRESSES.find((a) => a.id === S().address) || { line: S().newAddress };

  const tabbar = (cur) => `<nav class="tabbar">
    ${[['home', 'Home', 'home'], ['user', 'Profile', 'profile'], ['cart', 'Cart', 'cart'], ['heart', 'Wish List', 'wish']]
      .map(([i, l, s]) => `<button type="button" ${s === 'home' || s === 'cart' ? `data-tab="${s}"` : `data-act="soon" data-arg="${l}"`} aria-current="${cur === s}">${ic(i)}${l}${s === 'cart' && count() ? `<span class="badge">${count()}</span>` : ''}</button>`).join('')}
  </nav>`;
  const topbar = () => `<header class="top"><div class="logo"><i></i>LOQAL</div><button type="button" class="addr" data-sheet="address">${addr().line.split(',')[0]}${ic('down', 'sm')}</button></header>`;
  const nav = (title, sub, right = '') => `<header class="nav"><button type="button" data-back aria-label="Back">${ic('back')}</button><h2>${title}${sub ? `<small>${sub}</small>` : ''}</h2>${right || '<span></span>'}</header>`;
  const heart = (key) => `<button type="button" class="heart" data-act="like" data-arg="${key}" aria-pressed="${!!S().liked[key]}" aria-label="Save">${ic('heart', 'sm')}</button>`;

  /* ---------- screens ---------- */
  P.screens.home = {
    render: (s) => `${topbar()}<div class="scroll">
      <div class="hello"><h1>Good morning,<br><span>Alex</span></h1><img src="img/alex.jpg" alt=""></div>
      <div style="background:#fff"><button type="button" class="search" data-act="soon" data-arg="Search">${ic('search')}<span>Search for products, sellers...</span>${ic('filter')}</button></div>
      <div class="whitecap"><div class="headline"><h3>Find everything <span>local.</span></h3><p>Support businesses near you with curated goods delivered to your door</p></div>
      ${s.plus
        ? `<button type="button" class="premium member" data-act="soon" data-arg="Membership"><div><em>LOQAL+</em><b>You're a member</b><small>$0 delivery fees on eligible orders</small></div>${ic('right')}</button>`
        : `<button type="button" class="premium" data-act="openPlus" data-arg="home"><div><em>PREMIUM</em><b>$0 delivery fees</b><small>Free for 30 days, then $14.90/month</small></div>${ic('right')}</button>`}</div>
      <div class="sec"><h4>Categories</h4></div>
      <div class="chips">${['All', 'Home', 'Beauty', 'Cars', 'Kids', 'Books'].map((c) => `<button type="button" class="chip" data-act="cat" data-arg="${c}" aria-pressed="${s.cat === c}">${c}</button>`).join('')}</div>
      <div class="sec"><h4>Featured Stores</h4><button type="button" data-go="store">View all</button></div>
      <div class="hs">
        <button type="button" class="store" data-go="store"><img src="img/store-hero.jpg" alt=""><div><b>HomeBrews TLV</b><small>Kitchen &amp; Home</small><div class="meta"><span><span class="star">★</span> 4.8</span><small>1.2 km</small></div></div></button>
        <button type="button" class="store" data-act="soon" data-arg="Cafe Levinsky"><img src="img/store-cafe.jpg" alt=""><div><b>Cafe Levinsky</b><small>Food &amp; Beverage</small><div class="meta"><span><span class="star">★</span> 4.8</span><small>0.4 km</small></div></div></button>
        <button type="button" class="store" data-act="soon" data-arg="Rothschild Books"><img src="img/store-books.jpg" alt=""><div><b>Rothschild Books</b><small>Books &amp; Stationery</small><div class="meta"><span><span class="star">★</span> 4.8</span><small>1.1 km</small></div></div></button>
      </div>
      <div class="sec"><h4>Trending Near You</h4><button type="button" data-act="soon" data-arg="Trending">View all</button></div>
      <article class="trend"><img src="img/trend-bakery.jpg" alt="">${heart('bakery')}<div class="body"><b>Artisan Bakehouse</b><span class="rate">★ 4.8</span><small>Bakery</small><div class="when"><span>⏱ 15–25 min</span><span>1.2 km</span></div></div></article>
      <article class="trend"><img src="img/trend-car.jpg" alt="">${heart('car')}<div class="body"><b>AutoPark TLV</b><span class="rate">★ 4.6</span><small>Cars and Mirrors</small><div class="when"><span>⏱ 15–25 min</span><span>1.2 km</span></div></div></article>
      ${s.plus ? '' : `<button type="button" class="getplus" data-act="openPlus" data-arg="home"><span style="display:grid"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg></span><div><b>Get LOQAL+</b><small>Free delivery on every order</small></div><span class="pill">Try free</span></button>`}
      <div class="sell"><b>Sell on LOQAL</b><p>Join thousands of local sellers and reach customers in your neighborhood.</p><button type="button" class="btn" data-act="soon" data-arg="Seller sign-up">Start Selling</button></div>
    </div>${tabbar('home')}`,
  };

  P.screens.store = {
    render: (s) => {
      const list = Object.entries(PRODUCTS).filter(([, p]) => s.chip === 'All' || p.cat === s.chip);
      const inCart = (id) => s.cart.some((c) => c.id === id);
      const body = {
        Products: `<div class="chips">${['All', 'Home', 'Smartphones', 'Laptops', 'Headphones'].map((c) => `<button type="button" class="chip mono" data-act="chip" data-arg="${c}" aria-pressed="${s.chip === c}">${c}</button>`).join('')}</div>
          <div class="grid">${list.length ? list.map(([id, p]) => `<article class="prod"><img src="${p.card}" alt="">${heart(id)}<div class="b"><b>${p.name}</b><div class="row"><span class="price">${fmt(p.price)}</span><button type="button" class="add ${inCart(id) ? 'in' : ''}" data-act="add" data-arg="${id}" aria-label="Add to cart">${ic(inCart(id) ? 'ok' : 'plus', 'sm')}</button></div><small style="font-size:11px;color:var(--mute)">★ ${p.rate}</small></div></article>`).join('') : '<p class="about" style="grid-column:1/-1">Nothing in this category yet.</p>'}</div>`,
        About: `<p class="about">HomeBrews TLV is a small Florentin studio making kitchen goods in small batches. Orders are packed by the makers and handed to a LOQAL courier the same day.</p>`,
        Reviews: [['Noa K.', '★★★★★', 'The kettle is gorgeous and arrived the same evening.'], ['Daniel R.', '★★★★☆', 'Great packaging, courier called ahead.'], ['Maya S.', '★★★★★', 'Love supporting a local maker.']].map(([n, r, t]) => `<div class="review"><b>${n}</b> <span class="star">${r}</span><p>${t}</p></div>`).join(''),
      }[s.storeTab];
      return `${nav('HomeBrews TLV', 'Store', `<button type="button" class="plain" data-act="soon" data-arg="Share" aria-label="Share">${ic('share')}</button>`)}<div class="scroll">
        <div class="hero"><img src="img/store-hero.jpg" alt=""></div>
        <div class="sname"><h1>HomeBrews TLV</h1>${ic('search')}<small>Artisan kitchen goods, locally crafted</small>
          <div class="rv"><div><b>Reviews <span>(324)</span></b><br><small>Highly recommend store</small></div><b>★4.8 <span>(1.9K)</span></b></div></div>
        <div class="stats"><div>${ic('box')}<div><small>Products available</small><b>142 items</b></div></div><div>${ic('receipt')}<div><small>Total sold</small><b>8,429 items</b></div></div><div>${ic('pin')}<div><small>Location</small><b>Tel-Aviv, Israel</b></div></div></div>
        <div class="seg">${['Products', 'About', 'Reviews'].map((t) => `<button type="button" data-act="storeTab" data-arg="${t}" aria-pressed="${s.storeTab === t}">${t}</button>`).join('')}</div>
        ${body}
      </div>${tabbar('home')}`;
    },
  };

  P.screens.cart = {
    render: (s) => {
      const all = s.cart.length && s.cart.every((c) => c.on);
      const n = selected().length;
      if (!s.cart.length) return `${topbar()}<div class="scroll"><div class="ctitle"><h1>Cart</h1></div><div class="empty">Your cart is empty.<br><br><button type="button" class="btn" data-go="store">Browse HomeBrews TLV</button></div></div>${tabbar('cart')}`;
      return `${topbar()}<div class="scroll">
        <div class="ctitle"><h1>Cart</h1><button type="button" class="selall" data-act="selAll" aria-checked="${all}">Select All${n ? ` (${n})` : ''} <span class="check">${tick}</span></button></div>
        ${s.cart.map((c, i) => { const p = PRODUCTS[c.id]; return `<div class="item">
          <button type="button" class="check" data-act="toggle" data-arg="${i}" aria-checked="${c.on}" aria-label="Select">${tick}</button>
          <img src="${p.img}" alt="">
          <div><div class="n">${p.name}</div>
            <div class="pr"><b>${fmt(p.price)}</b>${p.was ? `<s>$${p.was}</s>` : ''}<em>In Stock</em></div>
            <div class="st">DZSWYHome Store</div>
            <div class="ft"><span class="step"><button type="button" data-act="qty" data-arg="${i}:-1" aria-label="Less">−</button><span>${c.qty}</span><button type="button" data-act="qty" data-arg="${i}:1" aria-label="More">+</button></span><b>${fmt(line(c))}</b></div>
          </div></div>`; }).join('')}
        <div class="sum"><div class="h"><span>Order Summary</span><span>${fmt(subtotal())}</span></div>
          <div><span>Subtotal</span><span>${fmt(subtotal())}</span></div><div><span>Delivery</span><span>Chosen at checkout</span></div>
          <div class="tot"><span>Total</span><span>${fmt(subtotal())}</span></div></div>
      </div><div class="cta"><button type="button" class="btn" data-go="checkout" ${n ? '' : 'disabled'}>Continue</button></div>`;
    },
  };

  P.screens.checkout = {
    render: (s) => {
      const d = DELIVERY[s.delivery];
      return `${nav('Checkout')}<div class="scroll">
        <div class="thumbs">${selected().map((c) => `<img src="${PRODUCTS[c.id].img}" alt="">`).join('')}<span>${selected().reduce((n, c) => n + c.qty, 0)} items from 1 store</span></div>
        <div class="rows">
          <button type="button" class="rowbtn" data-sheet="delivery"><span class="ib">${ic('truck')}</span><div><b>Delivery options</b><small>${d.label}, ${fee() ? fmt(fee()) : 'free'}</small></div>${ic('right', 'chev')}</button>
          <button type="button" class="rowbtn" data-sheet="time"><span class="ib y">${ic('clock')}</span><div><b>Day and time</b><small>${when()}</small></div>${ic('right', 'chev')}</button>
          <button type="button" class="rowbtn" data-sheet="address"><span class="ib p">${ic('pin')}</span><div><b>Address</b><small>${addr().line}</small></div>${ic('right', 'chev')}</button>
        </div>
        ${s.plus ? `<div class="plusline">${ic('gem', 'sm')}<span><b>LOQAL+</b> applied: free delivery and 30% off the service fee</span></div>` : ''}
        <div class="sum"><div class="h"><span>Order Summary</span><span></span></div>
          <div><span>Subtotal</span><span>${fmt(subtotal())}</span></div>
          <div><span>Delivery</span><span class="${s.plus && d.fee ? 'off' : ''}">${fee() ? fmt(fee()) : (d.fee ? '<s>' + fmt(d.fee) + '</s> Free' : 'Free')}</span></div>
          <div><span>Service fee</span><span class="${s.plus ? 'off' : ''}">${fmt(service())}</span></div>
          <div class="tot"><span>Total</span><span>${fmt(total())}</span></div></div>
      </div><div class="cta"><button type="button" class="btn" data-act="pay" data-arg="order">Pay ${fmt(total())}</button></div>`;
    },
  };

  P.screens.newAddress = {
    render: () => `${nav('Add delivery address')}<div class="scroll"><form class="form" data-form="address">
      <h4>Delivery Address</h4>
      <label>First Name<input name="first" value="Alex" autocomplete="off"></label>
      <label>Last Name<input name="last" value="Torres" autocomplete="off"></label>
      <label class="full">Address<input name="street" value="49 Rotschild St" autocomplete="off"></label>
      <label>City<input name="city" value="Tel-Aviv, Israel" autocomplete="off"></label>
      <label>ZIP Code<input name="zip" value="10101" inputmode="numeric" autocomplete="off"></label>
    </form></div><div class="cta"><button type="button" class="btn" data-act="saveAddress">Save address</button></div>`,
  };

  P.screens.tracking = {
    render: (s) => {
      const steps = [['Order Confirmed', 'Just now'], ['Seller Preparing', 'Est. 2h'], ['Picked Up by Courier', `Est. ${DAYS[s.day][0]}`], ['Delivered', SLOTS[s.slot]]];
      return `<header class="nav"><span></span><h2>Order Tracking</h2><span></span></header><div class="scroll">
        <div class="done"><div class="ring"><div><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></div></div><em>ORDER PLACED</em><h1>You're all set!</h1><p>Your order has been confirmed and will be prepared by the seller shortly.</p></div>
        <div class="facts"><div><span>Order Number</span><b class="red">#LG-5684-3947</b></div><div><span>Estimated delivery</span><b>${when()}</b></div><div><span>Deliver to</span><b>${addr().line.split(',')[0]}</b></div><div><span>Total paid</span><b>${fmt(s.paid || 0)}</b></div></div>
        <div class="tl">${steps.map(([t, w], i) => `<div class="${i < s.track ? 'on' : ''}"><i></i><span><b>${t}</b><small>${w}</small></span></div>`).join('')}</div>
      </div><div class="cta"><button type="button" class="btn" data-act="finish">Continue shopping</button></div>`;
    },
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
  P.sheets.delivery = (s) => `${head('Delivery Options')}
    ${Object.entries(DELIVERY).map(([k, d]) => `<button type="button" class="opt" data-act="setDelivery" data-arg="${k}" aria-checked="${s.delivery === k}"><div><b>${d.label}</b><small>${d.sub}</small></div><span class="end">${d.fee ? (s.plus ? `<s style="color:var(--faint);font-weight:400">${fmt(d.fee)}</s> Free` : fmt(d.fee)) : 'Free'}<span class="radio"></span></span></button>`).join('')}
    ${s.plus
      ? `<div class="offer on"><b>LOQAL+ is on</b><small>Delivery fees are covered on this order.</small></div>`
      : `<div class="offer"><b>Pay $0 for delivery</b><small>Try LOQAL+ free for a month, cancel anytime</small><button type="button" data-act="openPlus" data-arg="checkout">Try free</button></div>`}
    <button type="button" class="btn" data-close style="margin-top:12px">Done</button>`;
  P.sheets.time = (s) => `${head('Day and Time')}
    <div class="days">${DAYS.map(([a, b], i) => `<button type="button" class="day" data-act="setDay" data-arg="${i}" aria-checked="${s.day === i}"><small>${a}</small><b>${b.replace(/\D/g, '')}</b></button>`).join('')}</div>
    <div class="slots">${SLOTS.map((t, i) => `<button type="button" class="slot" data-act="setSlot" data-arg="${i}" aria-checked="${s.slot === i}" ${s.day === 0 && i < 2 ? 'disabled' : ''}>${t}</button>`).join('')}</div>
    <button type="button" class="btn" data-close>Confirm ${DAYS[s.day][0].toLowerCase()}, ${SLOTS[s.slot]}</button>`;
  P.sheets.address = (s) => `${head('Address')}
    ${ADDRESSES.map((a) => `<button type="button" class="opt" data-act="setAddress" data-arg="${a.id}" aria-checked="${s.address === a.id}">${ic('pin')}<div><b>${a.label}</b><small>${a.line}</small></div><span class="end"><span class="radio"></span></span></button>`).join('')}
    ${s.newAddress ? `<button type="button" class="opt" data-act="setAddress" data-arg="new" aria-checked="${s.address === 'new'}">${ic('pin')}<div><b>New address</b><small>${s.newAddress}</small></div><span class="end"><span class="radio"></span></span></button>` : ''}
    <button type="button" class="opt" data-act="addAddress">${ic('plus')}<div><b>Add new address</b></div></button>
    <button type="button" class="btn" data-close style="margin-top:6px">Done</button>`;
  P.sheets.payment = (s) => {
    const amount = s.payFor === 'plus' ? planPrice() : total();
    return `${head('Select payment method')}
      <button type="button" class="pm" data-act="setPay" data-arg="apple" aria-checked="${s.pay === 'apple'}"><span class="logo-pay"> Pay</span><b>Apple Pay</b><span class="radio"></span></button>
      <button type="button" class="pm" data-act="setPay" data-arg="card" aria-checked="${s.pay === 'card'}"><span class="logo-mc"></span><b>Mastercard •••• 9393</b><span class="radio"></span></button>
      <button type="button" class="pm" data-act="soon" data-arg="Card entry"><span class="logo-add">+</span><b>Add new Card</b><span class="radio"></span></button>
      <button type="button" class="btn ${s.pay === 'apple' ? 'dark' : ''}" data-act="confirmPay" style="margin-top:6px">${s.pay === 'apple' ? 'Pay with  Pay' : 'Pay'} ${fmt(amount)}</button>
      ${s.payFor === 'plus' ? `<p class="fine">30 days free. ${s.plan === 'yearly' ? '$130.80/year' : '$14.90/month'} after the trial. Cancel anytime.</p>` : ''}`;
  };

  /* ---------- actions ---------- */
  const A = P.actions;
  A.soon = (what) => P.toast(`${what} isn't part of this prototype`);
  A.cat = (c) => P.set({ cat: c });
  A.chip = (c) => P.set({ chip: c });
  A.storeTab = (t) => P.set({ storeTab: t });
  A.like = (k) => { S().liked[k] = !S().liked[k]; P.set(); if (S().liked[k]) P.toast('Saved to your Wish List'); };
  A.add = (id) => {
    const c = S().cart.find((x) => x.id === id);
    if (c) { c.qty += 1; c.on = true; } else S().cart.push({ id, qty: 1, on: true });
    P.set();
    P.toast(`${PRODUCTS[id].name} added`, { label: 'View cart', run: () => P.go('cart') });
  };
  A.toggle = (i) => { S().cart[i].on = !S().cart[i].on; P.set(); };
  A.selAll = () => { const all = S().cart.every((c) => c.on); S().cart.forEach((c) => (c.on = !all)); P.set(); };
  A.qty = (arg) => {
    const [i, d] = arg.split(':').map(Number);
    const c = S().cart[i];
    c.qty += d;
    if (c.qty < 1) {
      const removed = S().cart.splice(i, 1)[0];
      P.set();
      P.toast('Item removed', { label: 'Undo', run: () => { S().cart.splice(i, 0, { ...removed, qty: 1 }); P.set(); } });
      return;
    }
    P.set();
  };
  A.setDelivery = (k) => P.set({ delivery: k });
  A.setDay = (i) => { const day = +i; P.set({ day, slot: day === 0 && S().slot < 2 ? 2 : S().slot }); };
  A.setSlot = (i) => P.set({ slot: +i });
  A.setAddress = (id) => P.set({ address: id });
  A.addAddress = () => { P.closeSheet(); P.go('newAddress'); };
  A.saveAddress = () => {
    const f = new FormData(document.querySelector('[data-form=address]'));
    P.set({ newAddress: `${f.get('street')}, ${f.get('city')}`, address: 'new' });
    P.back();
    P.toast('Address saved');
  };
  A.pay = (what) => { P.set({ payFor: what }); P.sheet('payment'); };
  A.setPay = (k) => P.set({ pay: k });
  A.confirmPay = () => {
    const forPlus = S().payFor === 'plus';
    P.closeSheet();
    const run = () => {
      if (forPlus) { P.set({ plus: true }); P.go('welcome'); return; }
      P.set({ paid: total(), track: 1 });
      P.go('tracking', { modal: true });
      clearTimeout(A._t);
      A._t = setTimeout(() => { S().track = 2; document.querySelectorAll('.tl > div')[1]?.classList.add('on'); }, 2600);
    };
    if (S().pay === 'apple') P.faceid(run); else setTimeout(run, 350);
  };
  A.finish = () => {
    S().cart = S().cart.filter((c) => !c.on);
    P.reset('home');
    P.toast('Order #LG-5684-3947 is on its way');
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

  /* ---------- flows (side panel + #hash) ---------- */
  P.flows = [
    { id: 'checkout', label: 'Previous checkout', desc: 'Cart → checkout page with three sheets → Apple Pay → tracking', start: () => { P.reset('home'); P.go('cart'); } },
    { id: 'plus', label: 'LOQAL+ subscription', desc: 'Offer next to the fee, plan choice, payment, welcome', start: () => { P.reset('home'); P.set({ plusFrom: 'home' }); P.go('plus', { modal: true }); } },
    { id: 'browse', label: 'Browse from home', desc: 'Home → store → add to cart, the full path', start: () => P.reset('home') },
  ];
  P.boot();
}
