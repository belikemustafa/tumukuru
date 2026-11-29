# Tumakuru (ತುಮಕೂರು) — City Pulse & District Companion

A minimalistic, immersive, mobile-first web guide to everything happening in and around **Tumakuru**, Karnataka. Built with pure HTML5, Vanilla CSS, and Vanilla JavaScript — zero build steps, ultra-fast on phones, and ready for GitHub Pages.

## Features

- **City Pulse & Happenings**: Live-curated updates on Tumakuru rail & metro corridors, Yettinahole water milestones, CBIC Industrial Smart City, and seasonal hill-trek highlights.
- **Detailed Live Weather & Air Quality**: Powered by Open-Meteo (no API key required) with real-time temperature, feels-like, humidity, wind direction, UV index, AQI + PM2.5, sunrise/sunset, 18-hour horizontal swipeable strip, 7-day temperature range forecast, `°C`/`°F` switch, and a selector for all **10 Tumakuru taluks**.
- **Interactive 10-Taluk District Map**: Custom cartographic SVG map covering Tumakuru, Gubbi, Kunigal, Koratagere, Madhugiri, Sira, Pavagada (Karnataka's only discontiguous exclave), Chikkanayakanahalli, Tiptur, and Turuvekere — with bordering district labels, taluk detail inspector, live weather jump, and an instant **Live Street Map** (OpenStreetMap) toggle.
- **Explore Tumakuru Directory**: Searchable, filterable directory of verified local **Landmarks**, **Restaurants** (including Kyathasandra Thatte Idli legends), **Cafes** (SIT Road, SS Puram, BH Road, MG Road), and **Shopping** hubs with one-tap Google Maps directions.
- **Breaking News & Instagram Local Pulse**: Live breaking ticker, RSS-powered Tumakuru wire with graceful fallback, direct links to Kannada & English news portals, and Tumakuru Instagram news/community pages & local hashtag reels.
- **Phone-First Experience**: Floating mobile bottom navigation bar, safe-area inset support, PWA `manifest.json` ("Add to Home Screen"), and Light / Night-Stone Dark mode.

## Running Locally

No installation or bundler required — serve the directory with any static file server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy to Phone via GitHub Pages

1. Go to **Settings → Pages** in this GitHub repository.
2. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)`.
3. Open the published URL on your phone and tap **Add to Home Screen**.
