import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  onSnapshot,
  query,
  where,
  limit
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const currentUrl = new URL(window.location.href);
if (currentUrl.hostname === '127.0.0.1') {
  currentUrl.hostname = 'localhost';
  window.location.replace(currentUrl.toString());
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
const auth = getAuth(app);

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
};

function handleFirestoreError(error, operationType, path) {
  const u = auth.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u ? u.uid : null,
      email: u ? u.email : null,
      emailVerified: u ? u.emailVerified : null,
      isAnonymous: u ? u.isAnonymous : null,
      tenantId: u ? u.tenantId : null,
      providerInfo: u
        ? u.providerData.map((p) => ({ providerId: p.providerId, email: p.email }))
        : []
    }
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// State
let storiesState = [];
let availableDaysState = [];
let selectedEditionDay = new URL(window.location.href).searchParams.get('day') || '';
let selectedStoryId = new URL(window.location.href).searchParams.get('story') || '';
let latestEditionDay = '';
let editionTitleState = '';
let editionHebrewDayState = '';
let calendarOpen = false;

let userDrafts = [];
let activeDraftQuotesRight = [];
let activeDraftQuotesLeft = [];
let expandedGapIds = new Set();
let expandedExtraPerspectives = new Map(); // storyId -> Set<'haredi' | 'arab' | 'world'>

let unsubDrafts = null;
let unsubStories = null;

function isAboutRoute(loc = window.location) {
  const u = new URL(loc.href);
  return u.pathname === '/about' || u.pathname === '/about/' || u.searchParams.get('page') === 'about';
}

let currentViewMode = isAboutRoute() ? 'about' : 'reader';

function isEditorModeEnabled() {
  return new URL(window.location.href).searchParams.get('editor') === '1';
}

const HEBREW_LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו'];
const ARTICLE_ORDINALS = ['כתבה ראשונה', 'כתבה שנייה', 'כתבה שלישית', 'כתבה רביעית', 'כתבה חמישית'];
const SHORT_HEBREW_MONTHS = [
  'ינו׳',
  'פבר׳',
  'מרץ',
  'אפר׳',
  'מאי',
  'יוני',
  'יולי',
  'אוג׳',
  'ספט׳',
  'אוק׳',
  'נוב׳',
  'דצמ׳'
];

const PERSONA_META = {
  right: {
    field: 'rightFeed',
    name: 'אבי',
    isFemale: false,
    sideKicker: 'מהצד הימני',
    img: '/images/avi-right.jpg?v=2'
  },
  left: {
    field: 'leftFeed',
    name: 'נועה',
    isFemale: true,
    sideKicker: 'מהצד המרכזי-שמאלי',
    img: '/images/noa-left.jpg?v=2'
  },
  haredi: {
    field: 'harediFeed',
    name: 'חני',
    isFemale: true,
    sideKicker: 'מהזווית החרדית',
    img: '/images/chani-haredi.jpg?v=2'
  },
  arab: {
    field: 'arabFeed',
    name: 'ראמי',
    isFemale: false,
    sideKicker: 'מהזווית הערבית-ישראלית',
    img: '/images/rami-arab.jpg?v=2'
  },
  world: {
    field: 'worldFeed',
    name: 'קלרה מפריז',
    isFemale: true,
    sideKicker: 'מבט מבחוץ · העיתונות האירופית',
    clippingsCaption: 'גזירי עיתונות מהתקשורת האירופית והבינלאומית (בתרגום לעברית):',
    img: '/images/clara-world.jpg?v=1'
  }
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseIsoDayUtc(dayIso) {
  const [y, m, d] = String(dayIso || '')
    .split('-')
    .map((n) => Number(n));
  if (!y || !m || !d) return new Date();
  return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
}

function toIsoDayUtc(dt) {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addUtcDays(dayIso, deltaDays) {
  const dt = parseIsoDayUtc(dayIso);
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return toIsoDayUtc(dt);
}

function formatShortDayMonth(dayIso) {
  const [, m, d] = String(dayIso || '').split('-');
  if (!m || !d) return dayIso;
  return `${Number(d)}.${Number(m)}`;
}

function showToast(msg) {
  const el = document.getElementById('global-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    el.classList.add('hidden');
  }, 3800);
}

function revealExternalAuthBanner() {
  if (!isEditorModeEnabled()) return;
  const banner = document.getElementById('iframe-auth-banner');
  const link = document.getElementById('open-external-auth-link');
  if (!banner || !link) return;
  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
  }
  standaloneUrl.searchParams.set('editor', '1');
  link.href = standaloneUrl.toString();
  banner.classList.remove('hidden');
}

if (window.self !== window.top && isEditorModeEnabled()) {
  revealExternalAuthBanner();
}

async function ensureSignedIn() {
  if (auth.currentUser) return auth.currentUser;
  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
    return null;
  }
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const cred = await signInWithPopup(auth, provider);
    return cred.user;
  } catch (err) {
    const code = err && err.code ? String(err.code) : '';
    if (
      window.self !== window.top ||
      code === 'auth/unauthorized-domain'
    ) {
      revealExternalAuthBanner();
    }
    if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
      showToast('ההתחברות לא הושלמה. נסו שוב או ודאו שחלונות קופצים מאושרים בכרום.');
    }
    return null;
  }
}

function buildStoryPermalink(story) {
  const shareUrl = new URL(window.location.origin + '/');
  const day = (story && story.editionDay) || selectedEditionDay;
  if (day) {
    shareUrl.searchParams.set('day', day);
  }
  if (story && story.id) {
    shareUrl.searchParams.set('story', story.id);
  }
  return shareUrl.toString();
}

function syncBrowserUrl() {
  if (currentViewMode === 'about') return;
  const url = new URL(window.location.href);
  url.pathname = '/';
  url.searchParams.delete('page');
  if (selectedEditionDay) {
    url.searchParams.set('day', selectedEditionDay);
  }
  if (selectedStoryId) {
    url.searchParams.set('story', selectedStoryId);
  } else {
    url.searchParams.delete('story');
  }
  window.history.replaceState({}, '', url.toString());
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {}
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', 'true');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (_) {}
  document.body.removeChild(ta);
  return ok;
}

function flashButtonCopiedState(btnEl, copiedLabel = '✓ הקישור הועתק!') {
  if (!btnEl) return;
  if (!btnEl.dataset.originalLabel) {
    btnEl.dataset.originalLabel = btnEl.textContent.trim();
  }
  btnEl.textContent = copiedLabel;
  btnEl.classList.add('is-copied');
  clearTimeout(btnEl.__copyFeedbackTimer);
  btnEl.__copyFeedbackTimer = setTimeout(() => {
    btnEl.classList.remove('is-copied');
    if (btnEl.dataset.originalLabel) {
      btnEl.textContent = btnEl.dataset.originalLabel;
    }
  }, 2600);
}

function buildWhatsAppSummary(story) {
  const shareUrl = buildStoryPermalink(story);
  const factsLines = (story.agreedFacts || [])
    .slice(0, 3)
    .map((f) => `• ${f}`)
    .join('\n');
  const lines = [
    `*מראה כפולה — גיליון יומי*`,
    `*${story.title}* (${story.editionDate})`,
    `מדד פער המציאות בין הפידים: *${story.gapScore}%*`,
    ``,
    `*העובדות המוסכמות:*`,
    factsLines,
    ``,
    `*מה אבי (ימין) רואה בפיד שלו:* ${(story.rightFeed && story.rightFeed.summary) || ''}`,
    ``,
    `*מה נועה (מרכז-שמאל) רואה בפיד שלה:* ${(story.leftFeed && story.leftFeed.summary) || ''}`,
    ``,
    `*סביב שולחן השבת:* ${story.commonGround || ''}`
  ];
  if (story.shabbatQuestion) {
    lines.push(``, `*השאלה לשולחן השבת:* ${story.shabbatQuestion}`);
  }
  lines.push(``, `לגזירי העיתונות והלינקים לכל הערוצים: ${shareUrl}`);
  return lines.join('\n');
}

