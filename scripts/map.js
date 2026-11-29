/* ==========================================================================
   TUMAKURU — Interactive 10-Taluk District Map & Live OpenStreetMap Switcher
   ========================================================================== */

(function () {
  const taluks = window.TUMAKURU_DATA.taluks;
  let activeId = 'tumakuru';
  let mode = 'taluks'; // 'taluks' | 'street'

  function getActiveTaluk() {
    return taluks.find((t) => t.id === activeId) || taluks[0];
  }

  function renderSvgMap() {
    const svg = document.getElementById('tumakuru-map-svg');
    if (!svg) return;

    const shapesHtml = taluks
      .map((t) => {
        const isActive = t.id === activeId;
        const shortLabel = t.id === 'chikkanayakanahalli' ? 'C.N. Halli' : t.name;
        return `
          <g class="taluk-group" data-taluk-id="${t.id}" tabindex="0" role="button" aria-label="${t.name} Taluk (${t.kn})">
            <path class="taluk-shape ${isActive ? 'is-active' : ''}" d="${t.path}"></path>
            <text class="taluk-label ${isActive ? 'is-active' : ''}" x="${t.labelX}" y="${t.labelY}">${shortLabel}</text>
            ${
              t.id === 'tumakuru'
                ? `<circle cx="316" cy="326" r="4" fill="${isActive ? 'var(--warm)' : 'var(--accent)'}" stroke="var(--bg)" stroke-width="1.5"></circle>`
                : ''
            }
          </g>
        `;
      })
      .join('');

    svg.innerHTML = `
      <!-- Subtle cartographic boundary labels for bordering districts -->
      <text class="neighbor-label" x="155" y="106">Chitradurga</text>
      <text class="neighbor-label" x="304" y="96">Andhra Pradesh</text>
      <text class="neighbor-label" x="456" y="198">Chikkaballapura</text>
      <text class="neighbor-label" x="454" y="330">Bengaluru Rural</text>
      <text class="neighbor-label" x="424" y="452">Ramanagara</text>
      <text class="neighbor-label" x="268" y="522">Mandya</text>
      <text class="neighbor-label" x="78" y="466">Hassan</text>
      <text class="neighbor-label" x="48" y="218">Chikkamagaluru</text>

      <!-- Madakasira corridor arc connecting Pavagada exclave to mainland Tumakuru -->
      <path class="exclave-arc" d="M 358,154 Q 374,132 396,120"></path>
      <text class="neighbor-label" x="342" y="128" style="font-size:7.5px;opacity:0.8">AP Corridor</text>

      <!-- All 10 Tumakuru District Taluks -->
      ${shapesHtml}

      <!-- Subtle NH-48 Highway trace (Sira -> Tumakuru -> Bengaluru) -->
      <path class="highway-path" d="M 162,138 Q 228,236 316,326 T 404,386"></path>
      <text class="neighbor-label" x="426" y="394" style="font-size:8px;fill:var(--warm)">NH-48 → BLR</text>

      <!-- Minimalist North Compass -->
      <g transform="translate(514, 482)" opacity="0.65">
        <circle cx="0" cy="0" r="16" fill="none" stroke="currentColor" stroke-width="1"></circle>
        <path d="M 0,-11 L 3.5,2 L 0,-1 L -3.5,2 Z" fill="var(--warm)"></path>
        <text x="0" y="11" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">N</text>
      </g>
    `;

    svg.querySelectorAll('.taluk-group').forEach((g) => {
      const selectHandler = () => selectTaluk(g.dataset.talukId);
      g.addEventListener('click', selectHandler);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectHandler();
        }
      });
    });
  }

  function renderChipBar() {
    const bar = document.getElementById('taluk-chip-bar');
    if (!bar) return;
    bar.innerHTML = taluks
      .map(
        (t) => `
        <button type="button" class="chip-btn ${t.id === activeId ? 'is-active' : ''}" data-chip-taluk="${t.id}">
          ${t.name}
        </button>
      `
      )
      .join('');

    bar.querySelectorAll('[data-chip-taluk]').forEach((btn) => {
      btn.addEventListener('click', () => selectTaluk(btn.dataset.chipTaluk));
    });
  }

  function renderInspector() {
    const t = getActiveTaluk();
    document.getElementById('inspector-name').textContent = `${t.name} Taluk`;
    document.getElementById('inspector-kn').textContent = `${t.kn} · ${t.knownFor}`;
    document.getElementById('inspector-badge').textContent = t.badge;
    document.getElementById('inspector-dist').textContent = t.distance;
    document.getElementById('inspector-elev').textContent = t.elevation;
    document.getElementById('inspector-coords').textContent = `${t.lat.toFixed(2)}°N, ${t.lon.toFixed(2)}°E`;
    document.getElementById('inspector-desc').textContent = t.description;

    const listEl = document.getElementById('inspector-highlights');
    listEl.innerHTML = t.highlights.map((item) => `<li>${item}</li>`).join('');

    const mapsBtn = document.getElementById('inspector-maps-link');
    mapsBtn.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      t.name + ' Taluk Tumakuru Karnataka'
    )}`;

    const weatherBtn = document.getElementById('inspector-weather-btn');
    weatherBtn.onclick = () => {
      window.TUMAKURU_WEATHER?.loadTaluk(t.id);
    };
  }

  function updateStreetMap() {
    const frame = document.getElementById('osm-iframe');
    if (!frame) return;
    const t = getActiveTaluk();
    const delta = 0.14;
    const bbox = `${(t.lon - delta).toFixed(4)}%2C${(t.lat - delta).toFixed(4)}%2C${(
      t.lon + delta
    ).toFixed(4)}%2C${(t.lat + delta).toFixed(4)}`;
    frame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${t.lat}%2C${t.lon}`;
  }

  function selectTaluk(talukId) {
    activeId = talukId;
    renderSvgMap();
    renderChipBar();
    renderInspector();
    if (mode === 'street') {
      updateStreetMap();
    }
  }

  function setMapMode(nextMode) {
    mode = nextMode;
    const svgStage = document.getElementById('svg-map-stage');
    const osmStage = document.getElementById('osm-map-stage');

    document.querySelectorAll('[data-map-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.mapMode === mode);
    });

    if (mode === 'street') {
      svgStage.hidden = true;
      osmStage.hidden = false;
      updateStreetMap();
    } else {
      svgStage.hidden = false;
      osmStage.hidden = true;
    }
  }

  function initMap() {
    document.querySelectorAll('[data-map-mode]').forEach((btn) => {
      btn.addEventListener('click', () => setMapMode(btn.dataset.mapMode));
    });

    renderSvgMap();
    renderChipBar();
    renderInspector();
  }

  document.addEventListener('DOMContentLoaded', initMap);
})();
