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
import { findMetricDefinition } from '../reality-gap-rubric.js';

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
let editionTypeState = 'daily';
let calendarOpen = false;

let userDrafts = [];
let activeDraftQuotesRight = [];
let activeDraftQuotesLeft = [];
let expandedGapIds = new Set();
let expandedGapMetrics = new Set(); // `${storyId}__${metricIdx}`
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
const ARTICLE_ORDINALS = [
  'כתבה ראשונה',
  'כתבה שנייה',
  'כתבה שלישית',
  'כתבה רביעית',
  'כתבה חמישית',
  'כתבה שישית'
];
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

function isFridayIsoDay(dayIso) {
  if (!dayIso || !/^\d{4}-\d{2}-\d{2}$/.test(String(dayIso))) return false;
  return parseIsoDayUtc(dayIso).getUTCDay() === 5;
}

function isDayEntryShabbat(dayEntry) {
  if (!dayEntry) return false;
  if (dayEntry.editionType === 'shabbat' || (Number(dayEntry.count) || 0) > 3) return true;
  if (dayEntry.editionType === 'daily') return false;
  return isFridayIsoDay(dayEntry.day);
}

function isActiveEditionShabbat() {
  if (editionTypeState === 'shabbat' || storiesState.length > 3) return true;
  if (storiesState[0]?.editionType === 'shabbat') return true;
  if (editionTypeState === 'daily' && storiesState[0]?.editionType === 'daily') return false;
  return isFridayIsoDay(selectedEditionDay) && editionTypeState !== 'daily';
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
  const isShab = isActiveEditionShabbat() || story?.editionType === 'shabbat';
  const shareUrl = buildStoryPermalink(story);
  const factsLines = (story.agreedFacts || [])
    .slice(0, 3)
    .map((f) => `• ${f}`)
    .join('\n');
  const lines = [
    isShab ? `*מראה כפולה — גיליון מיוחד לשבת*` : `*מראה כפולה — גיליון יומי*`,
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
    isShab
      ? `*סביב שולחן השבת:* ${story.commonGround || ''}`
      : `*המשך לשיחת אמת:* ${story.commonGround || ''}`
  ];
  if (story.shabbatQuestion) {
    lines.push(
      ``,
      isShab
        ? `*השאלה לשולחן השבת:* ${story.shabbatQuestion}`
        : `*השאלה לשיחת אמת:* ${story.shabbatQuestion}`
    );
  }
  lines.push(``, `לגזירי העיתונות והלינקים לכל הערוצים: ${shareUrl}`);
  return lines.join('\n');
}

function getValidQuotes(quotes) {
  if (!Array.isArray(quotes)) return [];
  return quotes.filter((q) => q && (q.headline || q.quote));
}

function formatOutletsLine(rawOutlets) {
  const txt = String(rawOutlets || '').trim();
  if (!txt) return '';
  if (/^(בהיעדר|הנושא לא|לא נמצאו)/.test(txt)) {
    return txt;
  }
  return `מקורות: ${txt}`;
}

function truncateForPrint(str, maxChars = 215) {
  const clean = String(str || '').trim();
  if (clean.length <= maxChars) return clean;
  const cut = clean.slice(0, maxChars);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 120 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function renderPressClippings(quotes, { forPrint = false } = {}) {
  const valid = getValidQuotes(quotes);
  if (!valid.length) return '';
  return valid
    .map((q) => {
      const quoteText = q.quote;
      return `
      <div class="press-clipping">
        <div class="clipping-outlet-bar">
          <span class="clipping-outlet-name">${escapeHtml(q.outlet)}</span>
          ${q.stanceTag ? `<span class="clipping-stance">${escapeHtml(q.stanceTag)}</span>` : ''}
        </div>
        <h5 class="clipping-headline">״${escapeHtml(q.headline)}״</h5>
        ${quoteText ? `<blockquote class="clipping-quote">״${escapeHtml(quoteText)}״</blockquote>` : ''}
        ${
          !forPrint && q.url
            ? `<a class="clipping-link" href="${escapeHtml(q.url)}" target="_blank" rel="noopener noreferrer">לקריאת הידיעה המלאה במקור ↗</a>`
            : ''
        }
      </div>
    `;
    })
    .join('');
}

function renderPersonaColumn(story, personaKey, { forPrint = false } = {}) {
  const meta = PERSONA_META[personaKey] || PERSONA_META.right;
  const feed = story[meta.field] || {};
  const feedPronoun = meta.isFemale ? 'שלה' : 'שלו';
  const atPronoun = meta.isFemale ? 'אצלה' : 'אצלו';
  const validQuotes = getValidQuotes(feed.quotes);
  const clippingsHeader =
    meta.clippingsCaption || `גזירי עיתונות וציטוטים מילוליים מתוך הפיד של ${meta.name}:`;
  const outletsLine = formatOutletsLine(feed.outletsSummary);

  return `
    <div class="exposure-column">
      <div class="exposure-persona-banner">
        <div class="exposure-portrait-box">
          <img src="${meta.img}" alt="${meta.name}" class="exposure-portrait-img" />
        </div>
        <div>
          <div class="rubric-kicker" style="margin-bottom:2px">${meta.sideKicker}</div>
          <h4 class="exposure-title">מה ${meta.name} רואה בפיד ${feedPronoun}</h4>
          ${outletsLine ? `<div class="exposure-outlets-line">${escapeHtml(outletsLine)}</div>` : ''}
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

      ${
        validQuotes.length > 0
          ? `<div class="clippings-header">${escapeHtml(clippingsHeader)}</div>
             <div class="clippings-stack">
               ${renderPressClippings(validQuotes, { forPrint })}
             </div>`
          : ''
      }
    </div>
  `;
}

// --- Instant Pre-Generated Article Audio Narration Engine ---
const SPEED_OPTIONS = [1, 1.15, 1.3];
const narrationState = {
  storyId: null,
  status: 'idle', // 'idle' | 'loading' | 'playing' | 'paused' | 'fallback'
  speedIdx: 0,
  currentTime: 0,
  duration: 0,
  audioEl: null
};

function formatAudioClock(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function ensureNarrationAudioElement() {
  if (narrationState.audioEl) return narrationState.audioEl;
  const audio = new Audio();
  audio.preload = 'auto';

  audio.addEventListener('playing', () => {
    if (!narrationState.storyId) return;
    narrationState.status = 'playing';
    updateNarrationUiDom();
  });

  audio.addEventListener('canplay', () => {
    if (narrationState.storyId && narrationState.status === 'loading' && !audio.paused) {
      narrationState.status = 'playing';
      updateNarrationUiDom();
    }
  });

  audio.addEventListener('pause', () => {
    if (!narrationState.storyId || audio.ended) return;
    if (narrationState.status === 'playing') {
      narrationState.status = 'paused';
      updateNarrationUiDom();
    }
  });

  audio.addEventListener('timeupdate', () => {
    narrationState.currentTime = audio.currentTime || 0;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      narrationState.duration = audio.duration;
    }
    updateNarrationProgressDom();
  });

  audio.addEventListener('loadedmetadata', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      narrationState.duration = audio.duration;
      updateNarrationProgressDom();
    }
  });

  audio.addEventListener('ended', () => {
    narrationState.status = 'paused';
    narrationState.currentTime = 0;
    audio.currentTime = 0;
    updateNarrationUiDom();
  });

  audio.addEventListener('error', () => {
    if (!narrationState.storyId) return;
    const story = storiesState.find((s) => s.id === narrationState.storyId);
    if (story && startBrowserSpeechFallback(story)) {
      return;
    }
    stopStoryNarration();
    showToast('לא ניתן היה להפעיל את קריינות הכתבה כרגע. נסו שוב בעוד רגע.');
  });

  narrationState.audioEl = audio;
  return audio;
}

