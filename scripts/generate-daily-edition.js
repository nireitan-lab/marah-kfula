#!/usr/bin/env node
/**
 * Nightly Edition Generator for "מראה כפולה" (Marah Kfula)
 * Runs free every evening via GitHub Actions:
 * 1. Scans 10 live Israeli RSS feeds (Right, Center-Left, Haredi, Arab-Israeli).
 * 2. Selects the 3 most substantive cross-camp news clusters of the day.
 * 3. Synthesizes each story (agreed dry facts, reality gap breakdown, Avi, Roee,
 *    Yehuda, Rami, common ground, and Shabbat-table question) via Gemini 2.5 Flash
 *    grounded strictly on the real article URLs & headlines (with deterministic RSS fallback).
 * 4. Authenticates via GitHub Actions OIDC JWT (zero static GCP keys or Cloud Run secrets)
 *    and publishes the 3-story edition to Cloud Run -> Firestore (with 30-day cleanup).
 */

const { scanAndClusterIsraeliFeeds } = require('../rss-scanner');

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

function formatHebrewJewishDateline(dayIso) {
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
  return `גיליון יומי · ${weekday}, ${dayHeb} ב${month.replace(/^ב/, '')} ${yearHeb}`;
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

function buildFallbackStoriesFromClusters(clusters, editionDay) {
  const displayDate = `מהדורת הערב · ${formatHebrewDisplayDate(editionDay)}`;
  return clusters.slice(0, 3).map((c) => {
    const rightQuotes = mapArticlesToQuotes(c.rightArticles, 'סיקור ימין');
    const leftQuotes = mapArticlesToQuotes(c.leftArticles, 'סיקור מרכז-שמאל');
    const harediQuotes = mapArticlesToQuotes(
      c.harediArticles && c.harediArticles.length ? c.harediArticles : c.rightArticles.slice(0, 1),
      'עיתונות חרדית'
    );
    const arabQuotes = mapArticlesToQuotes(
      c.arabArticles && c.arabArticles.length ? c.arabArticles : c.leftArticles.slice(0, 1),
      'החברה הערבית'
    );
    const gapScore = c.estimatedGap || 76;

    return {
      editionDate: displayDate,
      category: 'חדשות היום',
      title: c.topicTitle,
      gapScore,
      gapLabel: gapScore >= 85 ? 'פער גבוה מאוד' : 'פער גבוה',
      gapFactors: [
        {
          title: 'אילו עובדות פותחות את הדיווח?',
          score: Math.min(98, gapScore + 3),
          detail: 'הבדל בבולטות הכותרות והדוברים שמוצבים בראש הידיעה בין מערכות הימין למרכז-שמאל.'
        },
        {
          title: 'מסגור האחריות והשפה',
          score: gapScore,
          detail: 'השוואת המונחים והייחוס הסיבתי לאירוע בכותרות המובאות למטה.'
        },
        {
          title: 'חשיפה לשטח מת',
          score: Math.max(45, gapScore - 5),
          detail: 'טענות והקשרים המקבלים משקל מרכזי במחנה אחד ומוצנעים במחנה האחר.'
        }
      ],
      agreedFacts: [
        `האירוע סוקר במקביל ב-${rightQuotes.length} מערכות מימין וב-${leftQuotes.length} מערכות ממרכז-שמאל במהלך היממה האחרונה.`,
        ...rightQuotes.slice(0, 1).map((q) => `בדיווחי ${q.outlet} הודגש: ״${q.headline}״.`),
        ...leftQuotes.slice(0, 1).map((q) => `בדיווחי ${q.outlet} הודגש: ״${q.headline}״.`)
      ],
      disputedFacts: 'המחלוקת העיקרית נסובה סביב ייחוס האחריות ומשמעות הצעדים הבאים של מקבלי ההחלטות.',
      rightFeed: {
        outletsSummary: rightQuotes.map((q) => q.outlet).join(', '),
        summary: rightQuotes.map((q) => `${q.outlet}: ״${q.headline}״`).join(' · '),
        blindspot: 'הדגשים וההסתייגויות המופיעים בראש סיקור המרכז-שמאל מקבלים משקל משני.',
        pain: 'חשש מפגיעה באינטרסים הלאומיים, בביטחון או בייצוג הוגן של עמדת מחנה הימין.',
        quotes: rightQuotes
      },
      leftFeed: {
        outletsSummary: leftQuotes.map((q) => q.outlet).join(', '),
        summary: leftQuotes.map((q) => `${q.outlet}: ״${q.headline}״`).join(' · '),
        blindspot: 'הטענות והחששות המרכזיים שמובילים את סיקור הימין מוצנעים בפרשנות המובילה.',
        pain: 'חשש מפגיעה בכללי המשחק הדמוקרטיים, בשירות הציבורי או ביציבות המדינית והחברתית.',
        quotes: leftQuotes
      },
      harediFeed: {
        outletsSummary: harediQuotes.map((q) => q.outlet).join(', ') || 'JDN, כיכר השבת',
        summary: harediQuotes.map((q) => `${q.outlet}: ״${q.headline}״`).join(' · '),
        blindspot: 'היבטים כלל-ישראליים שאינם נוגעים ישירות לציבור החרדי מקבלים סיקור מצומצם יותר.',
        pain: 'שמירה על זכויות הציבור החרדי, עולם התורה ויוקר המחיה של משפחות ברוכות ילדים.',
        quotes: harediQuotes
      },
      arabFeed: {
        outletsSummary: arabQuotes.map((q) => q.outlet).join(', ') || 'מכאן, החברה הערבית',
        summary: arabQuotes.map((q) => `${q.outlet}: ״${q.headline}״`).join(' · '),
        blindspot: 'הוויכוח הפנים-מפלגתי בין גושי הימין והמרכז נתפס לעיתים כמנותק ממצוקות היומיום בחברה הערבית.',
        pain: 'ההשפעה המעשית על הביטחון האישי, התקציבים האזרחיים ומעמד האזרחים הערבים בישראל.',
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
    const gapScore = Math.min(100, Math.max(0, Number(s.gapScore) || 76));
    const rawFactors = Array.isArray(s.gapFactors) ? s.gapFactors.slice(0, 3) : [];
    const factorSum = rawFactors.reduce((acc, f) => acc + (Number(f?.score) || 0), 0);
    const isSplitSum =
      rawFactors.length === 3 &&
      rawFactors.every((f) => (Number(f?.score) || 0) <= 45) &&
      Math.abs(factorSum - gapScore) <= 6;

    const gapFactors = rawFactors.map((f) => {
      let sc = Number(f?.score) || gapScore;
      if (isSplitSum) sc = Math.round(sc * 2.7);
      return {
        title: checkField(f?.title),
        score: Math.min(99, Math.max(35, sc)),
        detail: checkField(f?.detail)
      };
    });

    return {
      ...s,
      editionDate: checkField(s.editionDate),
      category: checkField(s.category),
      title: checkField(s.title),
      gapScore,
      gapLabel: checkField(s.gapLabel),
      gapFactors,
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

const fs = require('fs');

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

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature,
          maxOutputTokens: 32768,
          responseMimeType: 'application/json'
        }
      })
    });

    if (!res.ok) {
      const txt = await res.text();
      lastErr = new Error(`Gemini model ${modelId} returned ${res.status}: ${txt.slice(0, 240)}`);
      if (
        res.status === 404 ||
        res.status === 403 ||
        res.status === 400 ||
        res.status === 429 ||
        res.status === 503
      ) {
        console.warn(`[Marah Kfula] ${lastErr.message} — trying next available model...`);
        continue;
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
    }
  }
  throw lastErr || new Error('No compatible Gemini model succeeded');
}

async function synthesizeWithGemini(
  topClusters,
  arabArticles,
  worldArticles,
  editionDay,
  candidateModels,
  apiKey
) {
  const displayDate = `מהדורת סוף היום · ${formatHebrewDisplayDate(editionDay)}`;
  const prompt = `אתה העורך הראשי של "מראה כפולה" — יומון ישראלי עצמאי ומאוזן בסגנון עיתון דפוס קלאסי המגשר בין המחנות בישראל.
לפניך 3 אשכולות החדשות המהותיים ביותר של היום (${editionDay}) מכלי התקשורת בישראל, לצד מאגר הכתבות מהיום בתקשורת הערבית-ישראלית בערבית ובעברית (arabArticles) ורשימת הכתבות על ישראל שפורסמו היום בעיתונות האירופית והבינלאומית (worldArticles).

כללים מחייבים:
1. כתוב בעברית עיתונאית תקנית, מדויקת ורהוטה ללא שגיאות כתיב, ללא אותיות באנגלית בתוך מילים בעברית, ללא סלנג, ללא אימוג'ים וללא זלזול באף צד.
2. בכל מערך quotes חובה להשתמש אך ורק בכתובות URL, שמות ערוצים וכותרות אמיתיים מתוך הנתונים שסופקו לך — אל תמציא קישורים לעולם.
3. עבור כל אחד מ-3 האשכולות הפק אובייקט כתבה מלא הכולל:
   - editionDate ("${displayDate}"), category, title (כותרת ראשית ניטרלית ועניינית), gapScore (מספר 50-96), gapLabel ("פער גבוה מאוד" או "פער גבוה")
   - gapFactors: בדיוק 3 גורמים המסבירים את אחוז הפער (title, score, detail) — שים לב: כל score הוא אחוז עצמאי בסולם 45 עד 98 (לא שלושה מספרים קטנים שמסתכמים ל-gapScore).
   - agreedFacts: מערך של 3-4 עובדות יבשות ומוסכמות ללא פרשנות
   - disputedFacts: מה באמת שנוי במחלוקת עובדתית
   - rightFeed (הפיד של אבי - ימין, לשון זכר): { outletsSummary, summary, blindspot, pain, quotes }
   - leftFeed (הפיד של נועה - מרכז-שמאל, לשון נקבה): { outletsSummary, summary, blindspot, pain, quotes }
   - harediFeed (הפיד של חני - הזווית החרדית, לשון נקבה): { outletsSummary, summary, blindspot, pain, quotes }
   - arabFeed (הפיד של ראמי - הזווית הערבית-ישראלית, לשון זכר): { outletsSummary, summary, blindspot, pain, quotes } — **שים לב לציטוטים של ראמי**: בדוק הן את arabArticles בתוך האשכול והן את המאגר הכללי arabArticles למטה (שכולל כתבות בערבית ובעברית מאתרים כמו ערב 48 / عرب 48, פאנט / بانيت, מכאן / مكان, בוקרא / بكرا, אל-ערב / العرب, שיחה מקומית). אם יש שם כתבה או כתבות שעוסקות בנושא האשכול (או קשורות אליו ישירות), חובה לשבץ אותן ב-arabFeed.quotes עם ה-URL המקורי, לתרגם לעברית תקנית ומדויקת את headline ואת quote, ולכתוב את שם כלי התקשורת בעברית ב-outlet (למשל "ערב 48", "פאנט", "מכאן", "בוקרא", "אל-ערב", "שיחה מקומית"). ב-outletsSummary כתוב תמיד רשימה קצרה של שמות מקורות בלבד (למשל "ערב 48, פאנט, מכאן" או "שיח החברה הערבית ודיווחי חדשות כלליים") — לעולם אל תכתוב משפט התנצלות ארוך בתוך outletsSummary. אם הנושא כלל לא הופיע ב-arabArticles, החזר quotes: [].
   - worldFeed (הפיד של קלרה מפריז - מבט מאירופה, לשון נקבה): **תנאי מחייב** — בדוק אם הנושא של האשכול סוקר בפועל בתוך worldArticles. אם כן, הפק אובייקט worldFeed הכולל את הזווית האירופית מבחוץ (outletsSummary, summary, blindspot, pain) ומערך quotes המתורגמים לעברית מתוך הכתבות המתאימות ב-worldArticles (תוך ציון אופי העיתון ב-stanceTag, למשל שידור ציבורי צרפתי / שמאל ליברלי אירופי / מרכז-ימין כלכלי). **אם האירוע פנים-ישראלי ולא הופיע ב-worldArticles — החזר worldFeed: null כדי שהכפתור של קלרה לא יוצג בכתבה זו.**
   - בכל מערך quotes, כל פריט חייב להיות בדיוק במבנה: { "outlet": "שם כלי התקשורת", "stanceTag": "תגית קצרה על זווית המסגור", "headline": "כותרת הידיעה בעברית", "quote": "מובאה קצרה ונקייה בעברית מהתקציר ללא קודי HTML", "url": "כתובת ה-URL המקורית מהנתונים" }
   - commonGround: פסקה מאזנת המחברת את התמונות מתוך שאיפה לברור את האמת ביחד ("סביב שולחן השבת")
   - shabbatQuestion: שאלה אחת חדה, מעשית והוגנת לשולחן השבת שעוזרת לכולם לחשוב מה הדבר הנכון לעשות במקום להאשים.

נתוני 3 האשכולות החיים מישראל:
${JSON.stringify(topClusters, null, 2)}

כתבות היום מהתקשורת הערבית-ישראלית בערבית ובעברית (arabArticles — להתאמה ותרגום עבור הפיד של ראמי):
${JSON.stringify((arabArticles || []).slice(0, 25), null, 2)}

כתבות היום מהעיתונות האירופית על ישראל (worldArticles — להתאמה ותרגום עבור הפיד של קלרה):
${JSON.stringify((worldArticles || []).slice(0, 15), null, 2)}

החזר JSON תקין בלבד במבנה: { "stories": [ ...3 כתבות... ] }`;

  const { parsed, modelId } = await callGeminiJsonWithFallback(prompt, candidateModels, apiKey, 0.25);
  if (!parsed || !Array.isArray(parsed.stories) || parsed.stories.length === 0) {
    throw new Error(`Gemini model ${modelId} response did not include valid stories array`);
  }
  console.log(`[Marah Kfula] Pass 1 (Editorial Synthesis) completed with model: ${modelId}`);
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

  const proofPrompt = `אתה עורך הלשון והמגיה הראשי של עיתון הדפוס היומי "מראה כפולה".
תפקידך הבלעדי הוא לבצע הגהה קפדנית ועריכת לשון על גיליון הערב (3 כתבות בפורמט JSON) לפני ירידה לדפוס.

בצע בדיקה מילה-במילה על כל הטקסטים בכל השדות ותקן כל פגם:
1. אותיות זרות ושגיאות הקלדה: אתר ותקן מיד כל אות באנגלית או תו זר שהשתרבבו בטעות לתוך מילה בעברית (לדוגמה: "לwא" -> "ללא" או "לא" לפי ההקשר), קודי HTML כמו "&nbsp;", או רווחים/מרכאות שבורים. (שמות לגיטימיים באנגלית כמו Ynet, JDN, France 24 או מזהי __URL_N__ יש להשאיר כפי שהם).
2. שגיאות כתיב ומילים משובשות: תקן מילים לא קיימות או הטיות שגויות (למשל "להסכימים" -> "להסכים"), ומילים חסרות פשר שנבחרו בטעות בהקשר המשפט (למשל "בבצורת הגנה עצמית" -> "בהגנה עצמית", "שני ערכים יסוד" -> "שני ערכי יסוד").
3. דקדוק, מין ומספר: תקן שגיאות התאמת מין ומספר בעברית (למשל "כוחו של מנהיגות חזקה" -> "כוחה של מנהיגות חזקה") וכפילויות מסורבלות (למשל "מדווחים בדיווחים ענייניים" -> "מדווחים באופן ענייני"). ודא התאמת מין הדמויות (אבי וראמי בלשון זכר; נועה, חני וקלרה בלשון נקבה).
4. שמירה מוחלטת על המבנה והעובדות: אל תשנה את מבנה ה-JSON, אל תמחק שדות או ציטוטים, אל תשנה אף מזהה __URL_N__, ואל תטה את האיזון העיתונאי. ודא שכל score בתוך gapFactors הוא מספר בין 45 ל-98.

הגיליון להגהה:
${JSON.stringify({ stories: tokenizedStories }, null, 2)}

החזר JSON תקין בלבד באותו מבנה בדיוק: { "stories": [ ...3 הכתבות לאחר הגהה קפדנית... ] }`;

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

function writeGithubStepSummary(editionDay, writerModel, proofreaderModel, stories, dryRun) {
  const summaryPath = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryPath) return;
  const lines = [
    `## גיליון מראה כפולה — ${editionDay}${dryRun ? ' (Dry Run)' : ''}`,
    ``,
    `| שלב | מודל בפועל |`,
    `| --- | --- |`,
    `| **כתיבה וסינתזה (Pass 1)** | \`${writerModel}\` |`,
    `| **הגהה ועריכת לשון (Pass 2)** | \`${proofreaderModel}\` |`,
    ``,
    `### כותרות הגיליון:`,
    ...stories.map((s, idx) => `${idx + 1}. **${s.title}** *(פער מציאות: ${s.gapScore}%)*`),
    ``
  ];
  try {
    fs.appendFileSync(summaryPath, lines.join('\n'), 'utf8');
  } catch (_) {}
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const appUrl = (process.env.APP_URL || DEFAULT_APP_URL).replace(/\/+$/, '');
  const editionDay = process.env.EDITION_DAY || getIsraelDayISO();
  const editionHebrewDay = formatHebrewJewishDateline(editionDay);

  console.log(`[Marah Kfula] Scanning live Israeli & European RSS feeds for edition ${editionDay}...`);
  const scan = await scanAndClusterIsraeliFeeds();
  console.log(
    `[Marah Kfula] Fetched ${scan.totalArticlesFetched} articles (${scan.arabArticles?.length || 0} Arab-Israeli, ${scan.worldArticles?.length || 0} European); found ${scan.clusters.length} cross-camp clusters.`
  );

  if (!scan.clusters.length) {
    throw new Error('No cross-camp clusters discovered in RSS scan; aborting nightly publish.');
  }

  const topThree = scan.clusters.slice(0, 3);
  let stories;
  let writerModel = 'rss-fallback';
  let proofreaderModel = 'deterministic-only';

  if (process.env.GEMINI_API_KEY) {
    const apiKey = process.env.GEMINI_API_KEY.trim();
    try {
      const candidateModels = await resolveRankedGeminiModels(apiKey);
      console.log('[Marah Kfula] Pass 1: Synthesizing 3 Dual Mirror stories...');
      const synthResult = await synthesizeWithGemini(
        topThree,
        scan.arabArticles || [],
        scan.worldArticles || [],
        editionDay,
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
    } catch (geminiErr) {
      console.warn(
        '[Marah Kfula] Gemini synthesis failed, falling back to structured RSS cluster builder:',
        geminiErr.message
      );
      stories = buildFallbackStoriesFromClusters(topThree, editionDay);
    }
  } else {
    console.log(
      '[Marah Kfula] GEMINI_API_KEY not set — generating structured stories directly from verified RSS clusters.'
    );
    stories = buildFallbackStoriesFromClusters(topThree, editionDay);
  }

  stories = sanitizeStoriesDeterministically(stories).map((s) => ({
    ...s,
    generatedByModel: writerModel,
    proofreadByModel: proofreaderModel
  }));

  writeGithubStepSummary(editionDay, writerModel, proofreaderModel, stories, dryRun);

  if (dryRun) {
    console.log(
      `[Marah Kfula] Dry-run complete (writer=${writerModel}, proofreader=${proofreaderModel}). Stories:`,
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
      editionHebrewDay,
      generatedByModel: writerModel,
      proofreadByModel: proofreaderModel,
      stories
    })
  });

  const publishBody = await publishRes.json().catch(() => ({}));
  if (!publishRes.ok) {
    throw new Error(
      `Failed publishing edition (${publishRes.status}): ${publishBody.error || JSON.stringify(publishBody)}`
    );
  }

  console.log(
    `[Marah Kfula] Published ${publishBody.publishedIds?.length || 0} stories for ${editionDay} [writer=${writerModel}, proofreader=${proofreaderModel}] (pruned ${publishBody.prunedCount || 0} stories older than 30 days).`
  );
}

main().catch((err) => {
  console.error('[Marah Kfula Nightly Cron Error]:', err);
  process.exit(1);
});