function renderPressClippings(quotes) {
  if (!Array.isArray(quotes) || !quotes.length) return '';
  return quotes
    .map(
      (q) => `
      <div class="press-clipping">
        <div class="clipping-outlet-bar">
          <span class="clipping-outlet-name">${escapeHtml(q.outlet)}</span>
          ${q.stanceTag ? `<span class="clipping-stance">${escapeHtml(q.stanceTag)}</span>` : ''}
        </div>
        <h5 class="clipping-headline">״${escapeHtml(q.headline)}״</h5>
        ${q.quote ? `<blockquote class="clipping-quote">״${escapeHtml(q.quote)}״</blockquote>` : ''}
        ${
          q.url
            ? `<a class="clipping-link" href="${escapeHtml(q.url)}" target="_blank" rel="noopener noreferrer">לקריאת הידיעה המלאה במקור ↗</a>`
            : ''
        }
      </div>
    `
    )
    .join('');
}

function renderPersonaColumn(story, personaKey) {
  const meta = PERSONA_META[personaKey] || PERSONA_META.right;
  const feed = story[meta.field] || {};
  const feedPronoun = meta.isFemale ? 'שלה' : 'שלו';
  const atPronoun = meta.isFemale ? 'אצלה' : 'אצלו';
  const clippingsHeader =
    meta.clippingsCaption || `גזירי עיתונות וציטוטים מילוליים מתוך הפיד של ${meta.name}:`;

  return `
    <div class="exposure-column">
      <div class="exposure-persona-banner">
        <div class="exposure-portrait-box">
          <img src="${meta.img}" alt="${meta.name}" class="exposure-portrait-img" />
        </div>
        <div>
          <div class="rubric-kicker" style="margin-bottom:2px">${meta.sideKicker}</div>
          <h4 class="exposure-title">מה ${meta.name} רואה בפיד ${feedPronoun}</h4>
          <div class="exposure-outlets-line">מקורות: ${escapeHtml(feed.outletsSummary || '')}</div>
        </div>
      </div>

      <p class="exposure-narrative">${escapeHtml(feed.summary || '')}</p>

      <div class="exposure-insights-stack">
        <div class="exposure-insight-item">
          <div class="insight-label">מה כמעט לא מופיע ${atPronoun} בפיד (השטח המת)</div>
          <p>${escapeHtml(feed.blindspot || '')}</p>
        </div>
        <div class="exposure-insight-item">
          <div class="insight-label">מה באמת כואב ומדאיג מתחת לכותרות</div>
          <p>${escapeHtml(feed.pain || '')}</p>
        </div>
      </div>

      <div class="clippings-header">${escapeHtml(clippingsHeader)}</div>
      <div class="clippings-stack">
        ${renderPressClippings(feed.quotes)}
      </div>
    </div>
  `;
}

function renderExtraPerspectivesSection(story) {
  const hasHaredi = Boolean(story.harediFeed && story.harediFeed.summary);
  const hasArab = Boolean(story.arabFeed && story.arabFeed.summary);
  const hasWorld = Boolean(story.worldFeed && story.worldFeed.summary);
  if (!hasHaredi && !hasArab && !hasWorld) return '';

  const activeSet = expandedExtraPerspectives.get(story.id) || new Set();
  const isHarediOpen = hasHaredi && activeSet.has('haredi');
  const isArabOpen = hasArab && activeSet.has('arab');
  const isWorldOpen = hasWorld && activeSet.has('world');
  const openCount = (isHarediOpen ? 1 : 0) + (isArabOpen ? 1 : 0) + (isWorldOpen ? 1 : 0);
  const colsClass =
    openCount === 1 ? 'single-extra-col' : openCount === 3 ? 'triple-extra-col' : '';

  return `
    <div class="extra-perspectives-bar" aria-label="נקודות מבט נוספות">
      <div class="extra-perspectives-label">
        <span>נקודות מבט נוספות על האירוע:</span>
      </div>
      <div class="extra-perspectives-chips">
        ${
          hasHaredi
            ? `<button
                type="button"
                id="extra-haredi-${escapeHtml(story.id)}"
                class="extra-persona-chip ${isHarediOpen ? 'is-active' : ''}"
                data-extra-story="${escapeHtml(story.id)}"
                data-extra-persona="haredi"
                aria-pressed="${isHarediOpen ? 'true' : 'false'}"
              >
                <span class="extra-chip-avatar">
                  <img src="/images/chani-haredi.jpg?v=2" alt="חני" />
                </span>
                <span class="extra-chip-text">
                  <span class="extra-chip-name">חני</span>
                  <span class="extra-chip-sub">העיתונות החרדית</span>
                </span>
                <span class="extra-chip-state" aria-hidden="true">${isHarediOpen ? '✕' : '+'}</span>
              </button>`
            : ''
        }
        ${
          hasArab
            ? `<button
                type="button"
                id="extra-arab-${escapeHtml(story.id)}"
                class="extra-persona-chip ${isArabOpen ? 'is-active' : ''}"
                data-extra-story="${escapeHtml(story.id)}"
                data-extra-persona="arab"
                aria-pressed="${isArabOpen ? 'true' : 'false'}"
              >
                <span class="extra-chip-avatar">
                  <img src="/images/rami-arab.jpg?v=2" alt="ראמי" />
                </span>
                <span class="extra-chip-text">
                  <span class="extra-chip-name">ראמי</span>
                  <span class="extra-chip-sub">התקשורת הערבית-ישראלית</span>
                </span>
                <span class="extra-chip-state" aria-hidden="true">${isArabOpen ? '✕' : '+'}</span>
              </button>`
            : ''
        }
        ${
          hasWorld
            ? `<button
                type="button"
                id="extra-world-${escapeHtml(story.id)}"
                class="extra-persona-chip ${isWorldOpen ? 'is-active' : ''}"
                data-extra-story="${escapeHtml(story.id)}"
                data-extra-persona="world"
                aria-pressed="${isWorldOpen ? 'true' : 'false'}"
              >
                <span class="extra-chip-avatar">
                  <img src="/images/clara-world.jpg?v=1" alt="קלרה מפריז" />
                </span>
                <span class="extra-chip-text">
                  <span class="extra-chip-name">קלרה</span>
                  <span class="extra-chip-sub">פריז · העיתונות האירופית</span>
                </span>
                <span class="extra-chip-state" aria-hidden="true">${isWorldOpen ? '✕' : '+'}</span>
              </button>`
            : ''
        }
      </div>
    </div>
    ${
      openCount > 0
        ? `<div class="persona-exposure-extra ${colsClass}">
            ${isHarediOpen ? renderPersonaColumn(story, 'haredi') : ''}
            ${isArabOpen ? renderPersonaColumn(story, 'arab') : ''}
            ${isWorldOpen ? renderPersonaColumn(story, 'world') : ''}
          </div>`
        : ''
    }
  `;
}