function buildFallbackSpeechText(story) {
  const isShab = isActiveEditionShabbat() || story?.editionType === 'shabbat';
  const parts = [
    `מראה כפולה. ${story.category || ''}. ${story.title || ''}. מדד פער המציאות: ${story.gapScore || 75} אחוזים.`,
    `הדיווח העובדתי המוסכם: ${(story.agreedFacts || []).join(' ')}`,
    story.disputedFacts ? `במחלוקת עובדתית: ${story.disputedFacts}` : '',
    story.rightFeed?.summary ? `מה אבי רואה בפיד שלו מימין: ${story.rightFeed.summary}` : '',
    story.leftFeed?.summary ? `מה נועה רואה בפיד שלה מהמרכז שמאל: ${story.leftFeed.summary}` : '',
    story.commonGround
      ? `${isShab ? 'סביב שולחן השבת' : 'המשך לשיחת אמת'}: ${story.commonGround}`
      : '',
    story.shabbatQuestion
      ? `${isShab ? 'השאלה לשולחן השבת' : 'השאלה לשיחת אמת'}: ${story.shabbatQuestion}`
      : ''
  ];
  return parts.filter(Boolean).join(' ');
}

function startBrowserSpeechFallback(story) {
  if (!('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(buildFallbackSpeechText(story));
    utter.lang = 'he-IL';
    utter.rate = 0.92 * SPEED_OPTIONS[narrationState.speedIdx];
    utter.pitch = 0.85;
    const voices = window.speechSynthesis.getVoices() || [];
    const hebMale =
      voices.find((v) => /he[-_]/i.test(v.lang) && /avri|male/i.test(v.name)) ||
      voices.find((v) => /he[-_]/i.test(v.lang));
    if (hebMale) utter.voice = hebMale;
    utter.onend = () => {
      narrationState.status = 'idle';
      narrationState.storyId = null;
      updateNarrationUiDom();
    };
    narrationState.storyId = story.id;
    narrationState.status = 'fallback';
    window.speechSynthesis.speak(utter);
    updateNarrationUiDom();
    return true;
  } catch (_) {
    return false;
  }
}

function stopStoryNarration() {
  if (narrationState.audioEl) {
    try {
      narrationState.audioEl.pause();
      narrationState.audioEl.removeAttribute('src');
      narrationState.audioEl.load();
    } catch (_) {}
  }
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  }
  narrationState.storyId = null;
  narrationState.status = 'idle';
  narrationState.currentTime = 0;
  narrationState.duration = 0;
  updateNarrationUiDom();
}

async function toggleStoryNarration(storyId) {
  const story = storiesState.find((s) => s.id === storyId);
  if (!story) return;

  if (narrationState.storyId === storyId) {
    if (narrationState.status === 'fallback' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      } else if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
      } else {
        stopStoryNarration();
      }
      updateNarrationUiDom();
      return;
    }
    const audio = ensureNarrationAudioElement();
    if (narrationState.status === 'playing' || narrationState.status === 'loading') {
      audio.pause();
      narrationState.status = 'paused';
      updateNarrationUiDom();
      return;
    }
    if (narrationState.status === 'paused' && audio.src) {
      narrationState.status = 'playing';
      updateNarrationUiDom();
      audio.play().catch(() => {});
      return;
    }
  }

  // Start playing pre-generated story MP3 immediately via native HTML5 Audio
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  }
  const audio = ensureNarrationAudioElement();
  try {
    audio.pause();
  } catch (_) {}

  const srcUrl = `/api/stories/${encodeURIComponent(storyId)}/audio`;

  narrationState.storyId = storyId;
  narrationState.status = 'loading';
  narrationState.currentTime = 0;
  narrationState.duration = 0;
  updateNarrationUiDom();

  audio.src = srcUrl;
  audio.playbackRate = SPEED_OPTIONS[narrationState.speedIdx];
  try {
    await audio.play();
    narrationState.status = 'playing';
    updateNarrationUiDom();
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    if (!startBrowserSpeechFallback(story)) {
      stopStoryNarration();
      showToast('לא ניתן היה להפעיל את קריינות הכתבה.');
    }
  }
}

function cycleNarrationSpeed() {
  narrationState.speedIdx = (narrationState.speedIdx + 1) % SPEED_OPTIONS.length;
  const spd = SPEED_OPTIONS[narrationState.speedIdx];
  if (narrationState.audioEl) {
    narrationState.audioEl.playbackRate = spd;
  }
  updateNarrationUiDom();
}

function updateNarrationProgressDom() {
  const sid = narrationState.storyId;
  if (!sid) return;
  const fillEl = document.getElementById(`audio-progress-fill-${sid}`);
  const timeEl = document.getElementById(`audio-time-label-${sid}`);
  const dur = narrationState.duration;
  const cur = narrationState.currentTime;
  if (fillEl) {
    const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
    fillEl.style.width = `${pct.toFixed(1)}%`;
  }
  if (timeEl) {
    timeEl.textContent =
      dur > 0 ? `${formatAudioClock(cur)} / ${formatAudioClock(dur)}` : formatAudioClock(cur);
  }
}

