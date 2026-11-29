# Lincoln EMS Monthly Statistics — Development Journal

## 2026-09-20 — Project start

Built a local-only web application so Lincoln EMS staff can enter monthly call statistics and download a 1080×1080 PNG for Facebook (and later the Lincoln EMS website).

### Goals

- Two-column admin page: form on the left, live graphic preview on the right.
- The downloaded image is only the graphic, never the webpage chrome.
- Canvas rendering at a fixed 1080×1080 so output does not change with browser size.
- Statistic categories live in one JavaScript config array so they can be added, removed, renamed, or reordered later.
- No database or backend. The page can be opened from a simple local web server.

### Why a local server

Opening `index.html` as a file (`file://`) can taint the canvas when images load, which blocks PNG download. Serve the folder with:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/

### Branding notes

- The Lincoln EMS website still uses a gold Star of Life (`assets/images/official-sol.png`, downloaded from lincolnems.com).
- The social graphic follows the navy / EMS blue / white / red lockup from the project mockup, stored as `assets/images/lincoln-ems-logo.png` (transparent background). Replace that file to swap branding without code changes.
- Background photograph: `assets/images/wv-mountains.jpg` (Appalachian ridgelines at golden hour). Overlay gradients keep numbers readable.
- Footer map: `assets/images/west-virginia-heart.png` with a red heart over southwestern WV / Lincoln County.

### Architecture

`StatisticsForm` (index.html + js/app.js)
→ `GraphicRenderer` (js/graphic-renderer.js)
→ 1080×1080 canvas
→ `GraphicPreview` (CSS-scaled canvas)
→ Download PNG

Categories: `js/config.js` → `CATEGORIES` and `PRIMARY_STATS`.

Fonts are bundled under `assets/fonts/` (Montserrat + Great Vibes) so the page works offline after the first load.

### First-run defaults

Month/year default to the current date. Statistic fields default to 0. Entries are saved to `localStorage` key `lems-monthly-stats` and restored after refresh. Reset clears storage and the form.

## 2026-09-20 — First working preview

Local server running at http://localhost:8080/

Verified in the browser:

- Two-column desktop layout with navy admin header, form card, and live canvas preview.
- Preview canvas is internally 1080×1080 and displayed square (about 509×509 in this viewport).
- Sample September 2026 numbers render with comma formatting (`5862` → `5,862`).
- PNG export succeeds without tainting (~1.17 MB `image/png`). Download filename: `lincoln-ems-september-2026-statistics.png`.
- Generate Graphic refreshes the canvas; Reset restores current month/year and zeros.

Layout polish after the first pass:

- Tightened form row spacing so fields and download controls fit on a typical laptop screen.
- Made headline Total Calls / Miles Driven numbers larger, with automatic shrinking if a value is too wide.
- Separated the Thank You script heading from the supporting sentence so they no longer overlap.
- Preview card is sticky on desktop so it stays visible while scrolling the form.

To add or rename a call type later, edit `CATEGORIES` in `js/config.js` only. The form and graphic both rebuild from that list.

## 2026-09-20 — Logo lockup spacing

Rebuilt `assets/images/lincoln-ems-logo.png` and `lincoln-ems-logo-white.png` with a modest extra gap (~12px at lockup resolution) between **LINCOLN** and **EMERGENCY MEDICAL SERVICES**, so the two lines no longer blend. Tagline placement is unchanged relative to the EMS line. Lockup grew only 4px taller (984×328); statistic layout was not changed. Verified on the 1080×1080 canvas preview at http://localhost:8080/.

## 2026-09-20 — Logo lockup EMS line moved down further

Rebuilt both lockup PNGs again with PIL. `ems_y` is now `lincoln_y + 136` (18px below the original `+ 118` offset) so **EMERGENCY MEDICAL SERVICES** sits clearly under **LINCOLN**. Star of Life, LINCOLN ExtraBold, tracked EMS line, red ECG, and Great Vibes tagline are unchanged. Files: `assets/images/lincoln-ems-logo.png` and `lincoln-ems-logo-white.png` (984×328). Hard-refresh http://localhost:8080/ to pick up the new assets.