function renderArchiveNavigator() {
  const dateStamp = document.getElementById('edition-date-label');
  const hebrewStamp = document.getElementById('edition-hebrew-date');
  const indexKicker = document.getElementById('edition-index-kicker');
  const prevBtn = document.getElementById('prev-edition-btn');
  const nextBtn = document.getElementById('next-edition-btn');
  const calTrigger = document.getElementById('toggle-calendar-btn');
  const calLabel = document.getElementById('archive-current-label');
  const calChevron = document.getElementById('calendar-chevron');
  const latestBtn = document.getElementById('jump-latest-edition-btn');
  const drawer = document.getElementById('archive-calendar-drawer');
  const rangeLabel = document.getElementById('calendar-range-label');
  const gridEl = document.getElementById('archive-calendar-grid');
  const quickEl = document.getElementById('archive-editions-quicklist');

  if (dateStamp && editionTitleState) dateStamp.textContent = editionTitleState;
  if (hebrewStamp && editionHebrewDayState) hebrewStamp.textContent = editionHebrewDayState;

  const byDayMap = new Map(availableDaysState.map((d) => [d.day, d]));
  const currentMeta = byDayMap.get(selectedEditionDay);
  const isLatest = !latestEditionDay || selectedEditionDay === latestEditionDay;

  if (indexKicker) {
    indexKicker.textContent = isLatest
      ? 'בחרו כתבה לקריאה מתוך 3 הכתבות המהותיות בגיליון היום:'
      : `בחרו כתבה לקריאה מתוך 3 הכתבות בגיליון ${currentMeta ? currentMeta.dateLabel : selectedEditionDay}:`;
  }

  // Available days are sorted newest-first: older day has higher index, newer day has lower index
  let olderDayObj = null;
  let newerDayObj = null;
  const exactIdx = availableDaysState.findIndex((d) => d.day === selectedEditionDay);
  if (exactIdx !== -1) {
    olderDayObj = availableDaysState[exactIdx + 1] || null;
    newerDayObj = exactIdx > 0 ? availableDaysState[exactIdx - 1] : null;
  } else {
    olderDayObj = availableDaysState.find((d) => d.day < selectedEditionDay) || null;
    const newerCandidates = availableDaysState.filter((d) => d.day > selectedEditionDay);
    newerDayObj = newerCandidates.length ? newerCandidates[newerCandidates.length - 1] : null;
  }

  if (prevBtn) {
    prevBtn.disabled = !olderDayObj;
    prevBtn.dataset.targetDay = olderDayObj ? olderDayObj.day : '';
    prevBtn.textContent = olderDayObj
      ? `→ גיליון קודם (${formatShortDayMonth(olderDayObj.day)})`
      : '→ גיליון קודם';
  }

  if (nextBtn) {
    nextBtn.disabled = !newerDayObj;
    nextBtn.dataset.targetDay = newerDayObj ? newerDayObj.day : '';
    nextBtn.textContent = newerDayObj
      ? `גיליון הבא (${formatShortDayMonth(newerDayObj.day)}) ←`
      : 'גיליון הבא ←';
  }

  if (calLabel) {
    const activeDateStr = currentMeta ? currentMeta.dateLabel : selectedEditionDay;
    calLabel.textContent = activeDateStr
      ? `יומן גיליונות (30 יום) · ${activeDateStr}`
      : 'יומן גיליונות (30 יום)';
  }
  if (calTrigger) {
    calTrigger.setAttribute('aria-expanded', calendarOpen ? 'true' : 'false');
  }
  if (calChevron) {
    calChevron.textContent = calendarOpen ? '▴' : '▾';
  }
  if (drawer) {
    drawer.classList.toggle('hidden', !calendarOpen);
  }
  if (latestBtn) {
    latestBtn.classList.toggle('hidden', isLatest);
  }

  if (!gridEl) return;

  const anchorEnd = latestEditionDay || selectedEditionDay || toIsoDayUtc(new Date());
  const windowStart = addUtcDays(anchorEnd, -29);
  if (rangeLabel) {
    rangeLabel.textContent = `חלון שמירה: ${formatShortDayMonth(windowStart)} עד ${formatShortDayMonth(anchorEnd)}`;
  }

  // Pad grid start back to Sunday (0) and grid end forward to Saturday (6)
  const startDt = parseIsoDayUtc(windowStart);
  const gridStart = addUtcDays(windowStart, -startDt.getUTCDay());
  const endDt = parseIsoDayUtc(anchorEnd);
  const gridEnd = addUtcDays(anchorEnd, 6 - endDt.getUTCDay());

  const cellsHtml = [];
  let cursor = gridStart;
  let guard = 0;
  while (cursor <= gridEnd && guard < 49) {
    guard += 1;
    const dt = parseIsoDayUtc(cursor);
    const dayNum = dt.getUTCDate();
    const monthShort = SHORT_HEBREW_MONTHS[dt.getUTCMonth()] || '';
    const showMonth = dayNum === 1 || cursor === windowStart;
    const inWindow = cursor >= windowStart && cursor <= anchorEnd;
    const dayInfo = byDayMap.get(cursor);
    const isSelected = cursor === selectedEditionDay;

    if (inWindow && dayInfo) {
      cellsHtml.push(`
        <button
          type="button"
          class="calendar-cell calendar-cell-btn ${isSelected ? 'is-selected' : ''}"
          data-pick-day="${escapeHtml(cursor)}"
          title="${escapeHtml(dayInfo.leadTitle || dayInfo.dateLabel)}"
        >
          <span class="calendar-day-num">
            <span>${dayNum}</span>
            ${showMonth ? `<span class="calendar-month-tag">${monthShort}</span>` : ''}
          </span>
          <span class="calendar-edition-badge">● ${dayInfo.count} כתבות</span>
        </button>
      `);
    } else {
      cellsHtml.push(`
        <div class="calendar-cell ${inWindow ? 'no-edition' : 'outside-window'}">
          <span class="calendar-day-num">
            <span>${dayNum}</span>
            ${showMonth ? `<span class="calendar-month-tag">${monthShort}</span>` : ''}
          </span>
          <span></span>
        </div>
      `);
    }
    cursor = addUtcDays(cursor, 1);
  }
  gridEl.innerHTML = cellsHtml.join('');

  if (quickEl) {
    if (availableDaysState.length > 0) {
      quickEl.innerHTML =
        `<strong>גיליונות זמינים לקריאה:</strong>` +
        availableDaysState
          .map(
            (d) => `
            <button
              type="button"
              class="quick-edition-btn ${d.day === selectedEditionDay ? 'is-selected' : ''}"
              data-pick-day="${escapeHtml(d.day)}"
            >
              ${escapeHtml(d.dateLabel)} (${d.count} כתבות)
            </button>
          `
          )
          .join('');
    } else {
      quickEl.innerHTML = '';
    }
  }
}