function updateNarrationUiDom() {
  document.querySelectorAll('[data-listen-story]').forEach((btn) => {
    const sid = btn.getAttribute('data-listen-story');
    const isThis = sid && narrationState.storyId === sid && narrationState.status !== 'idle';
    btn.classList.toggle('is-active', Boolean(isThis));
    if (!isThis) {
      btn.textContent = '▶ שמיעת הכתבה';
    } else if (narrationState.status === 'loading') {
      btn.textContent = '◌ פותח הקראה...';
    } else if (narrationState.status === 'playing' || narrationState.status === 'fallback') {
      btn.textContent = '⏸ השהה קריינות';
    } else {
      btn.textContent = '▶ המשך קריינות';
    }
  });

  document.querySelectorAll('.article-audio-bar').forEach((bar) => {
    const sid = bar.getAttribute('data-audio-bar-story');
    const isThis = sid && narrationState.storyId === sid && narrationState.status !== 'idle';
    bar.classList.toggle('hidden', !isThis);
    if (!isThis) return;

    const toggleBtn = bar.querySelector('[data-audio-playpause]');
    const statusEl = bar.querySelector('[data-audio-status]');
    const speedBtn = bar.querySelector('[data-audio-speed]');

    if (toggleBtn) {
      toggleBtn.textContent =
        narrationState.status === 'playing' ||
        narrationState.status === 'loading' ||
        narrationState.status === 'fallback'
          ? '⏸ השהה'
          : '▶ המשך';
    }
    if (statusEl) {
      if (narrationState.status === 'loading') {
        statusEl.textContent = 'טוען הקראה מוכנה...';
      } else if (narrationState.status === 'playing' || narrationState.status === 'fallback') {
        statusEl.textContent = 'מקריא כעת את הכתבה';
      } else {
        statusEl.textContent = 'ההקראה מושהית';
      }
    }
    if (speedBtn) {
      speedBtn.textContent = `מהירות ${SPEED_OPTIONS[narrationState.speedIdx]}×`;
    }
    updateNarrationProgressDom();
  });
}

// --- Full-Edition Classic Broadsheet Newspaper Print Engine ---
// - No front summary cover page: Page 1 starts immediately with Story 1.
// - Every physical A4 page has the "מַרְאָה כְּפוּלָה" newspaper logo masthead at the top.
// - Zero censorship: Chani, Rami, Clara, Avi, and Noa display 100% of their website content
//   (full summary, blindspot, pain, and all press clippings).
// - Clear 3-part visual separation (Part א Agreed Facts -> Part ב All-Sides Coverage -> Part ג Truth Dialogue / Shabbat Table),
//   tight natural top-down spacing (no artificial space-between gaps), and zero split opinion columns.

function renderPrintPageMastheadHtml({ isShabbat, isFirstPage, storyOrdLabel, totalStories }) {
  const hebDate =
    editionHebrewDayState || (isShabbat ? 'גיליון מיוחד לשבת' : 'גיליון יומי');
  const gregTitle =
    editionTitleState || (isShabbat ? 'גיליון מיוחד לשבת · סיכום השבוע' : 'מהדורת סוף היום');

  return `
    <header class="print-page-masthead ${isShabbat ? 'is-shabbat' : ''} ${isFirstPage ? 'is-first-page' : 'is-inner-page'}">
      <div class="print-masthead-centerpiece">
        ${
          isShabbat
            ? `<div class="print-masthead-shabbat-ribbon">גיליון מיוחד לשבת · מוסף סיכום השבוע</div>`
            : ''
        }
        <div class="print-masthead-logo">מַרְאָה כְּפוּלָה</div>
      </div>
      <div class="print-masthead-dateline">
        <span>${escapeHtml(hebDate)}</span>
        <span class="print-masthead-edition">${escapeHtml(gregTitle)}</span>
        <span class="print-masthead-folio" data-print-folio="1" data-story-ord="${escapeHtml(storyOrdLabel)}" data-total-stories="${totalStories}">${escapeHtml(storyOrdLabel)} מתוך ${totalStories}</span>
      </div>
    </header>
  `;
}