## 2026-09-20 — Graphic type enlarged for readability

Rebuilt the logo lockup and bumped canvas type so the 1080×1080 graphic is easier to read, without changing the visual hierarchy (logo → month → headline stats → categories → thank you → footer).

- Lockup PNGs (`lincoln-ems-logo.png`, `lincoln-ems-logo-white.png`, 1171×328): Great Vibes tagline **Neighbors Helping Neighbors** increased from 48px to 68px, with the red ECG scaled to match. LINCOLN ExtraBold 132px, tracked EMS line, and `ems_y = lincoln_y + 136` are unchanged. Header draw `maxH` raised from 158 to 174 so the larger tagline is not scaled away.
- Thank You: Great Vibes 32→46px, body 13→17px, with extra gap so the script and sentence do not overlap. Still in the last grid row.
- Modest related bumps: month subtitle 16→18px, category labels 13→15px, headline numbers 62→64px, footer website 22→24px and motto 15→17px.

Hard-refresh http://localhost:8080/ (Cmd+Shift+R) to pick up the new assets and renderer.

## 2026-09-20 — Stats, Thank You, and footer prominence

Adjusted the 1080×1080 canvas renderer only (`js/graphic-renderer.js`). Logo, mountain background, card grid, colors, and wording are unchanged.

- Headline Total Calls / Miles Driven numbers 64→82px (auto-shrink kept); labels stay 15px, shifted down slightly inside the same 124px cards.
- Category numbers 40→48px and icons 28→33px; labels stay 15px, with icon/number/label y positions rebalanced inside the same 128px cards.
- All 10 category cards now use a normal 4+4+2 grid (MVC and Other in the first two columns of the last row). Thank You moved below the cards, centered: Great Vibes 58px plus Montserrat 19px supporting line. Footer website 24→27px, WV map 78→86px, motto 17→19px, with “SAME PEOPLE.” still on one line.

Hard-refresh http://localhost:8080/ (Cmd+Shift+R) to pick up the renderer changes.

## 2026-09-20 — Thank You restored beside the last cards

Moved Thank You back into the last two columns of the category grid, next to Motor Vehicle Collisions and Other, instead of the centered band below the cards. Heading is Great Vibes 46px and the supporting sentence is Montserrat 16px so it stays readable in that original slot.

Hard-refresh http://localhost:8080/ (Cmd+Shift+R).

## 2026-09-20 — Thank You line break

Forced the supporting sentence to wrap as:

- to our crew members, community partners,
- and the citizens of Lincoln County!

so “and the” sits with “citizens of Lincoln County!”

## 2026-09-20 — Footer motto aligned to card edge

Moved the West Virginia silhouette and “SAME PEOPLE. SAME MISSION. A STRONGER TOMORROW.” so the block’s right edge lines up with the right side of the Falls / Overdoses cards (inset 70px), not the far edge of the graphic. www.lincolnems.com stays on the left with the cards.

## 2026-09-20 — Website URL centered in leftover footer space

Centered www.lincolnems.com between the left card inset and the West Virginia silhouette, and bumped the font from 27px to 31px.

## 2026-09-20 — Website URL nudged left

Shifted www.lincolnems.com 40px left of that center so it is not sitting too close to the West Virginia block.

## 2026-09-20 — ECG line fades through the tagline

Rebuilt `lincoln-ems-logo.png` and `lincoln-ems-logo-white.png` so the heartbeat line still runs through “Neighbors Helping Neighbors,” but fades as it enters the lettering (about 34% opacity behind the script). The ECG spike on the left and the trailing line on the right stay full strength. Words stay readable instead of being cut by a solid stroke.

## 2026-09-20 — Center LINCOLN over the tagline

Rebuilt the lockup so LINCOLN and EMERGENCY MEDICAL SERVICES are horizontally centered over “Neighbors Helping Neighbors,” rather than left-aligned with the ECG spike.

## 2026-09-20 — Thank You aligned with Other card

Shifted the Thank You block down ~18px so it sits vertically centered with the Other statistic card in the same row.

