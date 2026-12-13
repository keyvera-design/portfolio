# Clickable prototypes

Coded, clickable rebuilds of the LOQAL and StyleDrop flows, made from the Figma case studies
(file `ZIPf8xzMuMxODZWLyFsssD`: LOQAL `2:239`, StyleDrop `2:418`). Each folder is a standalone
page (`index.html` + `img/`) that is also published as a claude.ai artifact.

Published artifacts (private to the owner until shared from claude.ai):
- LOQAL (new cart + checkout): https://claude.ai/artifact/TzKWxLEnNcFsRPVADHnSQB (slug `da8e6945-797b-423c-9fbc-4bb89ec6278c`)
- LOQAL before (previous checkout, for before/after): https://claude.ai/artifact/8DWfgUiN3z2mVLecU2xTAQ (slug `3a6f2dc1-fff3-4e8c-a30b-57d6f4237d91`), folder `loqal-before/`
- StyleDrop: https://claude.ai/artifact/UQMV3tMcrdktd2N3fffEgF (slug `dde97958-8299-411a-8288-81a9d8fe91c8`)

Local preview: the `prototypes` entry in `.claude/launch.json` serves this folder at http://localhost:4400.
Shared engine lives in `shared/`; run `./sync.sh` after editing it, then republish.

They exist for three uses:
1. Show how each app really behaves (sheets, toggles, live totals, toasts), not just static screens.
2. Source for card previews on the home page (record or embed a flow).
3. Embedded, clickable demos inside the case-study pages.

Deep links: open a flow directly with `#checkout`, `#pickup`, `#plus`, `#browse` (LOQAL; the before copy has `#checkout`, `#plus`, `#browse`) or `#quiz`, `#feed`, `#stylist` (StyleDrop).
Add `?embed` locally, or prefix the hash with `embed-` (e.g. `#embed-checkout`), to hide the side panel and show only the phone.

## LOQAL flow map (from the case study)

Problem: checkout had two jobs, multi-vendor delivery without drop-off, and introducing LOQAL+
(the subscription that funds "$0 delivery fees") without a paywall feel.

- Home: greeting, search, Premium banner, categories, featured stores, trending near you.
- Store (HomeBrews TLV): Products / About / Reviews tabs, category chips, product grid, add to cart.
- Cart: per-item selection, quantity steppers, live order summary.
- Checkout, one decision per step: three entry points with inline summaries
  (Delivery options, Day and time, Address). Each opens a bottom sheet with one decision.
- LOQAL+ lives inside the Delivery options sheet, next to the $14.90 fee it removes.
- Payment sheet sorted by frequency: Apple Pay first, saved card, new card last. Face ID confirm.
- Confirmation: "You're all set", order number, tracking timeline.
- LOQAL+ flow: offer ("Cancel anytime" before perks), Monthly $14.90 vs Yearly $10.88/mo (-27%),
  30-day free trial, payment sheet, welcome screen.

## StyleDrop flow map (from the case study)

Problem: people want to look stylish but lack time and confidence. StyleDrop sells stylist-curated
capsules instead of single items.

- Onboarding (Figma 0.1–0.3): splash carousel, sign up (Apple sheet, Google, email), create account / login,
  profile setup (US/EU sizes), quiz offer, then 4 pick-one style steps (Next disabled until a pick, Skip per step).
  Rebuilt 2026-12-09 from the StyleDrop Figma file `RgIyHjeaMfbqxm1YQOJM48`; images cropped from it live in `styledrop/img/`.
- Home: Recommended for you (capsules by occasion), stylist collaborations, subscription options.
- Video feed: full-screen looks of real models, play/pause, "Save the look" (all items to wishlist,
  toast), item strip under the video.
- Capsule page: carousel, price, buy items separately, add to cart.
- Stylists: list, profile with Follow (toast + Undo), like, capsules grid.
- Booking: Book now sheet, what's included, calendar, time slots, success ("You did it!") summary.

`source-screens/` holds full-resolution LOQAL and StyleDrop screens exported from Figma (2026-12-09), kept as source material for previews.

## LOQAL new checkout (Figma file `Gwk2GZFRK3zQQq8b8cAhsm`, section "Flow 4 Cart and CheckOut New", node `34:4809`)

