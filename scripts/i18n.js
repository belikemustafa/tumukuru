/* ==========================================================================
   TUMAKURU — Bilingual EN / ಕನ್ನಡ Internationalization Module
   Instant zero-reload switching with localStorage persistence
   ========================================================================== */

(function () {
  const DICT = {
    en: {
      // Nav
      navPulse: 'Pulse',
      navWeather: 'Weather',
      navMap: 'District Map',
      navMapShort: 'Map',
      navExplore: 'Explore',
      navNews: 'News & Reels',
      navNewsShort: 'News',
      utilitiesBtn: 'Helplines',

      // Hero
      heroEyebrow: 'Kalpataru Nadu · Shaikshanika Nagari',
      heroTitle: 'Tumakuru',
      heroLead: 'Live weather, breaking news, commute, 10 taluks & local guide.',
      metricNow: 'Right Now',
      metricAqi: 'Air Quality',
      metricDistrict: 'District',
      metricDistrictVal: '10 Taluks · 822 m Elev.',
      breakingLabel: 'Breaking',

      // Pulse & Commute & Calendar
      pulseKicker: 'Happening In & Around Tumakuru',
      pulseTitle: 'City Pulse',
      pulseSub:
        'Key civic developments, transit upgrades, water projects, and seasonal moments shaping Tumakuru right now.',
      pulseMoreLink: 'Full News & Instagram Wire',

      commuteKicker: 'Daily Corridor · 70 km to Bengaluru',
      commuteTitle: 'Bengaluru ↔ Tumakuru Commute',
      commuteSub: 'One-tap live rail departures, NH-48 road traffic, and KSRTC bus stand links.',

      eventsKicker: 'District Calendar & Seasons',
      eventsTitle: 'Festivals, Jatras & Seasons',
      eventsSub: 'Annual temple fairs, birding windows, and campus seasons across Tumakuru.',

      // Weather
      weatherKicker: 'Live Plateau Telemetry',
      weatherTitle: 'Detailed Weather',
      weatherSub:
        'Real-time conditions, air quality, UV exposure, hourly outlook, and 7-day forecast for Tumakuru and all ten taluks.',
      statHumidity: 'Humidity',
      statWind: 'Wind',
      statUv: 'UV Index',
      statAqi: 'Air Quality',
      statRain: 'Rain Chance',
      statSun: 'Sunrise',
      nextHours: 'Next 18 Hours',
      swipeHint: 'Swipe →',
      weekOutlook: '7-Day Outlook',
      lowHighRange: 'Low / High Range',

      // Map
      mapKicker: 'Cartography · 10 Sub-Districts',
      mapTitle: 'Tumakuru District Map',
      mapSub:
        'Tap any of Tumakuru’s 10 taluks — including Pavagada, Karnataka’s only discontiguous taluk — or switch to the live street map.',
      mapModeTaluks: 'District Taluks',
      mapModeStreet: 'Live Street Map',
      factDist: 'From City',
      factElev: 'Elevation',
      factCoords: 'Coords',
      notablePlaces: 'Notable Places & Identity',
      checkWeatherBtn: 'Check Live Weather',
      openMapsBtn: 'Open in Google Maps',

      // Explore & Weekend Trails
      exploreKicker: 'Curated Local Directory',
      exploreTitle: 'Explore Tumakuru',
      exploreSub:
        'Famous landmarks, Kyathasandra thatte idli legends, SIT & SS Puram cafes, and classic shopping streets — with instant directions.',
      bannerFoodKicker: 'Culinary Signature',
      bannerFoodTitle: 'The Thatte Idli & Filter Kaapi Trail',
      bannerFoodDesc: 'From Pavithra Idli at Kyathasandra to 1979-era coffee counters on MG Road.',
      bannerHillKicker: 'Hills & Heritage',
      bannerHillTitle: 'Monoliths, Mathas & Blackbuck Plains',
      bannerHillDesc: 'Climb Asia’s second-largest monolith at Madhugiri or watch clouds lift over DD Hills.',
      catAll: 'All Spots',
      catLandmarks: 'Landmarks',
      catRestaurants: 'Restaurants',
      catCafes: 'Cafes',
      catShopping: 'Shopping',
      searchPlaceholder: 'Search idli, cafes, MG Road, hills…',
      directions: 'Directions',

      trailsKicker: 'Multi-Stop Google Maps Routes',
      trailsTitle: 'Weekend Trails from Tumakuru',
      trailsSub: 'Curated half-day and full-day loops — tap once to open turn-by-turn navigation for all stops.',
      openRouteBtn: 'Open Multi-Stop Route',

      // News & Instagram
      newsKicker: 'Live Wire & Community Feeds',
      newsTitle: 'Breaking News & Instagram',
      newsSub:
        'Scheduled GitHub Actions wire pulling Kannada & English newsrooms alongside Tumakuru’s fastest local Instagram pages.',
      refreshWire: 'Refresh',
      directDesks: 'Direct News Desks',
      instaKicker: 'Instagram Local Pulse',
      instaTitle: 'Tumakuru on Instagram',
      instaDesc:
        'Tap straight into breaking reels, traffic alerts, food spots, and street photography across the district.',
      trendingTags: 'Trending Local Hashtags',

      // Utilities Drawer
      utilKicker: 'Quick Dial & Civic Access',
      utilTitle: 'Tumakuru Essentials',
      utilSub: 'One-tap emergency numbers, major hospitals, BESCOM power helpline, campuses, and movie showtimes.',
      utilEmergency: 'Emergency & Civic Helplines',
      utilHospitals: 'Major Hospitals',
      utilCampuses: 'Campuses & Theatres',
      footerNote:
        'Built for effortless mobile & offline PWA browsing · Live weather via Open-Meteo · Automated news wire via GitHub Actions.',
      offlineNotice: 'Offline mode — showing cached Tumakuru guide & latest saved weather.',
      expandForecast: '18-hr, 7-day & detailed stats',
      collapseForecast: 'Hide detailed forecast',
      expandDetails: 'Expand',
      collapseDetails: 'Collapse',
      showLess: 'Show less',
      talukMore: 'Description & notable places',
      talukLess: 'Hide taluk details',
      commuteSummary: 'Trains · NH-48 Traffic · KSRTC',
      eventsSummary: '6 seasonal highlights',
      trailsSummary: '4 multi-stop Google Maps loops',
      desksSummary: '7 Kannada & English portals',
      infoKicker: 'District Profile & Key Facts',
      infoTitle: 'General Information',
      infoMore: 'All official district facts (Area, RTO, PINs & History)',
      infoLess: 'Hide district facts',
      layerTaluks: 'All Taluks',
      layerPolice: 'Police',
      layerHospitals: 'Hospitals',
      layerStadiums: 'Stadiums',
      layerImportant: 'Important Places',
      viewOnStreetBtn: 'Locate on Street Map',
      utilCivic: 'Civic, Power, Travel & District Offices'
    },

    kn: {
      // Nav
      navPulse: 'ನಗರ ಸ್ಪಂದನ',
      navWeather: 'ಹವಾಮಾನ',
      navMap: 'ಜಿಲ್ಲಾ ನಕ್ಷೆ',
      navMapShort: 'ನಕ್ಷೆ',
      navExplore: 'ಅನ್ವೇಷಿಸಿ',
      navNews: 'ಸುದ್ದಿ',
      navNewsShort: 'ಸುದ್ದಿ',
      utilitiesBtn: 'ಸಹಾಯವಾಣಿ',

      // Hero
      heroEyebrow: 'ಕಲ್ಪತರು ನಾಡು · ಶೈಕ್ಷಣಿಕ ನಗರಿ',
      heroTitle: 'ತುಮಕೂರು',
      heroLead: 'ನೇರ ಹವಾಮಾನ, ತಾಜಾ ಸುದ್ದಿ, ಪ್ರಯಾಣ, 10 ತಾಲೂಕು & ಸ್ಥಳೀಯ ಮಾರ್ಗದರ್ಶಿ.',
      metricNow: 'ಈಗಿನ ಹವಾಮಾನ',
      metricAqi: 'ಗಾಳಿ ಗುಣಮಟ್ಟ',
      metricDistrict: 'ಜಿಲ್ಲೆ',
      metricDistrictVal: '10 ತಾಲೂಕು · 822 ಮೀ ಎತ್ತರ',
      breakingLabel: 'ತಾಜಾ ಸುದ್ದಿ',

      // Pulse & Commute & Calendar
      pulseKicker: 'ತುಮಕೂರಿನ ಪ್ರಮುಖ ಬೆಳವಣಿಗೆಗಳು',
      pulseTitle: 'ನಗರ ಸ್ಪಂದನ',
      pulseSub:
        'ಮೆಟ್ರೋ, ರೈಲು, ಎತ್ತಿನಹೊಳೆ ನೀರಾವರಿ, ಸ್ಮಾರ್ಟ್ ಸಿಟಿ ಹಾಗೂ ಜಿಲ್ಲೆಯ ಪ್ರಮುಖ ಸುದ್ದಿಗಳ ಸಂಕ್ಷಿಪ್ತ ನೋಟ.',
      pulseMoreLink: 'ಎಲ್ಲಾ ಸುದ್ದಿ ಮತ್ತು ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್',

      commuteKicker: 'ದೈನಂದಿನ ಸಂಚಾರ · ಬೆಂಗಳೂರಿಗೆ 70 ಕಿ.ಮೀ',
      commuteTitle: 'ಬೆಂಗಳೂರು ↔ ತುಮಕೂರು ಪ್ರಯಾಣ',
      commuteSub: 'ರೈಲು ಸಮಯ, NH-48 ಟ್ರಾಫಿಕ್ ಹಾಗೂ KSRTC ಬಸ್ ನಿಲ್ದಾಣದ ನೇರ ಕೊಂಡಿಗಳು.',

      eventsKicker: 'ಜಿಲ್ಲಾ ಉತ್ಸವಗಳು ಮತ್ತು ಋತುಮಾನ',
      eventsTitle: 'ಜಾತ್ರೆ, ಉತ್ಸವ ಮತ್ತು ಋತುಮಾನ',
      eventsSub: 'ಸಿದ್ಧಗಂಗಾ ಜಾತ್ರೆ, ದೇವರಾಯನದುರ್ಗ ಬ್ರಹ್ಮೋತ್ಸವ, ಪಕ್ಷಿಧಾಮ ಹಾಗೂ ಚಾರಣದ ಶ್ರೇಷ್ಠ ಸಮಯ.',

      // Weather
      weatherKicker: 'ನೇರ ಹವಾಮಾನ ಮಾಹಿತಿ',
      weatherTitle: 'ವಿವರವಾದ ಹವಾಮಾನ',
      weatherSub:
        'ತುಮಕೂರು ಮತ್ತು ಎಲ್ಲಾ 10 ತಾಲೂಕುಗಳ ನೇರ ತಾಪಮಾನ, ಗಾಳಿ ಗುಣಮಟ್ಟ, ಯುವಿ ಸೂಚ್ಯಂಕ ಹಾಗೂ 7 ದಿನಗಳ ಮುನ್ಸೂಚನೆ.',
      statHumidity: 'ಆರ್ದ್ರತೆ',
      statWind: 'ಗಾಳಿಯ ವೇಗ',
      statUv: 'UV ಸೂಚ್ಯಂಕ',
      statAqi: 'ಗಾಳಿ ಗುಣಮಟ್ಟ',
      statRain: 'ಮಳೆ ಸಾಧ್ಯತೆ',
      statSun: 'ಸೂರ್ಯೋದಯ',
      nextHours: 'ಮುಂದಿನ 18 ಗಂಟೆಗಳು',
      swipeHint: 'ಸ್ವೈಪ್ ಮಾಡಿ →',
      weekOutlook: '7 ದಿನಗಳ ಮುನ್ಸೂಚನೆ',
      lowHighRange: 'ಕನಿಷ್ಠ / ಗರಿಷ್ಠ',

      // Map
      mapKicker: 'ಭೂಪಟ · 10 ತಾಲೂಕುಗಳು',
      mapTitle: 'ತುಮಕೂರು ಜಿಲ್ಲಾ ನಕ್ಷೆ',
      mapSub:
        'ಪಾವಗಡ ಸೇರಿದಂತೆ ತುಮಕೂರಿನ ಎಲ್ಲಾ 10 ತಾಲೂಕುಗಳನ್ನು ಒತ್ತಿ ನೋಡಿ ಅಥವಾ ನೇರ ರಸ್ತೆ ನಕ್ಷೆಗೆ ಬದಲಾಯಿಸಿ.',
      mapModeTaluks: 'ತಾಲೂಕು ನಕ್ಷೆ',
      mapModeStreet: 'ನೇರ ರಸ್ತೆ ನಕ್ಷೆ',
      factDist: 'ನಗರದಿಂದ ದೂರ',
      factElev: 'ಎತ್ತರ',
      factCoords: 'ಅಕ್ಷಾಂಶ/ರೇಖಾಂಶ',
      notablePlaces: 'ಪ್ರಮುಖ ಸ್ಥಳಗಳು ಮತ್ತು ವಿಶೇಷತೆ',
      checkWeatherBtn: 'ಇಲ್ಲಿನ ಹವಾಮಾನ ನೋಡಿ',
      openMapsBtn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ತೆರೆಯಿರಿ',

      // Explore & Weekend Trails
      exploreKicker: 'ಸ್ಥಳೀಯ ಮಾರ್ಗದರ್ಶಿ',
      exploreTitle: 'ತುಮಕೂರು ಅನ್ವೇಷಿಸಿ',
      exploreSub:
        'ಪ್ರಸಿದ್ಧ ಪ್ರವಾಸಿ ತಾಣಗಳು, ಕ್ಯಾತ್ಸಂದ್ರ ತಟ್ಟೆ ಇಡ್ಲಿ ಹೋಟೆಲ್‌ಗಳು, ಕೆಫೆಗಳು ಹಾಗೂ ಶಾಪಿಂಗ್ ಬೀದಿಗಳು.',
      bannerFoodKicker: 'ರುಚಿಯ ಗುರುತು',
      bannerFoodTitle: 'ತಟ್ಟೆ ಇಡ್ಲಿ ಮತ್ತು ಫಿಲ್ಟರ್ ಕಾಫಿ',
      bannerFoodDesc: 'ಕ್ಯಾತ್ಸಂದ್ರದ ಪವಿತ್ರಾ ಇಡ್ಲಿಯಿಂದ ಎಂ.ಜಿ ರಸ್ತೆಯ 1979ರ ಕಾಫಿ ಕೇಂದ್ರದವರೆಗೆ.',
      bannerHillKicker: 'ಬೆಟ್ಟ ಮತ್ತು ಪರಂಪರೆ',
      bannerHillTitle: 'ಏಕಶಿಲಾ ಬೆಟ್ಟ, ಮಠ ಮತ್ತು ವನ್ಯಧಾಮ',
      bannerHillDesc: 'ಮಧುಗಿರಿ ಏಕಶಿಲಾ ಕೋಟೆ ಚಾರಣ ಅಥವಾ ದೇವರಾಯನದುರ್ಗದ ಮಂಜಿನ ಬೆಳಗು.',
      catAll: 'ಎಲ್ಲಾ ಸ್ಥಳಗಳು',
      catLandmarks: 'ಪ್ರವಾಸಿ ತಾಣ',
      catRestaurants: 'ಹೋಟೆಲ್‌ಗಳು',
      catCafes: 'ಕೆಫೆಗಳು',
      catShopping: 'ಶಾಪಿಂಗ್',
      searchPlaceholder: 'ಇಡ್ಲಿ, ಕೆಫೆ, ಎಂ.ಜಿ ರಸ್ತೆ, ಬೆಟ್ಟ ಹುಡುಕಿ…',
      directions: 'ದಾರಿ ನೋಡಿ',

      trailsKicker: 'ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ ಪ್ರವಾಸಿ ಮಾರ್ಗ',
      trailsTitle: 'ವಾರಾಂತ್ಯದ ಪ್ರವಾಸ ಮಾರ್ಗಗಳು',
      trailsSub: 'ಅರ್ಧ ದಿನ ಮತ್ತು ಪೂರ್ಣ ದಿನದ ಪ್ರವಾಸ — ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಮಾರ್ಗ ತೆರೆಯಿರಿ.',
      openRouteBtn: 'ಪೂರ್ಣ ಮಾರ್ಗ ತೆರೆಯಿರಿ',

      // News & Instagram
      newsKicker: 'ತಾಜಾ ಸುದ್ದಿ ಮತ್ತು ಸಮುದಾಯ',
      newsTitle: 'ಬ್ರೇಕಿಂಗ್ ಸುದ್ದಿ & ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್',
      newsSub:
        'ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಸುದ್ದಿ ತಾಣಗಳ ತಾಜಾ ವರದಿಗಳು ಹಾಗೂ ತುಮಕೂರಿನ ಜನಪ್ರಿಯ ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ ಪುಟಗಳು.',
      refreshWire: 'ನವೀಕರಿಸಿ',
      directDesks: 'ಪ್ರಮುಖ ಸುದ್ದಿ ತಾಣಗಳು',
      instaKicker: 'ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ ಸ್ಥಳೀಯ ಅಪ್‌ಡೇಟ್',
      instaTitle: 'ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ತುಮಕೂರು',
      instaDesc: 'ತುಮಕೂರಿನ ತಾಜಾ ರೀಲ್ಸ್, ಟ್ರಾಫಿಕ್ ಅಪ್‌ಡೇಟ್, ಆಹಾರ ಮತ್ತು ಫೋಟೋಗ್ರಫಿ ಪುಟಗಳು.',
      trendingTags: 'ಜನಪ್ರಿಯ ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್‌ಗಳು',

      // Utilities Drawer
      utilKicker: 'ತುರ್ತು ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳು',
      utilTitle: 'ತುಮಕೂರು ಅಗತ್ಯ ಸೇವೆಗಳು',
      utilSub: 'ಪೊಲೀಸ್, ಬೆಸ್ಕಾಂ, ಪ್ರಮುಖ ಆಸ್ಪತ್ರೆಗಳು, ಕಾಲೇಜುಗಳು ಹಾಗೂ ಸಿನಿಮಾ ಟಿಕೆಟ್ ಕೊಂಡಿಗಳು.',
      utilEmergency: 'ತುರ್ತು ಮತ್ತು ರಕ್ಷಣಾ ಸಹಾಯವಾಣಿ',
      utilCivic: 'ನಾಗರಿಕ, ಬೆಸ್ಕಾಂ, ಪ್ರಯಾಣ ಮತ್ತು ಜಿಲ್ಲಾ ಕಚೇರಿಗಳು',
      utilHospitals: 'ಪ್ರಮುಖ ಆಸ್ಪತ್ರೆಗಳು',
      utilCampuses: 'ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಗಳು ಮತ್ತು ಸಿನಿಮಾ',
      footerNote:
        'ಮೊಬೈಲ್ ಮತ್ತು ಆಫ್‌ಲೈನ್ PWA ಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ · Open-Meteo ನೇರ ಹವಾಮಾನ · GitHub Actions ಸ್ವಯಂಚಾಲಿತ ಸುದ್ದಿ.',
      offlineNotice: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ — ಉಳಿಸಿದ ತುಮಕೂರು ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಹವಾಮಾನ ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
      expandForecast: '18-ಗಂಟೆ, 7-ದಿನ ಮತ್ತು ವಿವರವಾದ ಹವಾಮಾನ',
      collapseForecast: 'ವಿವರ ಮುಚ್ಚಿ',
      expandDetails: 'ತೆರೆಯಿರಿ',
      collapseDetails: 'ಮುಚ್ಚಿ',
      showLess: 'ಕಡಿಮೆ ತೋರಿಸಿ',
      talukMore: 'ವಿವರ ಮತ್ತು ಪ್ರಮುಖ ಸ್ಥಳಗಳು',
      talukLess: 'ತಾಲೂಕು ವಿವರ ಮುಚ್ಚಿ',
      commuteSummary: 'ರೈಲು · NH-48 ಟ್ರಾಫಿಕ್ · KSRTC',
      eventsSummary: '6 ಋತುಮಾನದ ವಿಶೇಷತೆಗಳು',
      trailsSummary: '4 ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಪ್ರವಾಸ ಮಾರ್ಗಗಳು',
      desksSummary: '7 ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಸುದ್ದಿ ತಾಣಗಳು',
      infoKicker: 'ಜಿಲ್ಲಾ ವಿವರ ಮತ್ತು ಅಂಕಿಅಂಶ',
      infoTitle: 'ಸಾಮಾನ್ಯ ಮಾಹಿತಿ',
      infoMore: 'ಎಲ್ಲಾ ಜಿಲ್ಲಾ ವಿವರಗಳು (ವಿಸ್ತೀರ್ಣ, RTO, PIN & ಇತಿಹಾಸ)',
      infoLess: 'ವಿವರ ಮುಚ್ಚಿ',
      layerTaluks: 'ಎಲ್ಲಾ ತಾಲೂಕು',
      layerPolice: 'ಪೊಲೀಸ್ ಠಾಣೆ',
      layerHospitals: 'ಆಸ್ಪತ್ರೆಗಳು',
      layerStadiums: 'ಕ್ರೀಡಾಂಗಣ',
      layerImportant: 'ಪ್ರಮುಖ ಸ್ಥಳಗಳು',
      viewOnStreetBtn: 'ರಸ್ತೆ ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ'
    }
  };

  let currentLang = localStorage.getItem('tumakuru-lang') || 'en';
  if (!DICT[currentLang]) currentLang = 'en';

  function t(key) {
    return (DICT[currentLang] && DICT[currentLang][key]) || DICT.en[key] || key;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang === 'kn' ? 'kn' : 'en';
    document.body.classList.toggle('is-kn', currentLang === 'kn');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (val) el.setAttribute('placeholder', val);
    });

    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
      toggleBtn.textContent = currentLang === 'en' ? 'ಕನ್ನಡ' : 'EN';
      toggleBtn.setAttribute(
        'aria-label',
        currentLang === 'en' ? 'Switch interface language to Kannada' : 'Switch interface language to English'
      );
    }

    window.dispatchEvent(new CustomEvent('tumakuru:langchange', { detail: { lang: currentLang } }));
  }

  window.TUMAKURU_I18N = {
    t,
    getLang: () => currentLang,
    setLang: (lang) => {
      if (!DICT[lang]) return;
      currentLang = lang;
      localStorage.setItem('tumakuru-lang', lang);
      applyTranslations();
    },
    toggle: () => {
      window.TUMAKURU_I18N.setLang(currentLang === 'en' ? 'kn' : 'en');
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('lang-toggle')?.addEventListener('click', () => {
      window.TUMAKURU_I18N.toggle();
    });
    applyTranslations();
  });
})();
