/* ==========================================================================
   TUMAKURU — Live Breaking News Wire & Instagram Local Pulse
   ========================================================================== */

(function () {
  let stories = [...window.TUMAKURU_DATA.fallbackNews];
  let tickerIdx = 0;
  let tickerTimer = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRelativeDate(pubDate) {
    const parsed = new Date(pubDate);
    if (Number.isNaN(parsed.getTime())) return pubDate || 'Recent';
    const diffMs = Date.now() - parsed.getTime();
    const diffHrs = Math.floor(diffMs / 3600000);
    if (diffHrs < 1) return 'Just now';
    if (diffHrs < 24) return `${diffHrs}h ago`;
    const diffDays = Math.floor(diffHrs / 24);
    if (diffDays <= 6) return `${diffDays}d ago`;
    return parsed.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  function updateTicker() {
    const linkEl = document.getElementById('breaking-ticker-link');
    if (!linkEl || !stories.length) return;
    const item = stories[tickerIdx % stories.length];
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
      tickerIdx = (tickerIdx + 1) % stories.length;
      updateTicker();
    }, 5500);
  }

  function renderNewsList(isLive) {
    const listEl = document.getElementById('news-wire-list');
    const statusEl = document.getElementById('news-wire-status');
    if (!listEl) return;

    if (statusEl) {
      statusEl.innerHTML = `<span class="ticker-dot"></span> ${
        isLive ? 'Live Wire · Tumakuru RSS' : 'Breaking & Featured Wire'
      }`;
    }

    listEl.innerHTML = stories
      .slice(0, 7)
      .map(
        (item) => `
        <a class="news-item" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">
          <div class="news-item-meta">
            <span class="news-source">${escapeHtml(item.source)}</span>
            <span>·</span>
            <span>${escapeHtml(item.published)}</span>
            ${item.category ? `<span>·</span><span>${escapeHtml(item.category)}</span>` : ''}
          </div>
          <div class="news-headline">${escapeHtml(item.title)}</div>
          ${item.summary ? `<p class="news-summary">${escapeHtml(item.summary)}</p>` : ''}
        </a>
      `
      )
      .join('');
  }

  function renderPortalsAndInstagram() {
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

    const instaList = document.getElementById('insta-pages-list');
    if (instaList) {
      instaList.innerHTML = window.TUMAKURU_DATA.instagramPages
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

    const instaTags = document.getElementById('insta-tags-list');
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
  }

  async function fetchLiveTumakuruNews() {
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

      const liveItems = json.items.slice(0, 7).map((item) => {
        const rawTitle = item.title || '';
        const parts = rawTitle.split(' - ');
        const extractedSource = parts.length > 1 ? parts.pop().trim() : 'News Desk';
        const cleanTitle = parts.join(' - ').trim() || rawTitle;
        return {
          title: cleanTitle,
          source: extractedSource,
          published: formatRelativeDate(item.pubDate),
          category: 'Live News',
          summary: '',
          link: item.link
        };
      });

      stories = liveItems;
      tickerIdx = 0;
      renderNewsList(true);
      updateTicker();
    } catch (_err) {
      clearTimeout(timeout);
      // Graceful fallback — verified curated stories already rendered
    }
  }

  function initNews() {
    renderNewsList(false);
    renderPortalsAndInstagram();
    startTicker();

    document.getElementById('ticker-prev')?.addEventListener('click', () => {
      tickerIdx = (tickerIdx - 1 + stories.length) % stories.length;
      updateTicker();
    });

    document.getElementById('ticker-next')?.addEventListener('click', () => {
      tickerIdx = (tickerIdx + 1) % stories.length;
      updateTicker();
    });

    document.getElementById('news-refresh-btn')?.addEventListener('click', () => {
      fetchLiveTumakuruNews();
    });

    fetchLiveTumakuruNews();
  }

  document.addEventListener('DOMContentLoaded', initNews);
})();
