# Tumakuru (ತುಮಕೂರು) — City Pulse & District Companion

A minimalistic, immersive, **offline-first bilingual (`EN` / `ಕನ್ನಡ`)** mobile web guide to everything happening in and around **Tumakuru**, Karnataka. Built with pure HTML5, Vanilla CSS, and Vanilla JavaScript — zero build steps, ultra-fast on phones, and ready for GitHub Pages.

## Features

- **City Pulse & Bengaluru ↔ Tumakuru Commute**: Civic & infrastructure briefings plus one-tap live links for SWR trains (`TK` ↔ `YPR` / `SBC`), NH-48 highway traffic, and KSRTC bus departures.
- **District Events & Seasonal Calendar**: Annual highlights including Shree Siddaganga Jatra, Devarayanadurga Brahmotsava, Kaggaladu Painted Stork nesting window, Goravanahalli special darshans, and winter cloud-inversion trek season.
- **Detailed Live Weather & Air Quality**: Powered by Open-Meteo (no API key required) with temperature, feels-like, humidity, wind direction, UV index, AQI + PM2.5, sunrise/sunset, 18-hour horizontal swipeable strip, 7-day temperature range forecast, `°C`/`°F` switch, and a selector for all **10 Tumakuru taluks**.
- **Interactive 10-Taluk District Map**: Custom cartographic SVG map covering Tumakuru, Gubbi, Kunigal, Koratagere, Madhugiri, Sira, Pavagada (Karnataka's only discontiguous exclave), Chikkanayakanahalli, Tiptur, and Turuvekere — with bordering district labels, taluk detail inspector, live weather jump, and an instant **Live Street Map** (OpenStreetMap) toggle.
- **Explore Directory & Multi-Stop Weekend Trails**: Searchable, filterable directory of verified **Landmarks**, **Restaurants** (including Kyathasandra Thatte Idli legends), **Cafes** (SIT Road, SS Puram, BH Road, MG Road), and **Shopping** hubs — plus 4 curated weekend itineraries with one-tap multi-stop Google Maps navigation.
- **Automated Bilingual Breaking News & Instagram Pulse**: Scheduled GitHub Actions workflow ([`.github/workflows/update-news.yml`](./.github/workflows/update-news.yml)) runs every 3 hours to fetch English & Kannada RSS headlines into [`data/live-news.json`](./data/live-news.json) (zero CORS issues), paired with `All / EN / ಕನ್ನಡ` wire filters, direct news portals, and Tumakuru Instagram pages.
- **Instant `EN / ಕನ್ನಡ` Language Toggle & Essential Helplines Drawer**: Switch UI language seamlessly between English and Kannada, and tap the phone icon anywhere to open one-tap `tel:` emergency helplines (`112`, `108`, BESCOM `1912`), major hospitals, SIT/Tumkur University links, and BookMyShow Tumakuru cinema showtimes.
- **Offline-First PWA**: Includes [`manifest.json`](./manifest.json) and [`sw.js`](./sw.js) service worker caching the app shell, photos, news JSON, and last-fetched Open-Meteo weather so it still works on weak hill-trek reception.

## Running Locally

No installation or bundler required — serve the directory with any static file server:

```bash
python3 -m http.server 8080
```

To manually test the scheduled news fetcher locally (requires Node.js 22+):

```bash
node scripts/fetch-news.mjs
```

## Deploy to Phone via GitHub Pages

1. Go to **Settings → Pages** in this GitHub repository.
2. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)`.
3. Ensure **Actions** are enabled so `.github/workflows/update-news.yml` refreshes `data/live-news.json` automatically every 3 hours.
4. Open the published URL on your phone and tap **Add to Home Screen**.
