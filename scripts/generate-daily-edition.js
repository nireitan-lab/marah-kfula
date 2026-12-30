#!/usr/bin/env node
/**
 * Automated Edition & Audio Generator for "מראה כפולה" (Marah Kfula)
 *
 * Schedule:
 * - Sunday–Thursday evening ("יומון", 3 stories):
 *   * Monday–Thursday (`daily`): 3 most substantive cross-camp stories of the last 24h.
 *   * Sunday (`sunday`): 3 most substantive cross-camp stories since Thursday evening (3d lookback).
 * - Friday 14:50 Israel Time ("מהדורת שבת", 6 stories, `shabbat`):
 *   * 6 weekly highlight stories since the previous Shabbat edition (combining the week's published
 *     editions + a 7-day RSS scan), revisiting major weekly stories with updated follow-up
 *     developments or surfacing new weekly highlights.
 * - Pre-generates mastered Hebrew narration MP3 files (he-IL-AvriNeural + warm bass EQ) for every
 *   published story and uploads them directly to Firestore so "שמיעת הכתבה" plays instantaneously.
 */

const fs = require('fs');
const { scanAndClusterIsraeliFeeds } = require('../rss-scanner');
const { synthesizeMasteredStoryMp3Buffer } = require('../tts-narrator');
const {
  normalizeCanonicalGapScoring,
  buildRubricPromptInstructions
} = require('../reality-gap-rubric');

const DEFAULT_APP_URL = 'https://marah-kfula-40954878823.europe-west2.run.app';
const OIDC_AUDIENCE = 'marah-kfula-daily-cron';

function getIsraelDayISO(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);
  const y = parts.find((p) => p.type === 'year')?.value || '2026';
  const m = parts.find((p) => p.type === 'month')?.value || '01';
  const d = parts.find((p) => p.type === 'day')?.value || '01';
  return `${y}-${m}-${d}`;
}

function getDayOfWeekFromIso(dayIso) {
  const [y, m, d] = dayIso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12, 0, 0)).getUTCDay(); // 0=Sun .. 5=Fri, 6=Sat
}

function daysBetweenIso(earlierIso, laterIso) {
  const [y1, m1, d1] = earlierIso.split('-').map(Number);
  const [y2, m2, d2] = laterIso.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1, 12, 0, 0);
  const t2 = Date.UTC(y2, m2 - 1, d2, 12, 0, 0);
  return Math.round((t2 - t1) / (24 * 3600 * 1000));
}

