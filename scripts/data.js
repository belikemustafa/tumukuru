/* ==========================================================================
   TUMAKURU — Curated Local Dataset
   Authentic taluks, landmarks, eateries, cafes, shopping, news & Instagram
   ========================================================================== */

window.TUMAKURU_DATA = {
  city: {
    name: 'Tumakuru',
    kn: 'ತುಮಕೂರು',
    epithet: 'Kalpataru Nadu · Shaikshanika Nagari',
    lat: 13.3392,
    lon: 77.1140,
    elevation: '822 m'
  },

  /* ------------------------------------------------------------------------
     10 Taluks of Tumakuru District (accurately arranged on a 560x540 SVG)
     Note: Pavagada is Karnataka's only discontiguous taluk (NE exclave).
     ------------------------------------------------------------------------ */
  taluks: [
    {
      id: 'tumakuru',
      name: 'Tumakuru',
      kn: 'ತುಮಕೂರು',
      badge: 'District HQ',
      lat: 13.3392,
      lon: 77.1140,
      distance: '0 km',
      elevation: '822 m',
      knownFor: 'Education, Siddaganga & Smart City',
      description:
        'The vibrant headquarters of Tumakuru district, framed by the Devarayanadurga hills and anchored by Shree Siddaganga Matha, SIT, Tumkur University, and the upcoming CBIC Industrial Smart City.',
      highlights: [
        'Shree Siddaganga Matha & Kyathasandra Thatte Idli belt',
        'Devarayanadurga Hills, Yoga & Bhoga Narasimha Temples',
        'Namada Chilume natural spring & Mandaragiri Jain Hill',
        'Amanikere Park & Tumakuru Smart City civic spine'
      ],
      labelX: 316,
      labelY: 344,
      path: 'M 258,288 L 310,276 L 368,314 L 386,368 L 344,398 L 288,390 L 254,352 Z'
    },
    {
      id: 'gubbi',
      name: 'Gubbi',
      kn: 'ಗುಬ್ಬಿ',
      badge: 'Cultural Heart',
      lat: 13.3119,
      lon: 76.9403,
      distance: '19 km W',
      elevation: '797 m',
      knownFor: 'Theatre Heritage & HAL Helicopter Plant',
      description:
        'Sitting at the geographic center of the district, Gubbi is celebrated for Gubbi Veeranna’s legendary Kannada theatre legacy, lush areca & coconut groves, and India’s largest HAL Helicopter Factory at Bidarehalla Kaval.',
      highlights: [
        'HAL Helicopter Factory (India’s largest rotary-wing plant)',
        'Chidambara Ashrama & Sri Gosala Channabasaveshwara Temple',
        'Kaidala Chennakeshava Temple (nearby heritage marvel)',
        'Gubbi Lake & Yettinahole feeder canal corridor'
      ],
      labelX: 215,
      labelY: 334,
      path: 'M 176,278 L 258,288 L 254,352 L 288,390 L 214,396 L 168,354 Z'
    },
    {
      id: 'kunigal',
      name: 'Kunigal',
      kn: 'ಕುಣಿಗಲ್',
      badge: 'Southern Gate',
      lat: 13.0258,
      lon: 77.0254,
      distance: '38 km S',
      elevation: '773 m',
      knownFor: 'Historic Stud Farm & Hill Forts',
      description:
        'A scenic southern taluk of forested hills, tanks, and heritage forts along NH-75. Home to the 18th-century Kunigal Stud Farm established during Tipu Sultan’s era and the sweeping vistas of Hutridurga.',
      highlights: [
        'Kunigal Stud Farm (one of India’s oldest thoroughbred farms)',
        'Hutridurga seven-tier granite hill fort',
        'Markonahalli Dam & reservoir picnic grounds',
        'Yediyur Siddhalingeshwara Swamy Temple'
      ],
      labelX: 288,
      labelY: 454,
      path: 'M 214,396 L 288,390 L 344,398 L 366,444 L 328,496 L 242,494 L 210,450 Z'
    },
    {
      id: 'koratagere',
      name: 'Koratagere',
      kn: 'ಕೊರಟಗೆರೆ',
      badge: 'Eastern Hills',
      lat: 13.5245,
      lon: 77.2345,
      distance: '26 km NE',
      elevation: '750 m',
      knownFor: 'Goravanahalli & Siddara Betta',
      description:
        'Nestled between rocky hill chains and fertile valleys northeast of Tumakuru city, Koratagere draws pilgrims to Goravanahalli Mahalakshmi Temple and trekkers to the medicinal caves of Siddara Betta.',
      highlights: [
        'Goravanahalli Sri Mahalakshmi Temple',
        'Siddara Betta (Hill of Saints) cave trek & herbal flora',
        'Theetha Dam & Jayamangali river basin',
        'Upcoming Tumakuru–Rayadurga railway link'
      ],
      labelX: 356,
      labelY: 268,
      path: 'M 294,230 L 366,216 L 414,264 L 368,314 L 310,276 Z'
    },
    {
      id: 'madhugiri',
      name: 'Madhugiri',
      kn: 'ಮಧುಗಿರಿ',
      badge: 'Monolith Icon',
      lat: 13.6606,
      lon: 77.2116,
      distance: '43 km NE',
      elevation: '787 m',
      knownFor: 'Asia’s 2nd Largest Monolith & Blackbucks',
      description:
        'Defined by the dramatic 3,930-ft Madhugiri Betta monolith crowned with a Vijayanagara-era hill fort, plus the open grasslands of the Jayamangali Blackbuck Conservation Reserve.',
      highlights: [
        'Madhugiri Fort — Asia’s second-largest monolithic rock trek',
        'Jayamangali Blackbuck Conservation Reserve (Maidenahalli)',
        'Channarayana Durga hilltop fortress ruins',
        'Midigeshi Fort & Dandina Maramma Temple'
      ],
      labelX: 330,
      labelY: 186,
      path: 'M 262,150 L 344,142 L 398,176 L 366,216 L 294,230 L 266,204 Z'
    },
    {
      id: 'sira',
      name: 'Sira',
      kn: 'ಶಿರಾ',
      badge: 'Historic NH-48',
      lat: 13.7412,
      lon: 76.9041,
      distance: '52 km NW',
      elevation: '662 m',
      knownFor: 'Deccan Sultanate Heritage & Storks',
      description:
        'A historic crossroads on the Bengaluru–Pune NH-48 highway that once served as a Mughal subah capital of the Deccan. Famous for Kasturi Ranganatha temple, Malik Rihan Dargah, and Kaggaladu’s painted storks.',
      highlights: [
        'Kaggaladu Bird Sanctuary (South Asia’s 2nd largest painted stork heronry)',
        'Sira Fort, Jama Masjid & Malik Rihan Dargah',
        'Seebi Narasimha Swamy Temple with 18th-century murals',
        'Major highway food & transit hub on NH-48'
      ],
      labelX: 204,
      labelY: 186,
      path: 'M 140,152 L 222,126 L 262,150 L 266,204 L 294,230 L 258,288 L 176,278 L 154,232 Z'
    },
    {
      id: 'pavagada',
      name: 'Pavagada',
      kn: 'ಪಾವಗಡ',
      badge: 'Solar Exclave',
      lat: 14.1011,
      lon: 77.2804,
      distance: '98 km N',
      elevation: '646 m',
      knownFor: '2 GW Solar Park & Seven-Layer Fort',
      description:
        'Karnataka’s only geographically discontiguous taluk — separated from mainland Tumakuru by Madakasira (Andhra Pradesh). Home to the colossal Shakti Sthala Pavagada Solar Park and a striking hill fort.',
      highlights: [
        'Pavagada Solar Park (Shakti Sthala) — 13,000-acre renewable powerhouse',
        'Pavagada Fort (seven-tiered granite hill fortress)',
        'Sri Shani Mahatma Temple & Nidugal Fort trek',
        'Newly completed Doddahalli–Pavagada broad-gauge rail stretch'
      ],
      labelX: 432,
      labelY: 94,
      isExclave: true,
      path: 'M 380,62 L 448,46 L 494,76 L 484,126 L 424,142 L 376,112 Z'
    },
    {
      id: 'chikkanayakanahalli',
      name: 'Chikkanayakanahalli',
      kn: 'ಚಿಕ್ಕನಾಯಕನಹಳ್ಳಿ',
      badge: 'Western Belt',
      lat: 13.4177,
      lon: 76.6184,
      distance: '65 km W',
      elevation: '804 m',
      knownFor: 'Mineral Hills & Coconut Groves',
      description:
        'Stretching along Tumakuru’s western border toward Chitradurga and Chikkamagaluru, known for iron-ore ridges, tranquil coconut plantations, and ancient Hoysala shrines.',
      highlights: [
        'Huliyar heritage town & Tattekere temple belt',
        'Borankanive Reservoir & scenic hillside drives',
        'Tammadihalli & Settikere Hoysala-era shrines',
        'Lush coconut and arecanut farming heartland'
      ],
      labelX: 120,
      labelY: 286,
      path: 'M 72,248 L 154,232 L 176,278 L 168,354 L 98,342 L 66,304 Z'
    },
    {
      id: 'tiptur',
      name: 'Tiptur',
      kn: 'ತಿಪಟೂರು',
      badge: 'Copra Capital',
      lat: 13.2568,
      lon: 76.4776,
      distance: '73 km W',
      elevation: '862 m',
      knownFor: 'Kalpataru Coconut & Copra Market',
      description:
        'The proud "Kalpataru Nadu" core of Tumakuru — India’s renowned hub for ball copra and tender coconuts, alongside timeless Hoysala temples and Kalpataru educational campuses.',
      highlights: [
        'Asia-famous Tiptur APMC Copra & Coconut Market',
        'Aralaguppe Chennakeshava Temple (13th-century Hoysala gem)',
        'Kibbanahalli & Nonavinakere heritage temples',
        'Kalpataru Institute of Technology (KIT) campus town'
      ],
      labelX: 88,
      labelY: 388,
      path: 'M 44,364 L 98,342 L 144,366 L 130,428 L 62,422 Z'
    },
    {
      id: 'turuvekere',
      name: 'Turuvekere',
      kn: 'ತುರುವೇಕೆರೆ',
      badge: 'Hoysala Trail',
      lat: 13.1605,
      lon: 76.6669,
      distance: '62 km SW',
      elevation: '794 m',
      knownFor: '13th-Century Hoysala Architecture',
      description:
        'A quiet, heritage-rich taluk dotted with intricately carved Hoysala temples, palm-lined country roads, and lakeside agrarian towns bridging Tumakuru toward Hassan and Mandya.',
      highlights: [
        'Chennakeshava & Moole Shankareswara Hoysala Temples',
        'Beteraya Swamy Temple & Mayasandra heritage corridor',
        'Dabbeghatta & traditional jaggery / copra estates',
        'Peaceful cycling and weekend temple-circuit routes'
      ],
      labelX: 172,
      labelY: 424,
      path: 'M 144,366 L 168,354 L 214,396 L 210,450 L 146,456 L 130,428 Z'
    }
  ],

  /* ------------------------------------------------------------------------
     Important Stuff Happening In & Around Tumakuru (City Pulse)
     ------------------------------------------------------------------------ */
  happenings: [
    {
      tag: 'Rail & Commute',
      date: 'Nov 2026',
      title: '₹39.5 Cr Road Overbridge & Underbridge Upgrades Launched',
      summary:
        'South Western Railway kicked off ROB/RUB packages across key Tumakuru crossings including the BH Road corridor, Batavadi, and Heggere to eliminate daily gate congestion.',
      location: 'Tumakuru City · BH Road',
      url: 'https://www.newindianexpress.com/states/karnataka/2026/Jun/10/railway-projects-in-tumakuru-bengaluru-must-stay-on-schedule-somanna-tells-officials'
    },
    {
      tag: 'Water & Civic',
      date: 'Nov 2026',
      title: 'Yettinahole Water Trial Run Reaches Tiptur & Gubbi',
      summary:
        'Civil works for releasing Yettinahole drinking water to Tiptur and Gubbi taluks are complete, advancing tank-filling relief across the district.',
      location: 'Tiptur · Gubbi',
      url: 'https://www.thehindu.com/news/national/karnataka/trial-run-to-release-yettinahole-water-to-tumakuru-next-week-agriculture-minister/article71724443.ece'
    },
    {
      tag: 'Metro & Rail',
      date: 'Active DPR',
      title: '59.6-km Madavara–Tumakuru Metro & Quadruple Rail Line',
      summary:
        'BMRCL is preparing the DPR for extending Bengaluru Metro to Tumakuru under PPP mode alongside a four-track railway corridor set to halve Bengaluru commute times.',
      location: 'Tumakuru – Bengaluru Corridor',
      url: 'https://infra.economictimes.indiatimes.com/news/urban-transportation/tumakuru-metro-project-to-be-completed-soon-government-approves-feasibility-study/124235938'
    },
    {
      tag: 'New Rail Lines',
      date: '2026 Milestone',
      title: 'Pavagada–Doddahalli & Urukere Sections Cleared for Trains',
      summary:
        'Statutory CRS safety inspections completed on new stretches of both the Tumakuru–Rayadurga and Tumakuru–Chitradurga–Davangere broad-gauge lines.',
      location: 'Pavagada · Urukere · Koratagere',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2283709'
    },
    {
      tag: 'Industry & Jobs',
      date: 'Phase 1 · 2026',
      title: 'Tumakuru Industrial Smart City (CBIC Node) Nears Phase 1',
      summary:
        'The 1,736-acre priority industrial node near Vasanthanarasapura is poised to bring manufacturing, electronics, and clean-tech jobs to the region.',
      location: 'Vasanthanarasapura · NH-48',
      url: 'https://indianexpress.com/article/cities/bangalore/invest-karnataka-25-tumakurus-industrial-smart-city-2026-piyush-goyal-9833519/'
    },
    {
      tag: 'Culture & Season',
      date: 'Nov – Feb',
      title: 'Peak Hill-Trek & Winter Morning Season at DD Hills & Madhugiri',
      summary:
        'Crisp post-monsoon mornings bring cloud inversions over Devarayanadurga, Namada Chilume deer park, and clear sunrise climbs on Madhugiri Monolith.',
      location: 'Devarayanadurga · Madhugiri',
      url: 'https://karnatakatourism.org/destinations/tumakuru/'
    }
  ],

  /* ------------------------------------------------------------------------
     Verified Curated Breaking News (Immediate + Fallback if RSS proxy throttles)
     ------------------------------------------------------------------------ */
  fallbackNews: [
    {
      title: 'South Western Railway launches ₹39.5 crore road overbridge and underbridge projects in Tumakuru',
      source: 'SWR / City Desk',
      published: 'Nov 28, 2026',
      category: 'Infrastructure',
      summary: 'New grade-separated bridges across BH Road and city rail crossings aim to ease daily commuter bottlenecks.',
      link: 'https://news.google.com/search?q=South+Western+Railway+Tumakuru+road+overbridge&hl=en-IN&gl=IN&ceid=IN:en'
    },
    {
      title: 'Trial run to release Yettinahole water to Tumakuru: Tiptur and Gubbi civil works completed',
      source: 'The Hindu',
      published: 'Nov 20, 2026',
      category: 'Civic',
      summary: 'State seeks Centre nod for trial lifting as 232 km of the 252-km canal network finishes to fill district tanks.',
      link: 'https://www.thehindu.com/news/national/karnataka/trial-run-to-release-yettinahole-water-to-tumakuru-next-week-agriculture-minister/article71724443.ece'
    },
    {
      title: 'Tumakuru–Rayadurga & Davangere rail projects cross major CRS inspection milestones',
      source: 'PIB India',
      published: '2026 Update',
      category: 'Transit',
      summary: 'Doddahalli–Pavagada (16 km) and Tumakuru–Urukere (11 km) stretches certified ready following safety trials.',
      link: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2283709'
    },
    {
      title: 'Bengaluru–Tumakuru quadruple rail line project underway to cut travel time nearly in half',
      source: 'TenNews / Rail Desk',
      published: '2026 Update',
      category: 'Transit',
      summary: 'Dedicated four-track corridor will separate express and commuter passenger trains along the busy NH-48 rail spine.',
      link: 'https://tennews.in/ktaka-bengaluru-tumakuru-quadruple-rail-line-project-underway-mos-somanna-says-land-acquisition-likely-in-5-6-months/'
    },
    {
      title: '32 ROB & RUB railway projects fast-tracked across Tumakuru Lok Sabha constituency',
      source: 'The New Indian Express',
      published: '2026 Update',
      category: 'Infrastructure',
      summary: 'Bridges at Panditanahalli, Batavadi, Heggere, Mallasandra, and Nittur targeted for completion in FY 2026–27.',
      link: 'https://www.newindianexpress.com/states/karnataka/2026/Jun/10/railway-projects-in-tumakuru-bengaluru-must-stay-on-schedule-somanna-tells-officials'
    },
    {
      title: 'BMRCL advances DPR for 59.6-km Madavara to Tumakuru Metro corridor under PPP model',
      source: 'ET Infra',
      published: 'Urban Transit',
      summary: 'Following feasibility approval, the proposed ₹20,649 crore metro extension links Tumakuru directly to Namma Metro Green Line.',
      link: 'https://infra.economictimes.indiatimes.com/news/urban-transportation/tumakuru-metro-project-to-be-completed-soon-government-approves-feasibility-study/124235938'
    }
  ],

  /* ------------------------------------------------------------------------
     Direct Tumakuru News Sites & Portals
     ------------------------------------------------------------------------ */
  newsPortals: [
    {
      name: 'Vijaya Karnataka · ತುಮಕೂರು',
      url: 'https://vijaykarnataka.com/news/tumakuru/articlelist/10780295.cms'
    },
    {
      name: 'Google News · Live Tumakuru',
      url: 'https://news.google.com/search?q=Tumakuru+OR+Tumkur&hl=en-IN&gl=IN&ceid=IN:en'
    },
    {
      name: 'Deccan Chronicle · Tumakuru',
      url: 'https://www.deccanchronicle.com/location/india/karnataka/tumakuru'
    },
    {
      name: 'The Hindu · Karnataka',
      url: 'https://www.thehindu.com/news/national/karnataka/'
    },
    {
      name: 'Prajavani · ಪ್ರಜಾವಾಣಿ',
      url: 'https://www.prajavani.net/district/tumakuru'
    },
    {
      name: 'Deccan Herald ePaper',
      url: 'https://epaper.deccanherald.com/'
    },
    {
      name: 'District Portal · tumkur.nic.in',
      url: 'https://tumkur.nic.in/en/'
    }
  ],

  /* ------------------------------------------------------------------------
     Tumakuru Instagram Pages & Local Reel Feeds
     ------------------------------------------------------------------------ */
  instagramPages: [
    {
      handle: '@prajashakthi_tv_kannada',
      monogram: 'P',
      focus: 'Breaking Kannada district news, civic alerts & ground reels',
      url: 'https://www.instagram.com/prajashakthi_tv_kannada/'
    },
    {
      handle: '@namma_tumakuru',
      monogram: 'N',
      focus: 'City life, local announcements, heritage & Tumakuru photography',
      url: 'https://www.instagram.com/namma_tumakuru/'
    },
    {
      handle: '@tumakuru_updates',
      monogram: 'T',
      focus: 'Fast local alerts, traffic updates, events & campus buzz',
      url: 'https://www.instagram.com/tumakuru_updates/'
    },
    {
      handle: '@tumakuru_times',
      monogram: 'TT',
      focus: 'Daily headlines, Smart City progress & district stories',
      url: 'https://www.instagram.com/tumakuru_times/'
    },
    {
      handle: '@tumakuru_foodies',
      monogram: 'F',
      focus: 'Thatte Idli trails, SS Puram cafes & street-food reels',
      url: 'https://www.instagram.com/tumakuru_foodies/'
    }
  ],

  instagramTags: [
    { label: '#tumakuru', url: 'https://www.instagram.com/explore/tags/tumakuru/' },
    { label: '#tumkur', url: 'https://www.instagram.com/explore/tags/tumkur/' },
    { label: '#nammatumakuru', url: 'https://www.instagram.com/explore/tags/nammatumakuru/' },
    { label: '#devarayanadurga', url: 'https://www.instagram.com/explore/tags/devarayanadurga/' },
    { label: '#thatteidli', url: 'https://www.instagram.com/explore/tags/thatteidli/' }
  ],

  /* ------------------------------------------------------------------------
     Explore Tumakuru — Verified Landmarks, Restaurants, Cafes & Shopping
     ------------------------------------------------------------------------ */
  places: [
    /* --- LANDMARKS --- */
    {
      id: 'siddaganga-matha',
      category: 'landmarks',
      categoryLabel: 'Landmark',
      name: 'Shree Siddaganga Matha',
      area: 'Kyathasandra · 7 km from City',
      signature: 'Trividha Dasoha · Spiritual & Educational Icon',
      description:
        'A revered Lingayat monastery founded in the 15th century, famed for providing free food, shelter, and education to thousands of students daily under a peaceful hillside backdrop.',
      hours: '4:30 AM – 8:30 PM',
      mapsQuery: 'Shree Siddaganga Mutt Tumakuru'
    },
    {
      id: 'devarayanadurga',
      category: 'landmarks',
      categoryLabel: 'Landmark',
      name: 'Devarayanadurga (DD Hills)',
      area: '17 km E of Tumakuru',
      signature: 'Yoga & Bhoga Narasimha Temples · Cloud Views',
      description:
        'Forested granite hill station at 3,940 ft with ancient Vijayanagara fort walls, twin Narasimha temples, scenic sunrise cliffs, and cool misty winding ghat roads.',
      hours: '6:00 AM – 6:00 PM',
      mapsQuery: 'Devarayanadurga Hills Tumakuru'
    },
    {
      id: 'namada-chilume',
      category: 'landmarks',
      categoryLabel: 'Landmark',
      name: 'Namada Chilume & Deer Park',
      area: 'Foothills of DD Hills · 11 km',
      signature: 'Perennial Rock Spring & Spotted Deer Reserve',
      description:
        'A serene forest spring emerging straight out of solid rock, mythologically linked to Lord Rama, paired with a shaded medicinal garden and family-friendly deer park.',
      hours: '9:00 AM – 5:30 PM',
      mapsQuery: 'Namada Chilume Tumakuru'
    },
    {
      id: 'madhugiri-fort',
      category: 'landmarks',
      categoryLabel: 'Landmark',
      name: 'Madhugiri Monolith Fort',
      area: 'Madhugiri Taluk · 43 km NE',
      signature: 'Asia’s 2nd Largest Single-Rock Monolith',
      description:
        'A dramatic sheer granite dome laced with historic stone fort gateways and steep rock-cut steps. Best climbed at dawn for panoramic Deccan plateau views.',
      hours: '7:00 AM – 5:00 PM',
      mapsQuery: 'Madhugiri Fort Karnataka'
    },
    {
      id: 'mandaragiri',
      category: 'landmarks',
      categoryLabel: 'Landmark',
      name: 'Mandaragiri Hill (Basadi Betta)',
      area: 'Panditanahalli · 12 km S',
      signature: 'Peacock-Feather Temple & 435-Step Jain Hill',
      description:
        'Home to the striking 81-ft Pinchi-shaped Guru Mandir at the base and centuries-old Jain basadis perched atop a quiet granite ridge overlooking Mydala Lake.',
      hours: '7:00 AM – 6:30 PM',
      mapsQuery: 'Mandaragiri Hill Basadi Betta Tumakuru'
    },
    {
      id: 'jayamangali',
      category: 'landmarks',
      categoryLabel: 'Landmark',
      name: 'Jayamangali Blackbuck Reserve',
      area: 'Maidenahalli, Madhugiri',
      signature: 'Open Grassland Wildlife & Birding',
      description:
        'Tumakuru’s tranquil grassland sanctuary protecting herds of blackbucks, Indian wolves, and seasonal migratory birds. Visit at sunrise or late afternoon.',
      hours: '6:00 AM – 6:00 PM',
      mapsQuery: 'Jayamangali Blackbuck Conservation Reserve'
    },
    {
      id: 'amanikere-park',
      category: 'landmarks',
      categoryLabel: 'Landmark',
      name: 'Amanikere Lake & Park',
      area: 'Central Tumakuru',
      signature: 'Evening Walkways & Lakeside Breeze',
      description:
        'The city’s revitalized urban lakeside promenade — ideal for sunrise joggers, families, and quiet sunset views right in the heart of Tumakuru.',
      hours: '5:30 AM – 8:30 PM',
      mapsQuery: 'Amanikere Park Tumakuru'
    },
    {
      id: 'pavagada-solar',
      category: 'landmarks',
      categoryLabel: 'Landmark',
      name: 'Pavagada Solar Park & Fort',
      area: 'Pavagada Taluk · 98 km N',
      signature: '13,000-Acre Solar Horizon & 7-Layer Fort',
      description:
        'Contrast futuristic clean-energy engineering at Shakti Sthala (one of the world’s largest solar parks) with the ancient stone ramparts of Pavagada Fort nearby.',
      hours: 'Daytime visits',
      mapsQuery: 'Pavagada Fort Karnataka'
    },

    /* --- RESTAURANTS --- */
    {
      id: 'pavithra-idli',
      category: 'restaurants',
      categoryLabel: 'Restaurant',
      name: 'Pavithra Idli Hotel',
      area: 'Kyathasandra · NH-48',
      signature: 'Iconic Kyathasandra Thatte Idli & Butter',
      description:
        'A Tumakuru pilgrimage for food lovers — cloud-soft plate-sized thatte idlis topped with fresh white butter, fiery red chutney, crisp vadas, and strong filter coffee.',
      hours: '6:00 AM – 10:00 PM',
      mapsQuery: 'Pavithra Idli Hotel Kyathasandra Tumakuru'
    },
    {
      id: 'nanjundappa-idli',
      category: 'restaurants',
      categoryLabel: 'Restaurant',
      name: 'Nanjundappa Idli Hotel (Vijaya Coffee)',
      area: 'MG Road · Since 1979',
      signature: 'Heritage Morning Idli & Brass-Tumbler Coffee',
      description:
        'A beloved old-town Tumakuru institution tucked behind Police Samudaya Bhavana, serving classic morning tiffin and aromatic filter coffee for over four decades.',
      hours: '6:00 AM – 11:30 AM',
      mapsQuery: 'Nanjundappa Idli Hotel Vijaya Coffee Centre Tumakuru'
    },
    {
      id: 'the-hut',
      category: 'restaurants',
      categoryLabel: 'Restaurant',
      name: 'The Hut',
      area: '2nd Cross, MG Road',
      signature: 'Family Multi-Cuisine Dining Favorite',
      description:
        'One of Tumakuru’s highest-reviewed sit-down restaurants, popular for family dinners, North & South Indian platters, and warm attentive service.',
      hours: '12:00 PM – 4:00 PM · 6:00 PM – 10:30 PM',
      mapsQuery: 'The Hut MG Road Tumakuru'
    },
    {
      id: 'vilasi-delight',
      category: 'restaurants',
      categoryLabel: 'Restaurant',
      name: 'Vilasi Delight Veg Restaurant',
      area: 'MG Road · Behind Krishna Theater',
      signature: 'Pure Veg Thalis, Dosas & Dal Khichdi',
      description:
        'Consistently packed neighborhood vegetarian staple prized for crisp masala dosas, comforting North Indian curries, and clean family seating.',
      hours: '9:00 AM – 10:30 PM',
      mapsQuery: 'Vilasi Delight MG Road Tumakuru'
    },
    {
      id: 'olumbus',
      category: 'restaurants',
      categoryLabel: 'Restaurant',
      name: 'Olumbus Restaurant',
      area: 'BH Road · Bheemasandra',
      signature: 'Contemporary Multi-Cuisine & Late Dining',
      description:
        'Spacious highway-edge dining destination on BH Road praised for biryanis, tandoor starters, and generous family-friendly ambiance open till midnight.',
      hours: '8:00 AM – 12:00 AM',
      mapsQuery: 'Olumbus Restaurant BH Road Tumakuru'
    },
    {
      id: 'sgs-gundu-palav',
      category: 'restaurants',
      categoryLabel: 'Restaurant',
      name: 'SGS Nonveg Gundu Palav',
      area: 'BH Road · Vidyanagar',
      signature: 'Authentic Donne-Style Gundu Palav',
      description:
        'Go-to spot in Tumakuru for aromatic Karnataka-style green masala mutton and chicken gundu palav paired with pepper chops and leg soup.',
      hours: '10:00 AM – 10:30 PM',
      mapsQuery: 'SGS Nonveg Gundu Palav Tumakuru'
    },
    {
      id: 'hoysala-food-court',
      category: 'restaurants',
      categoryLabel: 'Restaurant',
      name: 'Hoysala Food Court',
      area: 'SP Office Road · Vidyanagar',
      signature: 'All-Day South Indian Tiffin & Meals',
      description:
        'Reliable, bustling city-center food court favored by students, commuters, and families for hot breakfast dosas, South Indian meals, and evening snacks.',
      hours: '7:00 AM – 10:30 PM',
      mapsQuery: 'Hoysala Food Court Tumakuru'
    },

    /* --- CAFES --- */
    {
      id: 'cafe-four-pier',
      category: 'cafes',
      categoryLabel: 'Cafe',
      name: 'Cafe Four Pier',
      area: '32nd Cross, SIT Main Road',
      signature: 'Minimalist Vibe · Cold Brew & Artisanal Bites',
      description:
        'A top-rated student and creative hangout off SIT Main Road with calm interiors, specialty iced coffees, waffles, and wood-fired snacks.',
      hours: '11:00 AM – 10:00 PM',
      mapsQuery: 'Cafe Four Pier SIT Main Road Tumakuru'
    },
    {
      id: 'hashtag-cafe',
      category: 'cafes',
      categoryLabel: 'Cafe',
      name: 'Hashtag Cafe',
      area: '3rd Cross, BH Road · Opp. University',
      signature: 'Board Games, Shakes & Campus Hangout',
      description:
        'One of Tumakuru’s most popular youth cafes right opposite Tumkur University — relaxed seating, pastas, burgers, and unhurried conversations over chess and ludo.',
      hours: '10:00 AM – 10:00 PM',
      mapsQuery: 'Hashtag Cafe BH Road Tumakuru'
    },
    {
      id: 'bakeoholic',
      category: 'cafes',
      categoryLabel: 'Cafe',
      name: 'Bakeoholic Cafe',
      area: '3rd Cross, MG Road',
      signature: 'Fresh Pastries, Brownies & Cappuccinos',
      description:
        'Cozy neighborhood bakery-cafe known across Tumakuru for custom cakes, warm cheesecakes, savory puffs, and well-pulled espresso drinks.',
      hours: '10:30 AM – 9:30 PM',
      mapsQuery: 'Bakeoholic Cafe MG Road Tumakuru'
    },
    {
      id: 'not-cafe-ruchi',
      category: 'cafes',
      categoryLabel: 'Cafe',
      name: 'NOT Cafe Tumakuru Ruchi',
      area: '3rd Cross, SS Puram',
      signature: 'Local Flavors Meets Cozy Lounge',
      description:
        'An inviting SS Puram gem blending breezy contemporary cafe seating with quick bites, teas, and warm Tumakuru hospitality.',
      hours: '12:00 PM – 9:30 PM',
      mapsQuery: 'NOT Cafe Tumakuru Ruchi SS Puram'
    },
    {
      id: 'desi-cafe',
      category: 'cafes',
      categoryLabel: 'Cafe',
      name: 'Desi Café Khaana-Paana',
      area: 'SIT Main Road · Ashok Nagar',
      signature: 'Kulhad Chai, Sandwiches & Fusion Plates',
      description:
        'Vibrant evening hangout near Siddeshwara Convention Hall serving spiced kulhad chai, loaded fries, and comforting desi-style cafe snacks.',
      hours: '11:30 AM – 9:30 PM',
      mapsQuery: 'Desi Cafe Khaana Paana SIT Main Road Tumakuru'
    },
    {
      id: 'bayars-canteen',
      category: 'cafes',
      categoryLabel: 'Cafe',
      name: 'Bayars Canteen & Filter Coffee',
      area: 'BH Road · Ashok Nagar',
      signature: 'Classic Chikmagalur-Roast Filter Kaapi',
      description:
        'No-frills heritage coffee counter for purists craving freshly ground decoction filter coffee and crisp afternoon snacks.',
      hours: '7:00 AM – 8:30 PM',
      mapsQuery: 'Bayars Canteen BH Road Tumakuru'
    },

    /* --- SHOPPING --- */
    {
      id: 'shankar-mall',
      category: 'shopping',
      categoryLabel: 'Shopping',
      name: 'Shankar Mall',
      area: 'Sira Road · Tumakuru',
      signature: 'Apparel, Electronics & Family Retail',
      description:
        'Tumakuru’s prominent multi-level shopping complex on Sira Road bringing branded apparel, accessories, and convenient family shopping under one roof.',
      hours: '10:00 AM – 9:30 PM',
      mapsQuery: 'Shankar Mall Sira Road Tumakuru'
    },
    {
      id: 'mg-road-maruthi-plaza',
      category: 'shopping',
      categoryLabel: 'Shopping',
      name: 'MG Road & Maruthi Plaza',
      area: 'MG Road · Gandhi Nagar',
      signature: 'High-Street Fashion, Jewellery & Textiles',
      description:
        'The classic walkable retail spine of Tumakuru — lined with silk emporiums, footwear showrooms, bookstores, Maruthi Plaza, and heritage sweet shops.',
      hours: '10:30 AM – 9:30 PM',
      mapsQuery: 'MG Road Maruthi Plaza Tumakuru'
    },
    {
      id: 'bh-road-corridor',
      category: 'shopping',
      categoryLabel: 'Shopping',
      name: 'BH Road Retail Corridor',
      area: 'Bengaluru–Honnavar Highway',
      signature: 'National Apparel Brands, Tech & Lifestyle',
      description:
        'Tumakuru’s modern commercial avenue featuring national fashion showrooms, Raymond & ethnic wear, mobile flagship stores, and Atavi Siddeshwara Complex.',
      hours: '10:00 AM – 9:30 PM',
      mapsQuery: 'BH Road Shopping Tumakuru'
    },
    {
      id: 'mandipet-market',
      category: 'shopping',
      categoryLabel: 'Shopping',
      name: 'Mandipet & Tumkur Market',
      area: 'Old Town · Mandipet',
      signature: 'Fresh Spices, Copra, Flowers & Local Produce',
      description:
        'The bustling sensory heart of old Tumakuru — head here early morning for jasmine garlands, Tiptur coconuts, dry chillies, brassware, and seasonal mangoes.',
      hours: '6:00 AM – 8:30 PM',
      mapsQuery: 'Tumkur Market Mandipet Tumakuru'
    },
    {
      id: 'sit-ss-puram',
      category: 'shopping',
      categoryLabel: 'Shopping',
      name: 'SIT Extension & SS Puram Strip',
      area: 'SIT Main Road · SS Puram',
      signature: 'Boutiques, Bakeries & Everyday Essentials',
      description:
        'Leafy, walkable residential-retail neighborhood packed with curated clothing boutiques, artisan bakeries, bookstores, and evening street snacks.',
      hours: '10:00 AM – 9:30 PM',
      mapsQuery: 'SIT Main Road SS Puram Tumakuru'
    }
  ],

  /* ------------------------------------------------------------------------
     Bengaluru ↔ Tumakuru Commute Quick-Cards
     ------------------------------------------------------------------------ */
  commute: [
    {
      mode: 'SWR Rail · TK ↔ YPR / SBC',
      duration: '1h 10m – 1h 35m',
      title: 'Tumakuru Junction Trains',
      details:
        'Frequent MEMU commuter locals plus Siddaganga Intercity, Jan Shatabdi, Golgumbaz & Rani Chennamma Express directly into Yesvantpur (YPR) & KSR Bengaluru (SBC).',
      highlights: ['Station Code: TK', 'Peak MEMU & Intercity', 'Direct Metro link at YPR'],
      actions: [
        {
          label: 'Live TK → SBC Trains',
          url: 'https://www.google.com/search?q=Tumakuru+TK+to+Bengaluru+SBC+live+trains+today'
        },
        {
          label: 'Live SBC → TK Trains',
          url: 'https://www.google.com/search?q=Bengaluru+SBC+to+Tumakuru+TK+live+trains+today'
        }
      ]
    },
    {
      mode: 'NH-48 Highway · 70 km',
      duration: '1h 20m – 1h 55m',
      title: 'Live NH-48 Road & Toll Traffic',
      details:
        'Six-lane Bengaluru–Tumakuru highway via Kyathasandra, Dabaspet, Nelamangala & Peenya. Check real-time congestion before leaving during weekday mornings or Sunday evenings.',
      highlights: ['Via Nelamangala & Peenya', 'Madavara Metro Park & Ride', 'Kyathasandra Entry'],
      actions: [
        {
          label: 'Traffic to Bengaluru',
          url: 'https://www.google.com/maps/dir/?api=1&origin=Tumakuru,+Karnataka&destination=Yesvantpur,+Bengaluru&travelmode=driving'
        },
        {
          label: 'Traffic to Tumakuru',
          url: 'https://www.google.com/maps/dir/?api=1&origin=Yesvantpur,+Bengaluru&destination=Tumakuru,+Karnataka&travelmode=driving'
        }
      ]
    },
    {
      mode: 'KSRTC · Sarige & Airavat',
      duration: 'Every 10–15 min',
      title: 'Tumakuru KSRTC Bus Stand',
      details:
        'Non-stop Rajahamsa, Karnataka Sarige, and Airavat buses depart continuously for Kempegowda Bus Station (Majestic), Peenya, Mysuru, Hassan, and Shivamogga.',
      highlights: ['Frequent Non-Stop to Majestic', 'Direct Airport Flybus links', '24×7 Regional Hub'],
      actions: [
        {
          label: 'KSRTC Booking',
          url: 'https://ksrtc.in/'
        },
        {
          label: 'Bus Stand Directions',
          url: 'https://www.google.com/maps/search/?api=1&query=Tumakuru+KSRTC+Bus+Stand'
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     District Events, Jatras & Seasonal Calendar
     ------------------------------------------------------------------------ */
  events: [
    {
      window: 'Nov – Feb',
      type: 'Trek & Mist Season',
      name: 'Cloud-Inversion Mornings at DD Hills & Madhugiri',
      place: 'Devarayanadurga · Madhugiri · Siddara Betta',
      note: 'Crisp 15–18°C dawns bring valley mist and comfortable rock-climbing temperatures before 9 AM.'
    },
    {
      window: 'Feb – Mar',
      type: 'Annual Heritage Fair',
      name: 'Shree Siddaganga Jatra Mahotsava',
      place: 'Siddaganga Kshetra · Kyathasandra',
      note: 'Tumakuru’s grandest annual gathering featuring cultural processions, cattle fair, and mass Dasoha.'
    },
    {
      window: 'Mar – Apr',
      type: 'Temple Car Festival',
      name: 'Devarayanadurga Narasimha Brahmotsava',
      place: 'Bhoga & Yoga Narasimha Temples · DD Hills',
      note: 'Centuries-old hillside festival with illuminated temple shrines, Rathotsava, and folk performances.'
    },
    {
      window: 'Feb – Jul',
      type: 'Wildlife Window',
      name: 'Kaggaladu Painted Stork Nesting Season',
      place: 'Kaggaladu Village · Sira Taluk',
      note: 'Hundreds of migratory painted storks and grey herons nest across ancient village tamarind trees.'
    },
    {
      window: 'Fridays & Oct',
      type: 'Pilgrimage',
      name: 'Goravanahalli Mahalakshmi Special Darshan & Navaratri',
      place: 'Goravanahalli · Koratagere Taluk',
      note: 'Peak devotional gatherings every Friday and throughout Dasara/Navaratri celebrations.'
    },
    {
      window: 'Mar – May',
      type: 'Campus & Culture',
      name: 'SIT Halcyon & Tumakuru College Fest Season',
      place: 'SIT Main Road · Tumkur University',
      note: 'Annual inter-collegiate arts, music, and tech showcases energizing Tumakuru’s student belt.'
    }
  ],

  /* ------------------------------------------------------------------------
     Curated Weekend Trails with One-Tap Multi-Stop Google Maps Routes
     ------------------------------------------------------------------------ */
  trails: [
    {
      duration: 'Half Day · ~45 km Loop',
      bestStart: 'Start 6:30 AM',
      title: 'Thatte Idli, Matha & DD Hills Mist',
      description:
        'Classic Tumakuru morning: buttery Kyathasandra thatte idli, peaceful darshan at Siddaganga Matha, forest springs at Namada Chilume, and hilltop views at Devarayanadurga.',
      stops: ['Pavithra Idli Hotel', 'Siddaganga Matha', 'Namada Chilume', 'Devarayanadurga Hills'],
      routeUrl:
        'https://www.google.com/maps/dir/?api=1&origin=Pavithra+Idli+Hotel,+Kyathasandra,+Tumakuru&destination=Devarayanadurga+Hills,+Karnataka&waypoints=Shree+Siddaganga+Mutt,+Tumakuru|Namada+Chilume,+Tumakuru&travelmode=driving'
    },
    {
      duration: 'Half Day · ~120 km Loop',
      bestStart: 'Start 5:30 AM',
      title: 'Madhugiri Monolith & Blackbuck Plains',
      description:
        'Beat the sun climbing Asia’s second-largest granite monolith fort at Madhugiri, then cruise north to spot blackbuck herds across the golden grasslands of Jayamangali.',
      stops: ['Tumakuru City', 'Madhugiri Fort Trek', 'Jayamangali Blackbuck Reserve'],
      routeUrl:
        'https://www.google.com/maps/dir/?api=1&origin=Tumakuru,+Karnataka&destination=Jayamangali+Blackbuck+Conservation+Reserve,+Karnataka&waypoints=Madhugiri+Fort,+Karnataka&travelmode=driving'
    },
    {
      duration: 'Full Day · ~175 km Loop',
      bestStart: 'Start 7:00 AM',
      title: 'Kalpataru Coconut & Hoysala Heritage Loop',
      description:
        'Drive through endless coconut palms via Gubbi to Tiptur’s famous copra belt, admire 13th-century Hoysala carvings at Aralaguppe, and return via quiet Turuvekere.',
      stops: ['Gubbi', 'Aralaguppe Chennakeshava', 'Tiptur Copra Town', 'Turuvekere Temples'],
      routeUrl:
        'https://www.google.com/maps/dir/?api=1&origin=Tumakuru,+Karnataka&destination=Turuvekere,+Karnataka&waypoints=Gubbi,+Karnataka|Aralaguppe+Chennakeshava+Temple,+Karnataka|Tiptur,+Karnataka&travelmode=driving'
    },
    {
      duration: 'Full Day · ~215 km Loop',
      bestStart: 'Start 6:30 AM',
      title: 'Sira Heritage, Storks & Pavagada Solar Horizon',
      description:
        'Follow NH-48 north to Sira’s historic fort and Kaggaladu’s painted storks before crossing into Pavagada exclave for its seven-layer fort and vast solar park.',
      stops: ['Sira Fort', 'Kaggaladu Bird Sanctuary', 'Pavagada Fort', 'Pavagada Solar Park'],
      routeUrl:
        'https://www.google.com/maps/dir/?api=1&origin=Tumakuru,+Karnataka&destination=Pavagada+Solar+Park,+Karnataka&waypoints=Sira+Fort,+Karnataka|Kaggaladu+Bird+Sanctuary,+Karnataka|Pavagada+Fort,+Karnataka&travelmode=driving'
    }
  ],

  /* ------------------------------------------------------------------------
     General Information — Official Tumakuru District & City Facts
     ------------------------------------------------------------------------ */
  generalInfo: {
    highlights: [
      { label: 'District Population', value: '26.79 Lakh', note: '2,678,980 (Census) · 4th in Karnataka' },
      { label: 'District Area', value: '10,598 km²', note: '2nd largest district in Karnataka' },
      { label: 'RTO & STD Code', value: 'KA-06 · 0816', note: 'KA-44 (Tiptur ARTO) · PIN 572101–106' },
      { label: 'Taluks & Borders', value: '10 Taluks', note: 'Borders 10 districts (most in KA)' }
    ],
    facts: [
      { label: 'Official Name', value: 'Tumakuru (ತುಮಕೂರು) · formerly Tumkur' },
      { label: 'City Area (TMP)', value: '48.60 km² · Smart City Municipal Corporation' },
      { label: 'Administrative Units', value: '10 Taluks · 11 Assembly Constituencies · 64 Hoblis' },
      { label: 'Elevation & Climate', value: '822 m (2,697 ft) · Semi-arid Deccan Plateau' },
      { label: 'Distance to Bengaluru', value: '70 km NW via NH-48 (Bengaluru–Pune Highway)' },
      { label: 'District Formation', value: '1832 (First Collector: Maj. Gen. R. S. Dobbs)' },
      { label: 'Geographic Quirk', value: 'Only discontiguous district in Karnataka (Pavagada exclave)' },
      { label: 'Identity & Economy', value: 'Kalpataru Nadu (Copra/Coconut) · Shaikshanika Nagari · HAL & CBIC Node' },
      { label: 'Languages Spoken', value: 'Kannada (Official), English, Telugu, Urdu, Hindi' }
    ]
  },

  /* ------------------------------------------------------------------------
     Interactive Map Layers — Police Stations, Hospitals, Stadiums, Important
     ------------------------------------------------------------------------ */
  mapLayers: {
    police: {
      label: 'Police Stations',
      color: '#2B5B84',
      items: [
        {
          id: 'sp-office',
          name: 'District SP Office (Police HQ)',
          area: 'Ashok Nagar · Sri Krishna Nagar Main Rd',
          phone: '0816-2272340',
          note: 'Tumakuru District Police Headquarters opposite RTO Office.',
          lat: 13.3379,
          lon: 77.1205,
          svgX: 332,
          svgY: 336
        },
        {
          id: 'town-ps',
          name: 'Tumakuru Town Police Station',
          area: 'BH Road · Central Tumakuru',
          phone: '112',
          note: 'Central city law & order station near Town Hall & MG Road.',
          lat: 13.3408,
          lon: 77.1014,
          svgX: 302,
          svgY: 326
        },
        {
          id: 'new-ext-ps',
          name: 'New Extension Police Station',
          area: 'SS Puram · MG Road',
          phone: '112',
          note: 'Covers SS Puram, MG Road, and SIT Extension neighborhoods.',
          lat: 13.3324,
          lon: 77.1128,
          svgX: 314,
          svgY: 356
        },
        {
          id: 'jayanagar-ps',
          name: 'Jayanagar Police Station',
          area: '2nd Cross, Jayanagar Extension',
          phone: '112',
          note: 'Serves Jayanagar, Sapthagiri Extension & Ring Road East.',
          lat: 13.3296,
          lon: 77.1211,
          svgX: 344,
          svgY: 358
        },
        {
          id: 'control-room',
          name: 'Police Control Room (Batavadi)',
          area: 'BH Road · Batavadi',
          phone: '112',
          note: '24×7 District emergency dispatch & traffic control hub.',
          lat: 13.3248,
          lon: 77.1292,
          svgX: 354,
          svgY: 342
        },
        {
          id: 'kyathasandra-ps',
          name: 'Kyathasandra Police Station',
          area: 'Kyathasandra · NH-48',
          phone: '112',
          note: 'Covers NH-48 highway entry, Siddaganga Kshetra & DD Hills road.',
          lat: 13.3072,
          lon: 77.1476,
          svgX: 368,
          svgY: 366
        }
      ]
    },
    hospitals: {
      label: 'Hospitals',
      color: '#B83A2D',
      items: [
        {
          id: 'district-hosp',
          name: 'Tumakuru District Government Hospital',
          area: 'BH Road · Ward No. 18',
          phone: '108',
          note: '24×7 Government trauma care, emergency ward & general hospital.',
          lat: 13.3422,
          lon: 77.1052,
          svgX: 312,
          svgY: 322
        },
        {
          id: 'siddaganga-hosp',
          name: 'Siddaganga Medical College & Hospital',
          area: 'BH Road · Kyathasandra',
          phone: '108',
          note: 'Multi-specialty tertiary hospital with 24×7 ICU & emergency.',
          lat: 13.3147,
          lon: 77.1388,
          svgX: 358,
          svgY: 360
        },
        {
          id: 'shridevi-hosp',
          name: 'Shridevi Institute of Medical Sciences',
          area: 'Sira Road · NH-48',
          phone: '108',
          note: 'Major teaching hospital & emergency center along Sira Road.',
          lat: 13.3684,
          lon: 77.0872,
          svgX: 294,
          svgY: 300
        },
        {
          id: 'ssmc-hosp',
          name: 'Sri Siddhartha Medical College Hospital',
          area: 'Agalakote · BH Road West',
          phone: '108',
          note: 'Renowned medical college hospital serving west Tumakuru & Gubbi road.',
          lat: 13.3526,
          lon: 77.0645,
          svgX: 274,
          svgY: 324
        },
        {
          id: 'aditya-hosp',
          name: 'Aditya Orthopaedic & Trauma Centre',
          area: 'SS Puram · Central Tumakuru',
          phone: '108',
          note: 'Specialized orthopaedic, fracture & surgical care in SS Puram.',
          lat: 13.3318,
          lon: 77.1156,
          svgX: 326,
          svgY: 354
        }
      ]
    },
    stadiums: {
      label: 'Stadiums',
      color: '#1D6B49',
      items: [
        {
          id: 'mg-stadium',
          name: 'Mahatma Gandhi (MG) Stadium',
          area: 'Kothithopu · MG Road',
          phone: '',
          note: 'Tumakuru’s premier Smart City upgraded district stadium for athletics, cricket & public events.',
          lat: 13.3374,
          lon: 77.1088,
          svgX: 314,
          svgY: 340
        },
        {
          id: 'gjc-ground',
          name: 'Govt. Junior College Ground',
          area: 'BH Road · City Centre',
          phone: '',
          note: 'Historic central open ground for morning walkers, sports meets & civic gatherings.',
          lat: 13.3412,
          lon: 77.1066,
          svgX: 322,
          svgY: 320
        },
        {
          id: 'sit-ground',
          name: 'SIT Sports Ground',
          area: 'SIT Campus · BH Road',
          phone: '',
          note: 'Expansive engineering campus cricket, football & athletics arena.',
          lat: 13.3268,
          lon: 77.1261,
          svgX: 348,
          svgY: 356
        },
        {
          id: 'tu-ground',
          name: 'Tumkur University Sports Ground',
          area: 'BH Road · Vishwavidyanilaya',
          phone: '',
          note: 'University inter-collegiate athletics, kabaddi & cricket grounds.',
          lat: 13.3360,
          lon: 77.1200,
          svgX: 338,
          svgY: 334
        }
      ]
    },
    important: {
      label: 'Important Places',
      color: '#C45D28',
      items: [
        {
          id: 'dc-office',
          name: 'DC Office (Mini Vidhan Soudha)',
          area: 'Ashok Nagar · Tumakuru',
          phone: '0816-2278718',
          note: 'District administrative headquarters & Deputy Commissioner office.',
          lat: 13.3468,
          lon: 77.1035,
          svgX: 306,
          svgY: 314
        },
        {
          id: 'rail-junction',
          name: 'Tumakuru Railway Junction (TK)',
          area: 'Railway Station Road',
          phone: '139',
          note: 'Major SWR rail hub linking Bengaluru, Mysuru, Hubballi & Shivamogga.',
          lat: 13.3435,
          lon: 77.1018,
          svgX: 294,
          svgY: 332
        },
        {
          id: 'ksrtc-stand',
          name: 'Tumakuru KSRTC Bus Stand',
          area: 'Ashoka Road · Central Tumakuru',
          phone: '',
          note: '24×7 regional bus hub with frequent non-stop buses to Bengaluru.',
          lat: 13.3418,
          lon: 77.1030,
          svgX: 320,
          svgY: 336
        },
        {
          id: 'city-corp',
          name: 'Tumakuru City Corporation (Town Hall)',
          area: 'Gandhi Nagar · BH Road',
          phone: '9449872562',
          note: 'Municipal corporation civic center & Smart City office.',
          lat: 13.3383,
          lon: 77.1012,
          svgX: 298,
          svgY: 350
        },
        {
          id: 'siddaganga-pin',
          name: 'Shree Siddaganga Matha',
          area: 'Siddaganga Kshetra · 7 km',
          phone: '',
          note: 'Iconic 15th-century Lingayat monastery & Trividha Dasoha center.',
          lat: 13.3075,
          lon: 77.1518,
          svgX: 364,
          svgY: 374
        },
        {
          id: 'hal-gubbi',
          name: 'HAL Helicopter Factory',
          area: 'Bidarehalla Kaval · Gubbi Taluk',
          phone: '',
          note: 'India’s largest helicopter manufacturing plant west of Tumakuru.',
          lat: 13.3304,
          lon: 76.8902,
          svgX: 214,
          svgY: 334
        },
        {
          id: 'madhugiri-pin',
          name: 'Madhugiri Monolith Fort',
          area: 'Madhugiri Taluk · 43 km NE',
          phone: '',
          note: 'Asia’s second-largest monolithic rock fort & trek landmark.',
          lat: 13.6606,
          lon: 77.2116,
          svgX: 330,
          svgY: 186
        },
        {
          id: 'pavagada-pin',
          name: 'Pavagada Solar Park',
          area: 'Pavagada Exclave · 98 km N',
          phone: '',
          note: '13,000-acre renewable solar horizon in northern Tumakuru.',
          lat: 14.1011,
          lon: 77.2804,
          svgX: 432,
          svgY: 94
        }
      ]
    }
  },

  /* ------------------------------------------------------------------------
     Essential City Utilities, Expanded Official Helplines, Hospitals & Campuses
     ------------------------------------------------------------------------ */
  utilities: {
    emergency: [
      {
        name: 'Emergency Police (ERSS)',
        meta: '24×7 Police, Fire & Unified Emergency',
        actionLabel: 'Call 112',
        href: 'tel:112'
      },
      {
        name: 'Ambulance (Arogya Kavacha)',
        meta: 'Free 24×7 Medical & Trauma Ambulance (Alt: 102)',
        actionLabel: 'Call 108',
        href: 'tel:108'
      },
      {
        name: 'Fire & Rescue Services',
        meta: '24×7 Fire Station Emergency Dispatch',
        actionLabel: 'Call 101',
        href: 'tel:101'
      },
      {
        name: 'Tumakuru Disaster Management',
        meta: 'Official District Emergency Control Room',
        actionLabel: '0816-2213400',
        href: 'tel:08162213400'
      },
      {
        name: 'Women’s Helpline',
        meta: '24×7 Safety & Support (Police Alt: 1091)',
        actionLabel: 'Call 181',
        href: 'tel:181'
      },
      {
        name: 'Child Helpline (Childline)',
        meta: '24×7 Child Protection & Emergency Care',
        actionLabel: 'Call 1098',
        href: 'tel:1098'
      },
      {
        name: 'Cyber Crime Helpline',
        meta: 'Online Financial Fraud & Cyber Reporting',
        actionLabel: 'Call 1930',
        href: 'tel:1930'
      },
      {
        name: 'Crime Stopper (Karnataka Police)',
        meta: 'Anonymous Crime Tips & Alerts',
        actionLabel: 'Call 1090',
        href: 'tel:1090'
      }
    ],
    civic: [
      {
        name: 'BESCOM Power Helpline',
        meta: 'Tumakuru Electricity Outages & Line Faults',
        actionLabel: 'Call 1912',
        href: 'tel:1912'
      },
      {
        name: 'Health & Blood Bank (Arogya Sahayavani)',
        meta: '24×7 Medical Advice & Blood Availability',
        actionLabel: 'Call 104',
        href: 'tel:104'
      },
      {
        name: 'NH-48 Highway Emergency (NHAI)',
        meta: 'Roadside Rescue & Highway Ambulance',
        actionLabel: 'Call 1033',
        href: 'tel:1033'
      },
      {
        name: 'Indian Railways Enquiry & Security',
        meta: 'Live Train Help & Onboard Assistance',
        actionLabel: 'Call 139',
        href: 'tel:139'
      },
      {
        name: 'Senior Citizens Helpline (Elder Line)',
        meta: 'Assistance & Support for Elders',
        actionLabel: 'Call 14567',
        href: 'tel:14567'
      },
      {
        name: 'Citizen’s Call Center (Tumakuru)',
        meta: 'District Civic Services & Grievances',
        actionLabel: 'Call 155304',
        href: 'tel:155304'
      },
      {
        name: 'DC Office (Mini Vidhan Soudha)',
        meta: 'Tumakuru Deputy Commissioner Office',
        actionLabel: '0816-2278718',
        href: 'tel:08162278718'
      },
      {
        name: 'Tumakuru City Corporation',
        meta: 'Town Hall · Municipal Civic Desk',
        actionLabel: '94498 72562',
        href: 'tel:+919449872562'
      },
      {
        name: 'Tumakuru RTO Office (KA-06)',
        meta: 'BH Road · Transport & Licensing',
        actionLabel: '0816-2278473',
        href: 'tel:08162278473'
      },
      {
        name: 'District Police Sub-Division',
        meta: 'Tumakuru Town Sub-Division Office',
        actionLabel: '0816-2272340',
        href: 'tel:08162272340'
      }
    ],
    hospitals: [
      {
        name: 'Tumakuru District Government Hospital',
        meta: 'BH Road · 24×7 Trauma & General Care',
        actionLabel: 'Directions',
        href: 'https://www.google.com/maps/search/?api=1&query=District+Hospital+Tumakuru',
        external: true
      },
      {
        name: 'Siddaganga Medical College & Hospital',
        meta: 'BH Road · Multi-Specialty Tertiary Care',
        actionLabel: 'Directions',
        href: 'https://www.google.com/maps/search/?api=1&query=Siddaganga+Hospital+Tumakuru',
        external: true
      },
      {
        name: 'Shridevi Institute of Medical Sciences',
        meta: 'Sira Road · NH-48 Emergency & Specialty',
        actionLabel: 'Directions',
        href: 'https://www.google.com/maps/search/?api=1&query=Shridevi+Hospital+Sira+Road+Tumakuru',
        external: true
      },
      {
        name: 'Sri Siddhartha Medical College Hospital',
        meta: 'Agalakote · BH Road West',
        actionLabel: 'Directions',
        href: 'https://www.google.com/maps/search/?api=1&query=Sri+Siddhartha+Medical+College+Hospital+Tumakuru',
        external: true
      }
    ],
    campusesAndMovies: [
      {
        name: 'Siddaganga Institute of Technology (SIT)',
        meta: 'BH Road · Premier Engineering Campus',
        actionLabel: 'Website',
        href: 'https://www.sit.ac.in/',
        external: true
      },
      {
        name: 'Tumkur University',
        meta: 'BH Road · Vishwavidyanilaya Campus',
        actionLabel: 'Website',
        href: 'https://tumkuruniversity.ac.in/',
        external: true
      },
      {
        name: 'Tumakuru Cinema Showtimes',
        meta: 'Gayatri, Krishna, Maruthi & City Screens',
        actionLabel: 'BookMyShow',
        href: 'https://in.bookmyshow.com/explore/movies-tumakuru',
        external: true
      },
      {
        name: 'Official District Portal',
        meta: 'tumkur.nic.in · Public Utilities & Notices',
        actionLabel: 'Open Portal',
        href: 'https://tumkur.nic.in/en/helpline/',
        external: true
      }
    ]
  }
};


