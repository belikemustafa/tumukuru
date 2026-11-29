/* ==========================================================================
   TUMAKURU — Main Application Controller
   Happenings, Commute, Calendar, Explore, Weekend Trails,
   Utilities Drawer, Offline PWA Service Worker, IST Clock & Scrollspy
   ========================================================================== */

(function () {
  let activeCategory = 'all';
  let searchQuery = '';

  function t(key, fallback) {
    return window.TUMAKURU_I18N ? window.TUMAKURU_I18N.t(key) : fallback;
  }

  function renderHappenings() {
    const grid = document.getElementById('pulse-grid');
    if (!grid) return;

    grid.innerHTML = window.TUMAKURU_DATA.happenings
      .map(
        (h) => `
        <article class="pulse-card">
          <div>
            <div class="pulse-meta">
              <span class="pulse-tag">${h.tag}</span>
              <span>${h.date}</span>
            </div>
            <h3 style="margin-top:8px">${h.title}</h3>
            <p style="margin-top:6px">${h.summary}</p>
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
      return;
    }

    grid.innerHTML = filtered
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
              <div class="place-signature" style="margin-top:4px">${p.signature}</div>
              <p class="place-desc" style="margin-top:8px">${p.description}</p>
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
  }

  function renderUtilitiesDrawer() {
    const data = window.TUMAKURU_DATA.utilities;
    const renderGroup = (elId, items) => {
      const container = document.getElementById(elId);
      if (!container) return;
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
      closeBtn?.focus();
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
        document.querySelectorAll('[data-place-cat]').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.placeCat === activeCategory)
        );
        renderPlaces();
      });
    });

    const searchInput = document.getElementById('place-search');
    if (searchInput) {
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
        { threshold: 0.08 }
      );
      reveals.forEach((el) => revObs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    const sections = ['pulse', 'weather', 'map', 'explore', 'news']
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

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    startIstClock();
    renderHappenings();
    renderCommute();
    renderEvents();
    renderTrails();
    renderPlaces();
    renderUtilitiesDrawer();
    initUtilitiesDrawer();
    initExploreControls();
    initOfflineAndPwa();
    initScrollAndReveal();

    window.addEventListener('tumakuru:langchange', () => {
      renderPlaces();
      renderTrails();
    });
  });
})();