function formatHebrewDisplayDate(dayIso) {
  const [y, m, d] = dayIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat('he-IL', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(dt);
}

const HEB_DAYS_GEMATRIA = [
  '',
  'א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ז׳', 'ח׳', 'ט׳', 'י׳',
  'י״א', 'י״ב', 'י״ג', 'י״ד', 'ט״ו', 'ט״ז', 'י״ז', 'י״ח', 'י״ט', 'כ׳',
  'כ״א', 'כ״ב', 'כ״ג', 'כ״ד', 'כ״ה', 'כ״ו', 'כ״ז', 'כ״ח', 'כ״ט', 'ל׳'
];

function formatHebrewYearGematria(yearNum) {
  const HUNDREDS = ['', 'ק', 'ר', 'ש', 'ת', 'תק', 'תר', 'תש', 'תת', 'תתק'];
  const TENS = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
  const ONES = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
  const thousands = Math.floor(yearNum / 1000);
  let rem = yearNum % 1000;
  const h = HUNDREDS[Math.floor(rem / 100)] || '';
  rem %= 100;
  let body = h;
  if (rem === 15) body += 'טו';
  else if (rem === 16) body += 'טז';
  else body += (TENS[Math.floor(rem / 10)] || '') + (ONES[rem % 10] || '');
  const bodyFormatted =
    body.length > 1 ? `${body.slice(0, -1)}״${body.slice(-1)}` : `${body}׳`;
  return thousands > 0 ? `${ONES[thousands] || ''}׳${bodyFormatted}` : bodyFormatted;
}

function formatHebrewJewishDateline(dayIso, editionType = 'daily') {
  const [y, m, d] = dayIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const parts = new Intl.DateTimeFormat('he-IL-u-ca-hebrew', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).formatToParts(dt);
  const weekday = parts.find((p) => p.type === 'weekday')?.value || '';
  const dayNum = Number(parts.find((p) => p.type === 'day')?.value || 0);
  const month = parts.find((p) => p.type === 'month')?.value || '';
  const yearNum = Number(parts.find((p) => p.type === 'year')?.value || 0);
  const dayHeb = HEB_DAYS_GEMATRIA[dayNum] || String(dayNum);
  const yearHeb = yearNum >= 5000 ? formatHebrewYearGematria(yearNum) : String(yearNum);
  const prefix = editionType === 'shabbat' ? 'גיליון מיוחד לשבת' : 'גיליון יומי';
  return `${prefix} · ${weekday}, ${dayHeb} ב${month.replace(/^ב/, '')} ${yearHeb}`;
}

function parseCliMode() {
  if (process.argv.includes('--audio-only')) return 'audio-only';
  const arg = process.argv.find((a) => a.startsWith('--mode='));
  const raw = (arg ? arg.slice('--mode='.length) : process.env.EDITION_MODE || 'auto')
    .trim()
    .toLowerCase();
  if (['auto', 'daily', 'sunday', 'shabbat', 'audio-only', 'rewrite-voice'].includes(raw)) {
    return raw;
  }
  return 'auto';
}

function mapArticlesToQuotes(articles, fallbackTag) {
  return (articles || []).slice(0, 3).map((a) => ({
    outlet: a.outlet,
    stanceTag: a.stanceTag || fallbackTag,
    headline: a.headline,
    quote: a.snippet || a.headline,
    url: a.url
  }));
}

function buildFallbackStoriesFromClusters(clusters, editionDay, resolvedMode = 'daily') {
  const targetCount = resolvedMode === 'shabbat' ? 6 : 3;
  const displayDate =
    resolvedMode === 'shabbat'
      ? `מהדורת שבת · סיכום השבוע · ${formatHebrewDisplayDate(editionDay)}`
      : resolvedMode === 'sunday'
      ? `מהדורת יום ראשון · מיום חמישי בערב · ${formatHebrewDisplayDate(editionDay)}`
      : `מהדורת הערב · ${formatHebrewDisplayDate(editionDay)}`;

  return clusters.slice(0, targetCount).map((c) => {
    const rightQuotes = mapArticlesToQuotes(c.rightArticles, 'סיקור ימין');
    const leftQuotes = mapArticlesToQuotes(c.leftArticles, 'סיקור מרכז-שמאל');
    const harediQuotes = mapArticlesToQuotes(
      c.harediArticles && c.harediArticles.length ? c.harediArticles : c.rightArticles.slice(0, 1),
      'עיתונות חרדית'
    );
    const arabQuotes = mapArticlesToQuotes(
      c.arabArticles && c.arabArticles.length ? c.arabArticles : [],
      'החברה הערבית'
    );
    const canonicalGap = normalizeCanonicalGapScoring([], c.estimatedGap || 64);

    return {
      editionDate: displayDate,
      category: resolvedMode === 'shabbat' ? 'מוסף השבת' : 'חדשות היום',
      title: c.topicTitle,
      gapScore: canonicalGap.gapScore,
      gapLabel: canonicalGap.gapLabel,
      gapFactors: canonicalGap.gapFactors,
      agreedFacts: [
        `האירוע סוקר במקביל ב-${rightQuotes.length} מערכות מימין וב-${leftQuotes.length} מערכות ממרכז-שמאל.`,
        ...rightQuotes.slice(0, 1).map((q) => `בדיווחי ${q.outlet} הודגש: ״${q.headline}״.`),
        ...leftQuotes.slice(0, 1).map((q) => `בדיווחי ${q.outlet} הודגש: ״${q.headline}״.`)
      ],
      disputedFacts: 'המחלוקת העיקרית נסובה סביב ייחוס האחריות ומשמעות הצעדים הבאים של מקבלי ההחלטות.',
      rightFeed: {
        outletsSummary: rightQuotes.map((q) => q.outlet).join(', '),
        summary: rightQuotes.map((q) => `${q.outlet}: ״${q.headline}״`).join(' · '),
        blindspot: 'המחירים החברתיים והחששות מפגיעה באיזונים המוסדיים.',
        pain: 'פגיעה בביטחון, באינטרס הלאומי ובקולו של ציבור רחב בימין.',
        quotes: rightQuotes
      },
      leftFeed: {
        outletsSummary: leftQuotes.map((q) => q.outlet).join(', '),
        summary: leftQuotes.map((q) => `${q.outlet}: ״${q.headline}״`).join(' · '),
        blindspot: 'תחושות הקיפוח והחששות הביטחוניים שמניעים את הצד השני.',
        pain: 'שחיקת כללי המשחק הדמוקרטיים, השירות הציבורי והיציבות החברתית.',
        quotes: leftQuotes
      },
      harediFeed: {
        outletsSummary: harediQuotes.map((q) => q.outlet).join(', ') || 'JDN, כיכר השבת',
        summary: harediQuotes.map((q) => `${q.outlet}: ״${q.headline}״`).join(' · '),
        blindspot: 'ההשלכות הרחבות של המשבר על כלל הציבור מחוץ למגזר החרדי.',
        pain: 'פגיעה בעולם התורה, באורח החיים החרדי ובפרנסת משפחות ברוכות ילדים.',
        quotes: harediQuotes
      },
      arabFeed: {
        outletsSummary: arabQuotes.map((q) => q.outlet).join(', ') || 'שיח החברה הערבית',
        summary:
          arabQuotes.length > 0
            ? arabQuotes.map((q) => `${q.outlet}: ״${q.headline}״`).join(' · ')
            : 'האירוע משפיע ישירות על חיי היומיום, הביטחון האישי ומעמד האזרחים הערבים.',
        blindspot: 'המאבקים הפנימיים בין גושי הימין והמרכז מנותקים ממצוקות היומיום בחברה הערבית.',
        pain: 'פגיעה בביטחון האישי, בתשתיות ובמעמד השווה של האזרחים הערבים.',
        quotes: arabQuotes
      },
      commonGround: 'קריאת שתי הזוויות יחד מלמדת שמתחת לכותרות הקוטביות קיימת הסכמה על הצורך במענה מעשי ואחראי.',
      shabbatQuestion: 'איזה צעד מעשי והוגן בסוגיה הזו שני הצדדים היו מוכנים לאמץ לו היו צריכים לנסח החלטה משותפת?'
    };
  });
}

function cleanHebrewEditorialText(raw) {
  if (raw == null) return '';
  let text = String(raw)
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
    .replace(/\*\*+/g, '');

  // Strip stray Latin/Cyrillic characters embedded directly inside a Hebrew word (e.g. "לwא" -> "לא")
  let prev;
  do {
    prev = text;
    text = text.replace(/([\u0590-\u05FF]+)[A-Za-z\u0400-\u04FF]+([\u0590-\u05FF]+)/g, '$1$2');
  } while (text !== prev);

  // Strip single lowercase stray Latin char glued directly to a 2+ letter Hebrew word without hyphen
  text = text
    .replace(/(^|\s)[a-z]([\u0590-\u05FF]{2,})/g, '$1$2')
    .replace(/([\u0590-\u05FF]{2,})[a-z](?=\s|[.,;:!?״"')\]]|$)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}

function sanitizeFeedDeterministically(feed) {
  if (!feed || typeof feed !== 'object') return null;
  const quotes = Array.isArray(feed.quotes)
    ? feed.quotes.map((q) => {
        const outlet = cleanHebrewEditorialText(q?.outlet);
        const headline = cleanHebrewEditorialText(q?.headline);
        let quote = cleanHebrewEditorialText(q?.quote);
        if (outlet && quote.endsWith(` ${outlet}`) && quote.length > outlet.length + 12) {
          quote = quote.slice(0, -outlet.length).trim().replace(/[-–—·]+$/, '').trim();
        }
        return {
          ...q,
          outlet,
          stanceTag: cleanHebrewEditorialText(q?.stanceTag),
          headline,
          quote,
          url: typeof q?.url === 'string' ? q.url.trim() : ''
        };
      })
    : [];

  return {
    ...feed,
    outletsSummary: cleanHebrewEditorialText(feed.outletsSummary),
    summary: cleanHebrewEditorialText(feed.summary),
    blindspot: cleanHebrewEditorialText(feed.blindspot),
    pain: cleanHebrewEditorialText(feed.pain),
    quotes
  };
}

function sanitizeStoriesDeterministically(stories) {
  let deterministicFixes = 0;
  const checkField = (val) => {
    const before = String(val ?? '').trim();
    const after = cleanHebrewEditorialText(before);
    if (before !== after) deterministicFixes += 1;
    return after;
  };

  const cleanedStories = (stories || []).map((s) => {
    const canonicalGap = normalizeCanonicalGapScoring(
      s.gapFactors,
      Number(s.gapScore) || 64,
      checkField
    );

    return {
      ...s,
      editionDate: checkField(s.editionDate),
      category: checkField(s.category),
      title: checkField(s.title),
      gapScore: canonicalGap.gapScore,
      gapLabel: canonicalGap.gapLabel,
      gapFactors: canonicalGap.gapFactors,
      agreedFacts: (Array.isArray(s.agreedFacts) ? s.agreedFacts : []).map(checkField).filter(Boolean),
      disputedFacts: checkField(s.disputedFacts),
      rightFeed: sanitizeFeedDeterministically(s.rightFeed),
      leftFeed: sanitizeFeedDeterministically(s.leftFeed),
      harediFeed: s.harediFeed ? sanitizeFeedDeterministically(s.harediFeed) : null,
      arabFeed: s.arabFeed ? sanitizeFeedDeterministically(s.arabFeed) : null,
      worldFeed: s.worldFeed ? sanitizeFeedDeterministically(s.worldFeed) : null,
      commonGround: checkField(s.commonGround),
      shabbatQuestion: checkField(s.shabbatQuestion)
    };
  });

  console.log(
    `[Marah Kfula Proofreader Gate] Deterministic orthography check complete (${deterministicFixes} raw character/entity cleanups applied).`
  );
  return cleanedStories;
}

async function resolveRankedGeminiModels(apiKey) {
  const preferredModels = [
    process.env.GEMINI_MODEL,
    'gemini-4-helium',
    'gemini-helium',
    'gemini-4-hydrogen',
    'gemini-3.8-flash',
    'gemini-3.7-flash',
    'gemini-3.5-flash',
    'gemini-3-flash-preview'
  ].filter(Boolean);
  const discoveredFull = [];

  try {
    const listRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
    );
    if (listRes.ok) {
      const listJson = await listRes.json();
      const eligible = (listJson.models || [])
        .filter(
          (m) =>
            Array.isArray(m.supportedGenerationMethods) &&
            m.supportedGenerationMethods.includes('generateContent') &&
            /^models\/gemini-(helium|[345])/i.test(m.name || '') &&
            !/lite|tts|image|audio|live|embedding|robotics|computer-use|transcribe|customtools|aqa|carbon|neon|argon|pro/i.test(
              m.name || ''
            )
        )
        .map((m) => m.name.replace(/^models\//, ''));

      for (const id of eligible) {
        discoveredFull.push(id);
      }
    }
  } catch (_) {}

  const merged = [];
  for (const m of [...preferredModels, ...discoveredFull]) {
    if (m && !merged.includes(m)) merged.push(m);
  }
  console.log(`[Marah Kfula] Ranked candidate Gemini models (no-lite policy): ${merged.join(', ')}`);
  return merged;
}

async function callGeminiJsonWithFallback(prompt, candidateModels, apiKey, temperature = 0.2) {
  let lastErr = null;
  for (const modelId of candidateModels) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      modelId
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const maxTries = /helium/i.test(modelId) ? 2 : 1;
    for (let attempt = 1; attempt <= maxTries; attempt += 1) {
      let res;
      try {
        res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(110000),
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
              temperature,
              maxOutputTokens: 32768,
              responseMimeType: 'application/json'
            }
          })
        });
      } catch (netErr) {
        lastErr = new Error(`Gemini model ${modelId} network/timeout error: ${netErr.message}`);
        console.warn(`[Marah Kfula] ${lastErr.message} (attempt ${attempt}/${maxTries})`);
        if (attempt < maxTries) {
          await new Promise((r) => setTimeout(r, 3000));
          continue;
        }
        break;
      }

      if (!res.ok) {
        const txt = await res.text().catch(() => '');
        lastErr = new Error(`Gemini model ${modelId} returned ${res.status}: ${txt.slice(0, 240)}`);
        if ((res.status === 503 || res.status === 429) && attempt < maxTries) {
          console.warn(`[Marah Kfula] ${lastErr.message} — retrying ${modelId} in 3.5s...`);
          await new Promise((r) => setTimeout(r, 3500));
          continue;
        }
        if (
          res.status === 404 ||
          res.status === 403 ||
          res.status === 400 ||
          res.status === 429 ||
          res.status === 503 ||
          res.status >= 500
        ) {
          console.warn(`[Marah Kfula] ${lastErr.message} — trying next available model...`);
          break;
        }
        throw lastErr;
      }

      const payload = await res.json();
      const verifiedModel = payload?.modelVersion || modelId;
      const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/\s*```$/i, '').trim();
      try {
        const parsed = JSON.parse(cleaned);
        return { parsed, modelId: verifiedModel };
      } catch (parseErr) {
        lastErr = new Error(`Gemini model ${modelId} returned malformed JSON: ${parseErr.message}`);
        console.warn(`[Marah Kfula] ${lastErr.message} — trying next available model...`);
        break;
      }
    }
  }
  throw lastErr || new Error('No compatible Gemini model succeeded');
}

function buildSharedStorySchemaRules(displayDate, isShabbat = false) {
  const synthesisInstruction = isShabbat
    ? `   - commonGround: פסקה מאזנת המחברת את התמונות מתוך שאיפה לברור את האמת ביחד ("סביב שולחן השבת")\n   - shabbatQuestion: שאלה אחת חדה, מעשית והוגנת לשולחן השבת שעוזרת לכולם לחשוב מה הדבר הנכון לעשות במקום להאשים.`
    : `   - commonGround: פסקה מאזנת המחברת את שתי התמונות מתוך שאיפה לברור את האמת ביחד ("המשך לשיחת אמת" — אל תזכיר כאן את השבת)\n   - shabbatQuestion: שאלה אחת חדה, מעשית והוגנת להמשך שיחת אמת בין אנשים משני הצדדים, שעוזרת לכולם לחשוב מה הדבר הנכון לעשות במקום להאשים (אל תזכיר כאן את שולחן השבת — זהו גיליון יומון רגיל).`;

  return `כללים מחייבים:
0. **בחירת הנושאים — מטען פוליטי, חברתי וערכי בלבד (חובה מוחלטת!)**:
   בחר **אך ורק פרשות בעלות מטען פוליטי, חברתי, משטרי-משפטי, כלכלי או אסטרטגי-ביטחוני אמיתי** — סוגיות שמעוררות מחלוקת ציבורית עקרונית בישראל ועוזרות לקורא להבין **לאן המדינה צריכה ללכת**.
   **לעולם אל תבחר** תחזיות מזג אוויר, תאונות דרכים או טיולים, אזהרות צרכנות/בריאות שגרתיות, ספורט, רכילות או אירועים חד-צדדיים שאין סביבם ויכוח פוליטי או ערכי בין המחנות. אם יש שני אשכולות על היבטים של אותה זירה רחבה, העדף לבחור 3 נושאים נבדלים ומגוונים (למשל משפט ומשטר, חברה/גיוס/מחאה, כלכלה או ביטחון ומדיניות חוץ).
1. כתוב בעברית עיתונאית תקנית, מדויקת ורהוטה ללא שגיאות כתיב, ללא אותיות באנגלית בתוך מילים בעברית, ללא סלנג, ללא אימוג'ים וללא זלזול באף צד.
2. בכל מערך quotes חובה להשתמש אך ורק בכתובות URL, שמות ערוצים וכותרות אמיתיים מתוך הנתונים שסופקו לך — אל תמציא קישורים לעולם.
3. עבור כל כתבה הפק אובייקט כתבה מלא הכולל:
   - editionDate ("${displayDate}"), category, title (כותרת ראשית ניטרלית ועניינית), gapScore (ממוצע 4 המדדים הקבועים בסולם 0–100), gapLabel ("פער גבוה מאוד" / "פער גבוה" / "פער בינוני" / "פער מתון")
${buildRubricPromptInstructions()}
   - agreedFacts: מערך של 4 עובדות יבשות ומוסכמות ללא פרשנות
   - disputedFacts: מה באמת שנוי במחלוקת עובדתית
   - rightFeed (הפיד של אבי - ימין, לשון זכר): { outletsSummary, summary, blindspot, pain, quotes }
   - leftFeed (הפיד של נועה - מרכז-שמאל, לשון נקבה): { outletsSummary, summary, blindspot, pain, quotes }
   - harediFeed (הפיד של חני - הזווית החרדית, לשון נקבה): { outletsSummary, summary, blindspot, pain, quotes }
   - arabFeed (הפיד של ראמי - הזווית הערבית-ישראלית, לשון זכר): { outletsSummary, summary, blindspot, pain, quotes } — **שים לב לציטוטים של ראמי**: בדוק הן את arabArticles באשכולות והן את המאגר הכללי arabArticles למטה (שכולל כתבות בערבית ובעברית מאתרים כמו ערב 48 / عرب 48, פאנט / بانيت, מכאן / مكان, בוקרא / بكرا, אל-ערב / العرب, שיחה מקומית). אם יש שם כתבה או כתבות שעוסקות בנושא (או קשורות אליו ישירות), חובה לשבץ אותן ב-arabFeed.quotes עם ה-URL המקורי, לתרגם לעברית תקנית ומדויקת את headline ואת quote, ולכתוב את שם כלי התקשורת בעברית ב-outlet (למשל "ערב 48", "פאנט", "מכאן", "בוקרא", "אל-ערב", "שיחה מקומית"). ב-outletsSummary כתוב תמיד רשימה קצרה של שמות מקורות בלבד — לעולם אל תכתוב משפט התנצלות ארוך בתוך outletsSummary. אם הנושא כלל לא הופיע ב-arabArticles, החזר quotes: [].
   - worldFeed (הפיד של קלרה מפריז - מבט מאירופה, לשון נקבה): **תנאי מחייב** — בדוק אם הנושא סוקר בפועל בתוך worldArticles (או בציטוטי החוץ המאומתים מהשבוע). אם כן, הפק אובייקט worldFeed הכולל את הזווית האירופית מבחוץ (outletsSummary, summary, blindspot, pain) ומערך quotes המתורגמים לעברית מתוך הכתבות המתאימות. **אם האירוע פנים-ישראלי ולא הופיע בסיקור הבינלאומי — החזר worldFeed: null כדי שהכפתור של קלרה לא יוצג בכתבה זו.**
   - בכל מערך quotes, כל פריט חייב להיות בדיוק במבנה: { "outlet": "שם כלי התקשורת", "stanceTag": "תגית קצרה על זווית המסגור", "headline": "כותרת הידיעה בעברית", "quote": "מובאה קצרה ונקייה בעברית מהתקציר ללא קודי HTML", "url": "כתובת ה-URL המקורית מהנתונים" }
${synthesisInstruction}
${PERSONA_VOICE_RULE}`;
}

const PERSONA_VOICE_RULE = `4. **סגנון הכתיבה של הפידים (חובה מוחלטת — תמונת המציאות עצמה, קצר, חד וישיר)**:
   בממשק העיתון כבר מופיעות הכותרות "מה אבי רואה בפיד שלו", "מה כמעט לא מופיע אצלו בפיד (השטח המת)" ו"מה באמת כואב ומדאיג מתחת לכותרות".
   לכן בשדות summary, blindspot ו-pain **תאר ישירות את המציאות עצמה כפי שהיא נראית בעיני הדמות אחרי ששמעה את החדשות** — מה שנתפס אצלה כמציאות ("מה שהם חושבים שקורה"), ולא ציטוט בגוף ראשון ולא ניתוח תקשורתי:
   - **אסור בהחלט גוף ראשון** (לא מה שהדמות "אומרת"): לא "אני", "אני רואה", "בעיניי", "לדעתי", "כואב לי", "אנחנו", "שלנו".
   - **אסור בהחלט ניסוחי מטא על הסיקור והתקשורת** (מסורבל, מתנשא וארוך!): אל תכתוב "הסיקור מתמקד ב...", "הסיקור נותן משקל משני ל...", "בפיד מדווח ש...", "הדיווחים בפיד מציגים...", "הכותרות מדגישות...", "כמעט אינו מתעכב על...", "דוחק לשוליים...", "מוצג כ...", "החשש המרכזי העולה מהפיד הוא...", "הכאב שמשתקף מהדיווחים...", וגם אל תכתוב משפטי התנצלות על כך שנושא לא סוקר בתקשורת שנסרקה. אל תזכיר כלל את המילים "הסיקור", "הפיד", "הדיווחים" או "הכותרות"!
   - **כתוב קצר, ישיר ומוחשי על המציאות עצמה**:
     * **summary** (2–3 משפטים קצרים ופשוטים בלבד): המציאות כפי שהיא נראית אחרי החדשות. דוגמאות מצוינות: "יש מאמץ אחראי של הממשלה לגבות את הצוותים הרפואיים הערבים גם בזמן הפגנות סוערות. אין מקום לגזענות, אבל אסור להכתים ציבור ימני שלם באלימות של בודדים." / "יש בלאגן ברחובות וחוסר אכיפה מול מתפרעים, ובני נוער במצוקה נסחפים לאלימות שדורשת עובדי רווחה לצד המשטרה."
     * **blindspot** (משפט אחד קצר וישיר בלבד — בלי פתיח!): העובדה או המציאות שחסרה בתמונה. דוגמאות מצוינות: "בני נוער במצוקה נסחפים למוקדי האלימות ונדרשים עובדי רווחה בשטח לצד השוטרים." / "מאחורי ההפגנות עומדות מצוקות ותחושות קיפוח אמיתיות, לא רק עבריינות."
     * **pain** (משפט אחד קצר וישיר בלבד — בלי פתיח!): הכאב או הדאגה עצמם. דוגמאות מצוינות: "מחאה לגיטימית נצבעת כולה כקיצונית ואלימה, וקולו של ציבור רחב נמחק." / "הרופאים והאזרחים הערבים חוטפים ראשונים את האש גם בוויכוח שלא קשור אליהם."
   - דיוק עובדתי: כשמנסחים משפט ישיר ("ואסור להדביק תווית אלימה לכל מפגין..."), כתוב אותו כקביעה כללית ולא כאמירה של שר או דובר שלא אמר זאת בציטוטים.`;

async function synthesizeDailyOrSundayWithGemini(
  topClusters,
  arabArticles,
  worldArticles,
  editionDay,
  resolvedMode,
  candidateModels,
  apiKey
) {
  const displayDate =
    resolvedMode === 'sunday'
      ? `מהדורת יום ראשון · מיום חמישי בערב · ${formatHebrewDisplayDate(editionDay)}`
      : `מהדורת סוף היום · ${formatHebrewDisplayDate(editionDay)}`;

  const scopeIntro =
    resolvedMode === 'sunday'
      ? `זוהי מהדורת יום ראשון (${editionDay}), המכסה את 3 הסוגיות הפוליטיות, החברתיות והציבוריות המהותיות ביותר שקרו מאז יום חמישי בערב (כולל יום שישי, השבת, מוצאי שבת והיום).`
      : `לפניך ${topClusters.length} אשכולות חדשות מועמדים מתאריך ${editionDay} מכלי התקשורת בישראל.`;

  const prompt = `אתה העורך הראשי של "מראה כפולה" — יומון ישראלי עצמאי ומאוזן בסגנון עיתון דפוס קלאסי המגשר בין המחנות בישראל.
${scopeIntro}
בחר מתוך האשכולות המועמדים **בדיוק 3 כתבות נבדלות בעלות המטען הפוליטי, החברתי, המשפטי, הכלכלי או האסטרטגי העמוק ביותר** — כאלה שבאמת מלמדות על המחלוקות שמעצבות את עתיד המדינה (וסנן החוצה כל ידיעה שגרתית או חסרת מחלוקת עקרונית).

${buildSharedStorySchemaRules(displayDate, false)}

נתוני האשכולות החיים מישראל:
${JSON.stringify(topClusters, null, 2)}

מאגר כתבות מהתקשורת הערבית-ישראלית בערבית ובעברית (arabArticles — להתאמה ותרגום עבור הפיד של ראמי):
${JSON.stringify((arabArticles || []).slice(0, 28), null, 2)}

מאגר כתבות מהעיתונות האירופית על ישראל (worldArticles — להתאמה ותרגום עבור הפיד של קלרה):
${JSON.stringify((worldArticles || []).slice(0, 16), null, 2)}

החזר JSON תקין בלבד במבנה: { "stories": [ ...3 כתבות... ] }`;

  const { parsed, modelId } = await callGeminiJsonWithFallback(prompt, candidateModels, apiKey, 0.25);
  if (!parsed || !Array.isArray(parsed.stories) || parsed.stories.length === 0) {
    throw new Error(`Gemini model ${modelId} response did not include valid stories array`);
  }
  console.log(`[Marah Kfula] Pass 1 (${resolvedMode} synthesis) completed with model: ${modelId}`);
  return { stories: parsed.stories.slice(0, 3), modelId };
}

async function fetchPastWeekPublishedStories(appUrl, editionDay) {
  const digest = [];
  try {
    const indexRes = await fetch(`${appUrl}/api/stories`, {
      headers: { Accept: 'application/json' }
    });
    if (!indexRes.ok) return [];
    const indexData = await indexRes.json();
    const editionDays = Array.isArray(indexData.availableDays)
      ? indexData.availableDays
      : Array.isArray(indexData.editionDays)
      ? indexData.editionDays
      : [];

    // Select days strictly after the previous Shabbat edition (1 to 6 days prior, or 7 days prior if daily)
    const eligibleDays = editionDays
      .filter((entry) => {
        const d = entry?.day;
        if (!d || d >= editionDay) return false;
        const diff = daysBetweenIso(d, editionDay);
        if (diff < 1 || diff > 7) return false;
        if (diff === 7 && entry.editionType === 'shabbat') return false;
        return true;
      })
      .map((entry) => entry.day)
      .sort();

    for (const day of eligibleDays) {
      try {
        const dayRes = await fetch(`${appUrl}/api/stories?day=${encodeURIComponent(day)}`, {
          headers: { Accept: 'application/json' }
        });
        if (!dayRes.ok) continue;
        const dayJson = await dayRes.json();
        for (const s of dayJson.stories || []) {
          const collectQuotes = (feed) =>
            Array.isArray(feed?.quotes)
              ? feed.quotes.slice(0, 2).map((q) => ({
                  outlet: q.outlet,
                  stanceTag: q.stanceTag,
                  headline: q.headline,
                  quote: q.quote,
                  url: q.url
                }))
              : [];

          digest.push({
            editionDay: day,
            title: s.title,
            category: s.category,
            gapScore: s.gapScore,
            agreedFacts: (s.agreedFacts || []).slice(0, 4),
            disputedFacts: s.disputedFacts,
            verifiedQuotes: {
              right: collectQuotes(s.rightFeed),
              left: collectQuotes(s.leftFeed),
              haredi: collectQuotes(s.harediFeed),
              arab: collectQuotes(s.arabFeed),
              world: collectQuotes(s.worldFeed)
            }
          });
        }
      } catch (_) {}
    }
  } catch (err) {
    console.warn('[Marah Kfula] Could not fetch past week editions digest:', err.message);
  }
  return digest;
}

async function synthesizeShabbatBatchWithGemini({
  batchNumber,
  excludedTitles,
  weeklyClusters,
  pastWeekDigest,
  arabArticles,
  worldArticles,
  editionDay,
  candidateModels,
  apiKey
}) {
  const displayDate = `גיליון מיוחד לשבת · סיכום השבוע · ${formatHebrewDisplayDate(editionDay)}`;
  const exclusionRule =
    excludedTitles.length > 0
      ? `\nחשוב מאוד — מניעת כפילות עם חלק א׳ של מהדורת השבת:\nהנושאים הבאים כבר נבחרו ונכתבו בכתבות 1–3 של המהדורה. **אסור לחזור עליהם או לבחור נושא חופף להם** — בחר 3 פרשות שבועיות מהותיות ומקטבות **אחרות** מתוך אירועי השבוע:\n${excludedTitles
          .map((t, idx) => `- כתבה ${idx + 1} שכבר נכתבה (אסור לחזור עליה): "${t}"`)
          .join('\n')}\n`
      : `\nבחר את 3 הפרשות המרכזיות, החשובות והמקטבות ביותר של השבוע כולו (כתבות 1–3 הפותחות את מהדורת השבת).\n`;

  const prompt = `אתה העורך הראשי של "מראה כפולה" — והיום יום שישי (${editionDay}), מועד סגירת **גיליון השבת המיוחד (6 כתבות סיכום השבוע)**.
מהדורת השבת מסכמת את אירועי השיא של כל השבוע האחרון (מאז מהדורת השבת הקודמת) מבחינת חשיבות ציבורית וקיטוב בין המחנות בישראל.
- הכתבות במהדורת השבת יכולות להעמיק ולסכם נושאים מרכזיים שהופיעו ביומונים במהלך השבוע או להביא נושאים מהותיים חדשים מהשבוע.
- הכתבות יכולות להתייחס לאירועים שקרו מוקדם יותר השבוע (למשל הפגנות במוצאי שבת, דיונים בתחילת השבוע וכדומה), אך **חייבות להיות מעודכנות בכל התפתחויות ההמשך** שקרו מאז ועד יום שישי (כגון תגובות, החלטות המשך, כתבות מעקב או עימותים נוספים סביב אותו אירוע).
${exclusionRule}
${buildSharedStorySchemaRules(displayDate, true)}

אשכולות החדשות של השבוע האחרון מסריקת העיתונות החיה (7 ימים אחרונים):
${JSON.stringify(weeklyClusters.slice(0, 16), null, 2)}

ארכיון כתבות היומונים שפורסמו השבוע ב"מראה כפולה" (כולל עובדות וציטוטים מאומתים עם URL אמיתיים מהשבוע — ניתן לשלב ולעדכן אותם עם ההתפתחויות החדשות מאשכולות השבוע):
${JSON.stringify(pastWeekDigest.slice(0, 15), null, 2)}

מאגר כתבות השבוע מהתקשורת הערבית-ישראלית (arabArticles — להתאמה ותרגום עבור הפיד של ראמי):
${JSON.stringify((arabArticles || []).slice(0, 36), null, 2)}

מאגר כתבות השבוע מהעיתונות האירופית על ישראל (worldArticles — להתאמה ותרגום עבור הפיד של קלרה):
${JSON.stringify((worldArticles || []).slice(0, 22), null, 2)}

החזר JSON תקין בלבד במבנה: { "stories": [ ...בדיוק 3 כתבות לחלק ${batchNumber} של מהדורת השבת... ] }`;

  const { parsed, modelId } = await callGeminiJsonWithFallback(prompt, candidateModels, apiKey, 0.25);
  if (!parsed || !Array.isArray(parsed.stories) || parsed.stories.length === 0) {
    throw new Error(`Gemini Shabbat batch ${batchNumber} did not return valid stories array`);
  }
  console.log(
    `[Marah Kfula] Shabbat Batch ${batchNumber}/2 (${parsed.stories.length} stories) synthesized with model: ${modelId}`
  );
  return { stories: parsed.stories.slice(0, 3), modelId };
}

async function proofreadStoriesWithGemini(rawStories, candidateModels, apiKey) {
  const urlVault = [];
  const feedKeys = ['rightFeed', 'leftFeed', 'harediFeed', 'arabFeed', 'worldFeed'];
  const tokenizedStories = JSON.parse(JSON.stringify(rawStories));

  for (const story of tokenizedStories) {
    for (const fk of feedKeys) {
      const feed = story && story[fk];
      if (feed && Array.isArray(feed.quotes)) {
        for (const q of feed.quotes) {
          if (q && typeof q.url === 'string' && q.url) {
            const token = `__URL_${urlVault.length}__`;
            urlVault.push(q.url);
            q.url = token;
          }
        }
      }
    }
  }

  const count = tokenizedStories.length;
  const proofPrompt = `אתה עורך הלשון והמגיה הראשי של עיתון הדפוס "מראה כפולה".
תפקידך הבלעדי הוא לבצע הגהה קפדנית ועריכת לשון על ${count} כתבות הגיליון (בפורמט JSON) לפני ירידה לדפוס.

בצע בדיקה מילה-במילה על כל הטקסטים בכל השדות ותקן כל פגם:
1. אותיות זרות ושגיאות הקלדה: אתר ותקן מיד כל אות באנגלית או תו זר שהשתרבבו בטעות לתוך מילה בעברית (לדוגמה: "לwא" -> "ללא" או "לא" לפי ההקשר), קודי HTML כמו "&nbsp;", או רווחים/מרכאות שבורים. (שמות לגיטימיים באנגלית כמו Ynet, JDN, France 24 או מזהי __URL_N__ יש להשאיר כפי שהם).
2. שגיאות כתיב ומילים משובשות: תקן מילים לא קיימות או הטיות שגויות, ומילים חסרות פשר שנבחרו בטעות בהקשר המשפט.
3. דקדוק, מין ומספר: תקן שגיאות התאמת מין ומספר בעברית וכפילויות מסורבלות. ודא התאמת מין הדמויות (אבי וראמי בלשון זכר; נועה, חני וקלרה בלשון נקבה).
4. שמירה מוחלטת על המבנה והעובדות: אל תשנה את מבנה ה-JSON, אל תמחק שדות או ציטוטים, אל תשנה אף מזהה __URL_N__, ואל תטה את האיזון העיתונאי. שמור על 4 המדדים הקבועים ב-gapFactors (causality, actors, consequences, facts) עם הציונים שלהם בסולם 0 עד 100 ללא שינוי מפתחותיהם או שמותיהם.
5. סגנון הפידים — תמונת מציאות ישירה וקצרה: בשדות summary, blindspot ו-pain של כל הפידים (rightFeed, leftFeed, harediFeed, arabFeed, worldFeed) — הטקסט חייב לתאר **ישירות ובקיצור את המציאות עצמה** כפי שהיא נראית בעיני הדמות אחרי החדשות. אם מופיע גוף ראשון ("אני", "אני רואה", "בעיניי", "כואב לי", "אנחנו", "שלנו") **או** ניסוחי מטא על התקשורת ("הסיקור...", "בפיד מדווח...", "הדיווחים מציגים...", "נותן משקל משני ל...", "כמעט אינו מתעכב על...", "החשש העולה מהפיד הוא...", "הכאב שמשתקף...") — מחק את הפתיח המסורבל ונסח משפט ישיר, קצר וחד על המציאות עצמה (למשל: "יש מאמץ של...", "יש חוסר אכיפה ב...", "בני נוער במצוקה נסחפים לאלימות...", "מחאה לגיטימית נצבעת כולה כקיצונית...").

הגיליון להגהה:
${JSON.stringify({ stories: tokenizedStories }, null, 2)}

החזר JSON תקין בלבד באותו מבנה בדיוק: { "stories": [ ...${count} הכתבות לאחר הגהה קפדנית... ] }`;

  const { parsed, modelId } = await callGeminiJsonWithFallback(
    proofPrompt,
    candidateModels,
    apiKey,
    0.1
  );

  if (!parsed || !Array.isArray(parsed.stories) || parsed.stories.length !== tokenizedStories.length) {
    throw new Error('Proofreader returned unexpected stories count');
  }

  for (let sIdx = 0; sIdx < parsed.stories.length; sIdx += 1) {
    const story = parsed.stories[sIdx];
    const origStory = rawStories[sIdx];
    for (const fk of feedKeys) {
      const feed = story && story[fk];
      const origFeed = origStory && origStory[fk];
      if (feed && Array.isArray(feed.quotes)) {
        feed.quotes.forEach((q, qIdx) => {
          const match = typeof q?.url === 'string' && /^__URL_(\d+)__$/.exec(q.url.trim());
          if (match && urlVault[Number(match[1])]) {
            q.url = urlVault[Number(match[1])];
          } else if (origFeed?.quotes?.[qIdx]?.url) {
            q.url = origFeed.quotes[qIdx].url;
          }
        });
      }
    }
  }

  console.log(`[Marah Kfula] Pass 2 (Hebrew Copy-Editing & Proofreading) completed with model: ${modelId}`);
  return { stories: parsed.stories, modelId };
}

async function acquirePublishBearerToken() {
  if (process.env.EDITOR_ID_TOKEN) {
    return process.env.EDITOR_ID_TOKEN.trim();
  }
  const reqUrl = process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
  const reqToken = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
  if (!reqUrl || !reqToken) {
    throw new Error(
      'Missing GitHub Actions OIDC environment (ACTIONS_ID_TOKEN_REQUEST_URL) or EDITOR_ID_TOKEN'
    );
  }
  const sep = reqUrl.includes('?') ? '&' : '?';
  const oidcRes = await fetch(`${reqUrl}${sep}audience=${encodeURIComponent(OIDC_AUDIENCE)}`, {
    headers: {
      Authorization: `Bearer ${reqToken}`,
      Accept: 'application/json; api-version=2.0'
    }
  });
  if (!oidcRes.ok) {
    throw new Error(`Failed requesting GitHub OIDC token (${oidcRes.status})`);
  }
  const oidcJson = await oidcRes.json();
  if (!oidcJson || !oidcJson.value) {
    throw new Error('GitHub OIDC token response missing value');
  }
  return oidcJson.value;
}

async function synthesizeAndUploadPrebuiltAudio({
  appUrl,
  bearerToken,
  editionDay,
  storyIds,
  stories,
  dryRun = false
}) {
  let uploadedCount = 0;
  for (let i = 0; i < stories.length; i += 1) {
    const story = stories[i];
    const storyId = storyIds[i] || story.id || `edition_${editionDay}_${i + 1}`;
    const storyWithId = { ...story, id: storyId };
    let mp3Buf = null;

    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        console.log(
          `[Marah Kfula Audio] Synthesizing pre-built narration MP3 for ${storyId} (${i + 1}/${stories.length}, attempt ${attempt})...`
        );
        mp3Buf = await synthesizeMasteredStoryMp3Buffer(storyWithId);
        break;
      } catch (ttsErr) {
        console.warn(
          `[Marah Kfula Audio] Attempt ${attempt} failed for ${storyId}: ${ttsErr.message}`
        );
        if (attempt < 2) {
          await new Promise((r) => setTimeout(r, 2500));
        }
      }
    }

    if (!mp3Buf || mp3Buf.length < 1000) {
      console.warn(`[Marah Kfula Audio] Skipping upload for ${storyId} (no valid MP3 buffer).`);
      continue;
    }

    if (dryRun) {
      console.log(
        `[Marah Kfula Audio] Dry-run synthesized ${storyId}: ${(mp3Buf.length / 1024).toFixed(1)} KB MP3 ready.`
      );
      uploadedCount += 1;
      continue;
    }

    try {
      const freshToken = await acquirePublishBearerToken();
      const upRes = await fetch(`${appUrl}/api/cron/publish-story-audio`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${freshToken}`
        },
        body: JSON.stringify({
          storyId,
          editionDay: story.editionDay || editionDay,
          audioBase64: mp3Buf.toString('base64')
        })
      });
      const upBody = await upRes.json().catch(() => ({}));
      if (!upRes.ok) {
        console.warn(
          `[Marah Kfula Audio] Upload warning for ${storyId} (${upRes.status}): ${
            upBody.error || JSON.stringify(upBody)
          }`
        );
      } else {
        uploadedCount += 1;
        console.log(
          `[Marah Kfula Audio] Uploaded ready MP3 for ${storyId} (${(mp3Buf.length / 1024).toFixed(1)} KB).`
        );
      }
    } catch (upErr) {
      console.warn(`[Marah Kfula Audio] Upload request error for ${storyId}: ${upErr.message}`);
    }

    if (i < stories.length - 1) {
      await new Promise((r) => setTimeout(r, 6000));
    }
  }
  return uploadedCount;
}

