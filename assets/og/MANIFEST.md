# OG / social cards — MANIFEST

Queue: Instinct assignments board, item 4 NOW (Helal via Instinct).
Built 2026-12-02. Staged locally only — NOT pushed, NOT deployed.
All cards are 1200×630 JPG. Art is original generated illustration (no reference-site
assets, no copied branding, no portraits, hiilal homepage covers untouched).
On-card text was rendered with Pillow/libraqm (Noto Kufi/Sans Arabic + DejaVu) and
visually verified on every card — no garbled Arabic. Two text defects found during
verification were fixed and re-verified (leading-digit order on the kg-city subtitle;
Latin "AZBA" glyphs; title/subtitle overlap on the simulator card).

| File | Target page / URL | On-card text | Size | SHA-256 (first 12) | Source | License |
|---|---|---|---|---|---|---|
| kg-city/og-kg-city-home.jpg | https://kg-city.vercel.app/ (home) | مدينة المعرفة / ألعاب تعليمية للأطفال — 49 لعبة | 1200×630 | 631ceb44d261 | Generated original illustration (raw: media-generation-kg-city-home-0-6ded6537…) | Original work |
| kg-city/og-kg-city-about.jpg | https://kg-city.vercel.app/about.html | هبة شليل / معلمة رياض أطفال | 1200×630 | ef999104cc7e | Generated original illustration (raw: media-generation-kg-city-about-0-0ed29b8c…) | Original work |
| wood/og-wood-home.jpg | https://wood-hazel.vercel.app/ (home) | WOODCRAFT KIDS / ورشة الخشب للأطفال من 5 إلى 12 سنة | 1200×630 | 64ca486a964f | Generated original illustration (raw: media-generation-wood-home-0-3fe47034…) | Original work |
| wood/og-wood-about.jpg | https://wood-hazel.vercel.app/about.html | هبة شليل / ورشة الخشب للأطفال | 1200×630 | 9cd80b972578 | Generated original illustration (raw: media-generation-wood-about-0-394bf90a…) | Original work |
| azba/og-azba-home.jpg | https://azba.vercel.app/ (home) | عزبة / AZBA — الاستثمار في الثروة الحيوانية | 1200×630 | dde40515f38f | Generated original illustration (raw: media-generation-azba-home-0-02ca872c…) | Original work |
| hiilal/og-hiilal-home.jpg | https://hiilal.vercel.app/ (home) | هلال شليل / حاسبات وأدوات هندسية للكهرباء | 1200×630 | 50236c04db57 | Generated original illustration (raw: media-generation-hiilal-home-0-43919ed5…) | Original work |
| simulator/og-simulator-home.jpg | https://control-circuit-simulator-6ary.vercel.app/ (home) | محاكي دوائر التحكم / Control Circuit Simulator | 1200×630 | f1fdd4178894 | Generated original illustration (raw: media-generation-simulator-home-0-d9aef269…) | Original work |

## Live-HTML gap check (2026-12-02, via curl on the raw live HTML)

- **hiilal** — gap CONFIRMED, card built. Live `og:image` is
  `https://hiilal.vercel.app/images/profile-square.png`, 433×433 (square profile
  image, not a 1200×630 card).
- **control-circuit-simulator** — gap CONFIRMED, card built. Live `og:image` is
  `https://control-circuit-simulator-6ary.vercel.app/og-image.jpg`, 1008×630
  (not 1200×630).
- **kg-city** (from scope file): home `og:image` is `images/logo.png` (logo, not a
  card); about.html has NO `og:image`. Both cards built.
- **wood** (from scope file): home `og:image` is a 900×1350 portrait pine-tree
  photo (wrong aspect); about.html has NO `og:image`. Both cards built.
- **azba** (from scope file): staged PATCH-01 sets OG/Twitter images to
  `/logo.webp` (logo only, patch not live). Card built, to be wired in when the
  patch path unblocks.

## Suggested wiring (for the parent agent, not done here)
- kg-city: `og-kg-city-home.jpg` → `images/og-home.jpg`, `og-kg-city-about.jpg` →
  `images/og-about.jpg`; set `og:image` + `twitter:image` (card
  `summary_large_image`) on `index.html` / `about.html`.
- wood: same pattern on `index.html` / `about.html`.
- azba: `og-azba-home.jpg` → e.g. `public/og-home.jpg`; point PATCH-01's
  `og:image` / `twitter:image` at it instead of `/logo.webp`.
- hiilal: `og-hiilal-home.jpg` → e.g. `public/og-home.jpg` (or
  `images/og-home.jpg`); replace the `profile-square.png` `og:image` (and add
  `og:image:width` 1200 / `og:image:height` 630).
- simulator: `og-simulator-home.jpg` → replace `og-image.jpg` at the site root
  (or point `og:image` at the new file); add `og:image:width` 1200 /
  `og:image:height` 630.
