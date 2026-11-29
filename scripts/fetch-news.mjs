#!/usr/bin/env node
/**
 * Tumakuru Automated News Fetcher (Zero Dependencies, Node 22+)
 * Pulls live English & Kannada Tumakuru headlines from Google News RSS
 * and writes them cleanly to data/live-news.json for GitHub Pages.
 */

import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = resolve(__dirname, '../data/live-news.json');

const FEEDS = [
  {
    lang: 'en',
    label: 'English',
    url: 'https://news.google.com/rss/search?q=Tumakuru+OR+Tumkur&hl=en-IN&gl=IN&ceid=IN:en'
  },
  {
    lang: 'kn',
    label: 'ಕನ್ನಡ',
    url: 'https://news.google.com/rss/search?q=%E0%B2%A4%E0%B3%81%E0%B2%AE%E0%B2%95%E0%B3%82%E0%B2%B0%E0%B3%81&hl=kn&gl=IN&ceid=IN:kn'
  }
];

function decodeXml(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = block.match(re);
  return match ? decodeXml(match[1]) : '';
}

function parseRss(xml, lang) {
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];

  for (const raw of itemMatches.slice(0, 10)) {
    const rawTitle = extractTag(raw, 'title');
    const link = extractTag(raw, 'link');
    const pubDate = extractTag(raw, 'pubDate');
    const sourceTag = extractTag(raw, 'source');

    if (!rawTitle || !link) continue;

    // Split "Headline - Publisher" if present
    let title = rawTitle;
    let source = sourceTag || (lang === 'kn' ? 'ಕನ್ನಡ ಸುದ್ದಿ' : 'News Desk');
    if (rawTitle.includes(' - ')) {
      const parts = rawTitle.split(' - ');
      const tail = parts.pop().trim();
      if (!sourceTag && tail) source = tail;
      title = parts.join(' - ').trim() || rawTitle;
    }

    const parsedDate = new Date(pubDate);
    const isoDate = Number.isNaN(parsedDate.getTime())
      ? new Date().toISOString()
      : parsedDate.toISOString();

    items.push({
      title,
      source,
      lang,
      category: lang === 'kn' ? 'ಕನ್ನಡ ಸುದ್ದಿ' : 'Live News',
      publishedAt: isoDate,
      link
    });
  }
  return items;
}

async function fetchFeed(feed) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(feed.url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; TumakuruPulseBot/1.0)'
      }
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    return parseRss(xml, feed.lang);
  } catch (err) {
    clearTimeout(timer);
    console.warn(`[warn] Failed feed (${feed.lang}): ${err.message}`);
    return [];
  }
}

async function main() {
  const results = await Promise.all(FEEDS.map(fetchFeed));
  const combined = results.flat();

  // Deduplicate by normalized title
  const seen = new Set();
  const unique = [];
  for (const item of combined) {
    const key = item.title.toLowerCase().slice(0, 64);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }

  // Sort newest first
  unique.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  if (unique.length === 0 && existsSync(OUTPUT_PATH)) {
    console.log('No live items fetched; keeping existing data/live-news.json intact.');
    return;
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

  // Merge with existing if only one language succeeded
  let finalItems = unique.slice(0, 14);
  if (finalItems.length === 0) {
    console.log('Nothing to write.');
    return;
  }

  const payload = {
    updatedAt: new Date().toISOString(),
    source: 'GitHub Actions RSS Wire',
    items: finalItems
  };

  writeFileSync(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Updated ${OUTPUT_PATH} with ${finalItems.length} stories.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