function writeGithubStepSummary(
  editionDay,
  editionType,
  resolvedMode,
  writerModel,
  proofreaderModel,
  stories,
  audioCount,
  dryRun
) {
  const summaryPath = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryPath) return;
  const label =
    editionType === 'shabbat'
      ? 'מהדורת שבת (6 כתבות השבוע)'
      : resolvedMode === 'sunday'
      ? 'יומון יום ראשון (סיכום מחמישי בערב — 3 כתבות)'
      : 'גיליון יומי (3 כתבות)';
  const lines = [
    `## ${label} — ${editionDay}${dryRun ? ' (Dry Run)' : ''}`,
    ``,
    `| שלב | פרטים |`,
    `| --- | --- |`,
    `| **סוג מהדורה** | \`${editionType}\` (\`${resolvedMode}\`, ${stories.length} כתבות) |`,
    `| **כתיבה וסינתזה (Pass 1)** | \`${writerModel}\` |`,
    `| **הגהה ועריכת לשון (Pass 2)** | \`${proofreaderModel}\` |`,
    `| **קובצי שמע מוכנים מראש (MP3)** | \`${audioCount}/${stories.length}\` |`,
    ``,
    `### כותרות הגיליון:`,
    ...stories.map((s, idx) => `${idx + 1}. **${s.title}** *(פער מציאות: ${s.gapScore}%)*`),
    ``
  ];
  try {
    fs.appendFileSync(summaryPath, lines.join('\n'), 'utf8');
  } catch (_) {}
}

