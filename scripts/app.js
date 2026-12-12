/* ==========================================================================
   TUMAKURU — Main Application Controller
   Phone-First Compact & Extendable Sections, Commute, Calendar,
   Explore, Weekend Trails, Utilities Drawer, Offline PWA & Scrollspy
   ========================================================================== */

(function () {
  const PULSE_COMPACT_COUNT = 2;
  const PLACES_COMPACT_COUNT = 4;

  let activeCategory = 'all';
  let searchQuery = '';
  let pulseExpanded = false;
  let placesExpanded = false;
  let weatherExpanded = window.innerWidth >= 960;
  let talukExpanded = window.innerWidth >= 960;

  function isKn() {
    return window.TUMAKURU_I18N && window.TUMAKURU_I18N.getLang() === 'kn';
  }

  function t(key, fallback) {
    return window.TUMAKURU_I18N ? window.TUMAKURU_I18N.t(key) : fallback;
  }

  function renderHappenings() {
    const grid = document.getElementById('pulse-grid');
    const moreBtn = document.getElementById('pulse-more-btn');
    if (!grid) return;

    const all = window.TUMAKURU_DATA.happenings;
    const defaultCount = window.innerWidth >= 960 ? 3 : PULSE_COMPACT_COUNT;
    const visible = pulseExpanded ? all : all.slice(0, defaultCount);

    grid.innerHTML = visible
      .map(
        (h) => `
        <article class="pulse-card">
          <div>
            <div class="pulse-meta">
              <span class="pulse-tag">${h.tag}</span>
              <span>${h.date}</span>
            </div>
            <h3 style="margin-top:6px">${h.title}</h3>
            <p style="margin-top:4px">${h.summary}</p>
          </div>
          <div class="pulse-footer">
            <span>${h.location}</span>
            <a class="text-link" href="${h.url}" target="_blank" rel="noopener noreferrer">
              Read
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
            </a>
          </div>
        </article>
      `
      )
      .join('');

    if (moreBtn) {
      moreBtn.textContent = pulseExpanded
        ? isKn()
          ? 'ಕಡಿಮೆ ತೋರಿಸಿ ↑'
          : 'Show fewer updates ↑'
        : isKn()
          ? `ಎಲ್ಲಾ ${all.length} ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ನೋಡಿ ↓`
          : `Show all ${all.length} updates ↓`;
    }
  }

  function renderCommute() {
    const grid = document.getElementById('commute-grid');
    if (!grid) return;

    grid.innerHTML = window.TUMAKURU_DATA.commute
      .map(
        (c) => `
        <article class="commute-card">
          <div>
            <div class="pulse-meta">
              <span class="pulse-tag">${c.mode}</span>
              <span class="tnum">${c.duration}</span>
            </div>
            <h3 style="margin-top:8px">${c.title}</h3>
            <p style="margin-top:6px">${c.details}</p>
            <div class="commute-pills">
              ${c.highlights.map((tag) => `<span class="meta-pill">${tag}</span>`).join('')}
            </div>
          </div>
          <div class="commute-actions">
            ${c.actions
              .map(
                (a) => `
                <a class="maps-pill" href="${a.url}" target="_blank" rel="noopener noreferrer">
                  ${a.label}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
                </a>
              `
              )
              .join('')}
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderEvents() {
    const strip = document.getElementById('events-grid');
    if (!strip) return;

    strip.innerHTML = window.TUMAKURU_DATA.events
      .map(
        (ev) => `
        <article class="event-card">
          <div class="event-window tnum">${ev.window}</div>
          <div class="event-type">${ev.type}</div>
          <h3 class="event-name">${ev.name}</h3>
          <div class="event-place">${ev.place}</div>
          <p class="event-note">${ev.note}</p>
        </article>
      `
      )
      .join('');
  }

  function renderTrails() {
    const grid = document.getElementById('trails-grid');
    if (!grid) return;
    const routeBtnLabel = t('openRouteBtn', 'Open Multi-Stop Route');

    grid.innerHTML = window.TUMAKURU_DATA.trails
      .map(
        (tr) => `
        <article class="trail-card">
          <div>
            <div class="pulse-meta">
              <span class="pulse-tag">${tr.duration}</span>
              <span class="tnum">${tr.bestStart}</span>
            </div>
            <h3 class="trail-title">${tr.title}</h3>
            <p class="trail-desc">${tr.description}</p>
            <div class="trail-stops" aria-label="Route stops">
              ${tr.stops
                .map((s, idx) =>
                  idx < tr.stops.length - 1
                    ? `<span class="trail-stop">${s}</span><span class="trail-arrow" aria-hidden="true">→</span>`
                    : `<span class="trail-stop">${s}</span>`
                )
                .join('')}
            </div>
          </div>
          <div class="trail-foot">
            <a class="btn btn-secondary" href="${tr.routeUrl}" target="_blank" rel="noopener noreferrer" style="width:100%">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>
              <span>${routeBtnLabel}</span>
            </a>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderPlaces() {
    const grid = document.getElementById('places-grid');
    const moreWrap = document.getElementById('places-more-wrap');
    const moreBtn = document.getElementById('places-more-btn');
    if (!grid) return;

    const dirLabel = t('directions', 'Directions');
    const q = searchQuery.trim().toLowerCase();
    const filtered = window.TUMAKURU_DATA.places.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.area.toLowerCase().includes(q) ||
        p.signature.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
      );
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          No Tumakuru spots matched “${searchQuery}”. Try searching for <strong>Thatte Idli</strong>, <strong>MG Road</strong>, <strong>SS Puram</strong>, or <strong>Hills</strong>.
        </div>
      `;
      if (moreWrap) moreWrap.hidden = true;
      return;
    }

    const defaultCount = window.innerWidth >= 960 ? 6 : PLACES_COMPACT_COUNT;
    const shouldShowAll = placesExpanded || q.length > 0;
    const visible = shouldShowAll ? filtered : filtered.slice(0, defaultCount);

    grid.innerHTML = visible
      .map((p) => {
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.mapsQuery)}`;
        return `
          <article class="place-card">
            <div>
              <div class="place-top">
                <span class="place-cat">${p.categoryLabel}</span>
                <span class="place-area">${p.area}</span>
              </div>
              <h3 class="place-name">${p.name}</h3>
              <div class="place-signature" style="margin-top:3px">${p.signature}</div>
              <p class="place-desc" style="margin-top:6px">${p.description}</p>
            </div>
            <div class="place-foot">
              <span>${p.hours}</span>
              <a class="maps-pill" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                ${dirLabel}
              </a>
            </div>
          </article>
        `;
      })
      .join('');

    if (moreWrap && moreBtn) {
      if (filtered.length <= defaultCount || q.length > 0) {
        moreWrap.hidden = true;
      } else {
        moreWrap.hidden = false;
        moreBtn.textContent = placesExpanded
          ? isKn()
            ? 'ಕಡಿಮೆ ಸ್ಥಳ ತೋರಿಸಿ ↑'
            : 'Show fewer spots ↑'
          : isKn()
            ? `ಎಲ್ಲಾ ${filtered.length} ಸ್ಥಳಗಳನ್ನು ನೋಡಿ ↓`
            : `Show all ${filtered.length} spots ↓`;
      }
    }
  }

  function syncWeatherExpandUi() {
    const btn = document.getElementById('weather-expand-btn');
    const label = document.getElementById('weather-expand-label');
    document.querySelectorAll('[data-collapsible-group="weather-full"]').forEach((el) => {
      el.classList.toggle('is-open', weatherExpanded);
    });
    if (btn) btn.setAttribute('aria-expanded', String(weatherExpanded));
    if (label) {
      label.textContent = weatherExpanded
        ? t('collapseForecast', 'Hide detailed forecast')
        : t('expandForecast', '18-hr, 7-day & detailed stats');
    }
  }

  function syncTalukExpandUi() {
    const btn = document.getElementById('taluk-expand-btn');
    const label = document.getElementById('taluk-expand-label');
    const region = document.getElementById('taluk-details-region');
    if (region) region.classList.toggle('is-open', talukExpanded);
    if (btn) btn.setAttribute('aria-expanded', String(talukExpanded));
    if (label) {
      label.textContent = talukExpanded
        ? t('talukLess', 'Hide taluk details')
        : t('talukMore', 'Description & notable places');
    }
  }

  function initExpandables() {
    // Generic accordion boxes (Commute, Calendar, Weekend Trails, News Desks)
    document.querySelectorAll('[data-accordion]').forEach((box) => {
      const trigger = box.querySelector('.accordion-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const nextOpen = !box.classList.contains('is-open');
        box.classList.toggle('is-open', nextOpen);
        trigger.setAttribute('aria-expanded', String(nextOpen));
      });
    });

    // Pulse "Show all / less"
    document.getElementById('pulse-more-btn')?.addEventListener('click', () => {
      pulseExpanded = !pulseExpanded;
      renderHappenings();
    });

    // Explore "Show all / less"
    document.getElementById('places-more-btn')?.addEventListener('click', () => {
      placesExpanded = !placesExpanded;
      renderPlaces();
    });

    // Weather compact/extended toggle
    syncWeatherExpandUi();
    document.getElementById('weather-expand-btn')?.addEventListener('click', () => {
      weatherExpanded = !weatherExpanded;
      syncWeatherExpandUi();
    });

    // Taluk inspector compact/extended toggle
    syncTalukExpandUi();
    document.getElementById('taluk-expand-btn')?.addEventListener('click', () => {
      talukExpanded = !talukExpanded;
      syncTalukExpandUi();
    });

    // General Information compact/extended toggle
    const infoBtn = document.getElementById('info-expand-btn');
    const infoRegion = document.getElementById('info-facts-region');
    const infoLabel = document.getElementById('info-expand-label');
    let infoExpanded = false;
    window._syncInfoExpand = () => {
      if (infoRegion) infoRegion.classList.toggle('is-open', infoExpanded);
      if (infoBtn) infoBtn.setAttribute('aria-expanded', String(infoExpanded));
      if (infoLabel) {
        infoLabel.textContent = infoExpanded
          ? t('infoLess', 'Hide district facts')
          : t('infoMore', 'All official district facts (Area, RTO, PINs & History)');
      }
    };
    window._syncInfoExpand();
    infoBtn?.addEventListener('click', () => {
      infoExpanded = !infoExpanded;
      window._syncInfoExpand();
    });
  }

  function renderGeneralInfo() {
    const info = window.TUMAKURU_DATA.generalInfo;
    if (!info) return;

    const hiGrid = document.getElementById('info-highlights-grid');
    if (hiGrid) {
      hiGrid.innerHTML = info.highlights
        .map(
          (item) => `
          <div class="info-stat-card">
            <span class="info-stat-label">${item.label}</span>
            <span class="info-stat-value tnum">${item.value}</span>
            <span class="info-stat-note">${item.note}</span>
          </div>
        `
        )
        .join('');
    }

    const factsList = document.getElementById('info-facts-list');
    if (factsList) {
      factsList.innerHTML = info.facts
        .map(
          (f) => `
          <div class="info-fact-row">
            <span class="info-fact-key">${f.label}</span>
            <span class="info-fact-val">${f.value}</span>
          </div>
        `
        )
        .join('');
    }
  }

  function renderUtilitiesDrawer() {
    const data = window.TUMAKURU_DATA.utilities;
    const renderGroup = (elId, items) => {
      const container = document.getElementById(elId);
      if (!container || !items) return;
      container.innerHTML = items
        .map((item) => {
          const attrs = item.external ? 'target="_blank" rel="noopener noreferrer"' : '';
          return `
            <div class="util-row">
              <div style="min-width:0">
                <div class="util-name">${item.name}</div>
                <div class="util-meta">${item.meta}</div>
              </div>
              <a class="maps-pill" href="${item.href}" ${attrs}>${item.actionLabel}</a>
            </div>
          `;
        })
        .join('');
    };

    renderGroup('util-emergency-list', data.emergency);
    renderGroup('util-civic-list', data.civic);
    renderGroup('util-hospitals-list', data.hospitals);
    renderGroup('util-campuses-list', data.campusesAndMovies);
  }

  function initUtilitiesDrawer() {
    const backdrop = document.getElementById('utilities-backdrop');
    const drawer = document.getElementById('utilities-drawer');
    const closeBtn = document.getElementById('utilities-close-btn');
    if (!backdrop || !drawer) return;

    function openDrawer() {
      backdrop.hidden = false;
      requestAnimationFrame(() => backdrop.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
      try {
        closeBtn?.focus({ preventScroll: true });
      } catch (_err) {
        closeBtn?.focus();
      }
    }

    function closeDrawer() {
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(() => {
        backdrop.hidden = true;
      }, 220);
    }

    document.querySelectorAll('[data-open-utilities]').forEach((btn) => {
      btn.addEventListener('click', openDrawer);
    });

    closeBtn?.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeDrawer();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !backdrop.hidden) closeDrawer();
    });
  }

  function initExploreControls() {
    document.querySelectorAll('[data-place-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.placeCat;
        placesExpanded = false;
        document.querySelectorAll('[data-place-cat]').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.placeCat === activeCategory)
        );
        renderPlaces();
      });
    });

    const searchInput = document.getElementById('place-search');
    const placesGrid = document.getElementById('places-grid');
    if (searchInput) {
      searchInput.addEventListener('focus', () => {
        if (placesGrid && placesGrid.offsetHeight > 0) {
          placesGrid.style.minHeight = `${placesGrid.offsetHeight}px`;
        }
      });
      searchInput.addEventListener('blur', () => {
        if (placesGrid) {
          setTimeout(() => {
            if (document.activeElement !== searchInput) {
              placesGrid.style.minHeight = '';
            }
          }, 160);
        }
      });
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          searchInput.blur();
        }
      });
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderPlaces();
      });
    }

    document.getElementById('jump-food-btn')?.addEventListener('click', () => {
      document.querySelector('[data-place-cat="restaurants"]')?.click();
      document.getElementById('places-grid')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    document.getElementById('jump-landmarks-btn')?.addEventListener('click', () => {
      document.querySelector('[data-place-cat="landmarks"]')?.click();
      document.getElementById('places-grid')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  function startIstClock() {
    const el = document.getElementById('hero-ist-time');
    if (!el) return;

    function tick() {
      const now = new Date();
      const ist = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      el.textContent = `${ist} IST`;
    }

    tick();
    setInterval(tick, 15000);
  }

  function initTheme() {
    const btn = document.getElementById('theme-toggle');
    const saved = localStorage.getItem('tumakuru-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved || (prefersDark ? 'dark' : 'light');

    function applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      const sunIcon = document.getElementById('icon-sun');
      const moonIcon = document.getElementById('icon-moon');
      if (sunIcon && moonIcon) {
        sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
        moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
      }
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#121513' : '#F6F3EC');
      }
    }

    applyTheme(initial);

    btn?.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem('tumakuru-theme', next);
      applyTheme(next);
    });
  }

  function initOfflineAndPwa() {
    const banner = document.getElementById('offline-banner');
    function syncOnlineState() {
      if (!banner) return;
      banner.hidden = navigator.onLine;
    }
    window.addEventListener('online', syncOnlineState);
    window.addEventListener('offline', syncOnlineState);
    syncOnlineState();

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function initScrollAndReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05 }
      );
      reveals.forEach((el) => revObs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    const sections = ['weather', 'pulse', 'news', 'explore', 'map']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const navLinks = document.querySelectorAll('[data-nav-target]');

    function setActiveNav(id) {
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.navTarget === id);
      });
    }

    if ('IntersectionObserver' in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.id);
            }
          });
        },
        { rootMargin: '-28% 0px -58% 0px' }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  function initKeyboardStability() {
    const NON_TEXT_INPUT_TYPES = new Set([
      'checkbox',
      'radio',
      'button',
      'submit',
      'reset',
      'range',
      'file',
      'color',
      'hidden',
      'image'
    ]);

    function isTextInput(el) {
      if (!el || el.nodeType !== 1) return false;
      const tag = el.tagName;
      if (tag === 'TEXTAREA') return true;
      if (tag === 'INPUT') {
        const type = (el.getAttribute('type') || 'text').toLowerCase();
        return !NON_TEXT_INPUT_TYPES.has(type);
      }
      return Boolean(el.isContentEditable);
    }

    let lastWidth = window.innerWidth;
    let preFocusScrollY = null;
    let focusRestoreTimer = null;
    let blurRestoreTimer = null;

    function updateStableVh(force) {
      const w = window.innerWidth;
      if (!force) {
        // Ignore height-only resizes while a text input is focused (virtual keyboard popup)
        if (isTextInput(document.activeElement) && Math.abs(w - lastWidth) < 2) {
          return;
        }
        if (Math.abs(w - lastWidth) < 2) {
          return;
        }
      }
      lastWidth = w;
      document.documentElement.style.setProperty('--stable-vh', `${window.innerHeight * 0.01}px`);
    }

    updateStableVh(true);

    window.addEventListener(
      'resize',
      () => {
        updateStableVh(false);
      },
      { passive: true }
    );

    window.addEventListener(
      'orientationchange',
      () => {
        setTimeout(() => updateStableVh(true), 250);
      },
      { passive: true }
    );

    // Capture scroll position immediately before focusing an input
    document.addEventListener(
      'pointerdown',
      (e) => {
        if (isTextInput(e.target)) {
          preFocusScrollY = window.scrollY;
        }
      },
      { passive: true, capture: true }
    );

    function instantScrollTo(y) {
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const targetY = Math.min(Math.max(0, y), maxY);
      const html = document.documentElement;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, targetY);
      html.style.scrollBehavior = prevBehavior;
    }

    document.addEventListener('focusin', (e) => {
      if (!isTextInput(e.target)) return;
      clearTimeout(blurRestoreTimer);
      clearTimeout(focusRestoreTimer);

      const savedY = preFocusScrollY !== null ? preFocusScrollY : window.scrollY;
      preFocusScrollY = savedY;

      const isMobileViewport =
        window.matchMedia && window.matchMedia('(max-width: 959px), (pointer: coarse)').matches;
      if (isMobileViewport) {
        document.body.classList.add('kb-open');
      }

      // Prevent large accidental focus jumps while ensuring the focused input remains visible
      focusRestoreTimer = setTimeout(() => {
        if (!isTextInput(document.activeElement)) return;
        const rect = document.activeElement.getBoundingClientRect();
        const vvHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
        if (rect.top < 72 || rect.bottom > vvHeight - 16) {
          const desiredY = Math.max(0, window.scrollY + rect.top - Math.min(120, vvHeight * 0.25));
          instantScrollTo(desiredY);
        }
      }, 120);
    });

    document.addEventListener('focusout', (e) => {
      if (!isTextInput(e.target)) return;
      clearTimeout(focusRestoreTimer);
      clearTimeout(blurRestoreTimer);

      blurRestoreTimer = setTimeout(() => {
        if (isTextInput(document.activeElement)) return;
        document.body.classList.remove('kb-open');

        // Prevent iOS Safari from leaving the page shifted or blank at the bottom on keyboard close
        const vv = window.visualViewport;
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (window.scrollY > maxY || window.scrollY < 0 || (vv && vv.offsetTop > 0)) {
          instantScrollTo(Math.min(Math.max(0, window.scrollY), maxY));
        } else if (preFocusScrollY !== null && Math.abs(window.scrollY - preFocusScrollY) > 160) {
          instantScrollTo(preFocusScrollY);
        }
        preFocusScrollY = null;
      }, 140);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initKeyboardStability();
    initTheme();
    startIstClock();
    renderHappenings();
    renderCommute();
    renderEvents();
    renderTrails();
    renderPlaces();
    renderGeneralInfo();
    renderUtilitiesDrawer();
    initUtilitiesDrawer();
    initExploreControls();
    initExpandables();
    initOfflineAndPwa();
    initScrollAndReveal();

    window.addEventListener('tumakuru:langchange', () => {
      renderHappenings();
      renderPlaces();
      renderTrails();
      syncWeatherExpandUi();
      syncTalukExpandUi();
      window._syncInfoExpand?.();
    });
  });
})();