function renderStories() {
  const container = document.getElementById('stories-container');
  const jumpContainer = document.getElementById('story-jump-links');
  const counterEl = document.getElementById('active-story-counter');
  if (!container || !jumpContainer) return;

  const visibleStories = storiesState.slice(0, 3);
  if (!visibleStories.length) {
    container.innerHTML = `<div class="loading-notice">לא פורסמו כתבות בתאריך זה. בחרו גיליון מסומן מתוך יומן הגיליונות למעלה.</div>`;
    jumpContainer.innerHTML = '';
    if (counterEl) counterEl.textContent = '';
    return;
  }

  let activeIdx = visibleStories.findIndex((s) => s.id === selectedStoryId);
  if (activeIdx === -1) {
    activeIdx = 0;
    selectedStoryId = visibleStories[0].id;
  }

  const total = visibleStories.length;
  if (counterEl) {
    counterEl.textContent = `מוצגת כעת: כתבה ${activeIdx + 1} מתוך ${total}`;
  }

  jumpContainer.innerHTML = visibleStories
    .map((s, i) => {
      const isActive = i === activeIdx;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
          id="story-tab-${escapeHtml(s.id)}"
          class="story-tab-card ${isActive ? 'is-active' : ''}"
          data-select-story="${escapeHtml(s.id)}"
        >
          <div class="story-tab-top">
            <span class="story-tab-num">כתבה ${i + 1} מתוך ${total}</span>
            <span class="story-tab-gap">פער מציאות ${Number(s.gapScore)}%</span>
          </div>
          <div class="story-tab-body">
            <span class="story-tab-cat">${escapeHtml(s.category)}</span>
            <span class="story-tab-headline">${escapeHtml(s.title)}</span>
          </div>
          <div class="story-tab-cta">
            ${
              isActive
                ? `<span class="story-tab-status-active">● פתוחה כעת לקריאה</span>`
                : `<span class="story-tab-status-idle">לחצו לפתיחת הכתבה ↓</span>`
            }
          </div>
        </button>
      `;
    })
    .join('');

  const story = visibleStories[activeIdx];
  const isGapOpen = expandedGapIds.has(story.id);

  const factorsHtml = (story.gapFactors || [])
    .map(
      (f, fIdx) => `
      <div class="gap-drawer-col">
        <div class="gap-col-head">
          <span>${HEBREW_LETTERS[fIdx] || fIdx + 1}. ${escapeHtml(f.title)}</span>
          <span class="gap-col-score">${Number(f.score)}%</span>
        </div>
        <p class="gap-col-text">${escapeHtml(f.detail)}</p>
      </div>
    `
    )
    .join('');

  const rawFacts = story.agreedFacts || [];
  const midFactIdx = Math.ceil(rawFacts.length / 2);
  const renderFactItem = (fact, factIdx) => `
    <p class="news-fact-paragraph">
      <span class="fact-hebrew-letter">${HEBREW_LETTERS[factIdx] || factIdx + 1}.</span>
      ${escapeHtml(fact)}
    </p>
  `;
  const rightColFactsHtml = rawFacts
    .slice(0, midFactIdx)
    .map((fact, idx) => renderFactItem(fact, idx))
    .join('');
  const leftColFactsHtml = rawFacts
    .slice(midFactIdx)
    .map((fact, idx) => renderFactItem(fact, midFactIdx + idx))
    .join('');
  const factsHtml =
    leftColFactsHtml.length > 0
      ? `<div class="newspaper-fact-col">${rightColFactsHtml}</div><div class="newspaper-fact-col">${leftColFactsHtml}</div>`
      : `<div class="newspaper-fact-col">${rightColFactsHtml}</div>`;

  const otherStories = visibleStories
    .map((s, idx) => ({ story: s, idx }))
    .filter((entry) => entry.idx !== activeIdx);

  const bottomSwitcherHtml =
    otherStories.length > 0
      ? `
      <div class="bottom-story-switcher" aria-label="מעבר לכתבות הנוספות בגיליון זה">
        <div class="bottom-switcher-label">עוד בגיליון זה — לחצו למעבר לכתבה אחרת של היום:</div>
        <div class="bottom-switcher-grid">
          ${otherStories
            .map(
              ({ story: other, idx: oIdx }) => `
            <button
              type="button"
              class="bottom-switcher-btn"
              data-select-story="${escapeHtml(other.id)}"
              data-scroll-to-article="1"
            >
              <span class="bottom-switcher-meta">כתבה ${oIdx + 1} מתוך ${total} · פער מציאות ${Number(other.gapScore)}% · לחצו לפתיחה ↑</span>
              <span class="bottom-switcher-title">${escapeHtml(other.title)}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `
      : '';

  container.innerHTML = `
    <article class="broadsheet-article" id="story-${escapeHtml(story.id)}">
      <!-- Broadsheet Article Header -->
      <div class="article-header-grid">
        <div>
          <div class="article-kicker-row">
            <div class="rubric-kicker">
              כתבה ${activeIdx + 1} מתוך ${total} · ${escapeHtml(story.category)} · ${escapeHtml(story.editionDate)}
            </div>
            <button
              type="button"
              class="article-permalink-btn"
              data-copy-link-story="${escapeHtml(story.id)}"
              title="העתקת קישור ישיר לכתבה זו (כולל התאריך שלה)"
            >
              העתק קישור לכתבה ↗
            </button>
          </div>
          <h2 class="article-main-headline">${escapeHtml(story.title)}</h2>
        </div>

        <button
          type="button"
          id="gap-btn-${escapeHtml(story.id)}"
          class="gap-stamp-btn"
          data-gap-toggle="${escapeHtml(story.id)}"
          aria-expanded="${isGapOpen ? 'true' : 'false'}"
        >
          <div class="gap-stamp-label">מדד פער המציאות</div>
          <div class="gap-stamp-number">${Number(story.gapScore)}% · ${escapeHtml(story.gapLabel || 'פער גבוה')}</div>
          <div class="gap-ink-bar">
            <div class="gap-ink-fill" style="width:${Math.min(100, Number(story.gapScore) || 0)}%"></div>
          </div>
          <div class="gap-stamp-toggle-cue">
            <span>למה ${Number(story.gapScore)}%? פירוט החישוב</span>
            <span>${isGapOpen ? '▴' : '▾'}</span>
          </div>
        </button>
      </div>

      <!-- Expandable 3-Column Print Breakdown of Reality Gap -->
      <div id="gap-panel-${escapeHtml(story.id)}" class="gap-print-drawer ${isGapOpen ? '' : 'hidden'}">
        <div class="gap-drawer-title">
          <span>ניתוח פערי הסיקור (${Number(story.gapScore)}%)</span>
          <span class="small-meta">השוואת הכותרות, הפתיחים והציטוטים בין העיתונים והערוצים</span>
        </div>
        <div class="gap-drawer-columns">${factorsHtml}</div>
      </div>

      <!-- PART 1: AGREED DRY FACTS FIRST -->
      <section class="agreed-report-section" aria-label="הדיווח העובדתי המוסכם">
        <div class="section-overline">
          <h3>א. הדיווח העובדתי המוסכם</h3>
          <span class="small-meta">עובדות מתועדות המופיעות בכל כלי התקשורת מימין ומשמאל — ללא פרשנות</span>
        </div>
        <div class="newspaper-two-cols">${factsHtml}</div>
        ${
          story.disputedFacts
            ? `<div class="disputed-footnote"><strong>במחלוקת עובדתית:</strong> ${escapeHtml(story.disputedFacts)}</div>`
            : ''
        }
      </section>

      <!-- PART 2: DEFAULT SIDE-BY-SIDE DUAL COMPARISON (AVI & NOA) + SUBTLE BOTTOM EXTRA PERSPECTIVES BAR -->
      <section class="dual-mirror-section" aria-label="השוואה כפולה בין שני צידי המתרס">
        <div class="section-overline">
          <h3>ב. אותו אירוע, שני עולמות — הפיד של אבי מול הפיד של נועה</h3>
          <span class="small-meta">השוואה ישירה בין המסגור, השטחים המתים והציטוטים בכל צד</span>
        </div>

        <div class="persona-exposure-dual">
          ${renderPersonaColumn(story, 'right')}
          ${renderPersonaColumn(story, 'left')}
        </div>

        ${renderExtraPerspectivesSection(story)}
      </section>

      <!-- PART 3: SHABBAT TABLE SYNTHESIS, HIGHLIGHTED QUESTION & WHATSAPP SHARE -->
      <footer class="synthesis-box">
        <div>
          <h3 class="synthesis-heading">ג. סביב שולחן השבת — מה רואים כשמחברים את שתי התמונות?</h3>
          <p class="synthesis-text">${escapeHtml(story.commonGround || '')}</p>
        </div>

        ${
          story.shabbatQuestion
            ? `<div class="shabbat-question-callout">
                <div class="shabbat-question-kicker">השאלה שבאמת צריך לשאול סביב שולחן השבת:</div>
                <p class="shabbat-question-text">״${escapeHtml(story.shabbatQuestion)}״</p>
              </div>`
            : ''
        }

        <div class="synthesis-footer-actions">
          <span class="small-meta">רוצים לשלוח את הכתבה לחבר או לקבוצה המשפחתית?</span>
          <div class="share-buttons-group">
            <button
              type="button"
              id="copy-link-${escapeHtml(story.id)}"
              class="print-btn print-btn-solid"
              data-copy-link-story="${escapeHtml(story.id)}"
            >
              העתק קישור ישיר לכתבה
            </button>
          </div>
        </div>
      </footer>

      ${bottomSwitcherHtml}
    </article>
  `;
}

function selectActiveStory(storyId, { scrollToArticle = false } = {}) {
  if (!storyId) return;
  selectedStoryId = storyId;
  syncBrowserUrl();
  renderStories();

  if (scrollToArticle || window.innerWidth <= 900) {
    document.getElementById('stories-container')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

async function selectEditionDay(dayIso, { closeCalendar = false } = {}) {
  if (!dayIso) return;
  if (closeCalendar) {
    calendarOpen = false;
  }
  selectedStoryId = '';
  const url = new URL(window.location.href);
  url.searchParams.set('day', dayIso);
  url.searchParams.delete('story');
  window.history.replaceState({}, '', url.toString());
  await loadPublicStories(dayIso);
}

async function loadPublicStories(explicitDay) {
  try {
    const urlObj = new URL(window.location.href);
    const dayParam = explicitDay ?? urlObj.searchParams.get('day') ?? '';
    const storyParam = urlObj.searchParams.get('story') || '';
    const apiQuery = new URLSearchParams();
    if (dayParam) apiQuery.set('day', dayParam);
    if (storyParam) apiQuery.set('story', storyParam);

    const endpoint = apiQuery.toString() ? `/api/stories?${apiQuery.toString()}` : '/api/stories';
    const res = await fetch(endpoint);
    if (!res.ok) throw new Error('Failed loading daily edition');
    const data = await res.json();

    selectedEditionDay = data.selectedDay || dayParam || '';
    latestEditionDay = data.latestDay || selectedEditionDay;
    availableDaysState = Array.isArray(data.availableDays) ? data.availableDays : [];
    editionTitleState = data.editionTitle || '';
    editionHebrewDayState = data.editionHebrewDay || '';
    storiesState = data.stories || [];
    if (storyParam && storiesState.some((s) => s.id === storyParam)) {
      selectedStoryId = storyParam;
    } else if (storiesState.length > 0 && !storiesState.some((s) => s.id === selectedStoryId)) {
      selectedStoryId = storiesState[0].id;
    }

    const modelBadge = document.getElementById('editor-model-badge');
    const modelDot = document.getElementById('editor-model-dot');
    const genModel = data.generatedByModel || storiesState[0]?.generatedByModel || '';
    const proofModel = data.proofreadByModel || storiesState[0]?.proofreadByModel || '';
    if (modelBadge) {
      if (genModel) {
        modelBadge.textContent =
          proofModel && proofModel !== genModel
            ? `מודל גיליון: ${genModel} (הגהה: ${proofModel})`
            : `מודל גיליון: ${genModel}`;
        modelDot?.classList.remove('hidden');
      } else {
        modelBadge.textContent = '';
        modelDot?.classList.add('hidden');
      }
    }

    syncBrowserUrl();
    renderArchiveNavigator();
    renderStories();
  } catch (err) {
    console.error(err);
    const container = document.getElementById('stories-container');
    if (container) {
      container.innerHTML = `<div class="loading-notice">לא ניתן היה לטעון את הגיליון כרגע. נסו לרענן את הדף.</div>`;
    }
  }
}

// Editor Co-Pilot Functions
function renderMiniQuotesPreview() {
  const rBox = document.getElementById('draft-right-quotes-preview');
  const lBox = document.getElementById('draft-left-quotes-preview');
  if (rBox) {
    rBox.innerHTML = activeDraftQuotesRight.length
      ? activeDraftQuotesRight
          .map(
            (q) =>
              `<div class="mini-clip"><strong>${escapeHtml(q.outlet)}:</strong> ${escapeHtml(q.headline)}</div>`
          )
          .join('')
      : `<span>יתווספו בבחירת אשכול מסריקת העיתונות</span>`;
  }
  if (lBox) {
    lBox.innerHTML = activeDraftQuotesLeft.length
      ? activeDraftQuotesLeft
          .map(
            (q) =>
              `<div class="mini-clip"><strong>${escapeHtml(q.outlet)}:</strong> ${escapeHtml(q.headline)}</div>`
          )
          .join('')
      : `<span>יתווספו בבחירת אשכול מסריקת העיתונות</span>`;
  }
}

function populateDraftForm(draft) {
  document.getElementById('draft-id-input').value = draft.id || '';
  document.getElementById('draft-date-input').value =
    draft.editionDate || 'מהדורת היום · דצמבר 2026';
  document.getElementById('draft-category-input').value = draft.category || 'פוליטיקה וחברה';
  document.getElementById('draft-title-input').value = draft.title || '';
  document.getElementById('draft-gap-input').value = draft.gapScore ?? 78;
  document.getElementById('draft-facts-input').value = draft.agreedFactsText || '';
  document.getElementById('draft-disputed-input').value = draft.disputedFacts || '';
  document.getElementById('draft-right-summary').value = draft.rightSummary || '';
  document.getElementById('draft-right-blindspot').value = draft.rightBlindspot || '';
  document.getElementById('draft-right-pain').value = draft.rightPain || '';
  document.getElementById('draft-left-summary').value = draft.leftSummary || '';
  document.getElementById('draft-left-blindspot').value = draft.leftBlindspot || '';
  document.getElementById('draft-left-pain').value = draft.leftPain || '';
  document.getElementById('draft-common-input').value = draft.commonGround || '';
  document.getElementById('draft-question-input').value = draft.shabbatQuestion || '';

  try {
    activeDraftQuotesRight = JSON.parse(draft.rightQuotesJson || '[]');
  } catch (_) {
    activeDraftQuotesRight = [];
  }
  try {
    activeDraftQuotesLeft = JSON.parse(draft.leftQuotesJson || '[]');
  } catch (_) {
    activeDraftQuotesLeft = [];
  }
  renderMiniQuotesPreview();

  const delBtn = document.getElementById('delete-draft-btn');
  const indicator = document.getElementById('draft-save-indicator');
  if (draft.id) {
    delBtn.classList.remove('hidden');
    indicator.textContent = 'שמור במגירה';
  } else {
    delBtn.classList.add('hidden');
    indicator.textContent = 'טיוטה חדשה';
  }
  renderDraftsSidebar();
}

function renderDraftsSidebar() {
  const listEl = document.getElementById('drafts-list');
  if (!listEl) return;
  const activeId = document.getElementById('draft-id-input')?.value || '';
  if (!userDrafts.length) {
    listEl.innerHTML = `<p class="small-meta">אין טיוטות שמורות כרגע.</p>`;
    return;
  }
  listEl.innerHTML = userDrafts
    .map(
      (d) => `
      <button
        type="button"
        class="draft-row-btn ${d.id === activeId ? 'active' : ''}"
        data-select-draft="${escapeHtml(d.id)}"
      >
        <strong>${escapeHtml(d.title || 'ללא כותרת')}</strong>
        <div class="small-meta">פער: ${Number(d.gapScore)}% · ${escapeHtml(d.category)}</div>
      </button>
    `
    )
    .join('');
}

function renderClusters(clusters) {
  const grid = document.getElementById('live-clusters-grid');
  if (!grid) return;
  if (!clusters || !clusters.length) {
    grid.innerHTML = `<p class="small-meta">לחץ על ״סרוק כעת״ למשיכת כתבות חיות.</p>`;
    return;
  }

  grid.innerHTML = clusters
    .map(
      (c, idx) => `
      <div class="cluster-item">
        <div>
          <div class="rubric-kicker">פער משוער: ${Number(c.estimatedGap)}% · ${c.rightArticles?.length || 0} מימין מול ${c.leftArticles?.length || 0} ממרכז-שמאל</div>
          <h4 style="font-size:1.08rem;font-weight:700">${escapeHtml(c.topicTitle)}</h4>
        </div>
        <div class="cluster-split">
          <div>
            <strong>בפיד של אבי:</strong>
            ${(c.rightArticles || [])
              .slice(0, 2)
              .map((a) => `<div>• ${escapeHtml(a.outlet)}: ${escapeHtml(a.headline)}</div>`)
              .join('')}
          </div>
          <div>
            <strong>בפיד של נועה:</strong>
            ${(c.leftArticles || [])
              .slice(0, 2)
              .map((a) => `<div>• ${escapeHtml(a.outlet)}: ${escapeHtml(a.headline)}</div>`)
              .join('')}
          </div>
        </div>
        <button
          type="button"
          id="create-draft-from-cluster-${idx}"
          class="print-btn print-btn-sm"
          data-use-cluster="${escapeHtml(c.id || String(idx))}"
        >
          ערוך כתבה מאשכול זה ↙
        </button>
      </div>
    `
    )
    .join('');

  window.__latestClusters = clusters;
}

async function loadExistingClustersFromFirestore() {
  if (!auth.currentUser) return;
  try {
    const snap = await getDocs(query(collection(db, 'liveClusters'), limit(10)));
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    if (items.length) {
      renderClusters(items);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'liveClusters');
  }
}

async function runLiveRssScan() {
  const user = await ensureSignedIn();
  if (!user) return;

  const btn = document.getElementById('scan-live-rss-btn');
  const metaLabel = document.getElementById('scan-meta-label');
  const healthStrip = document.getElementById('feed-health-strip');
  btn.disabled = true;
  btn.textContent = 'סורק כעת 10 מערכות עיתונים...';

  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/scan-feeds', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'שגיאה בסריקה');
      return;
    }

    metaLabel.textContent = `נסרקו ${data.totalArticlesFetched} ידיעות · זוהו ${data.clusters.length} אירועים המופיעים במקביל אצל אבי ונועה`;
    if (healthStrip && Array.isArray(data.feedHealth)) {
      healthStrip.classList.remove('hidden');
      healthStrip.innerHTML = data.feedHealth
        .map(
          (f) => `<span class="feed-tag">${f.ok ? '✓' : '✕'} ${escapeHtml(f.feed)} (${f.count})</span>`
        )
        .join('');
    }
    renderClusters(data.clusters);
    showToast(`נסרקו ${data.totalArticlesFetched} ידיעות וזוהו ${data.clusters.length} נושאים משותפים.`);
  } catch (err) {
    console.error(err);
    showToast('תקלה בתקשורת עם מנוע הסריקה.');
  } finally {
    btn.disabled = false;
    btn.textContent = 'סרוק כעת כותרות חיות מהעיתונות';
  }
}

function loadClusterIntoComposer(cluster) {
  const rightQuotes = (cluster.rightArticles || []).map((a) => ({
    outlet: a.outlet,
    stanceTag: a.stanceTag || 'סיקור ימין',
    headline: a.headline,
    quote: a.snippet || a.headline,
    url: a.url
  }));
  const leftQuotes = (cluster.leftArticles || []).map((a) => ({
    outlet: a.outlet,
    stanceTag: a.stanceTag || 'סיקור מרכז-שמאל',
    headline: a.headline,
    quote: a.snippet || a.headline,
    url: a.url
  }));

  const todayStr = new Date().toLocaleDateString('he-IL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  populateDraftForm({
    id: '',
    editionDate: `מהדורת היום · ${todayStr}`,
    category: 'אקטואליה',
    title: cluster.topicTitle,
    gapScore: cluster.estimatedGap || 78,
    agreedFactsText: [
      `האירוע דווח במקביל ב-${rightQuotes.length} מקורות מימין וב-${leftQuotes.length} מקורות ממרכז-שמאל.`,
      `כותרות המקור מאומתות ומקושרות למטה.`
    ].join('\n'),
    disputedFacts: 'נקודות במחלוקת עובדתית לבדיקת העורך מול גוף הידיעות.',
    rightSummary: rightQuotes.map((q) => `${q.outlet}: "${q.headline}"`).join(' | '),
    rightBlindspot: 'מה מוצנע בסיקור שאבי רואה?',
    rightPain: 'מה החשש המהותי של אבי סביב האירוע?',
    rightQuotesJson: JSON.stringify(rightQuotes),
    leftSummary: leftQuotes.map((q) => `${q.outlet}: "${q.headline}"`).join(' | '),
    leftBlindspot: 'מה מוצנע בסיקור שנועה רואה?',
    leftPain: 'מה החשש המהותי של נועה סביב האירוע?',
    leftQuotesJson: JSON.stringify(leftQuotes),
    commonGround: 'משפט מסכם שמחבר את שתי התמונות.',
    shabbatQuestion: 'איזה פתרון מעשי או כלל הוגן שני הצדדים היו מוכנים לקבל סביב שולחן השבת?'
  });

  document.getElementById('draft-editor-form')?.scrollIntoView({ behavior: 'smooth' });
  showToast('האשכול נטען לשולחן העריכה.');
}

async function saveDraftToFirestore(e) {
  if (e) e.preventDefault();
  const user = await ensureSignedIn();
  if (!user) return null;

  const existingId = document.getElementById('draft-id-input').value.trim();
  const draftId = existingId || `draft_${Date.now()}`;
  const existingDoc = userDrafts.find((d) => d.id === draftId);
  const now = Date.now();

  const payload = {
    ownerId: user.uid,
    editionDate: document.getElementById('draft-date-input').value.trim().slice(0, 80),
    category: document.getElementById('draft-category-input').value.trim().slice(0, 80),
    title: document.getElementById('draft-title-input').value.trim().slice(0, 240),
    gapScore: Math.min(100, Math.max(0, Number(document.getElementById('draft-gap-input').value) || 75)),
    agreedFactsText: document.getElementById('draft-facts-input').value.trim().slice(0, 3000),
    disputedFacts: document.getElementById('draft-disputed-input').value.trim().slice(0, 1200),
    rightSummary: document.getElementById('draft-right-summary').value.trim().slice(0, 1500),
    rightBlindspot: document.getElementById('draft-right-blindspot').value.trim().slice(0, 1000),
    rightPain: document.getElementById('draft-right-pain').value.trim().slice(0, 1000),
    rightQuotesJson: JSON.stringify(activeDraftQuotesRight).slice(0, 6000),
    leftSummary: document.getElementById('draft-left-summary').value.trim().slice(0, 1500),
    leftBlindspot: document.getElementById('draft-left-blindspot').value.trim().slice(0, 1000),
    leftPain: document.getElementById('draft-left-pain').value.trim().slice(0, 1000),
    leftQuotesJson: JSON.stringify(activeDraftQuotesLeft).slice(0, 6000),
    commonGround: document.getElementById('draft-common-input').value.trim().slice(0, 1200),
    shabbatQuestion: document.getElementById('draft-question-input').value.trim().slice(0, 600),
    createdAt: existingDoc ? existingDoc.createdAt : now,
    updatedAt: now
  };

  if (!payload.title || !payload.agreedFactsText || !payload.rightSummary || !payload.leftSummary || !payload.commonGround || !payload.shabbatQuestion) {
    showToast('נא למלא את כל שדות החובה של הכתבה.');
    return null;
  }

  try {
    await setDoc(doc(db, 'editorDrafts', draftId), payload);
    document.getElementById('draft-id-input').value = draftId;
    document.getElementById('delete-draft-btn').classList.remove('hidden');
    document.getElementById('draft-save-indicator').textContent = 'נשמר במגירה';
    showToast('הטיוטה נשמרה.');
    return draftId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `editorDrafts/${draftId}`);
    return null;
  }
}

async function publishActiveDraft() {
  const draftId = await saveDraftToFirestore(null);
  if (!draftId || !auth.currentUser) return;

  const btn = document.getElementById('publish-draft-btn');
  btn.disabled = true;
  try {
    const token = await auth.currentUser.getIdToken();
    const res = await fetch('/api/stories/publish', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ draftId })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'לא ניתן לפרסם את הטיוטה');
      return;
    }
    populateDraftForm({});
    switchView('reader');
    await loadPublicStories();
    showToast('הכתבה פורסמה לגיליון החי!');
  } catch (err) {
    console.error(err);
    showToast('שגיאה בפרסום הכתבה.');
  } finally {
    btn.disabled = false;
  }
}