async function runAudioOnlyBackfill(appUrl, editionDay, dryRun) {
  console.log(`[Marah Kfula Audio] Running --audio-only backfill for edition ${editionDay}...`);
  const res = await fetch(`${appUrl}/api/stories?day=${encodeURIComponent(editionDay)}`, {
    headers: { Accept: 'application/json' }
  });
  if (!res.ok) {
    throw new Error(`Failed fetching stories for ${editionDay} (${res.status})`);
  }
  const data = await res.json();
  const stories = Array.isArray(data.stories) ? data.stories : [];
  if (!stories.length) {
    throw new Error(`No published stories found for ${editionDay}`);
  }
  const count = await synthesizeAndUploadPrebuiltAudio({
    appUrl,
    bearerToken: null,
    editionDay,
    storyIds: stories.map((s) => s.id),
    stories,
    dryRun
  });
  console.log(
    `[Marah Kfula Audio] Completed audio backfill for ${editionDay}: ${count}/${stories.length} stories ready.`
  );
}

async function runRewriteVoice(appUrl, editionDay, dryRun, skipAudio) {
  console.log(`[Marah Kfula Voice] Rewriting persona feed voice for edition ${editionDay}...`);
  if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is required for rewrite-voice');
  const apiKey = process.env.GEMINI_API_KEY.trim();
  const res = await fetch(`${appUrl}/api/stories?day=${encodeURIComponent(editionDay)}`, {
    headers: { Accept: 'application/json' }
  });
  if (!res.ok) throw new Error(`Failed fetching stories for ${editionDay} (${res.status})`);
  const data = await res.json();
  const stories = Array.isArray(data.stories) ? data.stories : [];
  if (!stories.length) throw new Error(`No published stories found for ${editionDay}`);

  const feedKeys = ['rightFeed', 'leftFeed', 'harediFeed', 'arabFeed', 'worldFeed'];
  const personaOf = {
    rightFeed: 'אבי (לשון זכר)',
    leftFeed: 'נועה (לשון נקבה)',
    harediFeed: 'חני (לשון נקבה)',
    arabFeed: 'ראמי (לשון זכר)',
    worldFeed: 'קלרה (לשון נקבה)'
  };
  const payload = stories.map((s, idx) => {
    const feeds = {};
    for (const fk of feedKeys) {
      if (s[fk] && s[fk].summary) {
        feeds[fk] = {
          persona: personaOf[fk],
          summary: s[fk].summary,
          blindspot: s[fk].blindspot || '',
          pain: s[fk].pain || ''
        };
      }
    }
    return { index: idx, title: s.title, feeds };
  });

  const prompt = `אתה העורך הראשי של "מראה כפולה".
לפניך טקסטי הפידים של הדמויות בכתבות הגיליון. כרגע הטקסטים ארוכים ומסורבלים כי הם מדברים "על הסיקור" ("הדיווחים בפיד מציגים...", "הסיקור נותן משקל משני ל...", "החשש העולה מהפיד הוא...") או בגוף ראשון.
שכתב כל שדה summary, blindspot ו-pain למשפטים קצרים, חדים וישירים שמתארים **את המציאות עצמה כפי שהיא נראית בעיני הדמות אחרי ששמעה את החדשות** ("מה שהם חושבים שקורה במציאות") — בלי שום מילות קישור על התקשורת או הפיד ובלי גוף ראשון!

${PERSONA_VOICE_RULE}

כללים נוספים:
- קצר וחד! summary: 2–3 משפטים קצרים וישירים. blindspot: משפט אחד קצר וישיר. pain: משפט אחד קצר וישיר.
- שמור על העובדות, השמות והאיזון בין הצדדים. עברית טבעית, תקנית ורהוטה, ללא אימוג'ים.
- אל תשנה את index או את מפתחות הפידים.

הטקסטים לשכתוב:
${JSON.stringify({ stories: payload }, null, 2)}

החזר JSON תקין בלבד במבנה: { "stories": [ { "index": 0, "feeds": { "rightFeed": { "summary": "...", "blindspot": "...", "pain": "..." }, ... } }, ... ] }`;

  const candidateModels = await resolveRankedGeminiModels(apiKey);
  const { parsed, modelId } = await callGeminiJsonWithFallback(prompt, candidateModels, apiKey, 0.15);
  if (!parsed || !Array.isArray(parsed.stories)) {
    throw new Error(`Voice rewrite (${modelId}) returned no stories array`);
  }

  const updated = stories.map((s) => JSON.parse(JSON.stringify(s)));
  for (const item of parsed.stories) {
    const target = updated[Number(item?.index)];
    if (!target || !item.feeds) continue;
    for (const fk of feedKeys) {
      const nf = item.feeds[fk];
      if (!target[fk] || !nf) continue;
      for (const field of ['summary', 'blindspot', 'pain']) {
        if (typeof nf[field] === 'string' && nf[field].trim().length > 8) {
          target[fk][field] = nf[field].trim();
        }
      }
    }
  }

  const firstPersonRe = /(^|[\s"״(])(אני|אנחנו|בעיניי|לדעתי|שלנו|לי|אותי)(?=[\s,.;:!?"״)]|$)/;
  const metaMediaRe = /(הסיקור|בפיד|מהפיד|הדיווחים|מהדיווחים|משקל משני|הכותרות מדגישות|דוחק לשוליים|מתעכב על|שנסרקה)/;
  const leftovers = [];
  updated.forEach((s, idx) => {
    for (const fk of feedKeys) {
      for (const field of ['summary', 'blindspot', 'pain']) {
        const txt = s[fk]?.[field];
        if (txt && (firstPersonRe.test(txt) || metaMediaRe.test(txt))) {
          leftovers.push(`${idx + 1}.${fk}.${field}: ${txt.slice(0, 100)}`);
        }
      }
    }
  });
  if (leftovers.length) {
    console.warn('[Marah Kfula Voice] Leftovers found:\n' + leftovers.join('\n'));
  }

  const cleaned = sanitizeStoriesDeterministically(updated);
  console.log(
    `[Marah Kfula Voice] Rewrite completed with model ${modelId}. Sample rightFeed:`,
    JSON.stringify({
      summary: cleaned[0]?.rightFeed?.summary,
      blindspot: cleaned[0]?.rightFeed?.blindspot,
      pain: cleaned[0]?.rightFeed?.pain
    })
  );

  if (dryRun) {
    console.log(JSON.stringify(cleaned.map((s) => feedKeys.map((fk) => s[fk] && { fk, summary: s[fk].summary, blindspot: s[fk].blindspot, pain: s[fk].pain })), null, 2));
    return;
  }

  const bearerToken = await acquirePublishBearerToken();
  const publishRes = await fetch(`${appUrl}/api/cron/publish-edition`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${bearerToken}` },
    body: JSON.stringify({
      editionDay,
      editionType: data.editionType || (cleaned.length > 3 ? 'shabbat' : 'daily'),
      editionHebrewDay: data.editionHebrewDay,
      generatedByModel: data.generatedByModel,
      proofreadByModel: modelId,
      stories: cleaned
    })
  });
  const publishBody = await publishRes.json().catch(() => ({}));
  if (!publishRes.ok) {
    throw new Error(`Failed republishing (${publishRes.status}): ${publishBody.error || JSON.stringify(publishBody)}`);
  }
  const publishedIds = Array.isArray(publishBody.publishedIds) ? publishBody.publishedIds : [];
  console.log(`[Marah Kfula Voice] Republished ${publishedIds.length} stories for ${editionDay}.`);

  if (!skipAudio && publishedIds.length) {
    const count = await synthesizeAndUploadPrebuiltAudio({
      appUrl,
      bearerToken: null,
      editionDay,
      storyIds: publishedIds,
      stories: cleaned.slice(0, publishedIds.length),
      dryRun: false
    });
    console.log(`[Marah Kfula Voice] Rebuilt audio ${count}/${publishedIds.length}.`);
  }
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const skipAudio = process.argv.includes('--skip-audio');
  const cliMode = parseCliMode();
  const appUrl = (process.env.APP_URL || DEFAULT_APP_URL).replace(/\/+$/, '');
  const editionDay = process.env.EDITION_DAY || getIsraelDayISO();

  if (cliMode === 'audio-only') {
    await runAudioOnlyBackfill(appUrl, editionDay, dryRun);
    return;
  }

  if (cliMode === 'rewrite-voice') {
    await runRewriteVoice(appUrl, editionDay, dryRun, skipAudio);
    return;
  }

  const weekday = getDayOfWeekFromIso(editionDay); // 0=Sun .. 5=Fri, 6=Sat
  let resolvedMode = cliMode;
  if (resolvedMode === 'auto') {
    if (weekday === 6) {
      console.log(
        `[Marah Kfula] ${editionDay} is Saturday (Shabbat). Daily editions run Sun–Thu and Shabbat edition runs Friday 14:50. Exiting cleanly.`
      );
      return;
    }
    if (weekday === 5) resolvedMode = 'shabbat';
    else if (weekday === 0) resolvedMode = 'sunday';
    else resolvedMode = 'daily';
  }

  const editionType = resolvedMode === 'shabbat' ? 'shabbat' : 'daily';
  const editionHebrewDay = formatHebrewJewishDateline(editionDay, editionType);
  const todayIsraelIso = getIsraelDayISO();
  const daysAgo = Math.max(0, daysBetweenIso(editionDay, todayIsraelIso));
  const dailyWindow = daysAgo >= 2 ? '7d' : daysAgo === 1 ? '2d' : '1d';
  const maxDayIso = editionDay < todayIsraelIso ? editionDay : null;

  const scanOptions =
    resolvedMode === 'shabbat'
      ? { lookbackWindow: '7d', maxItemsPerFeed: 50, maxClusters: 18, maxDayIso }
      : resolvedMode === 'sunday'
      ? { lookbackWindow: daysAgo >= 3 ? '7d' : '3d', maxItemsPerFeed: 45, maxClusters: 14, maxDayIso }
      : { lookbackWindow: dailyWindow, maxItemsPerFeed: 42, maxClusters: 14, maxDayIso };

  console.log(
    `[Marah Kfula] Mode=${resolvedMode} (editionType=${editionType}) for ${editionDay} — scanning feeds (${scanOptions.lookbackWindow}${maxDayIso ? `, maxDayIso=${maxDayIso}` : ''})...`
  );
  const scan = await scanAndClusterIsraeliFeeds(scanOptions);
  console.log(
    `[Marah Kfula] Fetched ${scan.totalArticlesFetched} articles (${scan.arabArticles?.length || 0} Arab-Israeli, ${scan.worldArticles?.length || 0} European); found ${scan.clusters.length} cross-camp clusters.`
  );

  const pastWeekDigest =
    resolvedMode === 'shabbat' ? await fetchPastWeekPublishedStories(appUrl, editionDay) : [];
  if (resolvedMode === 'shabbat') {
    console.log(
      `[Marah Kfula] Loaded ${pastWeekDigest.length} published weekday stories from the past week for Shabbat synthesis.`
    );
  }

  if (!scan.clusters.length && !pastWeekDigest.length) {
    throw new Error('No cross-camp clusters discovered in RSS scan; aborting publish.');
  }

  let stories = [];
  let writerModel = 'rss-fallback';
  let proofreaderModel = 'deterministic-only';

  if (process.env.GEMINI_API_KEY) {
    const apiKey = process.env.GEMINI_API_KEY.trim();
    try {
      const candidateModels = await resolveRankedGeminiModels(apiKey);

      if (resolvedMode === 'shabbat') {
        console.log('[Marah Kfula] Pass 1A: Synthesizing Shabbat stories 1–3...');
        const batch1 = await synthesizeShabbatBatchWithGemini({
          batchNumber: 1,
          excludedTitles: [],
          weeklyClusters: scan.clusters,
          pastWeekDigest,
          arabArticles: scan.arabArticles || [],
          worldArticles: scan.worldArticles || [],
          editionDay,
          candidateModels,
          apiKey
        });
        writerModel = batch1.modelId;

        let batch1Stories = batch1.stories;
        try {
          const proof1 = await proofreadStoriesWithGemini(batch1Stories, candidateModels, apiKey);
          batch1Stories = proof1.stories;
          proofreaderModel = proof1.modelId;
        } catch (pErr1) {
          console.warn('[Marah Kfula] Shabbat Batch 1 proofreader warning:', pErr1.message);
        }

        console.log('[Marah Kfula] Pass 1B: Synthesizing Shabbat stories 4–6...');
        const batch2 = await synthesizeShabbatBatchWithGemini({
          batchNumber: 2,
          excludedTitles: batch1Stories.map((s) => s.title),
          weeklyClusters: scan.clusters,
          pastWeekDigest,
          arabArticles: scan.arabArticles || [],
          worldArticles: scan.worldArticles || [],
          editionDay,
          candidateModels,
          apiKey
        });

        let batch2Stories = batch2.stories;
        try {
          const proof2 = await proofreadStoriesWithGemini(batch2Stories, candidateModels, apiKey);
          batch2Stories = proof2.stories;
          proofreaderModel = proof2.modelId;
        } catch (pErr2) {
          console.warn('[Marah Kfula] Shabbat Batch 2 proofreader warning:', pErr2.message);
        }

        stories = [...batch1Stories, ...batch2Stories].slice(0, 6);
      } else {
        const topClusters = scan.clusters.slice(0, 12);
        console.log(
          `[Marah Kfula] Pass 1: Synthesizing 3 civic Dual Mirror stories (${resolvedMode}) from ${topClusters.length} candidate clusters...`
        );
        const synthResult = await synthesizeDailyOrSundayWithGemini(
          topClusters,
          scan.arabArticles || [],
          scan.worldArticles || [],
          editionDay,
          resolvedMode,
          candidateModels,
          apiKey
        );
        stories = synthResult.stories;
        writerModel = synthResult.modelId;

        try {
          console.log('[Marah Kfula] Pass 2: Running dedicated Hebrew newspaper proofreading pass...');
          const proofResult = await proofreadStoriesWithGemini(stories, candidateModels, apiKey);
          stories = proofResult.stories;
          proofreaderModel = proofResult.modelId;
        } catch (proofErr) {
          console.warn(
            '[Marah Kfula] AI proofreading pass warning (continuing with deterministic sanitizer):',
            proofErr.message
          );
        }
      }
    } catch (geminiErr) {
      console.warn(
        '[Marah Kfula] Gemini synthesis failed, falling back to structured RSS cluster builder:',
        geminiErr.message
      );
      stories = buildFallbackStoriesFromClusters(scan.clusters, editionDay, resolvedMode);
    }
  } else {
    console.log(
      '[Marah Kfula] GEMINI_API_KEY not set — generating structured stories directly from verified RSS clusters.'
    );
    stories = buildFallbackStoriesFromClusters(scan.clusters, editionDay, resolvedMode);
  }

  stories = sanitizeStoriesDeterministically(stories).map((s) => ({
    ...s,
    generatedByModel: writerModel,
    proofreadByModel: proofreaderModel
  }));

  if (dryRun) {
    let audioCount = 0;
    if (!skipAudio) {
      audioCount = await synthesizeAndUploadPrebuiltAudio({
        appUrl,
        bearerToken: null,
        editionDay,
        storyIds: stories.map((_, idx) => `edition_${editionDay}_${idx + 1}`),
        stories,
        dryRun: true
      });
    }
    writeGithubStepSummary(
      editionDay,
      editionType,
      resolvedMode,
      writerModel,
      proofreaderModel,
      stories,
      audioCount,
      true
    );
    console.log(
      `[Marah Kfula] Dry-run complete (mode=${resolvedMode}, count=${stories.length}, writer=${writerModel}, proofreader=${proofreaderModel}). Stories:`,
      stories.map((s) => s.title)
    );
    return;
  }

  const bearerToken = await acquirePublishBearerToken();
  const publishRes = await fetch(`${appUrl}/api/cron/publish-edition`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${bearerToken}`
    },
    body: JSON.stringify({
      editionDay,
      editionType,
      editionHebrewDay,
      generatedByModel: writerModel,
      proofreadByModel: proofreaderModel,
      stories
    })
  });

  const publishBody = await publishRes.json().catch(() => ({}));
  if (!publishRes.ok) {
    throw new Error(
      `Failed publishing edition (${publishRes.status}): ${
        publishBody.error || JSON.stringify(publishBody)
      }`
    );
  }

  const publishedIds = Array.isArray(publishBody.publishedIds) ? publishBody.publishedIds : [];
  console.log(
    `[Marah Kfula] Published ${publishedIds.length} stories for ${editionDay} (editionType=${editionType}) [writer=${writerModel}, proofreader=${proofreaderModel}] (pruned ${publishBody.prunedCount || 0} old stories).`
  );

  let audioCount = 0;
  if (!skipAudio && publishedIds.length > 0) {
    audioCount = await synthesizeAndUploadPrebuiltAudio({
      appUrl,
      bearerToken: null, // acquires fresh short-lived OIDC token per upload so token never expires mid-synthesis
      editionDay,
      storyIds: publishedIds,
      stories: stories.slice(0, publishedIds.length),
      dryRun: false
    });
  }

  writeGithubStepSummary(
    editionDay,
    editionType,
    resolvedMode,
    writerModel,
    proofreaderModel,
    stories,
    audioCount,
    false
  );
}

main().catch((err) => {
  console.error('[Marah Kfula Edition Generator Error]:', err);
  process.exit(1);
});
