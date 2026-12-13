# Tumakuru (ತುಮಕೂರು) — City Pulse & District Companion

A minimalistic, phone-first, **offline-ready bilingual (`EN` / `ಕನ್ನಡ`)** web companion for **Tumakuru**, Karnataka. Built with pure HTML5, Vanilla CSS, and Vanilla JavaScript — zero build steps, fast on mobile networks, and installable as a PWA.

**Live App:** [https://tumukuru.pages.dev](https://tumukuru.pages.dev)

## Features

- **Detailed Live Weather & Air Quality**: Powered by Open-Meteo (no API key required) with animated sky scenes, current temperature, feels-like, humidity, wind direction, UV index, AQI + PM2.5, sunrise/sunset, an 18-hour horizontal swipeable strip, a 7-day temperature range forecast, `°C` / `°F` toggle, and a selector for all **10 Tumakuru taluks**.
- **City Pulse, Bengaluru ↔ Tumakuru Commute & District Calendar**: Civic & infrastructure updates, a quick-access commute drawer with one-tap links for SWR trains (`TK` → `SBC`), NH-48 highway traffic, and KSRTC buses, plus 6 seasonal festival and jatra highlights (including Shree Siddaganga Jatra, Devarayanadurga Brahmotsava, Kaggaladu Painted Stork nesting season, and more).
- **Automated Bilingual Breaking News & Instagram Pulse**: Top breaking-news ticker and news wire backed by a scheduled GitHub Actions workflow ([`.github/workflows/update-news.yml`](./.github/workflows/update-news.yml)) that runs [`scripts/fetch-news.mjs`](./scripts/fetch-news.mjs) every 3 hours into `data/live-news.json` (zero CORS issues), paired with `All / EN / ಕನ್ನಡ` wire filters, 7 direct Kannada & English news portals, and Tumakuru Instagram pages and hashtags.
- **Explore Directory & Multi-Stop Weekend Trails**: Filterable (`All Spots`, `Landmarks`, `Restaurants`, `Cafes`, `Shopping`) and instantly searchable local directory with Google Maps directions, plus 4 curated multi-stop weekend itineraries.
- **Interactive 10-Taluk District Map & Civic Layers**: Custom SVG map covering Tumakuru, Gubbi, Kunigal, Koratagere, Madhugiri, Sira, Pavagada (Karnataka's discontiguous exclave), Chikkanayakanahalli, Tiptur, and Turuvekere — with toggleable civic pin layers (`All Taluks`, `Police`, `Hospitals`, `Stadiums`, `Important Places`), taluk detail inspector with live weather jump, and a **Live Street Map** (OpenStreetMap) view switcher.
- **District Profile, Theme Toggle & Helplines Drawer**: Expandable official district facts (Area, RTO, PINs & History), light/dark theme switch, instant `EN / ಕನ್ನಡ` language toggle, and a slide-up **Tumakuru Essentials** drawer with one-tap `tel:` emergency helplines (`112`, `108`, BESCOM `1912`), major hospitals, civic offices, campuses, and movie showtime links.
- **Offline-First PWA**: [`manifest.json`](./manifest.json) and [`sw.js`](./sw.js) service worker caching the app shell, photos, news JSON, and last-fetched Open-Meteo weather with an offline status banner for weak hill-trek reception.

## Mobile & Phone Compatibility

- **Responsive Small-Phone Layout (360px–430px)**: Designed around a compact, expandable card layout with a floating mobile bottom navigation bar, safe-area inset padding (`viewport-fit=cover` + `env(safe-area-inset-*)`), touch-friendly tap targets, and smooth horizontal scroll strips (`-webkit-overflow-scrolling: touch`, `overscroll-behavior-x: contain`).
- **Virtual-Keyboard Viewport Stability**: Uses `interactive-widget=overlays-content`, a width-locked `--stable-vh` CSS custom property that ignores height-only resizes while typing, `16px` minimum input/select font size on mobile and coarse-pointer devices to prevent iOS Safari auto-zoom, automatic hiding of the bottom navigation bar while the keyboard is open (`.kb-open`), and scroll clamping/restoration on focus/blur so opening or dismissing the keyboard never causes screen jumping or blank bottom gaps.

## Tech Stack

- **Frontend**: Pure HTML5 (`index.html`), Vanilla CSS (`styles/main.css`), and Vanilla JavaScript (`scripts/i18n.js`, `scripts/data.js`, `scripts/weather.js`, `scripts/news.js`, `scripts/map.js`, `scripts/app.js`)
- **Offline & PWA**: Web App Manifest (`manifest.json`) + Service Worker (`sw.js`)
- **Automation & Data**: Node.js 22+ (`scripts/fetch-news.mjs`) via GitHub Actions, Open-Meteo Forecast & Air Quality APIs, and OpenStreetMap embed
- **Hosting**: Cloudflare Pages ([https://tumukuru.pages.dev](https://tumukuru.pages.dev))

## Run Locally

No installation or bundler required — serve the directory with any static file server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

To manually test the scheduled news fetcher locally (requires Node.js 22+):

```bash
node scripts/fetch-news.mjs
```

## Deployment

- **Cloudflare Pages**: Deployed directly as a static site from the `main` branch at [https://tumukuru.pages.dev](https://tumukuru.pages.dev) (no build command required; output directory `.`).
- **GitHub Pages (optional mirror)**:
  1. Go to **Settings → Pages** in this GitHub repository.
  2. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)`.
  3. Ensure **Actions** are enabled so `.github/workflows/update-news.yml` refreshes `data/live-news.json` automatically every 3 hours.
  4. Open the published URL on your phone and tap **Add to Home Screen**.