function buildStoryPrintBlocksHtml(story, idx, total, isShabbat) {
  const ordLabel = ARTICLE_ORDINALS[idx] || `כתבה ${idx + 1}`;
  const rawFacts = story.agreedFacts || [];
  const midFactIdx = Math.ceil(rawFacts.length / 2);
  const renderFact = (fact, factIdx) => `
    <p class="news-fact-paragraph">
      <span class="fact-hebrew-letter">${HEBREW_LETTERS[factIdx] || factIdx + 1}.</span>
      ${escapeHtml(fact)}
    </p>
  `;
  const rightFacts = rawFacts
    .slice(0, midFactIdx)
    .map((f, i) => renderFact(f, i))
    .join('');
  const leftFacts = rawFacts
    .slice(midFactIdx)
    .map((f, i) => renderFact(f, midFactIdx + i))
    .join('');
  const factsCols =
    leftFacts.length > 0
      ? `<div class="newspaper-fact-col">${rightFacts}</div><div class="newspaper-fact-col">${leftFacts}</div>`
      : `<div class="newspaper-fact-col">${rightFacts}</div>`;

  const gapFactors = story.gapFactors || [];
  const gapFactorsLine = gapFactors
    .map((f, i) => `${HEBREW_LETTERS[i] || i + 1}. ${escapeHtml(f.title)}: ${Number(f.score)}%`)
    .join(' · ');

  // Block 1: Story Headline + Gap Box + Part א (Agreed Dry Facts)
  const blockPartA = `
    <div class="print-atomic-block print-block-part-a" data-block-kind="part-a">
      <div class="print-story-header">
        <div>
          <div class="rubric-kicker">
            ${escapeHtml(ordLabel)} מתוך ${total} · ${escapeHtml(story.category)}
          </div>
          <h2 class="print-story-headline">${escapeHtml(story.title)}</h2>
        </div>
        <div class="print-gap-box">
          <div class="print-gap-label">מדד פער המציאות</div>
          <div class="print-gap-score">${Number(story.gapScore)}% · ${escapeHtml(story.gapLabel || 'פער גבוה')}</div>
          ${gapFactorsLine ? `<div class="print-gap-factors">${gapFactorsLine}</div>` : ''}
        </div>
      </div>

      <section class="print-facts-section">
        <div class="print-section-head">
          <h3>א. הדיווח העובדתי המוסכם</h3>
          <span>עובדות מתועדות המופיעות בכל כלי התקשורת — ללא פרשנות</span>
        </div>
        <div class="newspaper-two-cols">${factsCols}</div>
        ${
          story.disputedFacts
            ? `<div class="disputed-footnote"><strong>במחלוקת עובדתית:</strong> ${escapeHtml(story.disputedFacts)}</div>`
            : ''
        }
      </section>
    </div>
  `;

  // Block 2: Clear Major Visual Divider #1 + Part ב (All-Sides Coverage: Avi & Noa)
  const blockPartBMain = `
    <div class="print-atomic-block print-block-part-b-main" data-block-kind="part-b-main">
      <div class="print-major-divider" aria-hidden="true"></div>
      <div class="print-coverage-band-header">
        <h3>ב. הסיקור החדשותי מכל הצדדים — אותו אירוע בעולמות שונים</h3>
        <span>השוואה מלאה בין המסגור, השטחים המתים וגזירי העיתונות בכל צד</span>
      </div>
      <div class="persona-exposure-dual print-dual-cols">
        ${renderPersonaColumn(story, 'right', { forPrint: true })}
        ${renderPersonaColumn(story, 'left', { forPrint: true })}
      </div>
    </div>
  `;

  // Block 3 (Optional): Tightly Attached Continuation of Part ב — Full Uncensored Chani, Rami & Clara Columns!
  const extraKeys = [];
  if (story.harediFeed && story.harediFeed.summary) extraKeys.push('haredi');
  if (story.arabFeed && story.arabFeed.summary) extraKeys.push('arab');
  if (story.worldFeed && story.worldFeed.summary) extraKeys.push('world');

  let blockPartBExtras = '';
  if (extraKeys.length > 0) {
    const extraNames = extraKeys.map((k) => PERSONA_META[k].name).join(', ');
    const colsClass =
      extraKeys.length === 1
        ? 'print-extras-cols-1'
        : extraKeys.length === 3
          ? 'print-extras-cols-3'
          : 'print-extras-cols-2';

    blockPartBExtras = `
      <div class="print-atomic-block print-block-part-b-extras" data-block-kind="part-b-extras">
        <div class="print-extras-subbanner">
          <strong>נקודות מבט נוספות בסיקור האירוע (${escapeHtml(extraNames)})</strong>
          <span>מסגור הסיפור, השטחים המתים וגזירי העיתונות בכל זווית</span>
        </div>
        <div class="print-extras-full-grid ${colsClass}">
          ${extraKeys.map((k) => renderPersonaColumn(story, k, { forPrint: true })).join('')}
        </div>
      </div>
    `;
  }

  // Block 4: Clear Major Visual Divider #2 + Part ג (Separated Third Section: Truth Dialogue / Shabbat Table)
  const synthesisHeadingText = isShabbat
    ? 'ג. סביב שולחן השבת — מה רואים כשמחברים את שתי התמונות?'
    : 'ג. המשך לשיחת אמת — מה רואים כשמחברים את שתי התמונות?';
  const questionKickerText = isShabbat
    ? 'השאלה שבאמת צריך לשאול סביב שולחן השבת:'
    : 'השאלה שבאמת צריך לשאול בשיחת אמת:';
  const printFooterEditionLabel = isShabbat
    ? 'מַרְאָה כְּפוּלָה — גיליון דפוס מיוחד לשבת · מיזם חברתי עצמאי ללא מטרות רווח'
    : 'מַרְאָה כְּפוּלָה — מהדורת דפוס של היומון · מיזם חברתי עצמאי ללא מטרות רווח';

  const blockPartC = `
    <div class="print-atomic-block print-block-part-c" data-block-kind="part-c">
      <div class="print-major-divider print-major-divider-before-c" aria-hidden="true"></div>
      <footer class="print-part-c-box">
        <div>
          <h3 class="synthesis-heading">${synthesisHeadingText}</h3>
          <p class="synthesis-text">${escapeHtml(story.commonGround || '')}</p>
        </div>
        ${
          story.shabbatQuestion
            ? `<div class="shabbat-question-callout">
                <div class="shabbat-question-kicker">${questionKickerText}</div>
                <p class="shabbat-question-text">״${escapeHtml(story.shabbatQuestion)}״</p>
              </div>`
            : ''
        }
      </footer>
      ${
        idx === total - 1
          ? `<div class="print-edition-footer">
               <span>${printFooterEditionLabel}</span>
               <span>לקריאה אינטראקטיבית וקישורים לכתבות המקור: ${escapeHtml(window.location.origin)}</span>
             </div>`
          : ''
      }
    </div>
  `;

  return {
    ordLabel,
    title: story.title || '',
    blocksHtml: [blockPartA, blockPartBMain, blockPartBExtras, blockPartC].filter(Boolean)
  };
}

