/* ==========================================================================
   TUMAKURU — Interactive 10-Taluk Map + Civic Place Layers (Police, Hospitals,
   Stadiums, Important Places) + Live OpenStreetMap Switcher
   ========================================================================== */

(function () {
  const taluks = window.TUMAKURU_DATA.taluks;
  const mapLayers = window.TUMAKURU_DATA.mapLayers;

  let activeLayer = 'taluks'; // 'taluks' | 'police' | 'hospitals' | 'stadiums' | 'important'
  let activeTalukId = 'tumakuru';
  let activePinId = null;
  let mode = 'taluks'; // 'taluks' (SVG) | 'street' (OSM iframe)

  function getActiveTaluk() {
    return taluks.find((t) => t.id === activeTalukId) || taluks[0];
  }

  function getActiveLayerConfig() {
    return mapLayers[activeLayer] || null;
  }

  function getActivePin() {
    const cfg = getActiveLayerConfig();
    if (!cfg) return null;
    return cfg.items.find((i) => i.id === activePinId) || cfg.items[0];
  }

  function renderSvgMap() {
    const svg = document.getElementById('tumakuru-map-svg');
    if (!svg) return;

    const isLayerMode = activeLayer !== 'taluks';
    const layerCfg = getActiveLayerConfig();
    const selectedPin = getActivePin();

    const shapesHtml = taluks
      .map((t) => {
        const isActive = !isLayerMode && t.id === activeTalukId;
        const shortLabel = t.id === 'chikkanayakanahalli' ? 'C.N. Halli' : t.name;
        return `
          <g class="taluk-group" data-taluk-id="${t.id}" tabindex="0" role="button" aria-label="${t.name} Taluk (${t.kn})">
            <path class="taluk-shape ${isActive ? 'is-active' : ''} ${isLayerMode ? 'is-dimmed' : ''}" d="${t.path}"></path>
            <text class="taluk-label ${isActive ? 'is-active' : ''} ${isLayerMode ? 'is-dimmed' : ''}" x="${t.labelX}" y="${t.labelY}">${shortLabel}</text>
            ${
              !isLayerMode && t.id === 'tumakuru'
                ? `<circle cx="316" cy="326" r="4" fill="${isActive ? 'var(--warm)' : 'var(--accent)'}" stroke="var(--bg)" stroke-width="1.5"></circle>`
                : ''
            }
          </g>
        `;
      })
      .join('');

    let pinsHtml = '';
    if (isLayerMode && layerCfg) {
      pinsHtml = layerCfg.items
        .map((item, idx) => {
          const isSelected = selectedPin && selectedPin.id === item.id;
          return `
            <g class="map-pin-group ${isSelected ? 'is-selected' : ''}" data-pin-id="${item.id}" tabindex="0" role="button" aria-label="${item.name}">
              ${
                isSelected
                  ? `<circle cx="${item.svgX}" cy="${item.svgY}" r="14" fill="${layerCfg.color}" opacity="0.24"></circle>`
                  : ''
              }
              <circle cx="${item.svgX}" cy="${item.svgY}" r="${isSelected ? 8.5 : 6.5}" fill="${layerCfg.color}" stroke="#ffffff" stroke-width="2"></circle>
              <text x="${item.svgX}" y="${item.svgY + 3}" text-anchor="middle" font-size="8" font-weight="700" fill="#ffffff" pointer-events="none">${idx + 1}</text>
            </g>
          `;
        })
        .join('');
    }

    svg.innerHTML = `
      <!-- Bordering districts -->
      <text class="neighbor-label" x="155" y="106">Chitradurga</text>
      <text class="neighbor-label" x="304" y="96">Andhra Pradesh</text>
      <text class="neighbor-label" x="456" y="198">Chikkaballapura</text>
      <text class="neighbor-label" x="454" y="330">Bengaluru Rural</text>
      <text class="neighbor-label" x="424" y="452">Ramanagara</text>
      <text class="neighbor-label" x="268" y="522">Mandya</text>
      <text class="neighbor-label" x="78" y="466">Hassan</text>
      <text class="neighbor-label" x="48" y="218">Chikkamagaluru</text>

      <!-- Madakasira corridor arc connecting Pavagada exclave -->
      <path class="exclave-arc" d="M 358,154 Q 374,132 396,120"></path>
      <text class="neighbor-label" x="342" y="128" style="font-size:7.5px;opacity:0.8">AP Corridor</text>

      <!-- 10 Tumakuru District Taluks -->
      ${shapesHtml}

      <!-- Subtle NH-48 Highway trace -->
      <path class="highway-path" d="M 162,138 Q 228,236 316,326 T 404,386"></path>
      <text class="neighbor-label" x="426" y="394" style="font-size:8px;fill:var(--warm)">NH-48 → BLR</text>

      <!-- Active Layer Pins (Police / Hospitals / Stadiums / Important) -->
      ${pinsHtml}

      <!-- Minimalist North Compass -->
      <g transform="translate(514, 482)" opacity="0.65">
        <circle cx="0" cy="0" r="16" fill="none" stroke="currentColor" stroke-width="1"></circle>
        <path d="M 0,-11 L 3.5,2 L 0,-1 L -3.5,2 Z" fill="var(--warm)"></path>
        <text x="0" y="11" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">N</text>
      </g>
    `;

    svg.querySelectorAll('.taluk-group').forEach((g) => {
      const handler = () => {
        if (activeLayer !== 'taluks') {
          setMapLayer('taluks');
        }
        selectTaluk(g.dataset.talukId);
      };
      g.addEventListener('click', handler);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    });

    svg.querySelectorAll('.map-pin-group').forEach((g) => {
      const handler = (e) => {
        e.stopPropagation();
        selectPin(g.dataset.pinId);
      };
      g.addEventListener('click', handler);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler(e);
        }
      });
    });
  }

  function renderChipBar() {
    const bar = document.getElementById('taluk-chip-bar');
    if (!bar) return;

    if (activeLayer === 'taluks') {
      bar.innerHTML = taluks
        .map(
          (t) => `
          <button type="button" class="chip-btn ${t.id === activeTalukId ? 'is-active' : ''}" data-chip-taluk="${t.id}">
            ${t.name}
          </button>
        `
        )
        .join('');

      bar.querySelectorAll('[data-chip-taluk]').forEach((btn) => {
        btn.addEventListener('click', () => selectTaluk(btn.dataset.chipTaluk));
      });
    } else {
      const cfg = getActiveLayerConfig();
      const selected = getActivePin();
      bar.innerHTML = cfg.items
        .map(
          (item, idx) => `
          <button type="button" class="chip-btn ${selected && selected.id === item.id ? 'is-active' : ''}" data-chip-pin="${item.id}">
            ${idx + 1}. ${item.name}
          </button>
        `
        )
        .join('');

      bar.querySelectorAll('[data-chip-pin]').forEach((btn) => {
        btn.addEventListener('click', () => selectPin(btn.dataset.chipPin));
      });
    }
  }

  function renderInspector() {
    const talukPanel = document.getElementById('taluk-inspector-panel');
    const layerPanel = document.getElementById('layer-inspector-panel');
    if (!talukPanel || !layerPanel) return;

    if (activeLayer === 'taluks') {
      talukPanel.hidden = false;
      layerPanel.hidden = true;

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
    } else {
      talukPanel.hidden = true;
      layerPanel.hidden = false;

      const cfg = getActiveLayerConfig();
      const pin = getActivePin();
      if (!cfg || !pin) return;

      document.getElementById('layer-pin-badge').textContent = cfg.label;
      document.getElementById('layer-pin-badge').style.background = `${cfg.color}1F`;
      document.getElementById('layer-pin-badge').style.color = cfg.color;
      document.getElementById('layer-pin-name').textContent = pin.name;
      document.getElementById('layer-pin-area').textContent = pin.area;
      document.getElementById('layer-pin-note').textContent = pin.note;

      const callBtn = document.getElementById('layer-pin-call');
      if (callBtn) {
        if (pin.phone) {
          callBtn.hidden = false;
          callBtn.href = `tel:${pin.phone.replace(/[^0-9+]/g, '')}`;
          callBtn.textContent = `Call ${pin.phone}`;
        } else {
          callBtn.hidden = true;
        }
      }

      const mapsLink = document.getElementById('layer-pin-maps');
      if (mapsLink) {
        mapsLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          pin.name + ' Tumakuru Karnataka'
        )}`;
      }

      const streetBtn = document.getElementById('layer-pin-street');
      if (streetBtn) {
        streetBtn.onclick = () => {
          setMapMode('street');
          document.getElementById('osm-map-stage')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        };
      }

      // Render compact quick-select list for all spots in this layer
      const listContainer = document.getElementById('layer-items-list');
      if (listContainer) {
        listContainer.innerHTML = cfg.items
          .map(
            (item, idx) => `
            <button type="button" class="layer-list-row ${item.id === pin.id ? 'is-selected' : ''}" data-list-pin="${item.id}">
              <span class="layer-pin-num" style="background:${cfg.color}">${idx + 1}</span>
              <span class="layer-pin-text">
                <strong>${item.name}</strong>
                <span>${item.area}</span>
              </span>
            </button>
          `
          )
          .join('');

        listContainer.querySelectorAll('[data-list-pin]').forEach((btn) => {
          btn.addEventListener('click', () => selectPin(btn.dataset.listPin));
        });
      }
    }
  }

  function updateStreetMap() {
    const frame = document.getElementById('osm-iframe');
    if (!frame) return;

    let lat, lon, delta;
    if (activeLayer !== 'taluks') {
      const pin = getActivePin();
      lat = pin.lat;
      lon = pin.lon;
      delta = 0.015; // Tight street-level zoom for police stations, hospitals, stadiums
    } else {
      const t = getActiveTaluk();
      lat = t.lat;
      lon = t.lon;
      delta = 0.14;
    }

    const bbox = `${(lon - delta).toFixed(4)}%2C${(lat - delta).toFixed(4)}%2C${(
      lon + delta
    ).toFixed(4)}%2C${(lat + delta).toFixed(4)}`;
    frame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
  }

  function selectTaluk(talukId) {
    activeTalukId = talukId;
    renderSvgMap();
    renderChipBar();
    renderInspector();
    if (mode === 'street') updateStreetMap();
  }

  function selectPin(pinId) {
    activePinId = pinId;
    renderSvgMap();
    renderChipBar();
    renderInspector();
    if (mode === 'street') updateStreetMap();
  }

  function setMapLayer(layerKey) {
    activeLayer = layerKey;
    if (layerKey !== 'taluks' && mapLayers[layerKey]) {
      activePinId = mapLayers[layerKey].items[0].id;
    }
    document.querySelectorAll('[data-map-layer]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.mapLayer === activeLayer);
    });
    renderSvgMap();
    renderChipBar();
    renderInspector();
    if (mode === 'street') updateStreetMap();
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

    document.querySelectorAll('[data-map-layer]').forEach((btn) => {
      btn.addEventListener('click', () => setMapLayer(btn.dataset.mapLayer));
    });

    renderSvgMap();
    renderChipBar();
    renderInspector();
  }

  document.addEventListener('DOMContentLoaded', initMap);
})();
