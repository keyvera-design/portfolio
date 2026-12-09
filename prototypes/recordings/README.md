# Card videos

Looped walkthroughs for the home-page cards (`public/work/*.mp4`), recorded from the clickable
prototypes in embed mode. A video plays on hover on desktop and autoplays on touch screens (`src/components/WorkCard.astro`).

To record again (Node 24, Google Chrome, ffmpeg from Homebrew, prototypes served on port 4400):

    npm i puppeteer-core          # in a scratch folder, not the site
    node rec.mjs loqal.json probe # dry run: a screenshot after every step in out/
    node rec.mjs loqal.json       # out/loqal.webm at 1188x1120 (2x the 594x560 card)
    ffmpeg -i out/loqal.webm -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart -an loqal.mp4
    ffmpeg -i loqal.mp4 -frames:v 1 -q:v 3 loqal-poster.jpg

Each JSON lists steps: `["tap", selector, msAfter]`, `["scroll", dy, msAfter]`, `["wait", ms]`, `["list"]` (prints tappable elements in probe mode).

Dark mode: each video also has a take on the dark card colour (`loqal-dark.json`, `styledrop-dark.json`
→ `public/work/*-dark.mp4` and `*-dark-poster.jpg`). The cards switch takes with the site theme.
The card stills (`src/assets/work/*.png`) have transparent backgrounds; to redo that after a new
export, run `node scripts/transparent-mockups.mjs` from the site root.
