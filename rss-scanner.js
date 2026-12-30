const { XMLParser } = require('fast-xml-parser');

function buildFeeds(lookbackWindow = '1d') {
  const safeWindow = /^(1d|2d|3d|7d)$/.test(lookbackWindow) ? lookbackWindow : '1d';
  const arabWindow = safeWindow === '1d' ? '2d' : safeWindow;
  const civicQueryTerms =
    '(ממשלה OR כנסת OR בג"ץ OR יועמ"שית OR תקציב OR חוק OR ביטחון OR צה"ל OR שב"כ OR הפגנות OR חרדים OR החברה הערבית)';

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
      name: 'Google News · פוליטי ומדיני (ימין)',
      camp: 'right',
      stanceTag: 'ישראל היום / מעריב / ערוץ 14 / מקור ראשון',
      url:
        'https://news.google.com/rss/search?q=' +
        encodeURIComponent(
          `(site:israelhayom.co.il OR site:maariv.co.il OR site:c14.co.il OR site:makorrishon.co.il OR site:srugim.co.il) ${civicQueryTerms} when:${safeWindow}`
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
      name: 'Google News · פוליטי וחברתי (מרכז-שמאל)',
      camp: 'left',
      stanceTag: 'Ynet / הארץ / כאן 11 / וואלה / כלכליסט',
      url:
        'https://news.google.com/rss/search?q=' +
        encodeURIComponent(
          `(site:ynet.co.il OR site:haaretz.co.il OR site:kan.org.il OR site:walla.co.il OR site:calcalist.co.il) ${civicQueryTerms} when:${safeWindow}`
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
  'היום', 'אמש', 'אתמול', 'מחר', 'לאחר', 'בשל', 'בעקבות', 'בגלל', 'לפי', 'כך', 'הוא', 'היא',
  'הם', 'הן', 'אני', 'אנחנו', 'אתם', 'יש', 'אין', 'היה', 'הייתה', 'יהיה', 'להיות',
  'אמר', 'אמרה', 'אומרים', 'מסר', 'מסרה', 'טוען', 'טוענת', 'קורא', 'קוראת', 'דיווח',
  'תיעוד', 'צפו', 'פרסום', 'ראשון', 'בלעדי', 'חשיפה', 'פרשנות', 'חדשות', 'ישראל', 'בישראל',
  'המדינה', 'ערוץ', 'כאן', 'מקור', 'וואלה', 'הארץ', 'מעריב', 'סרוגים', 'דבר', 'זמן', 'c14', 'ynet',
  // Generic numbers/units/demographics/adjectives that otherwise cause false topic merges
  'אלף', 'אלפי', 'שקל', 'שקלים', 'מיליון', 'מיליארד', 'בני', 'נוער', 'צעיר', 'צעירה', 'צעירים',
  'צעירות', 'שעות', 'ימים', 'שנים', 'חודש', 'חודשים', 'חודשיים', 'שבוע', 'בוקר', 'ערב', 'לילה',
  'גדול', 'גדולה', 'ענק', 'חדש', 'חדשה', 'קשה', 'קשות', 'חריג', 'חריגה', 'בכיר', 'בכירה',
  'ישראלי', 'ישראלית', 'ישראלים', 'הישראלי', 'הישראלית', 'מול', 'תוך', 'ללא', 'כבר', 'עוד',
  'שוב', 'כך', 'למה', 'איך', 'כמה', 'אחד', 'אחת', 'שני', 'שתי', 'שלושה', 'שלוש'
]);

// Topics with real political, social, constitutional, economic, or strategic-direction weight
const CIVIC_POLITICAL_TERMS = [
  'ממשלה', 'ממשלת', 'קבינט', 'כנסת', 'קואליציה', 'אופוזיציה', 'בחירות', 'חוק', 'חקיקה',
  'בג"ץ', 'בג״ץ', 'בית המשפט', 'עליון', 'יועמ"ש', 'יועמ״ש', 'היועצת המשפטית', 'דמוקרטיה',
  'משטרה', 'אכיפה', 'שב"כ', 'שב״כ', 'מוסד', 'מל"ל', 'מל״ל', 'צה"ל', 'צה״ל', 'רמטכ"ל', 'רמטכ״ל',
  'גיוס', 'מילואים', 'חרדים', 'ישיבות', 'סנקציות', 'תקציב', 'אוצר', 'מע"מ', 'מע״מ', 'מיסים',
  'יוקר המחיה', 'ריבית', 'דיור', 'חינוך', 'בריאות', 'רווחה', 'שביתה', 'הסתדרות',
  'הפגנה', 'הפגנות', 'מחאה', 'חסימת', 'איילון', 'הסתה', 'גזענות', 'אפליה', 'החברה הערבית',
  'עזה', 'חטופים', 'עסקה', 'לבנון', 'איראן', 'יהודה ושומרון', 'ריבונות', 'התיישבות', 'מדיני',
  'סיוע ביטחוני', 'טראמפ', 'ארה"ב', 'ארה״ב', 'או"ם', 'או״ם', 'איזנקוט', 'נתניהו', 'לפיד',
  'בנט', 'ליברמן', 'בן גביר', 'סמוטריץ', 'גולן', 'גנץ', 'הליכוד', 'דת ומדינה', 'שבת'
];

const POLARIZATION_CHARGE_TERMS = [
  'אלימות', 'אכיפה', 'בררנית', 'סערה', 'זעם', 'מתקפה', 'בג"ץ', 'בג״ץ', 'יועמ"ש', 'יועמ״ש',
  'הפגנה', 'הפגנות', 'מחאה', 'ממשלת', 'גיוס', 'דיקטטורה', 'הסתה', 'עימות', 'ערעור',
  'מחדל', 'כישלון', 'אזהרה', 'גזענות', 'סנקציות', 'ביטול', 'פיטורי', 'מינוי'
];

// Non-civic routine bulletins (weather forecasts, tourist/road accidents, sports, gossip, medical/consumer flashes)
const NON_CIVIC_NOISE_PATTERNS = [
  /תחזית מזג/i,
  /מזג האוויר/i,
  /מזג אוויר/i,
  /המערכת החורפית/i,
  /המערכת הגשומה/i,
  /עלייה בטמפ/i,
  /ירידה בטמפ/i,
  /טמפרטורות/i,
  /סופות הרעמים/i,
  /גשמים מקומיים/i,
  /שלג בחרמון/i,
  /המטריות חוזרות/i,
  /התחזית:/i,
  /\| התחזית/i,
  /התהפכות טרקטורון/i,
  /תאונת טרקטורון/i,
  /זריקות הרזיה/i,
  /חומר הרזיה/i,
  /ליגת העל/i,
  /יורוליג/i,
  /כדורגל/i,
  /כדורסל/i,
  /האח הגדול/i,
  /אירוויזיון/i,
  /הגרלת הלוטו/i
];

function evaluateClusterCivicProfile(cluster) {
  const headlines = [
    ...cluster.rightArticles.map((a) => a.headline),
    ...cluster.leftArticles.map((a) => a.headline)
  ];
  const combinedText = headlines.join(' ');

  let civicHits = 0;
  for (const term of CIVIC_POLITICAL_TERMS) {
    if (combinedText.includes(term)) civicHits += 1;
  }

  let chargeHits = 0;
  for (const term of POLARIZATION_CHARGE_TERMS) {
    if (combinedText.includes(term)) chargeHits += 1;
  }

  let noiseHits = 0;
  for (const pat of NON_CIVIC_NOISE_PATTERNS) {
    for (const h of headlines) {
      if (pat.test(h)) noiseHits += 1;
    }
  }

  // Routine weather/accident/sports/consumer clusters without strong political/governance terms are non-civic
  const isNonCivicNoise = noiseHits >= 1 && civicHits < 2;
  const totalArticles =
    cluster.rightArticles.length +
    cluster.leftArticles.length +
    cluster.harediArticles.length +
    cluster.arabArticles.length;

  const crossCampBalance = Math.min(cluster.rightArticles.length, cluster.leftArticles.length);
  const civicScore =
    civicHits * 12 +
    chargeHits * 8 +
    crossCampBalance * 10 +
    Math.min(totalArticles, 6) * 4 -
    noiseHits * 45;

  const estimatedGap = Math.min(92, Math.max(38, 48 + chargeHits * 7 + Math.min(civicHits, 4) * 4));

  return {
    isNonCivicNoise,
    civicHits,
    chargeHits,
    noiseHits,
    civicScore,
    estimatedGap,
    totalArticles
  };
}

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
    if (/^\d+$/.test(word)) continue;
    tokens.add(word);
    // Normalize common single-letter Hebrew prefixes (ה, ו, ב, ל, מ, כ, ש)
    if (word.length >= 4 && /^[הובלמכש]/.test(word)) {
      const stem = word.slice(1);
      if (stem.length >= 3 && !HEBREW_STOPWORDS.has(stem) && !/^\d+$/.test(stem)) {
        tokens.add(stem);
      }
    }
  }
  return Array.from(tokens);
}

