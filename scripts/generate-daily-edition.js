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

async function synthesizeWithGemini(topClusters, worldArticles, editionDay, apiKey) {
  const displayDate = `מהדורת סוף היום · ${formatHebrewDisplayDate(editionDay)}`;
  const prompt = `אתה העורך הראשי של "מראה כפולה" — יומון ישראלי עצמאי ומאוזן בסגנון עיתון דפוס קלאסי המגשר בין המחנות בישראל.
לפניך 3 אשכולות החדשות המהותיים ביותר של היום (${editionDay}) מכלי התקשורת בישראל, ולצדם רשימת הכתבות על ישראל שפורסמו היום בעיתונות האירופית והבינלאומית (worldArticles).

כללים מחייבים:
1. שמור על ניטרליות עיתונאית קפדנית, ללא סלנג, ללא אימוג'ים וללא זלזול באף צד.
2. בכל מערך quotes חובה להשתמש אך ורק בכתובות URL, שמות ערוצים וכותרות אמיתיים מתוך הנתונים שסופקו לך — אל תמציא קישורים לעולם.
3. עבור כל אחד מ-3 האשכולות הפק אובייקט כתבה מלא הכולל:
   - editionDate ("${displayDate}"), category, title (כותרת ראשית ניטרלית ועניינית), gapScore (מספר 50-96), gapLabel ("פער גבוה מאוד" או "פער גבוה")
   - gapFactors: בדיוק 3 גורמים המסבירים את אחוז הפער (title, score, detail)
   - agreedFacts: מערך של 3-4 עובדות יבשות ומוסכמות ללא פרשנות
   - disputedFacts: מה באמת שנוי במחלוקת עובדתית
   - rightFeed (הפיד של אבי - ימין): { outletsSummary, summary, blindspot, pain, quotes }
   - leftFeed (הפיד של נועה - מרכז-שמאל): { outletsSummary, summary, blindspot, pain, quotes }
   - harediFeed (הפיד של חני - הזווית החרדית): { outletsSummary, summary, blindspot, pain, quotes }
   - arabFeed (הפיד של ראמי - הזווית הערבית-ישראלית): { outletsSummary, summary, blindspot, pain, quotes }
   - worldFeed (הפיד של קלרה מפריז - מבט מאירופה): **תנאי מחייב** — בדוק אם הנושא של האשכול סוקר בפועל בתוך worldArticles. אם כן, הפק אובייקט worldFeed הכולל את הזווית האירופית מבחוץ (outletsSummary, summary, blindspot, pain) ומערך quotes המתורגמים לעברית מתוך הכתבות המתאימות ב-worldArticles (תוך ציון אופי העיתון ב-stanceTag, למשל שידור ציבורי צרפתי / שמאל ליברלי אירופי / מרכז-ימין כלכלי). **אם האירוע פנים-ישראלי ולא הופיע ב-worldArticles — החזר worldFeed: null כדי שהכפתור של קלרה לא יוצג בכתבה זו.**
   - בכל מערך quotes, כל פריט חייב להיות בדיוק במבנה: { "outlet": "שם כלי התקשורת", "stanceTag": "תגית קצרה על זווית המסגור", "headline": "כותרת הידיעה", "quote": "מובאה קצרה מהתקציר (שימוש הוגן)", "url": "כתובת ה-URL המקורית מהנתונים" }
   - commonGround: פסקה מאזנת המחברת את התמונות מתוך שאיפה לברור את האמת ביחד ("סביב שולחן השבת")
   - shabbatQuestion: שאלה אחת חדה, מעשית והוגנת לשולחן השבת שעוזרת לכולם לחשוב מה הדבר הנכון לעשות במקום להאשים.

נתוני 3 האשכולות החיים מישראל:
${JSON.stringify(topClusters, null, 2)}

כתבות היום מהעיתונות האירופית על ישראל (worldArticles):
${JSON.stringify((worldArticles || []).slice(0, 15), null, 2)}

החזר JSON תקין בלבד במבנה: { "stories": [ ...3 כתבות... ] }`;

  const candidateModels = [
    process.env.GEMINI_MODEL,
    'gemini-3.5-flash-lite',
    'gemini-3.5-flash',
    'gemini-3-flash-preview'
  ].filter(Boolean);

  try {
    const listRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
    );
    if (listRes.ok) {
      const listJson = await listRes.json();
      const dynamicFlash = (listJson.models || [])
        .filter(
          (m) =>
            Array.isArray(m.supportedGenerationMethods) &&
            m.supportedGenerationMethods.includes('generateContent') &&
            /^models\/gemini-[345].*flash/i.test(m.name || '') &&
            !/tts|image|audio|live|embedding/i.test(m.name || '')
        )
        .map((m) => m.name.replace(/^models\//, ''));
      for (const dm of dynamicFlash) {
        if (!candidateModels.includes(dm)) candidateModels.push(dm);
      }
    }
  } catch (_) {}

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
          temperature: 0.25,
          maxOutputTokens: 16384,
          responseMimeType: 'application/json'
        }
      })
    });

    if (!res.ok) {
      const txt = await res.text();
      lastErr = new Error(`Gemini model ${modelId} returned ${res.status}: ${txt.slice(0, 260)}`);
      if (res.status === 404 || res.status === 400 || res.status === 429 || res.status === 503) {
        console.warn(`[Marah Kfula] ${lastErr.message} — trying next available model...`);
        continue;
      }
      throw lastErr;
    }

    const payload = await res.json();
    const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleaned = rawText.replace(/^```json\s*/i, '').replace(/\s*```$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    if (!parsed || !Array.isArray(parsed.stories) || parsed.stories.length === 0) {
      lastErr = new Error(`Gemini model ${modelId} response did not include valid stories array`);
      continue;
    }
    console.log(`[Marah Kfula] Successfully synthesized 3 stories with model: ${modelId}`);
    return parsed.stories.slice(0, 3);
  }

  throw lastErr || new Error('No compatible Gemini model succeeded');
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

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const appUrl = (process.env.APP_URL || DEFAULT_APP_URL).replace(/\/+$/, '');
  const editionDay = process.env.EDITION_DAY || getIsraelDayISO();
  const editionHebrewDay = formatHebrewJewishDateline(editionDay);

  console.log(`[Marah Kfula] Scanning live Israeli & European RSS feeds for edition ${editionDay}...`);
  const scan = await scanAndClusterIsraeliFeeds();
  console.log(
    `[Marah Kfula] Fetched ${scan.totalArticlesFetched} articles (${scan.worldArticles?.length || 0} European); found ${scan.clusters.length} cross-camp clusters.`
  );

  if (!scan.clusters.length) {
    throw new Error('No cross-camp clusters discovered in RSS scan; aborting nightly publish.');
  }

  const topThree = scan.clusters.slice(0, 3);
  let stories;

  if (process.env.GEMINI_API_KEY) {
    try {
      console.log('[Marah Kfula] Synthesizing 3 Dual Mirror stories with Gemini 2.5 Flash...');
      stories = await synthesizeWithGemini(
        topThree,
        scan.worldArticles || [],
        editionDay,
        process.env.GEMINI_API_KEY.trim()
      );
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

  if (dryRun) {
    console.log('[Marah Kfula] Dry-run complete. Generated stories:', stories.map((s) => s.title));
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
    `[Marah Kfula] Published ${publishBody.publishedIds?.length || 0} stories for ${editionDay} (pruned ${publishBody.prunedCount || 0} stories older than 30 days).`
  );
}

main().catch((err) => {
  console.error('[Marah Kfula Nightly Cron Error]:', err);
  process.exit(1);
});
