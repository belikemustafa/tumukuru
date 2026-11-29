/* ==========================================================================
   TUMAKURU — Compact & Extendable Breaking News Wire & Instagram Local Pulse
   Loads GitHub Actions static feed (data/live-news.json) first for zero-CORS
   reliability, with bilingual EN/KN filtering & Show More/Less toggles.
   ========================================================================== */

(function () {
  const NEWS_COMPACT_COUNT = 3;
  const INSTA_COMPACT_COUNT = 3;

  let stories = [...window.TUMAKURU_DATA.fallbackNews].map((s) => ({ ...s, lang: s.lang || 'en' }));
  let activeLangFilter = 'all'; // 'all' | 'en' | 'kn'
  let newsExpanded = false;
  let instaExpanded = false;
  let wireSourceLabel = 'Scheduled & Featured Wire';
  let tickerIdx = 0;
  let tickerTimer = null;

  function isKn() {
    return window.TUMAKURU_I18N && window.TUMAKURU_I18N.getLang() === 'kn';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRelativeDate(pubDate) {
    if (!pubDate) return 'Recent';
    const parsed = new Date(pubDate);
    if (Number.isNaN(parsed.getTime())) return pubDate;
    const diffMs = Date.now() - parsed.getTime();
    if (diffMs < 0) {
      return parsed.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    }
    const diffHrs = Math.floor(diffMs / 3600000);
    if (diffHrs < 1) return 'Just now';
    if (diffHrs < 24) return `${diffHrs}h ago`;
    const diffDays = Math.floor(diffHrs / 24);
    if (diffDays <= 6) return `${diffDays}d ago`;
    return parsed.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  function getFilteredStories() {
    if (activeLangFilter === 'all') return stories;
    const filtered = stories.filter((s) => s.lang === activeLangFilter);
    return filtered.length ? filtered : stories;
  }

  function updateTicker() {
    const linkEl = document.getElementById('breaking-ticker-link');
    const pool = getFilteredStories();
    if (!linkEl || !pool.length) return;
    const item = pool[tickerIdx % pool.length];
    linkEl.style.opacity = '0';
    setTimeout(() => {
      linkEl.textContent = `${item.title} — ${item.source}`;
      linkEl.href = item.link;
      linkEl.style.opacity = '1';
    }, 180);
  }

  function startTicker() {
    if (tickerTimer) clearInterval(tickerTimer);
    updateTicker();
    tickerTimer = setInterval(() => {
      const pool = getFilteredStories();
      if (!pool.length) return;
      tickerIdx = (tickerIdx + 1) % pool.length;
      updateTicker();
    }, 5500);
  }

  function renderNewsList() {
    const listEl = document.getElementById('news-wire-list');
    const statusEl = document.getElementById('news-wire-status');
    const moreWrap = document.getElementById('news-more-wrap');
    const moreBtn = document.getElementById('news-more-btn');
    if (!listEl) return;

    if (statusEl) {
      statusEl.innerHTML = `<span class="ticker-dot"></span> ${escapeHtml(wireSourceLabel)}`;
    }

    const pool = getFilteredStories().slice(0, 10);
    const limit = newsExpanded ? pool.length : NEWS_COMPACT_COUNT;
    const visible = pool.slice(0, limit);

    listEl.innerHTML = visible
      .map(
        (item) => `
        <a class="news-item" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">
          <div class="news-item-meta">
            <span class="news-source">${escapeHtml(item.source)}</span>
            <span>·</span>
            <span>${escapeHtml(item.published || formatRelativeDate(item.publishedAt))}</span>
            ${item.category ? `<span>·</span><span>${escapeHtml(item.category)}</span>` : ''}
          </div>
          <div class="news-headline ${item.lang === 'kn' ? 'kn' : ''}">${escapeHtml(item.title)}</div>
          ${item.summary ? `<p class="news-summary ${item.lang === 'kn' ? 'kn' : ''}">${escapeHtml(item.summary)}</p>` : ''}
        </a>
      `
      )
      .join('');

    if (moreWrap && moreBtn) {
      if (pool.length <= NEWS_COMPACT_COUNT) {
        moreWrap.hidden = true;
      } else {
        moreWrap.hidden = false;
        moreBtn.textContent = newsExpanded
          ? isKn()
            ? 'ಕಡಿಮೆ ಸುದ್ದಿ ತೋರಿಸಿ ↑'
            : 'Show fewer headlines ↑'
          : isKn()
            ? `ಎಲ್ಲಾ ${pool.length} ಸುದ್ದಿಗಳನ್ನು ನೋಡಿ ↓`
            : `Show all ${pool.length} headlines ↓`;
      }
    }
  }

  function renderInstagram() {
    const instaList = document.getElementById('insta-pages-list');
    const instaTags = document.getElementById('insta-tags-list');
    const tagsRegion = document.getElementById('insta-tags-region');
    const moreBtn = document.getElementById('insta-more-btn');

    const allPages = window.TUMAKURU_DATA.instagramPages;
    const visiblePages = instaExpanded ? allPages : allPages.slice(0, INSTA_COMPACT_COUNT);

    if (instaList) {
      instaList.innerHTML = visiblePages
        .map(
          (page) => `
          <a class="insta-card" href="${escapeHtml(page.url)}" target="_blank" rel="noopener noreferrer">
            <div class="insta-left">
              <div class="insta-avatar" aria-hidden="true">${escapeHtml(page.monogram)}</div>
              <div style="min-width:0">
                <div class="insta-handle">${escapeHtml(page.handle)}</div>
                <div class="insta-focus">${escapeHtml(page.focus)}</div>
              </div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;color:var(--ink-muted)"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
          </a>
        `
        )
        .join('');
    }

    if (instaTags) {
      instaTags.innerHTML = window.TUMAKURU_DATA.instagramTags
        .map(
          (tag) => `
          <a class="portal-link" href="${escapeHtml(tag.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(tag.label)}
          </a>
        `
        )
        .join('');
    }

    if (tagsRegion) {
      tagsRegion.classList.toggle('is-open', instaExpanded);
    }

    if (moreBtn) {
      moreBtn.textContent = instaExpanded
        ? isKn()
          ? 'ಕಡಿಮೆ ತೋರಿಸಿ ↑'
          : 'Show less ↑'
        : isKn()
          ? `ಎಲ್ಲಾ ${allPages.length} ಪುಟಗಳು & ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ↓`
          : `Show all ${allPages.length} pages & hashtags ↓`;
    }
  }

  function renderPortals() {
    const portalBar = document.getElementById('news-portals-bar');
    if (portalBar) {
      portalBar.innerHTML = window.TUMAKURU_DATA.newsPortals
        .map(
          (p) => `
          <a class="portal-link" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(p.name)}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
          </a>
        `
        )
        .join('');
    }
  }

  async function loadScheduledStaticFeed() {
    try {
      const res = await fetch('./data/live-news.json', { cache: 'no-cache' });
      if (!res.ok) return false;
      const json = await res.json();
      if (!Array.isArray(json.items) || !json.items.length) return false;

      stories = json.items.map((item) => ({
        title: item.title,
        source: item.source || 'News Desk',
        lang: item.lang || 'en',
        category: item.category || (item.lang === 'kn' ? 'ಕನ್ನಡ ಸುದ್ದಿ' : 'Live News'),
        publishedAt: item.publishedAt,
        published: formatRelativeDate(item.publishedAt),
        summary: item.summary || '',
        link: item.link
      }));

      const updated = json.updatedAt ? formatRelativeDate(json.updatedAt) : 'Recent';
      wireSourceLabel = `${json.source || 'Automated Wire'} · Updated ${updated}`;
      tickerIdx = 0;
      renderNewsList();
      updateTicker();
      return true;
    } catch (_err) {
      return false;
    }
  }

  async function fetchLiveRssBridge() {
    const rssTarget = encodeURIComponent(
      'https://news.google.com/rss/search?q=Tumakuru+OR+Tumkur&hl=en-IN&gl=IN&ceid=IN:en'
    );
    const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${rssTarget}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    try {
      const res = await fetch(endpoint, { signal: controller.signal });
      clearTimeout(timeout);
      if (!res.ok) throw new Error('RSS bridge HTTP ' + res.status);
      const json = await res.json();
      if (json.status !== 'ok' || !Array.isArray(json.items) || json.items.length === 0) {
        return;
      }

      const liveEn = json.items.slice(0, 6).map((item) => {
        const rawTitle = item.title || '';
        const parts = rawTitle.split(' - ');
        const extractedSource = parts.length > 1 ? parts.pop().trim() : 'News Desk';
        const cleanTitle = parts.join(' - ').trim() || rawTitle;
        return {
          title: cleanTitle,
          source: extractedSource,
          lang: 'en',
          published: formatRelativeDate(item.pubDate),
          category: 'Live RSS',
          summary: '',
          link: item.link
        };
      });

      const knExisting = stories.filter((s) => s.lang === 'kn');
      stories = [...liveEn, ...knExisting];
      wireSourceLabel = 'Live Wire · Tumakuru RSS';
      tickerIdx = 0;
      renderNewsList();
      updateTicker();
    } catch (_err) {
      clearTimeout(timeout);
    }
  }

  function initNews() {
    renderNewsList();
    renderPortals();
    renderInstagram();
    startTicker();

    document.querySelectorAll('[data-news-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLangFilter = btn.dataset.newsLang;
        newsExpanded = false;
        document.querySelectorAll('[data-news-lang]').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.newsLang === activeLangFilter)
        );
        tickerIdx = 0;
        renderNewsList();
        updateTicker();
      });
    });

    document.getElementById('news-more-btn')?.addEventListener('click', () => {
      newsExpanded = !newsExpanded;
      renderNewsList();
    });

    document.getElementById('insta-more-btn')?.addEventListener('click', () => {
      instaExpanded = !instaExpanded;
      renderInstagram();
    });

    document.getElementById('ticker-prev')?.addEventListener('click', () => {
      const pool = getFilteredStories();
      if (!pool.length) return;
      tickerIdx = (tickerIdx - 1 + pool.length) % pool.length;
      updateTicker();
    });

    document.getElementById('ticker-next')?.addEventListener('click', () => {
      const pool = getFilteredStories();
      if (!pool.length) return;
      tickerIdx = (tickerIdx + 1) % pool.length;
      updateTicker();
    });

    document.getElementById('news-refresh-btn')?.addEventListener('click', async () => {
      await loadScheduledStaticFeed();
      await fetchLiveRssBridge();
    });

    window.addEventListener('tumakuru:langchange', () => {
      renderNewsList();
      renderInstagram();
    });

    loadScheduledStaticFeed();
  }

  document.addEventListener('DOMContentLoaded', initNews);
})();