async function deleteActiveDraft() {
  const draftId = document.getElementById('draft-id-input').value.trim();
  if (!draftId || !auth.currentUser) return;
  try {
    await deleteDoc(doc(db, 'editorDrafts', draftId));
    populateDraftForm({});
    showToast('הטיוטה נמחקה.');
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `editorDrafts/${draftId}`);
  }
}

function pauseAboutVideo() {
  const vid = document.getElementById('about-manifesto-video');
  if (vid && typeof vid.pause === 'function' && !vid.paused) {
    vid.pause();
  }
}

function switchView(mode, { updateHistory = true, scrollTop = false } = {}) {
  const reader = document.getElementById('reader-view');
  const about = document.getElementById('about-view');
  const editor = document.getElementById('editor-view');
  const toggleBtn = document.getElementById('toggle-view-btn');
  const aboutNavLink = document.getElementById('nav-about-link');

  if (mode !== 'about') {
    pauseAboutVideo();
  }

  currentViewMode = mode;

  if (mode === 'editor') {
    reader?.classList.add('hidden');
    about?.classList.add('hidden');
    editor?.classList.remove('hidden');
    if (toggleBtn) toggleBtn.textContent = 'חזרה לגיליון הקוראים';
    if (aboutNavLink) {
      aboutNavLink.textContent = 'אודות הפרוייקט';
      aboutNavLink.classList.remove('is-active');
    }
    loadExistingClustersFromFirestore();
  } else if (mode === 'about') {
    reader?.classList.add('hidden');
    editor?.classList.add('hidden');
    about?.classList.remove('hidden');
    if (toggleBtn) toggleBtn.textContent = 'מדור עריכה (טייס משנה)';
    if (aboutNavLink) {
      aboutNavLink.textContent = '← חזרה לגיליון היומי';
      aboutNavLink.classList.add('is-active');
    }
    if (updateHistory) {
      const url = new URL(window.location.href);
      url.pathname = '/about';
      url.searchParams.delete('day');
      url.searchParams.delete('story');
      url.searchParams.delete('page');
      window.history.pushState({ view: 'about' }, '', url.toString());
    }
  } else {
    editor?.classList.add('hidden');
    about?.classList.add('hidden');
    reader?.classList.remove('hidden');
    if (toggleBtn) toggleBtn.textContent = 'מדור עריכה (טייס משנה)';
    if (aboutNavLink) {
      aboutNavLink.textContent = 'אודות הפרוייקט';
      aboutNavLink.classList.remove('is-active');
    }
    if (updateHistory) {
      const url = new URL(window.location.href);
      url.pathname = '/';
      url.searchParams.delete('page');
      if (selectedEditionDay) url.searchParams.set('day', selectedEditionDay);
      if (selectedStoryId) url.searchParams.set('story', selectedStoryId);
      window.history.pushState({ view: 'reader' }, '', url.toString());
    }
  }

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

window.addEventListener('popstate', () => {
  if (isAboutRoute()) {
    switchView('about', { updateHistory: false });
  } else {
    switchView('reader', { updateHistory: false });
    loadPublicStories();
  }
});

onAuthStateChanged(auth, (user) => {
  if (unsubDrafts) {
    unsubDrafts();
    unsubDrafts = null;
  }
  if (unsubStories) {
    unsubStories();
    unsubStories = null;
  }

  const authBox = document.getElementById('auth-status-box');
  if (!user) {
    userDrafts = [];
    renderDraftsSidebar();
    if (authBox) {
      authBox.innerHTML = `<button id="sign-in-btn" type="button" class="text-action-btn">התחברות עם Google</button>`;
    }
    return;
  }

  const banner = document.getElementById('iframe-auth-banner');
  if (banner) banner.classList.add('hidden');

  if (authBox) {
    const label = user.displayName || user.email || 'מחובר';
    authBox.innerHTML = `
      <span class="auth-user-inline">
        <span>${escapeHtml(label)}</span>
        <button id="sign-out-btn" type="button" class="text-action-btn">(יציאה)</button>
      </span>
    `;
  }

  unsubDrafts = onSnapshot(
    query(collection(db, 'editorDrafts'), where('ownerId', '==', user.uid)),
    (snap) => {
      userDrafts = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      renderDraftsSidebar();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'editorDrafts')
  );

  unsubStories = onSnapshot(
    query(collection(db, 'stories'), where('status', '==', 'published')),
    (snap) => {
      if (snap.empty) return;
      const allDocs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const activeDay = selectedEditionDay || latestEditionDay;
      if (!activeDay) return;
      const matching = allDocs
        .filter((s) => s.editionDay === activeDay)
        .sort((a, b) => (a.order || 99) - (b.order || 99) || (b.createdAt || 0) - (a.createdAt || 0))
        .slice(0, 3);
      if (matching.length > 0) {
        storiesState = matching;
        renderStories();
      }
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'stories')
  );
});

document.addEventListener('click', async (e) => {
  const target = e.target.closest('button, a');
  if (!target) return;

  if (target.id === 'nav-about-link') {
    e.preventDefault();
    if (currentViewMode === 'about') {
      switchView('reader', { updateHistory: true, scrollTop: true });
    } else {
      switchView('about', { updateHistory: true, scrollTop: true });
    }
    return;
  }

  if (target.getAttribute('data-open-about') === '1') {
    e.preventDefault();
    switchView('about', { updateHistory: true, scrollTop: true });
    return;
  }

  if (target.getAttribute('data-return-edition') === '1') {
    e.preventDefault();
    switchView('reader', { updateHistory: true, scrollTop: true });
    return;
  }

  if (target.id === 'copy-about-link-btn') {
    const aboutUrl = new URL('/about', window.location.origin).toString();
    const copied = await copyTextToClipboard(aboutUrl);
    if (copied) {
      flashButtonCopiedState(target, '✓ הקישור הועתק!');
      showToast('✓ הקישור לדף אודות הפרוייקט הועתק ללוח.');
    }
    return;
  }

  if (target.id === 'nav-home-link') {
    e.preventDefault();
    switchView('reader', { updateHistory: true });
    if (latestEditionDay && selectedEditionDay !== latestEditionDay) {
      await selectEditionDay(latestEditionDay, { closeCalendar: true });
    } else if (storiesState.length > 0) {
      calendarOpen = false;
      renderArchiveNavigator();
      selectActiveStory(storiesState[0].id);
    }
    return;
  }

  if (target.id === 'prev-edition-btn' || target.id === 'next-edition-btn') {
    const day = target.dataset.targetDay;
    if (day) {
      await selectEditionDay(day, { closeCalendar: false });
    }
    return;
  }

  if (target.id === 'toggle-calendar-btn') {
    calendarOpen = !calendarOpen;
    renderArchiveNavigator();
    return;
  }

  if (target.id === 'jump-latest-edition-btn') {
    if (latestEditionDay) {
      await selectEditionDay(latestEditionDay, { closeCalendar: true });
    }
    return;
  }

  const pickedStoryId = target.getAttribute('data-select-story');
  if (pickedStoryId) {
    selectActiveStory(pickedStoryId, {
      scrollToArticle: target.getAttribute('data-scroll-to-article') === '1'
    });
    return;
  }

  const pickedDay = target.getAttribute('data-pick-day');
  if (pickedDay) {
    await selectEditionDay(pickedDay, { closeCalendar: true });
    return;
  }

  const extraStoryId = target.getAttribute('data-extra-story');
  const extraPersona = target.getAttribute('data-extra-persona');
  if (
    extraStoryId &&
    (extraPersona === 'haredi' || extraPersona === 'arab' || extraPersona === 'world')
  ) {
    const currentSet = expandedExtraPerspectives.get(extraStoryId) || new Set();
    if (currentSet.has(extraPersona)) {
      currentSet.delete(extraPersona);
    } else {
      currentSet.add(extraPersona);
    }
    expandedExtraPerspectives.set(extraStoryId, currentSet);
    renderStories();
    return;
  }

  if (target.id === 'sign-in-btn') {
    await ensureSignedIn();
    return;
  }

  if (target.id === 'sign-out-btn') {
    await signOut(auth);
    switchView('reader');
    showToast('התנתקת מהחשבון.');
    return;
  }

  if (target.id === 'toggle-view-btn') {
    const editorHidden = document.getElementById('editor-view').classList.contains('hidden');
    if (editorHidden) {
      const user = await ensureSignedIn();
      if (user) switchView('editor');
    } else {
      switchView('reader');
    }
    return;
  }

  if (target.id === 'back-to-edition-btn') {
    switchView('reader');
    return;
  }

  if (target.id === 'scan-live-rss-btn') {
    await runLiveRssScan();
    return;
  }

  if (target.id === 'new-empty-draft-btn') {
    populateDraftForm({});
    return;
  }

  if (target.id === 'publish-draft-btn') {
    await publishActiveDraft();
    return;
  }

  if (target.id === 'delete-draft-btn') {
    await deleteActiveDraft();
    return;
  }

  const gapStoryId = target.getAttribute('data-gap-toggle');
  if (gapStoryId) {
    if (expandedGapIds.has(gapStoryId)) {
      expandedGapIds.delete(gapStoryId);
    } else {
      expandedGapIds.add(gapStoryId);
    }
    renderStories();
    return;
  }

  const copyLinkStoryId = target.getAttribute('data-copy-link-story');
  if (copyLinkStoryId) {
    const story = storiesState.find((s) => s.id === copyLinkStoryId);
    if (story) {
      const permalink = buildStoryPermalink(story);
      const copied = await copyTextToClipboard(permalink);
      if (copied) {
        flashButtonCopiedState(target, '✓ הקישור הועתק!');
        showToast('✓ הקישור הישיר לכתבה הועתק ללוח.');
      }
    }
    return;
  }

  const clusterRef = target.getAttribute('data-use-cluster');
  if (clusterRef && Array.isArray(window.__latestClusters)) {
    const cluster =
      window.__latestClusters.find((c) => c.id === clusterRef) ||
      window.__latestClusters[Number(clusterRef)];
    if (cluster) loadClusterIntoComposer(cluster);
    return;
  }

  const selectDraftId = target.getAttribute('data-select-draft');
  if (selectDraftId) {
    const draft = userDrafts.find((d) => d.id === selectDraftId);
    if (draft) populateDraftForm(draft);
  }
});

// PWA Installation & Service Worker Registration (Android WebAPK)
let deferredPwaPrompt = null;

function isRunningStandalonePwa() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true ||
    new URL(window.location.href).searchParams.get('source') === 'pwa'
  );
}