function populatePrintEditionSheet() {
  const sheet = document.getElementById('print-edition-sheet');
  if (!sheet) return false;
  const isShabbat = isActiveEditionShabbat();
  const maxStories = isShabbat ? 6 : 3;
  const stories = storiesState.slice(0, maxStories);
  if (!stories.length) {
    sheet.innerHTML = '';
    return false;
  }

  const storyDescriptors = stories.map((s, idx) =>
    buildStoryPrintBlocksHtml(s, idx, stories.length, isShabbat)
  );

  // Phase 1: Offscreen measurement at exact A4 width (188mm) so every physical A4 page gets
  // the "מַרְאָה כְּפוּלָה" masthead at the top and zero opinion columns ever split across pages.
  sheet.classList.add('is-measuring-print');
  const pagesData = [];

  try {
    sheet.innerHTML = `
      <div id="print-a4-ruler" style="height:267mm;width:100%"></div>
      <div id="print-measure-first-masthead">${renderPrintPageMastheadHtml({
        isShabbat,
        isFirstPage: true,
        storyOrdLabel: storyDescriptors[0].ordLabel,
        totalStories: stories.length
      })}</div>
      <div id="print-measure-inner-masthead">${renderPrintPageMastheadHtml({
        isShabbat,
        isFirstPage: false,
        storyOrdLabel: storyDescriptors[0].ordLabel,
        totalStories: stories.length
      })}</div>
      <div id="print-measure-cont-bar">
        <div class="print-story-cont-strip">
          <span>המשך כתבה ראשונה: ${escapeHtml(storyDescriptors[0].title)}</span>
          <span>המשך הכתבה</span>
        </div>
      </div>
      <div id="print-measure-staging"></div>
    `;

    const maxPagePx =
      document.getElementById('print-a4-ruler')?.getBoundingClientRect().height || 1008;
    const firstMastheadPx =
      document.getElementById('print-measure-first-masthead')?.getBoundingClientRect().height || 86;
    const innerMastheadPx =
      document.getElementById('print-measure-inner-masthead')?.getBoundingClientRect().height || 66;
    const contBarPx =
      document.getElementById('print-measure-cont-bar')?.getBoundingClientRect().height || 24;
    const staging = document.getElementById('print-measure-staging');

    const measureBlockOuterHeight = (el) => {
      const rect = el.getBoundingClientRect();
      const cs = window.getComputedStyle(el);
      return (
        rect.height +
        (parseFloat(cs.marginTop) || 0) +
        (parseFloat(cs.marginBottom) || 0)
      );
    };

    storyDescriptors.forEach((desc) => {
      staging.innerHTML = desc.blocksHtml.join('');
      const blockEls = Array.from(staging.children);

      const isGlobalFirstPage = pagesData.length === 0;
      const page1Budget = maxPagePx - (isGlobalFirstPage ? firstMastheadPx : innerMastheadPx);
      const contPageBudget = maxPagePx - innerMastheadPx - contBarPx;

      // Check if Part א + Avi/Noa (blocks 0 & 1) are just slightly taller than page1Budget;
      // if gentle compacting lets them stay together on the story's opening page, enable it.
      if (blockEls.length >= 2) {
        const h0 = measureBlockOuterHeight(blockEls[0]);
        const h1 = measureBlockOuterHeight(blockEls[1]);
        if (h0 + h1 > page1Budget) {
          blockEls[0].classList.add('is-tight-print');
          blockEls[1].classList.add('is-tight-print');
          const h0Tight = measureBlockOuterHeight(blockEls[0]);
          const h1Tight = measureBlockOuterHeight(blockEls[1]);
          if (h0Tight + h1Tight > page1Budget) {
            blockEls[0].classList.remove('is-tight-print');
            if (h1 > contPageBudget) {
              blockEls[1].classList.add('is-tight-print');
            } else {
              blockEls[1].classList.remove('is-tight-print');
            }
          }
        }
      }

      // Similarly, if Extra Perspectives + Part ג (blocks 2 & 3) land on Page 2 of the story and
      // are just slightly taller than contPageBudget, gently tighten them so Part ג isn't orphaned alone on Page 3!
      if (blockEls.length === 4) {
        const h2 = measureBlockOuterHeight(blockEls[2]);
        const h3 = measureBlockOuterHeight(blockEls[3]);
        if (h2 + h3 > contPageBudget) {
          blockEls[2].classList.add('is-tight-print');
          blockEls[3].classList.add('is-tight-print');
          const h2Tight = measureBlockOuterHeight(blockEls[2]);
          const h3Tight = measureBlockOuterHeight(blockEls[3]);
          if (h2Tight + h3Tight > contPageBudget) {
            blockEls[2].classList.remove('is-tight-print');
            blockEls[3].classList.remove('is-tight-print');
          }
        }
      }

      // Also ensure no single individual block (e.g. a very rich 3-persona extras block) exceeds a page budget
      blockEls.forEach((el, bIdx) => {
        const singleBudget = bIdx === 0 ? page1Budget : contPageBudget;
        if (measureBlockOuterHeight(el) > singleBudget) {
          el.classList.add('is-tight-print');
        }
      });

      // Greedy top-down packing into explicit A4 pages for this story
      let curPage = {
        isFirstPage: pagesData.length === 0,
        isContinuation: false,
        ordLabel: desc.ordLabel,
        storyTitle: desc.title,
        blocksHtml: []
      };
      let usedPx = 0;
      let curBudget = curPage.isFirstPage
        ? maxPagePx - firstMastheadPx
        : maxPagePx - innerMastheadPx;

      blockEls.forEach((el) => {
        const bHeight = measureBlockOuterHeight(el);
        if (curPage.blocksHtml.length > 0 && usedPx + bHeight > curBudget) {
          pagesData.push(curPage);
          curPage = {
            isFirstPage: false,
            isContinuation: true,
            ordLabel: desc.ordLabel,
            storyTitle: desc.title,
            blocksHtml: [el.outerHTML]
          };
          usedPx = bHeight;
          curBudget = contPageBudget;
        } else {
          curPage.blocksHtml.push(el.outerHTML);
          usedPx += bHeight;
        }
      });

      if (curPage.blocksHtml.length > 0) {
        pagesData.push(curPage);
      }
    });
  } finally {
    sheet.classList.remove('is-measuring-print');
  }

  // Phase 2: Render final explicit <section class="print-a4-page"> sheets with per-page masthead & exact page numbers!
  const totalPages = pagesData.length;
  sheet.innerHTML = pagesData
    .map((pg, pIdx) => {
      const mastheadHtml = renderPrintPageMastheadHtml({
        isShabbat,
        isFirstPage: pg.isFirstPage,
        storyOrdLabel: pg.ordLabel,
        totalStories: stories.length
      });
      const contStripHtml = pg.isContinuation
        ? `<div class="print-story-cont-strip">
             <span>המשך ${escapeHtml(pg.ordLabel)}: ${escapeHtml(pg.storyTitle)}</span>
             <span>המשך הכתבה</span>
           </div>`
        : '';
      const isLastPage = pIdx === totalPages - 1;
      return `
        <section class="print-a4-page ${isLastPage ? 'is-last-print-page' : ''}" data-print-page-num="${pIdx + 1}">
          ${mastheadHtml}
          <div class="print-page-body">
            ${contStripHtml}
            ${pg.blocksHtml.join('')}
          </div>
        </section>
      `;
    })
    .join('');

  // Stamp exact "כתבה X מתוך Y · עמוד P מתוך N" in every page's masthead dateline
  sheet.querySelectorAll('[data-print-folio="1"]').forEach((el, idx) => {
    const ord = el.getAttribute('data-story-ord') || '';
    const totStories = el.getAttribute('data-total-stories') || '';
    el.textContent = `${ord} מתוך ${totStories} · עמוד ${idx + 1} מתוך ${totalPages}`;
  });

  return true;
}

function triggerPrintFullEdition() {
  pauseAboutVideo();
  if (narrationState.status === 'playing' || narrationState.status === 'fallback') {
    if (narrationState.audioEl) narrationState.audioEl.pause();
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }
  const ok = populatePrintEditionSheet();
  if (!ok) {
    showToast('הגיליון עדיין נטען — נסו להדפיס שוב בעוד שנייה.');
    return;
  }
  requestAnimationFrame(() => {
    window.print();
  });
}

window.addEventListener('beforeprint', () => {
  populatePrintEditionSheet();
});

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

function formatCompactShortYearDate(dayIso) {
  const [y, m, d] = String(dayIso || '').split('-');
  if (!y || !m || !d) return dayIso || '';
  return `${Number(d)}.${Number(m)}.${String(y).slice(-2)}`;
}

