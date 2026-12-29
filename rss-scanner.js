const { XMLParser } = require('fast-xml-parser');

function buildFeeds(lookbackWindow = '1d') {
  const safeWindow = /^(1d|2d|3d|7d)$/.test(lookbackWindow) ? lookbackWindow : '1d';
  const arabWindow = safeWindow === '1d' ? '2d' : safeWindow;
  return [
    {
      name: 'סרוגים',
      camp: 'right',
      stanceTag: 'ציונות דתית',
      url: 'https://www.srugim.co.il/feed'
    },
    {
      name: 'JDN',
      camp: 'right',
      subCamp: 'haredi',
      stanceTag: 'תקשורת חרדית',
      url: 'https://www.jdn.co.il/feed/'
    },
    {
      name: 'Google News · ימין',
      camp: 'right',
      stanceTag: 'ערוץ 14 / מקור ראשון / ערוץ 7',
      url:
        'https://news.google.com/rss/search?q=' +
        encodeURIComponent(
          `site:c14.co.il OR site:makorrishon.co.il OR site:inn.co.il when:${safeWindow}`
        ) +
        '&hl=he&gl=IL&ceid=IL:he'
    },
    {
      name: 'מעריב',
      camp: 'right',
      stanceTag: 'מיינסטרים מרכז-ימין',
      url: 'https://www.maariv.co.il/Rss/RssFeedsMivzakim'
    },
    {
      name: 'Ynet',
      camp: 'left',
      stanceTag: 'מיינסטרים מרכז',
      url: 'https://www.ynet.co.il/Integration/StoryRss2.xml'
    },
    {
      name: 'וואלה',
      camp: 'left',
      stanceTag: 'מיינסטרים מרכז-שמאל',
      url: 'https://rss.walla.co.il/feed/1'
    },
    {
      name: 'הארץ',
      camp: 'left',
      stanceTag: 'שמאל ליברלי',
      url: 'https://www.haaretz.co.il/srv/rss---feedly'
    },
    {
      name: 'Google News · מרכז-שמאל',
      camp: 'left',
      stanceTag: 'כאן 11 / דבר / זמן ישראל',
      url:
        'https://news.google.com/rss/search?q=' +
        encodeURIComponent(
          `site:kan.org.il OR site:davar1.co.il OR site:zman.co.il when:${safeWindow}`
        ) +
        '&hl=he&gl=IL&ceid=IL:he'
    },
    {
      name: 'Google News · חרדים',
      camp: 'haredi',
      stanceTag: 'כיכר השבת / בחדרי חרדים / המחדש',
      url:
        'https://news.google.com/rss/search?q=' +
        encodeURIComponent(
          `site:kikar.co.il OR site:bhol.co.il OR site:hm-news.co.il when:${safeWindow}`
        ) +
        '&hl=he&gl=IL&ceid=IL:he'
    },
    {
      name: 'ערב 48',
      camp: 'arab',
      stanceTag: 'תקשורת ערבית-ישראלית',
      url: 'https://www.arab48.com/rss'
    },
    {
      name: 'Google News · תקשורת ערבית-ישראלית',
      camp: 'arab',
      stanceTag: 'פאנט / ערב 48 / מכאן / בוקרא / אל-ערב',
      url:
        'https://news.google.com/rss/search?q=' +
        encodeURIComponent(
          `(site:panet.co.il OR site:arab48.com OR site:bokra.net OR site:makan.org.il OR site:alarab.com OR site:kul-alarab.com) when:${arabWindow}`
        ) +
        '&hl=ar&gl=IL&ceid=IL:ar'
    },
    {
      name: 'Google News · חברה ערבית (עברית)',
      camp: 'arab',
      stanceTag: 'שיחה מקומית / מכאן / החברה הערבית',
      url:
        'https://news.google.com/rss/search?q=' +
        encodeURIComponent(
          `(site:mekomit.co.il OR site:makan.org.il OR site:bokra.net OR "החברה הערבית" OR "רע״מ" OR "חד״ש" OR "בל״ד") when:${arabWindow}`
        ) +
        '&hl=he&gl=IL&ceid=IL:he'
    },
    {
      name: 'Google News · אירופה על ישראל',
      camp: 'world',
      stanceTag: 'France 24 / Le Monde / Guardian / FT / DW / Reuters',
      url:
        'https://news.google.com/rss/search?q=' +
        encodeURIComponent(
          `(site:france24.com OR site:lemonde.fr OR site:theguardian.com OR site:ft.com OR site:dw.com OR site:reuters.com) (Israel OR "Tel Aviv" OR Jerusalem) when:${safeWindow}`
        ) +
        '&hl=en-GB&gl=GB&ceid=GB:en'
    }
  ];
}