- Cart: "2 stores · 5 items", per-item select + Select/Deselect All, ⋮ edit sheet (quantity, move to wish list), swipe left for wish list / delete (with Undo).
- Promo code: invalid code shows "Try LOQAL10"; LOQAL10 takes 10% off. Order Summary: items total, discount, promo, total.
- Delivery Options screen with three rows: delivery (separately per store / together / free pick-up from the store or a delivery point), Date & Time per store, address (Home/Work/add new). LOQAL+ banner in the delivery sheet.
- Select PickUp Point screen (map, search, nearest badge) and opening-hours sheet.
- Confirm payment → payment method sheet (Apple Pay, Mastercard, add card) → simulated Apple Pay sheet + Face ID → Payment Successful. The Mastercard is declined on purpose to show Payment Failed.
- Product thumbnails `img/c-*.jpg` were cropped from the Figma frames; the logo is a vector rebuild of the Figma mark (`shared/logo.svg`).

## LOQAL home (Figma "Flow 2 Home", node 34:2058)

The home screen follows the Figma variants: category chips switch Featured Stores (All, Home, and an empty state for categories with no stores), "View all" opens the Featured Stores and Trending Near You lists, and every store card opens a store page with that store's name and photo. Store photos `img/h-*.jpg` (list) and `img/hs-*.jpg` (small cards) were cropped from the Figma frames.

Card videos for the home page are recorded from these prototypes; see `recordings/README.md`.

## LOQAL improved copy (`loqal-next/`, 2026-12-13)

