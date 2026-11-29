/* ==========================================================================
   TUMAKURU — Main Application Controller
   Happenings, Explore Filter/Search, IST Clock, Theme & Scrollspy
   ========================================================================== */

(function () {
  let activeCategory = 'all';
  let searchQuery = '';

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

  function renderPlaces() {
    const grid = document.getElementById('places-grid');
    if (!grid) return;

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
                Directions
              </a>
            </div>
          </article>
        `;
      })
      .join('');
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

    // Banner quick-jump buttons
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

  function initScrollAndReveal() {
    // Subtle reveal on scroll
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

    // Active section scrollspy for both desktop nav & mobile bottom bar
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
    renderPlaces();
    initExploreControls();
    initScrollAndReveal();
  });
})();