const HEBREW_STOPWORDS = new Set([
  'של', 'על', 'את', 'עם', 'או', 'גם', 'לא', 'כי', 'אם', 'אל', 'זה', 'זו', 'זאת',
  'מה', 'מי', 'כל', 'רק', 'עד', 'אחרי', 'לפני', 'נגד', 'בעד', 'בין', 'אבל', 'יותר',
  'היום', 'אמש', 'אתמול', 'מחר', 'לאחר', 'בשל', 'בעקבות', 'לפי', 'כך', 'הוא', 'היא',
  'הם', 'הן', 'אני', 'אנחנו', 'אתם', 'יש', 'אין', 'היה', 'הייתה', 'יהיה', 'להיות',
  'אמר', 'אמרה', 'אומרים', 'מסר', 'מסרה', 'טוען', 'טוענת', 'קורא', 'קוראת', 'דיווח',
  'תיעוד', 'צפו', 'פרסום', 'ראשון', 'חדשות', 'ישראל', 'בישראל', 'המדינה', 'ערוץ',
  'כאן', 'מקור', 'וואלה', 'הארץ', 'מעריב', 'סרוגים', 'דבר', 'זמן', 'c14', 'ynet'
]);

function stripHtml(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&quot;|&#34;|&ldquo;|&rdquo;/gi, '"')
    .replace(/&#0*39;|&apos;|&lsquo;|&rsquo;/gi, "'")
    .replace(/&ndash;|&#8211;/gi, '–')
    .replace(/&mdash;|&#8212;/gi, '—')
    .replace(/&hellip;|&#8230;/gi, '…')
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return n >= 32 && n <= 0x10ffff ? String.fromCodePoint(n) : ' ';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const n = parseInt(hex, 16);
      return n >= 32 && n <= 0x10ffff ? String.fromCodePoint(n) : ' ';
    })
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeTitleAndOutlet(rawTitle, defaultOutlet) {
  let title = stripHtml(rawTitle);
  let outlet = defaultOutlet;
  const dashIdx = title.lastIndexOf(' - ');
  if (dashIdx > 15 && title.length - dashIdx < 32) {
    const suffix = title.slice(dashIdx + 3).trim();
    if (suffix) {
      outlet = suffix;
      title = title.slice(0, dashIdx).trim();
    }
  }
  return { title, outlet };
}

function extractTokens(text) {
  const cleaned = text
    .replace(/["'״׳.,:;!?()[\]\-–—/\\|•]/g, ' ')
    .split(/\s+/)
    .map((w) => w.trim().toLowerCase())
    .filter((w) => w.length >= 3);

  const tokens = new Set();
  for (const word of cleaned) {
    if (HEBREW_STOPWORDS.has(word)) continue;
    tokens.add(word);
    // Normalize common single-letter Hebrew prefixes (ה, ו, ב, ל, מ, כ, ש)
    if (word.length >= 4 && /^[הובלמכש]/.test(word)) {
      const stem = word.slice(1);
      if (stem.length >= 3 && !HEBREW_STOPWORDS.has(stem)) {
        tokens.add(stem);
      }
    }
  }
  return Array.from(tokens);
}

async function fetchSingleFeed(feed, maxItemsPerFeed = 30) {
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_'
  });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7500);
  try {
    const res = await fetch(feed.url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; MarahKfulaBot/1.0)'
      }
    });
    if (!res.ok) {
      return { feed: feed.name, ok: false, status: res.status, items: [] };
    }
    const xml = await res.text();
    const parsed = parser.parse(xml);
    let rawItems =
      parsed?.rss?.channel?.item ||
      parsed?.feed?.entry ||
      [];
    if (!Array.isArray(rawItems)) rawItems = [rawItems];

    const items = [];
    for (const item of rawItems.slice(0, maxItemsPerFeed)) {
      const rawTitle = typeof item.title === 'object' ? item.title['#text'] : item.title;
      if (!rawTitle) continue;
      let link = '';
      if (typeof item.link === 'string') {
        link = item.link.trim();
      } else if (item.link && item.link['@_href']) {
        link = item.link['@_href'].trim();
      }
      if (!link || !link.startsWith('http')) continue;
      link = link.replace(/^https?:\/\/(www\.)?arab48\.com(?!\/)/i, 'https://www.arab48.com/');

      const { title, outlet } = normalizeTitleAndOutlet(String(rawTitle), feed.name);
      if (title.length < 12) continue;

      const desc = stripHtml(
        typeof item.description === 'object' ? item.description['#text'] : item.description || ''
      ).slice(0, 260);

      const tokens = extractTokens(title);
      if (tokens.length < 2) continue;

      items.push({
        outlet: outlet.slice(0, 50),
        stanceTag: feed.stanceTag,
        camp: feed.camp,
        subCamp: feed.subCamp || null,
        headline: title.slice(0, 220),
        snippet: desc && desc !== title ? desc : '',
        url: link.slice(0, 500),
        tokens
      });
    }
    return { feed: feed.name, ok: true, items };
  } catch (err) {
    return { feed: feed.name, ok: false, error: err.message, items: [] };
  } finally {
    clearTimeout(timer);
  }
}