A copy of `loqal/` reworked after Mobbin references; `loqal/` stays as designed. Not wired into `sync.sh` or the site yet.
- Cart: items grouped per store with a store-level select (Erewhon, Grab), inline quantity stepper with a bin at 1 (DoorDash, Snoonu, Careem), promo folded into one row (Snoonu, Glovo), total next to the button (Swiggy, Careem).
- Checkout: one screen instead of Delivery Options + Confirm payment (DoorDash, Uber Eats, Wolt): Delivery / Pick up switch, map and address, Together / As ready cards, items per store with their arrival, payment row, summary, "Pay $X". LOQAL+ is a saving line above the button.
- Order placed: status track and one row per store (Starbucks, sweetgreen, Amazon) instead of a payment receipt.
- LOQAL+: personal saving, four distinct perks, plans side by side per month, trial timeline with the reminder and first charge (DashPass, Blue Apron+, talabat pro, Gopuff).
- Second pass (same day, Mobbin again): home with the address as header, category pills, round "Stores near you", one LOQAL+ card, "Popular this week" and an "All stores" list (Uber Eats, Postmates, Deliveroo, Bolt Food, Keeta); "See all" lists with quick filters; store page with cover, info card, in-store search, category pills, 2-column grid and a "View cart" bar (Bolt Food, Glovo, Keeta); wish list with Items / Stores (SHEIN, ASOS, lululemon); address sheet and new-address screen (Wolt, Glovo, Careem); new failed-payment and LOQAL+ welcome screens. Cart lines remember the store they came from (`st`). Store photos have baked-in badges, cropped in CSS.
- Third pass (same day): every "isn't part of this prototype" toast is now a real screen. Profile tab (details, addresses, payment methods, notifications, log out), orders with Receipt and Reorder, live tracking for an order collected from two stores, search after Skip (recent and suggested rows, live results), support chat with quick replies, seller sign-up, courier notes, share sheet, Apple Pay other cards, current location. LOQAL+ now follows the Figma flow "Flow 8. SubscripshionNew" (node 34:3261): offer sheet, loading, payment method, "You're all set" alert, "Welcome to LOQAL+". The product message, one order from several stores, shows on home, orders, tracking and the seller page.
- Photos (same day): every photo in `loqal-next` is now from Unsplash, in `loqal-next/img/u/` with ids in `CREDITS.md`. The old Figma exports there (with baked-in badges) were removed from the copy, along with the CSS that cropped those badges away. `logo.svg` and `plus-art.png` stay.
- Item page (same day): follows Figma "Flow 9. Product page" (photo, rating, price, low stock or out of stock with Notify me, description, delivery chip, key features, returns and delivery promises, store card, more from the store, stepper with Add to cart). Added a line that the item joins the same order as items from other stores, and reviews. Opens from the store grid, Wish List and search. Home categories are now photo tiles instead of pills.
- Search, pass 2 (same day): three states. Empty keeps Skip's recent and suggested rows. Typing shows suggestions with the typed part in bold, a fill-in arrow and matching stores. Results (talabat, Wolt, DoorDash, Zomato) have All / Stores / Products tabs with counts, filter chips (Under 30 min, Rated 4.8+, Under $50), a Sort sheet, each store with its matching products in a row to add straight from search, a "Found in N stores, one order" note, and a View cart bar that says how many stores the cart holds.
- Cart, pass 2 (same day; Instacart, Gopuff, Swiggy, Faire, 7-Eleven): an order card on top (store avatars, "One order from 3 stores", "One courier brings it all, in 25-35 min", a route from each store to you, the delivery address with Change), a LOQAL+ saving line, store groups that say what each store packs and how fast instead of "ships on its own", "Save for later" under every item, "Add to the same delivery" suggestions (in stock, not already saved), Saved for later with Move to cart, a Subtotal line, and the pay bar counts stores. Everything starts selected.
- Wish List, pass 2 (same day; ASOS, SHEIN, UNIQLO, Thrive Market, Shop, Crate & Barrel): Items / Lists / Stores tabs with counts. Items has chips (All, Price drop, Low stock, and each list), cards with a status tag (Only N left, Out of stock, % off), the store under the name, and one button that changes with state (Add to cart, In cart, Notify me for out-of-stock). "Add all to cart" says how many stores that is, still one order. Lists are collections with a photo collage and a New list tile. Stores are the shops you follow. Below the grid: more from the stores you saved from. Adding from the Wish List keeps the item saved.
- Home: "Order again" row after the LOQAL+ banner, with past orders (store, date, item photos, total, Reorder; tap for the receipt). A preview of other home ideas is in loqal-next/home-ideas.html (not wired in).
- Cart route strip redesigned: store photos joined by dashed arrows to a coral home marker, centred labels, on a light panel; the order card header uses a delivery icon instead of repeating the store photos.
- Home category tiles now use 3D images from Microsoft Fluent Emoji (MIT, see loqal-next/img/3d/CREDITS.md) on a light grey tile. The Order again "Reorder" button is plain text on white, with no icon or border.
- Cart order card, pass 3 (Careem, inDrive, DoorDash on Mobbin): the stops are a vertical list on a dotted line, each store with what it packs and how fast, ending at the delivery address with the arrival time and Change. Between store groups a "Same courier, no extra delivery fee" pill joins them, after DoorDash's bundle pill.
- Home categories, pass 3 (Snoonu and foodpanda on Mobbin): a 4-column grid of 8 tiles, a round 3D "%" Offers tile (opens search on products with a lower price), the six 3D categories and an All stores tile; corner badges (Offers -58%, Food 15 min, Tech New). Options compared in loqal-next/options.html.
- Cart order card, pass 4 (Shopee): "Estimated arrival in 25-35 min" over "One courier collects from 2 stores" with the courier photo, a row of step icons (stores pack, courier collects, on the way, at your door), then Pick-up (blue marker, store names and photos) and Delivery (coral pin, address, Change).
- Home LOQAL+ banner, pass 3 (Deliveroo and Woolworths on Mobbin, option A in loqal-next/banner-options.html): a photo banner with the courier at the door on the right, a dark warm panel on the left with a yellow "30 days free" tag, "$0 delivery from every store" in bold caps and a coral "Try LOQAL+" button; the whole banner opens LOQAL+.
- Case study (same day): `/work/loqal` now runs on this copy. `sync.sh` serves `loqal-next` at `/proto/loqal`; the case videos `lq-shop` (search for gifts, add from three stores, one cart), `lq-new` (cart, checkout, Apple Pay, order placed) and `lq-plus` (home banner to the LOQAL+ welcome) are recorded from it with `recordings/case/run.sh`, and the still phones are `lqn-*` from `recordings/case/stills.mjs`. Searching "gifts" now finds the same items as "gift".
- Dark theme for Home (`?dark`, iOS dark greys, same coral and photos), only drawn for Home. The case uses it in `src/components/CaseTheme.astro`: one phone, light under dark, split by a divider you drag (or move with the arrow keys) that sweeps once on first view. Stills `lqn-home` and `lqn-home-dark` come from `recordings/case/stills.mjs`.
- Category tiles on Home now open a category screen (stores in that category near you, its popular products to add straight to the order, the list filters, and a line that it all comes in one order) instead of silently filtering the lists further down Home.