function getArticleIsraelDayIso(rawPubDate) {
  if (!rawPubDate) return null;
  const d = new Date(String(rawPubDate));
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(d);
}

async function fetchSingleFeed(feed, maxItemsPerFeed = 35, maxDayIso = null) {
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_'
  });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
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
    let rawItems = parsed?.rss?.channel?.item || parsed?.feed?.entry || [];
    if (!Array.isArray(rawItems)) rawItems = [rawItems];

    const items = [];
    for (const item of rawItems.slice(0, maxItemsPerFeed)) {
      const pubRaw = item.pubDate || item.published || item.updated || null;
      if (maxDayIso && pubRaw) {
        const itemDay = getArticleIsraelDayIso(pubRaw);
        if (itemDay && itemDay > maxDayIso) continue;
      }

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
  maxItemsPerFeed = 38,
  maxClusters = 14,
  maxDayIso = null
} = {}) {
  const feeds = buildFeeds(lookbackWindow);
  const results = await Promise.all(
    feeds.map((f) => fetchSingleFeed(f, maxItemsPerFeed, maxDayIso))
  );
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

  // Build clusters via token-overlap matching anchored on seed tokens to prevent topic drift
  const clusters = [];
  for (const article of hebrewItems) {
    let bestCluster = null;
    let bestOverlap = [];
    let bestScore = 0;

    for (const c of clusters) {
      const sharedSeed = tokenOverlap(article.tokens, Array.from(c.seedTokens));
      const sharedPool = tokenOverlap(article.tokens, Array.from(c.tokenPool));
      // Require at least 1 overlap with the cluster's original seed headline AND >=2 total overlaps
      if (sharedSeed.length >= 1 && sharedPool.length >= 2) {
        const matchScore = sharedSeed.length * 2 + sharedPool.length;
        if (matchScore > bestScore) {
          bestCluster = c;
          bestOverlap = sharedPool;
          bestScore = matchScore;
        }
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
      if (added && bestCluster.tokenPool.size < 22) {
        for (const t of article.tokens.slice(0, 6)) bestCluster.tokenPool.add(t);
        for (const s of bestOverlap) bestCluster.sharedKeywords.add(s);
      }
    } else {
      const newCluster = {
        topicTitle: article.headline,
        seedTokens: new Set(article.tokens.slice(0, 10)),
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

  // Keep cross-camp clusters, filter out routine non-civic noise (weather/accidents/sports), and rank by civic weight!
  const evaluated = clusters
    .filter((c) => c.rightArticles.length >= 1 && c.leftArticles.length >= 1)
    .map((c) => {
      const profile = evaluateClusterCivicProfile(c);
      return {
        topicTitle: c.topicTitle,
        keywords: Array.from(c.sharedKeywords).slice(0, 6),
        estimatedGap: profile.estimatedGap,
        civicScore: profile.civicScore,
        civicHits: profile.civicHits,
        isNonCivicNoise: profile.isNonCivicNoise,
        totalArticles: profile.totalArticles,
        rightArticles: c.rightArticles,
        leftArticles: c.leftArticles,
        harediArticles: c.harediArticles,
        arabArticles: c.arabArticles,
        scannedAt: Date.now()
      };
    });

  const civicOnly = evaluated.filter((c) => !c.isNonCivicNoise);
  const pool = civicOnly.length >= 3 ? civicOnly : evaluated;

  const crossCamp = pool
    .sort(
      (a, b) =>
        b.civicScore - a.civicScore ||
        b.totalArticles - a.totalArticles ||
        b.estimatedGap - a.estimatedGap
    )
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