function renderArchiveNavigator() {
  const headerEl = document.querySelector('.broadsheet-header');
  const shabbatRibbon = document.getElementById('masthead-shabbat-ribbon');
  const consolidatedDateEl = document.getElementById('consolidated-edition-date');
  const prevBtn = document.getElementById('prev-edition-btn');
  const nextBtn = document.getElementById('next-edition-btn');
  const calTrigger = document.getElementById('toggle-calendar-btn');
  const calChevron = document.getElementById('calendar-chevron');
  const latestBtn = document.getElementById('jump-latest-edition-btn');
  const drawer = document.getElementById('archive-calendar-drawer');
  const rangeLabel = document.getElementById('calendar-range-label');
  const gridEl = document.getElementById('archive-calendar-grid');
  const quickEl = document.getElementById('archive-editions-quicklist');

  const byDayMap = new Map(availableDaysState.map((d) => [d.day, d]));
  const currentMeta = byDayMap.get(selectedEditionDay);
  const isLatest = !latestEditionDay || selectedEditionDay === latestEditionDay;

  const isShabbatEdition = isActiveEditionShabbat() || isDayEntryShabbat(currentMeta);
  const countLabel = storiesState.length || (isShabbatEdition ? 6 : 3);

  if (headerEl) {
    headerEl.classList.toggle('is-shabbat-edition', isShabbatEdition);
    headerEl.classList.toggle('is-about-view', currentViewMode === 'about');
  }
  if (shabbatRibbon) {
    shabbatRibbon.classList.toggle('hidden', !isShabbatEdition);
    if (isShabbatEdition) {
      shabbatRibbon.textContent = `גיליון מיוחד לשבת · מוסף סיכום השבוע (${countLabel} כתבות)`;
    }
  }

  if (consolidatedDateEl) {
    const rawHeb =
      editionHebrewDayState ||
      currentMeta?.hebrewDay ||
      (isShabbatEdition ? 'גיליון מיוחד לשבת' : 'גיליון יומי');
    const normalizedHeb = rawHeb.replace(/\s*·\s*/, ', ');
    const gregFull =
      currentMeta?.dateLabel ||
      (editionTitleState.includes('·')
        ? editionTitleState.split('·').pop().trim()
        : storiesState[0]?.editionDate || selectedEditionDay);
    const fullLine = gregFull ? `${normalizedHeb} · ${gregFull}` : normalizedHeb;

    const compactHeb = normalizedHeb
      .replace(/\s+ה׳תש[א-ת״"']+/g, '')
      .replace(/^גיליון מיוחד לשבת/, 'גיליון שבת');
    const compactGreg = selectedEditionDay
      ? formatCompactShortYearDate(selectedEditionDay)
      : gregFull;
    const compactLine = compactGreg ? `${compactHeb} · ${compactGreg}` : compactHeb;

    consolidatedDateEl.innerHTML =
      `<span class="date-full-span">${escapeHtml(fullLine)}</span>` +
      `<span class="date-compact-span">${escapeHtml(compactLine)}</span>`;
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
    const olderTitle = olderDayObj
      ? `${isDayEntryShabbat(olderDayObj) ? 'גיליון שבת קודם' : 'גיליון קודם'} (${formatShortDayMonth(olderDayObj.day)})`
      : 'אין גיליון קודם בחלון 30 הימים';
    prevBtn.title = olderTitle;
    prevBtn.setAttribute('aria-label', olderTitle);
  }

  if (nextBtn) {
    nextBtn.disabled = !newerDayObj;
    nextBtn.dataset.targetDay = newerDayObj ? newerDayObj.day : '';
    const newerTitle = newerDayObj
      ? `${isDayEntryShabbat(newerDayObj) ? 'גיליון שבת הבא' : 'גיליון הבא'} (${formatShortDayMonth(newerDayObj.day)})`
      : 'זהו הגיליון האחרון';
    nextBtn.title = newerTitle;
    nextBtn.setAttribute('aria-label', newerTitle);
  }

  if (calTrigger) {
    calTrigger.setAttribute('aria-expanded', calendarOpen ? 'true' : 'false');
    calTrigger.classList.toggle('is-shabbat-active', isShabbatEdition);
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
      const isShabbatDay = isDayEntryShabbat(dayInfo);
      const cellTitle = isShabbatDay
        ? `גיליון מיוחד לשבת (${dayInfo.dateLabel}) — ${dayInfo.leadTitle || 'סיכום השבוע'}`
        : dayInfo.leadTitle || dayInfo.dateLabel;
      cellsHtml.push(`
        <button
          type="button"
          class="calendar-cell calendar-cell-btn ${isShabbatDay ? 'calendar-cell-shabbat' : ''} ${isSelected ? 'is-selected' : ''}"
          data-pick-day="${escapeHtml(cursor)}"
          title="${escapeHtml(cellTitle)}"
        >
          <span class="calendar-day-num">
            <span>${dayNum}${showMonth ? ` <span class="calendar-month-tag">${monthShort}</span>` : ''}</span>
            ${isShabbatDay ? `<span class="calendar-shabbat-pill">גיליון שבת</span>` : ''}
          </span>
          <span class="calendar-edition-badge">${isShabbatDay ? `מיוחד לשבת · ${dayInfo.count} כתבות` : `● ${dayInfo.count} כתבות`}</span>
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
          .map((d) => {
            const isShab = isDayEntryShabbat(d);
            return `
            <button
              type="button"
              class="quick-edition-btn ${isShab ? 'is-shabbat-quick' : ''} ${d.day === selectedEditionDay ? 'is-selected' : ''}"
              data-pick-day="${escapeHtml(d.day)}"
            >
              ${
                isShab
                  ? `<span class="quick-shabbat-badge">גיליון מיוחד לשבת</span><span>${escapeHtml(d.dateLabel)} (${d.count} כתבות)</span>`
                  : `<span>${escapeHtml(d.dateLabel)} (${d.count} כתבות)</span>`
              }
            </button>
          `;
          })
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

  const isShabbatEdition = isActiveEditionShabbat();
  const maxVisible = isShabbatEdition ? 6 : 3;
  const visibleStories = storiesState.slice(0, maxVisible);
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
  jumpContainer.classList.toggle('is-shabbat-index', isShabbatEdition);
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
          title="${escapeHtml(s.title)}"
        >
          <span class="story-tab-headline">${escapeHtml(s.title)}</span>
        </button>
      `;
    })
    .join('');

  const story = visibleStories[activeIdx];
  const isGapOpen = expandedGapIds.has(story.id);

  const rawGapFactors = story.gapFactors || [];
  const gapColsClass = rawGapFactors.length === 4 ? 'gap-cols-4' : 'gap-cols-3';
  const factorsHtml = rawGapFactors
    .map((f, fIdx) => {
      const metricDef = findMetricDefinition(f, fIdx);
      const metricToggleId = `${story.id}__${fIdx}`;
      const isMetricOpen = expandedGapMetrics.has(metricToggleId);
      const scoreVal = Math.min(100, Math.max(0, Number(f.score) || 0));
      return `
      <div class="gap-drawer-col ${isMetricOpen ? 'is-rubric-open' : ''}">
        <button
          type="button"
          class="gap-col-head-btn"
          data-gap-metric-toggle="${escapeHtml(metricToggleId)}"
          aria-expanded="${isMetricOpen ? 'true' : 'false'}"
          title="לחצו להסבר המדד וסולם הציונים (0%–100%)"
        >
          <span class="gap-col-head-top">
            <span class="gap-col-title">${HEBREW_LETTERS[fIdx] || fIdx + 1}. ${escapeHtml(f.title)}</span>
            <span class="gap-col-score">${scoreVal}%</span>
          </span>
          <span class="gap-col-mini-bar" aria-hidden="true">
            <span class="gap-col-mini-fill" style="width:${scoreVal}%"></span>
          </span>
          <span class="gap-col-info-cue">${isMetricOpen ? 'סגירת הגדרת המדד ▴' : 'מה המדד בודק? (0%–100%) ▾'}</span>
        </button>
        <div class="gap-metric-rubric-box ${isMetricOpen ? '' : 'hidden'}">
          <div class="gap-rubric-what">${escapeHtml(metricDef.what)}</div>
          <div class="gap-rubric-scale-item"><strong>0%:</strong> ${escapeHtml(metricDef.zero)}</div>
          <div class="gap-rubric-scale-item"><strong>100%:</strong> ${escapeHtml(metricDef.hundred)}</div>
        </div>
        <p class="gap-col-text">${escapeHtml(f.detail)}</p>
      </div>
    `;
    })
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

  const switcherCaption = isShabbatEdition
    ? 'עוד בגיליון השבת המיוחד — לחצו למעבר לכתבה נוספת מסיכום השבוע:'
    : 'עוד בגיליון זה — לחצו למעבר לכתבה אחרת של היום:';

  const bottomSwitcherHtml =
    otherStories.length > 0
      ? `
      <div class="bottom-story-switcher" aria-label="מעבר לכתבות הנוספות בגיליון זה">
        <div class="bottom-switcher-label">${switcherCaption}</div>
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

  const isAudioActive = narrationState.storyId === story.id && narrationState.status !== 'idle';
  const synthesisHeadingText = isShabbatEdition
    ? 'ג. סביב שולחן השבת — מה רואים כשמחברים את שתי התמונות?'
    : 'ג. המשך לשיחת אמת — מה רואים כשמחברים את שתי התמונות?';
  const questionKickerText = isShabbatEdition
    ? 'השאלה שבאמת צריך לשאול סביב שולחן השבת:'
    : 'השאלה שבאמת צריך לשאול בשיחת אמת:';
  const footerSharePrompt = isShabbatEdition
    ? 'רוצים לשלוח לחבר או להדפיס את גיליון השבת המלא לשולחן השבת?'
    : 'רוצים לשלוח את הכתבה לחבר או להדפיס את הגיליון היומי?';

  container.innerHTML = `
    <article class="broadsheet-article" id="story-${escapeHtml(story.id)}">
      <!-- Broadsheet Article Header -->
      <div class="article-header-grid">
        <div>
          <div class="article-kicker-row">
            <div class="article-header-actions">
              <button
                type="button"
                class="article-listen-btn ${isAudioActive ? 'is-active' : ''}"
                data-listen-story="${escapeHtml(story.id)}"
                title="האזנה לקריינות מלאה של הכתבה בקול קריין העיתון"
              >
                ▶ שמיעת הכתבה
              </button>
              <button
                type="button"
                class="article-permalink-btn"
                data-copy-link-story="${escapeHtml(story.id)}"
                title="העתקת קישור ישיר לכתבה זו (כולל התאריך שלה)"
              >
                העתק קישור לכתבה ↗
              </button>
            </div>
          </div>
          <h2 class="article-main-headline">${escapeHtml(story.title)}</h2>
        </div>
      </div>

      <!-- Inline Broadsheet Audio Narration Bar -->
      <div
        class="article-audio-bar ${isAudioActive ? '' : 'hidden'}"
        data-audio-bar-story="${escapeHtml(story.id)}"
        role="region"
        aria-label="נגן קריינות הכתבה"
      >
        <div class="audio-bar-controls">
          <button
            type="button"
            class="audio-bar-btn"
            data-audio-playpause="${escapeHtml(story.id)}"
          >
            ⏸ השהה
          </button>
          <div class="audio-bar-meta">
            <span class="audio-bar-title">קריינות הכתבה · מהדורה קולית</span>
            <span class="audio-bar-status" data-audio-status="1">מקריא כעת את הכתבה</span>
          </div>
        </div>

        <div class="audio-bar-progress-group">
          <div
            class="audio-progress-track"
            data-audio-seek="${escapeHtml(story.id)}"
            title="לחצו לדילוג בנקודת הזמן"
          >
            <div id="audio-progress-fill-${escapeHtml(story.id)}" class="audio-progress-fill"></div>
          </div>
          <span id="audio-time-label-${escapeHtml(story.id)}" class="audio-time-label">00:00</span>
        </div>

        <div class="audio-bar-controls">
          <button
            type="button"
            class="audio-bar-btn audio-bar-btn-ghost"
            data-audio-speed="1"
            title="שינוי מהירות ההקראה"
          >
            מהירות ${SPEED_OPTIONS[narrationState.speedIdx]}×
          </button>
          <button
            type="button"
            class="audio-bar-btn audio-bar-btn-ghost"
            data-audio-stop="1"
            title="עצירה וסגירת הנגן"
          >
            ✕ סיום
          </button>
        </div>
      </div>

      <!-- PART 1: AGREED DRY FACTS FIRST -->
      <section class="agreed-report-section" aria-label="הדיווח העובדתי המוסכם">
        <div class="section-overline">
          <h3>א. הדיווח העובדתי המוסכם</h3>
          <span class="small-meta">עובדות מתועדות המופיעות בכל כלי התקשורת מימין ומשמאל — ללא פרשנות</span>
        </div>
        <div class="agreed-report-body">
          <div class="newspaper-two-cols">${factsHtml}</div>
          ${
            story.disputedFacts
              ? `<div class="disputed-footnote"><strong>במחלוקת עובדתית:</strong> ${escapeHtml(story.disputedFacts)}</div>`
              : ''
          }
        </div>
      </section>

      <div class="article-major-divider" aria-hidden="true"></div>

      <!-- PART 2: DEFAULT SIDE-BY-SIDE DUAL COMPARISON (AVI & NOA) + SUBTLE BOTTOM EXTRA PERSPECTIVES BAR -->
      <section class="dual-mirror-section" aria-label="השוואה כפולה בין שני צידי המתרס">
        <div class="section-overline dual-overline-with-gap">
          <h3>ב. אותו אירוע, שני עולמות — הפיד של אבי מול הפיד של נועה</h3>
          <button
            type="button"
            id="gap-btn-${escapeHtml(story.id)}"
            class="gap-stamp-btn gap-stamp-inline"
            data-gap-toggle="${escapeHtml(story.id)}"
            aria-expanded="${isGapOpen ? 'true' : 'false'}"
            title="למה ${Number(story.gapScore)}%? פירוט החישוב"
          >
            <span class="gap-stamp-label">מדד פער המציאות</span>
            <span class="gap-stamp-number">${Number(story.gapScore)}% · ${escapeHtml(story.gapLabel || 'פער גבוה')}</span>
            <span class="gap-ink-bar">
              <span class="gap-ink-fill" style="width:${Math.min(100, Number(story.gapScore) || 0)}%"></span>
            </span>
            <span class="gap-stamp-toggle-cue">
              <span>פירוט</span>
              <span>${isGapOpen ? '▴' : '▾'}</span>
            </span>
          </button>
        </div>

        <!-- Expandable 4-Criterion Objective Breakdown of Reality Gap -->
        <div id="gap-panel-${escapeHtml(story.id)}" class="gap-print-drawer ${isGapOpen ? '' : 'hidden'}">
          <div class="gap-drawer-title">
            <span>מדד פער המציאות: ${Number(story.gapScore)}% (${rawGapFactors.length === 4 ? 'ממוצע 4 מדדים קבועים' : 'פירוט המדדים'})</span>
            <span class="small-meta">לחצו על כל מדד להסבר מה הוא בודק ומה משמעות 0% מול 100%</span>
          </div>
          <div class="gap-drawer-columns ${gapColsClass}">${factorsHtml}</div>
        </div>

        <div class="persona-exposure-dual">
          ${renderPersonaColumn(story, 'right')}
          ${renderPersonaColumn(story, 'left')}
        </div>

        ${renderExtraPerspectivesSection(story)}
      </section>

      <div class="article-major-divider" aria-hidden="true"></div>

      <!-- PART 3: SYNTHESIS, HIGHLIGHTED QUESTION & SHARE / PRINT -->
      <footer class="synthesis-box">
        <div>
          <h3 class="synthesis-heading">${synthesisHeadingText}</h3>
          <p class="synthesis-text">${escapeHtml(story.commonGround || '')}</p>
        </div>

        ${
          story.shabbatQuestion
            ? `<div class="shabbat-question-callout">
                <div class="shabbat-question-kicker">${questionKickerText}</div>
                <p class="shabbat-question-text">״${escapeHtml(story.shabbatQuestion)}״</p>
              </div>`
            : ''
        }

        <div class="synthesis-footer-actions">
          <span class="small-meta">${footerSharePrompt}</span>
          <div class="share-buttons-group">
            <button
              type="button"
              class="print-btn"
              data-print-edition="1"
            >
              ⎙ הדפסת הגיליון המלא
            </button>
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
  updateNarrationUiDom();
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
    editionTypeState =
      data.editionType || (storiesState.length > 3 || storiesState[0]?.editionType === 'shabbat' ? 'shabbat' : 'daily');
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
  const headerEl = document.querySelector('.broadsheet-header');
  const reader = document.getElementById('reader-view');
  const about = document.getElementById('about-view');
  const editor = document.getElementById('editor-view');
  const toggleBtn = document.getElementById('toggle-view-btn');
  const aboutNavLink = document.getElementById('nav-about-link');

  if (mode !== 'about') {
    pauseAboutVideo();
  }
  if (mode !== 'reader') {
    stopStoryNarration();
  }

  currentViewMode = mode;
  headerEl?.classList.toggle('is-about-view', mode === 'about');
  document.title =
    mode === 'about'
      ? 'אודות מראה כפולה — יומון עצמאי לתמונת המציאות המלאה בישראל'
      : 'מראה כפולה — יומון עצמאי לתמונת המציאות המלאה בישראל';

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
      const matchingRaw = allDocs
        .filter((s) => s.editionDay === activeDay)
        .sort((a, b) => (a.order || 99) - (b.order || 99) || (b.createdAt || 0) - (a.createdAt || 0));
      const isShab = matchingRaw[0]?.editionType === 'shabbat' || matchingRaw.length > 3;
      const matching = matchingRaw.slice(0, isShab ? 6 : 3);
      if (matching.length > 0) {
        editionTypeState = isShab ? 'shabbat' : 'daily';
        storiesState = matching;
        renderStories();
      }
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'stories')
  );
});

