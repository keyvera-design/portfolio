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
