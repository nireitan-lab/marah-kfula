const REALITY_GAP_METRICS = [
  {
    key: 'causality',
    title: 'הקשר וסיבתיות',
    what: 'מה גרם לאירוע ומאיפה מתחילים לספר את הסיפור.',
    zero: 'שני הצדדים מציינים אותו רקע ואותה שרשרת סיבות שהובילה לאירוע.',
    hundred:
      'סיבתיות הפוכה לגמרי — מה שצד אחד מציג כגורם לבעיה, הצד השני מציג כתגובה מתבקשת או משמיט מההקשר.',
    defaultDetail: 'השוואת הרקע ושרשרת הסיבות שכל צד מציג כנקודת המוצא לאירוע.'
  },
  {
    key: 'actors',
    title: 'יחס לדמויות ואחריות',
    what: 'איך מוצגים האנשים והגופים באירוע — מי זוכה להצדקה ועל מי מוטלת האשמה.',
    zero: 'הדמויות, מניעיהן וחלוקת האחריות מתוארים באופן דומה בשני הצדדים.',
    hundred:
      'היפוך תפקידים קיצוני — מי שמוצג בצד אחד כאחראי, ממלכתי או נפגע, מוצג בצד השני כתוקפן, מסית או מונע מאינטרס פסול.',
    defaultDetail: 'הבדלי המסגור המוסרי וייחוס האחריות לאישים ולמוסדות שבמוקד האירוע.'
  },
  {
    key: 'consequences',
    title: 'תוצאה והשלכות',
    what: 'לאן האירוע מוביל — האם המהלך מוצג כבשורה חיובית ונחוצה או כסכנה למדינה.',
    zero: 'שני הצדדים מעריכים באופן דומה את משמעות האירוע ואת השלכותיו הצפויות.',
    hundred:
      'קוטביות מלאה — צד אחד מציג את המהלך כהישג חיוני ומתבקש, והצד השני מציג אותו כאיום חמור או כישלון מסוכן.',
    defaultDetail: 'הפער בהערכת המשמעות העתידית של האירוע — בין צעד חיובי לאזהרה מסכנה.'
  },
  {
    key: 'facts',
    title: 'מבחר העובדות היבשות',
    what: 'עד כמה העובדות, הנתונים והציטוטים שמופיעים בפועל בדיווח חופפים בין שני הפידים.',
    zero: 'אותן עובדות ליבה, אותם מספרים ואותם ציטוטים מרכזיים מופיעים בשני הצדדים.',
    hundred:
      'כמעט אין חפיפה עובדתית — עובדות מפתח שפותחות את הדיווח בצד אחד נעדרות לחלוטין מהצד השני (שטח מת רחב).',
    defaultDetail: 'מידת החפיפה או ההשמטה של עובדות ליבה, נתונים וציטוטים בין שני הפידים.'
  }
];

function computeGapLabel(score) {
  const s = Number(score) || 0;
  if (s >= 75) return 'פער גבוה מאוד';
  if (s >= 55) return 'פער גבוה';
  if (s >= 35) return 'פער בינוני';
  return 'פער מתון';
}

function findMetricDefinition(factor, fallbackIndex = 0) {
  if (factor && typeof factor === 'object') {
    if (factor.key) {
      const byKey = REALITY_GAP_METRICS.find((m) => m.key === factor.key);
      if (byKey) return byKey;
    }
    const t = String(factor.title || '');
    if (/סיבתי|הקשר|רקע|סיבות/.test(t)) return REALITY_GAP_METRICS[0];
    if (/דמויות|אחריות|גיבור|אנשים|שפה/.test(t)) return REALITY_GAP_METRICS[1];
    if (/תוצאה|השלכ|סכנה|עתיד/.test(t)) return REALITY_GAP_METRICS[2];
    if (/עובד|שטח מת|השמט|חפיפה|סיקור/.test(t)) return REALITY_GAP_METRICS[3];
  }
  return REALITY_GAP_METRICS[fallbackIndex % REALITY_GAP_METRICS.length];
}