function updateEditorControlsVisibility() {
  const editorGroup = document.getElementById('editor-utility-controls');
  if (!editorGroup) return;
  editorGroup.classList.toggle('hidden', !isEditorModeEnabled());
}

function updatePwaInstallButtonVisibility() {
  const btn = document.getElementById('install-pwa-btn');
  const aboutDot = document.getElementById('about-pwa-dot');
  if (!btn) return;
  const shouldShow = !isRunningStandalonePwa() && window.self === window.top;
  btn.classList.toggle('hidden', !shouldShow);
  if (aboutDot) aboutDot.classList.toggle('hidden', !shouldShow);
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPwaPrompt = e;
  updatePwaInstallButtonVisibility();
});

window.addEventListener('appinstalled', () => {
  deferredPwaPrompt = null;
  const btn = document.getElementById('install-pwa-btn');
  const aboutDot = document.getElementById('about-pwa-dot');
  if (btn) btn.classList.add('hidden');
  if (aboutDot) aboutDot.classList.add('hidden');
  showToast('האפליקציה הותקנה בהצלחה במסך הבית של הטלפון.');
});

document.getElementById('install-pwa-btn')?.addEventListener('click', async () => {
  if (deferredPwaPrompt) {
    deferredPwaPrompt.prompt();
    try {
      const choice = await deferredPwaPrompt.userChoice;
      if (choice && choice.outcome === 'accepted') {
        deferredPwaPrompt = null;
      }
    } catch (_) {}
    return;
  }
  showToast(
    'להתקנה מהירה באנדרואיד: הקישו על תפריט שלוש הנקודות (⋮) בכרום ובחרו ״התקן אפליקציה״ או ״הוסף למסך הבית״.'
  );
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch((err) => {
      console.warn('Service worker registration skipped:', err);
    });
  });
}

document.getElementById('draft-editor-form')?.addEventListener('submit', saveDraftToFirestore);

updateEditorControlsVisibility();
updatePwaInstallButtonVisibility();
renderMiniQuotesPreview();
if (currentViewMode === 'about') {
  switchView('about', { updateHistory: false });
}
loadPublicStories();