function tokenOverlap(tokensA, tokensB) {
  const setB = new Set(tokensB);
  const shared = [];
  for (const t of tokensA) {
    if (setB.has(t)) shared.push(t);
  }
  // Deduplicate stems vs full words
  const uniqueRoots = [];
  for (const w of shared) {
    if (!uniqueRoots.some((existing) => existing.includes(w) || w.includes(existing))) {
      uniqueRoots.push(w);
    }
  }
  return uniqueRoots;
}

function pushUniqueArticle(list, article, maxLen = 4) {
  if (list.length < maxLen && !list.some((a) => a.headline === article.headline)) {
    list.push({
      outlet: article.outlet,
      stanceTag: article.stanceTag,
      headline: article.headline,
      snippet: article.snippet,
      url: article.url
    });
    return true;
  }
  return false;
}

async function scanAndClusterIsraeliFeeds({
  lookbackWindow = '1d',
  maxItemsPerFeed = 30,
  maxClusters = 8
} = {}) {
  const feeds = buildFeeds(lookbackWindow);
  const results = await Promise.all(feeds.map((f) => fetchSingleFeed(f, maxItemsPerFeed)));
  const feedHealth = results.map((r) => ({
    feed: r.feed,
    ok: r.ok,
    count: r.items.length
  }));

  const maxArabPerFeed = lookbackWindow === '7d' ? 18 : 12;
  const worldArticles = [];
  const arabArticlesPool = [];
  const hebrewItems = [];
  for (const r of results) {
    let arabAddedFromFeed = 0;
    for (const item of r.items) {
      if (item.camp === 'world') {
        worldArticles.push({
          outlet: item.outlet,
          stanceTag: item.stanceTag,
          headline: item.headline,
          snippet: item.snippet,
          url: item.url
        });
      } else {
        if (item.camp === 'arab' && arabAddedFromFeed < maxArabPerFeed) {
          if (!arabArticlesPool.some((a) => a.headline === item.headline || a.url === item.url)) {
            arabArticlesPool.push({
              outlet: item.outlet,
              stanceTag: item.stanceTag,
              headline: item.headline,
              snippet: item.snippet,
              url: item.url
            });
            arabAddedFromFeed += 1;
          }
        }
        hebrewItems.push(item);
      }
    }
  }

  // Build clusters via greedy token-overlap matching on Israeli Hebrew feeds
  const clusters = [];
  for (const article of hebrewItems) {
    let bestCluster = null;
    let bestOverlap = [];

    for (const c of clusters) {
      const shared = tokenOverlap(article.tokens, Array.from(c.tokenPool));
      if (shared.length >= 2 && shared.length > bestOverlap.length) {
        bestCluster = c;
        bestOverlap = shared;
      }
    }

    if (bestCluster) {
      let added = false;
      if (article.camp === 'right') {
        added = pushUniqueArticle(bestCluster.rightArticles, article) || added;
      } else if (article.camp === 'left') {
        added = pushUniqueArticle(bestCluster.leftArticles, article) || added;
      } else if (article.camp === 'haredi') {
        added = pushUniqueArticle(bestCluster.harediArticles, article, 3) || added;
      } else if (article.camp === 'arab') {
        added = pushUniqueArticle(bestCluster.arabArticles, article, 3) || added;
      }
      if (article.subCamp === 'haredi') {
        pushUniqueArticle(bestCluster.harediArticles, article, 3);
      }
      if (added) {
        for (const t of article.tokens.slice(0, 8)) bestCluster.tokenPool.add(t);
        for (const s of bestOverlap) bestCluster.sharedKeywords.add(s);
      }
    } else {
      const newCluster = {
        topicTitle: article.headline,
        tokenPool: new Set(article.tokens.slice(0, 10)),
        sharedKeywords: new Set(),
        rightArticles: [],
        leftArticles: [],
        harediArticles: [],
        arabArticles: []
      };
      if (article.camp === 'right') pushUniqueArticle(newCluster.rightArticles, article);
      if (article.camp === 'left') pushUniqueArticle(newCluster.leftArticles, article);
      if (article.camp === 'haredi' || article.subCamp === 'haredi') {
        pushUniqueArticle(newCluster.harediArticles, article, 3);
      }
      if (article.camp === 'arab') pushUniqueArticle(newCluster.arabArticles, article, 3);
      clusters.push(newCluster);
    }
  }

  // Keep cross-camp clusters that have at least 1 Right AND 1 Center-Left article
  const crossCamp = clusters
    .filter((c) => c.rightArticles.length >= 1 && c.leftArticles.length >= 1)
    .map((c) => {
      const totalArticles =
        c.rightArticles.length +
        c.leftArticles.length +
        c.harediArticles.length +
        c.arabArticles.length;
      const chargedTerms = [
        'אלימות', 'אכיפה', 'בררנית', 'סערה', 'זעם', 'מתקפה', 'בג"ץ', 'בג״ץ',
        'הפגנה', 'הפגנות', 'איילון', 'ממשלת', 'השתמטות', 'דיקטטורה', 'הסתה', 'עימות'
      ];
      const combinedText = [
        ...c.rightArticles.map((a) => a.headline),
        ...c.leftArticles.map((a) => a.headline)
      ].join(' ');
      let chargeHits = 0;
      for (const term of chargedTerms) {
        if (combinedText.includes(term)) chargeHits += 1;
      }
      const estimatedGap = Math.min(95, Math.max(54, 58 + chargeHits * 7 + totalArticles * 2));

      return {
        topicTitle: c.topicTitle,
        keywords: Array.from(c.sharedKeywords).slice(0, 6),
        estimatedGap,
        totalArticles,
        rightArticles: c.rightArticles,
        leftArticles: c.leftArticles,
        harediArticles: c.harediArticles,
        arabArticles: c.arabArticles,
        scannedAt: Date.now()
      };
    })
    .sort((a, b) => b.totalArticles - a.totalArticles || b.estimatedGap - a.estimatedGap)
    .slice(0, maxClusters);

  return {
    scannedAt: Date.now(),
    lookbackWindow,
    totalArticlesFetched: hebrewItems.length + worldArticles.length,
    feedHealth,
    arabArticles: arabArticlesPool.slice(0, lookbackWindow === '7d' ? 40 : 28),
    worldArticles: worldArticles.slice(0, lookbackWindow === '7d' ? 25 : 15),
    clusters: crossCamp
  };
}

module.exports = { scanAndClusterIsraeliFeeds };