function normalizeCanonicalGapScoring(
  rawFactors,
  fallbackScore = 64,
  cleanTextFn = (v) => String(v ?? '').trim()
) {
  const incoming = Array.isArray(rawFactors) ? rawFactors : [];
  const usedIndices = new Set();

  const gapFactors = REALITY_GAP_METRICS.map((metric, mIdx) => {
    let matchIdx = incoming.findIndex(
      (f, idx) => !usedIndices.has(idx) && f && f.key === metric.key
    );
    if (matchIdx === -1) {
      matchIdx = incoming.findIndex(
        (f, idx) =>
          !usedIndices.has(idx) && f && findMetricDefinition(f, -1)?.key === metric.key
      );
    }
    if (matchIdx === -1 && mIdx < incoming.length && !usedIndices.has(mIdx)) {
      matchIdx = mIdx;
    }

    const matched = matchIdx >= 0 ? incoming[matchIdx] : null;
    if (matchIdx >= 0) usedIndices.add(matchIdx);

    const rawNum = Number(matched?.score);
    const score = Number.isFinite(rawNum)
      ? Math.min(100, Math.max(0, Math.round(rawNum)))
      : Math.min(100, Math.max(0, Math.round(Number(fallbackScore) || 64)));

    const detail =
      cleanTextFn(matched?.detail).slice(0, 420) || metric.defaultDetail;

    return {
      key: metric.key,
      title: metric.title,
      score,
      detail
    };
  });

  const sum = gapFactors.reduce((acc, f) => acc + f.score, 0);
  const gapScore = Math.round(sum / gapFactors.length);
  const gapLabel = computeGapLabel(gapScore);

  return { gapScore, gapLabel, gapFactors };
}

function buildRubricPromptInstructions() {
  return `   - **מדד פער המציאות (4 מדדים קבועים ואובייקטיביים בסולם 0–100)**:
     אל תמציא שמות מדדים אקראיים ואל תנפח ציונים! שפוט כל כתבה ביושר ובקפדנות לפי **4 המדדים הקבועים הבאים בדיוק** (הציון הכולל gapScore יחושב כממוצע ארבעתם):
     1. \`key: "causality"\`, \`title: "הקשר וסיבתיות"\` — מה גרם לאירוע ומאיפה מתחילים את הסיפור:
        * 0 = שני הצדדים מציינים אותו רקע ואותן סיבות שהובילו לאירוע.
        * 50 = כל צד מדגיש גורם רקע אחר אך אין סתירה חזיתית.
        * 100 = סיבתיות הפוכה לגמרי (מה שצד אחד מציג כגורם לבעיה, הצד השני מציג כתגובה מתבקשת או משמיט כליל).
     2. \`key: "actors"\`, \`title: "יחס לדמויות ואחריות"\` — איך מוצגים האנשים והגופים באירוע:
        * 0 = הדמויות, מניעיהן וחלוקת האחריות מתוארים באופן דומה בשני הצדדים.
        * 50 = ביקורת מול אהדה מתונה, ללא היפוך תפקידים מוחלט.
        * 100 = היפוך קיצוני (מי שמוצג בצד אחד כאחראי, ממלכתי או נפגע, מוצג בצד השני כתוקפן, מסית או פועל מאינטרס פסול).
     3. \`key: "consequences"\`, \`title: "תוצאה והשלכות"\` — לאן האירוע מוביל (בשורה חיובית מול סכנה):
        * 0 = הערכה דומה של משמעות המהלך והשלכותיו.
        * 50 = מחלוקת עניינית על יעילות המהלך או מחירו.
        * 100 = קוטביות מלאה (צד אחד מציג את המהלך כהישג חיוני ומתבקש, והצד השני כאיום חמור או אסון).
     4. \`key: "facts"\`, \`title: "מבחר העובדות היבשות"\` — חפיפה מול השמטה של עובדות ונתונים:
        * 0 = אותן עובדות ליבה, אותם מספרים ואותם ציטוטים מופיעים בשני הפידים (גם אם הפרשנות עליהם שונה!).
        * 50 = בסיס עובדתי משותף, אך כל צד מבליט נתונים וציטוטים משלימים אחרים.
        * 100 = שני סטים נפרדים כמעט לגמרי של עובדות — נתוני מפתח שפותחים דיווח בצד אחד נעדרים כליל מהצד השני.
     * **חשוב מאוד לכיול אמין**: השתמש בכל הסולם (0 עד 100)! לדוגמה, אם שני הצדדים מדווחים על אותן עובדות בדיוק של פסיקת בג״ץ או הודעת אוצר אך מתווכחים בחריפות אם התוצאה טובה או הרסנית — הציון של \`facts\` צריך להיות נמוך (למשל 15–35) בעוד \`consequences\` גבוה (למשל 80–95). ב-\`detail\` של כל מדד כתוב משפט קצר וקונקרטי אחד שמדגים מהכתבה למה ניתן הציון הזה.
     * החזר \`gapFactors\` כמערך של 4 האובייקטים בסדר הקבוע הזה (\`{ key, title, score, detail }\`), ו-\`gapScore\` כממוצע המעוגל שלהם.`;
}

module.exports = {
  REALITY_GAP_METRICS,
  computeGapLabel,
  findMetricDefinition,
  normalizeCanonicalGapScoring,
  buildRubricPromptInstructions
};