document.addEventListener('click', async (e) => {
  const seekTrack = e.target.closest('[data-audio-seek]');
  if (seekTrack) {
    const audio = narrationState.audioEl;
    if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
      const rect = seekTrack.getBoundingClientRect();
      // Progress bar flows RTL in Hebrew dir="rtl": right edge is 0%, left edge is 100%
      const ratio = Math.min(1, Math.max(0, (rect.right - e.clientX) / Math.max(1, rect.width)));
      audio.currentTime = ratio * audio.duration;
      narrationState.currentTime = audio.currentTime;
      updateNarrationProgressDom();
    }
    return;
  }

  const target = e.target.closest('button, a');
  if (!target) return;

  if (target.getAttribute('data-print-edition') === '1') {
    e.preventDefault();
    triggerPrintFullEdition();
    return;
  }

  const listenStoryId = target.getAttribute('data-listen-story');
  if (listenStoryId) {
    await toggleStoryNarration(listenStoryId);
    return;
  }

  const playPauseStoryId = target.getAttribute('data-audio-playpause');
  if (playPauseStoryId) {
    await toggleStoryNarration(playPauseStoryId);
    return;
  }

  if (target.getAttribute('data-audio-speed') === '1') {
    cycleNarrationSpeed();
    return;
  }

  if (target.getAttribute('data-audio-stop') === '1') {
    stopStoryNarration();
    return;
  }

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

  const gapMetricToggle = target.getAttribute('data-gap-metric-toggle');
  if (gapMetricToggle) {
    if (expandedGapMetrics.has(gapMetricToggle)) {
      expandedGapMetrics.delete(gapMetricToggle);
    } else {
      expandedGapMetrics.add(gapMetricToggle);
    }
    renderStories();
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