## 2026-09-20 — Footer motto EMS acrostic

Replaced the footer motto with:

- EVERY DAY
- MAKING A DIFFERENCE
- SERVING LINCOLN COUNTY

The first letter of each line (E / M / S) is drawn larger so the block reads as EMS.

## 2026-09-20 — Align EMS drop caps

Centered E, M, and S in a shared column the width of the widest letter (M), which shifts EVERY DAY and SERVING LINCOLN COUNTY slightly right so the acrostic stacks vertically.

## 2026-09-20 — README for local use

Added `README.md` describing the purpose of the tool, how to start `python3 -m http.server 8080`, how to enter stats and download the PNG, and how to replace assets or edit `CATEGORIES` in `js/config.js`.

## 2026-09-20 — README covers Mac, Windows, and Linux

Updated the local-server section so Python install notes, terminal, `cd`, and `python` / `python3` commands apply to Windows and Linux as well as Mac. Hard-refresh instructions now include `Ctrl+Shift+R`.

## 2026-09-20 — Other Medical label

Renamed the last category from “Other” to “Other Medical” in `js/config.js` so the form field and graphic card both update.






## 2026-09-20 — Footer motto copy

Replaced “SAME PEOPLE. SAME MISSION. A STRONGER TOMORROW.” with three lines: “Every Mile.” “Every Call.” “Our Community.” Vertically centered beside the West Virginia silhouette.

## 2026-11-29 — Twelve reporting categories

Updated the monthly graphic from 10 category cards + double-wide Thank You to a full **4×3 grid of 12 category cards**, matching the October 2026 published layout.

### Category changes (`js/config.js`)

- Retired **Falls**.
- Renamed / broadened several labels (e.g. Shortness of Breath → Breathing Problems, Diabetic Problems → Diabetic Emergencies).
- Replaced `mvc` / `stroke` keys with `motorVehicleAtvAccidents` / `strokeNeurological`.
- Added **Behavioral Health**, **Public Assists**, **Other EMS Responses** (Other Medical retained with a medical-bag icon).

### Renderer (`js/graphic-renderer.js`)

- Removed Thank You special-case positioning and `#drawThankYou` from the render path.
- Standard 4-column × 3-row grid; same card size, margins, and spacing as before.
- Category numbers now shrink from 48px if a formatted value is too wide for the card.

### Icons (`js/icons.js`)

Added canvas icons: `mentalHealth`, `publicAssist`, `medicalBag`, `starOfLife`. Retired `fall` / `ellipsis` remain in source but are unused.

### Storage / form (`js/app.js`)

- Storage key is now `lems-monthly-stats-v2`.
- One-time migration from `lems-monthly-stats` keeps month/year + primary stats and zeros the 12 categories (no auto-mapping of Falls → Public Assists, etc.).
- `sanitizeNumber` fixed so negatives become 0 (not absolute value) and decimals truncate instead of digit-stripping.

Header, primary stats, footer, assets, canvas size, and PNG filename pattern are unchanged.

## 2026-11-29 — Larger category card icons

Increased category-card icon size from 33 → 42 in `#drawCategoryCard`, and nudged icon/number/label Y positions slightly so the larger glyphs still fit cleanly inside the 128px cards.

Bumped again to **50px** (with number baseline shifted down and headline start size 46) so icons read more clearly on the grid cards.

## 2026-11-29 — README refresh and GitHub upload

Updated `README.md` to match the current project:

- Replaced machine-specific `cd` paths with generic `path/to/emsStats` clone instructions.
- Documented `js/icons.js` and `js/canvas-utils.js` in the project layout and category-icon note.
- Added `DEVELOPMENT_JOURNAL.md` to the layout tree.

Added `.gitignore` for `.DS_Store` and local backup zip files.

Created GitHub repository `st20medic/emsStats` and pushed the initial commit.

Note: early `gh` auth attempts failed with `Post https://api.github.com/graphql: Forbidden` because the agent sandbox blocked the GitHub API; auth and push succeeded once commands ran unsandboxed.


