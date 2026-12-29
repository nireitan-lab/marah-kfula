const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { initializeApp, applicationDefault, getApps } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore } = require('firebase-admin/firestore');
const { SEED_STORIES } = require('./seed-stories');
const { scanAndClusterIsraeliFeeds } = require('./rss-scanner');
const {
  getPrebuiltDiskPath,
  synthesizeMasteredStoryMp3Buffer,
  streamOrServeStoryAudio
} = require('./tts-narrator');

const firebaseConfig = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8')
);

const adminApp = getApps().length
  ? getApps()[0]
  : initializeApp({
      credential: applicationDefault(),
      projectId: firebaseConfig.projectId
    });

const adminAuth = getAuth(adminApp);
const adminDb = getFirestore(adminApp, firebaseConfig.firestoreDatabaseId);

const CHIEF_EDITOR_EMAIL = 'nireitan@gmail.com';
const ARCHIVE_RETENTION_DAYS = 31;
const GITHUB_OIDC_ISSUER = 'https://token.actions.githubusercontent.com';
const GITHUB_OIDC_JWKS_URL = 'https://token.actions.githubusercontent.com/.well-known/jwks';
const GITHUB_OIDC_AUDIENCE = 'marah-kfula-daily-cron';

const app = express();
app.use(express.json({ limit: '6mb' }));
app.get('/manifest.webmanifest', (req, res) => {
  res.type('application/manifest+json; charset=utf-8');
  res.sendFile(path.join(__dirname, 'public', 'manifest.webmanifest'));
});
app.get('/sw.js', (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.set('Service-Worker-Allowed', '/');
  res.type('application/javascript; charset=utf-8');
  res.sendFile(path.join(__dirname, 'public', 'sw.js'));
});
app.use(express.static(path.join(__dirname, 'public')));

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

function getCutoffDayISO(daysBack = ARCHIVE_RETENTION_DAYS) {
  return getIsraelDayISO(new Date(Date.now() - daysBack * 24 * 60 * 60 * 1000));
}

function parseIsoDayToUtcNoon(dayIso) {
  const [y, m, d] = String(dayIso || '')
    .split('-')
    .map((n) => Number(n));
  if (!y || !m || !d) return new Date();
  return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
}

function formatHebrewGregorianDate(dayIso) {
  const dt = parseIsoDayToUtcNoon(dayIso);
  return new Intl.DateTimeFormat('he-IL', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(dt);
}

function formatHebrewCalendarDate(dayIso) {
  const dt = parseIsoDayToUtcNoon(dayIso);
  return new Intl.DateTimeFormat('he-IL-u-ca-hebrew', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(dt);
}

let seedingPromise = null;

async function ensureSeededStories() {
  if (seedingPromise) return seedingPromise;
  seedingPromise = (async () => {
    const now = Date.now();
    const refs = SEED_STORIES.map((s) => adminDb.collection('stories').doc(s.id));
    const snaps = await adminDb.getAll(...refs);
    const batch = adminDb.batch();
    let hasWrites = false;

    SEED_STORIES.forEach((story, idx) => {
      const existing = snaps[idx];
      const { id, fairnessStats, ...rest } = story;
      if (!existing.exists) {
        batch.set(refs[idx], {
          ...rest,
          createdAt: now,
          updatedAt: now
        });
        hasWrites = true;
      } else {
        const data = existing.data() || {};
        if (
          !data.editionDay ||
          !data.harediFeed ||
          !data.arabFeed ||
          (story.worldFeed && !data.worldFeed) ||
          !data.shabbatQuestion ||
          data.commonGround !== story.commonGround
        ) {
          batch.set(
            refs[idx],
            {
              ...rest,
              updatedAt: now
            },
            { merge: true }
          );
          hasWrites = true;
        }
      }
    });

    if (hasWrites) {
      await batch.commit();
    }
  })().finally(() => {
    seedingPromise = null;
  });
  return seedingPromise;
}

const AUDIO_CHUNK_BYTES = 750 * 1024;
let audioWarmupRunning = false;

async function savePrebuiltStoryAudioToFirestore(storyId, editionDay, mp3Buffer) {
  if (!storyId || !Buffer.isBuffer(mp3Buffer) || mp3Buffer.length < 1000) return;
  const now = Date.now();
  const chunkCount = Math.ceil(mp3Buffer.length / AUDIO_CHUNK_BYTES);

  // Clean any old chunks for this storyId
  const oldMeta = await adminDb.collection('storyAudio').doc(storyId).get();
  const oldChunkCount = oldMeta.exists ? Number(oldMeta.data()?.chunkCount || 0) : 0;

  const batch = adminDb.batch();
  for (let i = 0; i < Math.max(chunkCount, oldChunkCount); i += 1) {
    const chunkRef = adminDb.collection('storyAudioChunks').doc(`${storyId}__${i}`);
    if (i < chunkCount) {
      const slice = mp3Buffer.subarray(i * AUDIO_CHUNK_BYTES, (i + 1) * AUDIO_CHUNK_BYTES);
      batch.set(chunkRef, {
        storyId,
        editionDay: editionDay || '',
        index: i,
        data: slice,
        updatedAt: now
      });
    } else {
      batch.delete(chunkRef);
    }
  }

  batch.set(adminDb.collection('storyAudio').doc(storyId), {
    storyId,
    editionDay: editionDay || '',
    totalBytes: mp3Buffer.length,
    chunkCount,
    updatedAt: now
  });

  await batch.commit();

  // Also cache immediately on local /tmp disk for sub-10ms sendFile responses
  try {
    const diskPath = getPrebuiltDiskPath(storyId);
    const tmpWrite = `${diskPath}.${process.pid}.${now}.tmp`;
    fs.writeFileSync(tmpWrite, mp3Buffer);
    fs.renameSync(tmpWrite, diskPath);
  } catch (_) {}
}

async function loadPrebuiltStoryAudioFile(storyId) {
  const diskPath = getPrebuiltDiskPath(storyId);
  if (fs.existsSync(diskPath) && fs.statSync(diskPath).size > 1000) {
    return diskPath;
  }

  const metaSnap = await adminDb.collection('storyAudio').doc(storyId).get();
  if (!metaSnap.exists) return null;
  const meta = metaSnap.data() || {};
  const chunkCount = Number(meta.chunkCount || 0);
  if (chunkCount <= 0 || chunkCount > 20) return null;

  const refs = [];
  for (let i = 0; i < chunkCount; i += 1) {
    refs.push(adminDb.collection('storyAudioChunks').doc(`${storyId}__${i}`));
  }
  const chunkSnaps = await adminDb.getAll(...refs);
  const parts = [];
  for (const cs of chunkSnaps) {
    if (!cs.exists) return null;
    const raw = cs.data()?.data;
    if (!raw) return null;
    const buf = Buffer.isBuffer(raw)
      ? raw
      : raw instanceof Uint8Array
        ? Buffer.from(raw)
        : typeof raw.toUint8Array === 'function'
          ? Buffer.from(raw.toUint8Array())
          : null;
    if (!buf) return null;
    parts.push(buf);
  }

  const fullMp3 = Buffer.concat(parts);
  if (fullMp3.length < 1000) return null;

  const tmpWrite = `${diskPath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpWrite, fullMp3);
  fs.renameSync(tmpWrite, diskPath);
  return diskPath;
}

function triggerBackgroundAudioWarmup() {
  if (audioWarmupRunning) return;
  audioWarmupRunning = true;
  (async () => {
    try {
      await ensureSeededStories();
      const cutoffDay = getCutoffDayISO(ARCHIVE_RETENTION_DAYS);
      const storiesSnap = await adminDb
        .collection('stories')
        .where('status', '==', 'published')
        .limit(80)
        .get();
      const recentDocs = storiesSnap.docs
        .map((d) => ({ id: d.id, ...(d.data() || {}) }))
        .filter((s) => !s.editionDay || s.editionDay >= cutoffDay)
        .sort((a, b) => String(b.editionDay || '').localeCompare(String(a.editionDay || '')));

      if (!recentDocs.length) return;
      const metaRefs = recentDocs.map((s) => adminDb.collection('storyAudio').doc(s.id));
      const metaSnaps = await adminDb.getAll(...metaRefs);

      for (let i = 0; i < recentDocs.length; i += 1) {
        const story = recentDocs[i];
        if (metaSnaps[i].exists && Number(metaSnaps[i].data()?.totalBytes || 0) > 1000) {
          continue;
        }
        try {
          console.log(`[TTS Pre-Warmer] Pre-generating ready MP3 audio for story ${story.id}...`);
          const mp3Buf = await synthesizeMasteredStoryMp3Buffer(story);
          await savePrebuiltStoryAudioToFirestore(story.id, story.editionDay || '', mp3Buf);
          console.log(
            `[TTS Pre-Warmer] Saved ready MP3 (${Math.round(mp3Buf.length / 1024)} KB) for ${story.id}`
          );
          await new Promise((r) => setTimeout(r, 2500));
        } catch (warmErr) {
          console.warn(`[TTS Pre-Warmer] Skipped ${story.id}:`, warmErr.message);
        }
      }
    } catch (err) {
      console.warn('[TTS Pre-Warmer] Background warmup error:', err.message);
    } finally {
      audioWarmupRunning = false;
    }
  })();
}

async function pruneOldEditions() {
  const cutoffDay = getCutoffDayISO(ARCHIVE_RETENTION_DAYS);
  const snap = await adminDb.collection('stories').limit(200).get();
  const toDelete = [];
  const prunedStoryIds = [];
  for (const docSnap of snap.docs) {
    const d = docSnap.data() || {};
    const day =
      typeof d.editionDay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d.editionDay)
        ? d.editionDay
        : d.createdAt
          ? getIsraelDayISO(new Date(d.createdAt))
          : null;
    if (day && day < cutoffDay) {
      toDelete.push(docSnap.ref);
      prunedStoryIds.push(docSnap.id);
    }
  }
  if (toDelete.length > 0) {
    const batch = adminDb.batch();
    for (const ref of toDelete) {
      batch.delete(ref);
    }
    for (const sid of prunedStoryIds) {
      batch.delete(adminDb.collection('storyAudio').doc(sid));
      for (let c = 0; c < 8; c += 1) {
        batch.delete(adminDb.collection('storyAudioChunks').doc(`${sid}__${c}`));
      }
    }
    await batch.commit();
  }
  return toDelete.length;
}

async function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'נדרשת התחברות עם חשבון Google' });
  }
  const idToken = header.slice(7).trim();
  try {
    const decoded = await adminAuth.verifyIdToken(idToken);
    req.user = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'אסימון ההתחברות אינו תקף או שפג תוקפו' });
  }
}

// GitHub OIDC JWKS cache & RS256 verification using built-in Node crypto
let cachedGithubJwks = null;
let cachedGithubJwksExpiresAt = 0;

async function getGithubJwks() {
  const now = Date.now();
  if (cachedGithubJwks && now < cachedGithubJwksExpiresAt) {
    return cachedGithubJwks;
  }
  const res = await fetch(GITHUB_OIDC_JWKS_URL, {
    headers: { Accept: 'application/json' }
  });
  if (!res.ok) {
    throw new Error(`Failed fetching GitHub OIDC JWKS (${res.status})`);
  }
  const body = await res.json();
  if (!body || !Array.isArray(body.keys)) {
    throw new Error('Invalid GitHub JWKS payload');
  }
  cachedGithubJwks = body.keys;
  cachedGithubJwksExpiresAt = now + 60 * 60 * 1000;
  return cachedGithubJwks;
}

function decodeBase64UrlJson(segment) {
  const json = Buffer.from(segment, 'base64url').toString('utf8');
  return JSON.parse(json);
}

async function verifyGithubActionsOidcToken(token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) {
    throw new Error('Invalid JWT structure');
  }
  const header = decodeBase64UrlJson(parts[0]);
  const payload = decodeBase64UrlJson(parts[1]);
  if (header.alg !== 'RS256' || !header.kid) {
    throw new Error('Unsupported JWT algorithm or missing kid');
  }

  const keys = await getGithubJwks();
  let jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) {
    cachedGithubJwks = null;
    const refreshed = await getGithubJwks();
    jwk = refreshed.find((k) => k.kid === header.kid);
  }
  if (!jwk) {
    throw new Error('Matching JWK kid not found in GitHub JWKS');
  }

  const publicKey = crypto.createPublicKey({ key: jwk, format: 'jwk' });
  const signingInput = Buffer.from(`${parts[0]}.${parts[1]}`, 'utf8');
  const signature = Buffer.from(parts[2], 'base64url');
  const signatureValid = crypto.verify('RSA-SHA256', signingInput, publicKey, signature);
  if (!signatureValid) {
    throw new Error('Invalid GitHub OIDC JWT signature');
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (payload.iss !== GITHUB_OIDC_ISSUER) {
    throw new Error('Unexpected OIDC issuer');
  }
  const audList = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!audList.includes(GITHUB_OIDC_AUDIENCE)) {
    throw new Error('Unexpected OIDC audience');
  }
  if (typeof payload.exp !== 'number' || payload.exp <= nowSec - 30) {
    throw new Error('OIDC token expired');
  }
  if (typeof payload.nbf === 'number' && payload.nbf > nowSec + 60) {
    throw new Error('OIDC token not yet valid');
  }

  const expectedRepo = String(
    process.env.GITHUB_REPOSITORY || 'nireitan-lab/marah-kfula'
  )
    .trim()
    .toLowerCase();
  if (String(payload.repository || '').toLowerCase() !== expectedRepo) {
    throw new Error(`Unauthorized GitHub repository: ${payload.repository}`);
  }
  return payload;
}

async function authorizeCronOrEditor(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    throw new Error('Missing Bearer token');
  }
  const token = header.slice(7).trim();
  const parts = token.split('.');
  if (parts.length === 3) {
    try {
      const unverifiedPayload = decodeBase64UrlJson(parts[1]);
      if (unverifiedPayload && unverifiedPayload.iss === GITHUB_OIDC_ISSUER) {
        const verified = await verifyGithubActionsOidcToken(token);
        return { actor: `github:${verified.repository}` };
      }
    } catch (oidcErr) {
      throw oidcErr;
    }
  }
  const decoded = await adminAuth.verifyIdToken(token);
  if ((decoded.email || '').toLowerCase() !== CHIEF_EDITOR_EMAIL) {
    throw new Error('Only Chief Editor or authorized GitHub Actions OIDC workflow may publish');
  }
  return { actor: `editor:${decoded.email}` };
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

function sanitizeFeedBlock(rawFeed, defaultOutlets) {
  if (!rawFeed || typeof rawFeed !== 'object') return null;
  const summary = cleanHebrewEditorialText(rawFeed.summary).slice(0, 1500);
  if (!summary) return null;
  const rawQuotes = Array.isArray(rawFeed.quotes) ? rawFeed.quotes : [];
  const quotes = rawQuotes
    .slice(0, 4)
    .map((q) => {
      const outlet = cleanHebrewEditorialText(q?.outlet).slice(0, 80);
      const headline = cleanHebrewEditorialText(q?.headline).slice(0, 240);
      let quote = cleanHebrewEditorialText(q?.quote).slice(0, 650);
      if (outlet && quote.endsWith(` ${outlet}`) && quote.length > outlet.length + 12) {
        quote = quote.slice(0, -outlet.length).trim().replace(/[-–—·]+$/, '').trim();
      }
      return {
        outlet,
        stanceTag: cleanHebrewEditorialText(q?.stanceTag).slice(0, 90),
        headline,
        quote,
        url:
          typeof q?.url === 'string' && /^https?:\/\//i.test(q.url.trim())
            ? q.url.trim().slice(0, 500)
            : ''
      };
    })
    .filter((q) => q.outlet && q.headline);

  return {
    outletsSummary: cleanHebrewEditorialText(
      rawFeed.outletsSummary ||
        quotes.map((q) => q.outlet).filter(Boolean).join(', ') ||
        defaultOutlets
    ).slice(0, 140),
    summary,
    blindspot: cleanHebrewEditorialText(rawFeed.blindspot).slice(0, 1000),
    pain: cleanHebrewEditorialText(rawFeed.pain).slice(0, 1000),
    quotes
  };
}

// Public endpoint: read published Daily Edition stories (with 30-day rolling archive & calendar metadata)
app.get('/api/stories', async (req, res) => {
  try {
    await ensureSeededStories();
    const cutoffDay = getCutoffDayISO(ARCHIVE_RETENTION_DAYS);
    const todayIso = getIsraelDayISO();

    const snap = await adminDb
      .collection('stories')
      .where('status', '==', 'published')
      .limit(150)
      .get();

    const allRecent = snap.docs
      .map((d) => {
        const data = d.data() || {};
        const editionDay =
          typeof data.editionDay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.editionDay)
            ? data.editionDay
            : data.createdAt
              ? getIsraelDayISO(new Date(data.createdAt))
              : todayIso;
        return { id: d.id, ...data, editionDay };
      })
      .filter((s) => s.editionDay >= cutoffDay);

    const byDay = new Map();
    for (const story of allRecent) {
      if (!byDay.has(story.editionDay)) {
        byDay.set(story.editionDay, []);
      }
      byDay.get(story.editionDay).push(story);
    }

    for (const [, list] of byDay.entries()) {
      list.sort((a, b) => (a.order || 99) - (b.order || 99) || (b.createdAt || 0) - (a.createdAt || 0));
    }

    const isFridayIso = (dayIso) => {
      if (!dayIso || !/^\d{4}-\d{2}-\d{2}$/.test(dayIso)) return false;
      return parseIsoDayToUtcNoon(dayIso).getUTCDay() === 5;
    };

    const sortedDays = Array.from(byDay.keys()).sort((a, b) => b.localeCompare(a));
    const availableDays = sortedDays.map((day) => {
      const list = byDay.get(day) || [];
      const isShabbat =
        list[0]?.editionType === 'shabbat' ||
        list.length > 3 ||
        (list[0]?.editionType !== 'daily' && isFridayIso(day));
      const maxCount = isShabbat ? 6 : 3;
      return {
        day,
        editionType: isShabbat ? 'shabbat' : 'daily',
        dateLabel: formatHebrewGregorianDate(day),
        hebrewDay:
          list[0]?.editionHebrewDay ||
          `${isShabbat ? 'גיליון מיוחד לשבת' : 'גיליון יומי'} · ${formatHebrewCalendarDate(day)}`,
        count: Math.min(maxCount, list.length),
        leadTitle: list[0]?.title || ''
      };
    });

    const requestedDay = String(req.query.day || '').trim();
    const requestedStoryId = String(req.query.story || '').trim();
    let selectedDay = sortedDays[0] || todayIso;

    if (/^\d{4}-\d{2}-\d{2}$/.test(requestedDay) && requestedDay >= cutoffDay) {
      selectedDay = requestedDay;
    }
    if (
      requestedStoryId &&
      !(byDay.get(selectedDay) || []).some((s) => s.id === requestedStoryId)
    ) {
      const matched = allRecent.find((s) => s.id === requestedStoryId);
      if (matched) selectedDay = matched.editionDay;
    }

    const rawDayList = byDay.get(selectedDay) || [];
    const isSelectedShabbat =
      rawDayList[0]?.editionType === 'shabbat' ||
      rawDayList.length > 3 ||
      (rawDayList[0]?.editionType !== 'daily' && isFridayIso(selectedDay));
    const dayStories = rawDayList.slice(0, isSelectedShabbat ? 6 : 3);
    const rawHebDay = dayStories[0]?.editionHebrewDay || '';
    const editionHebrewDay = isSelectedShabbat
      ? rawHebDay
        ? rawHebDay.replace(/^מהדורת שבת|^גיליון יומי/, 'גיליון מיוחד לשבת')
        : `גיליון מיוחד לשבת · ${formatHebrewCalendarDate(selectedDay)}`
      : rawHebDay || `גיליון יומי · ${formatHebrewCalendarDate(selectedDay)}`;
    const editionTitle = isSelectedShabbat
      ? `גיליון מיוחד לשבת · סיכום השבוע · ${formatHebrewGregorianDate(selectedDay)}`
      : `מהדורת סוף היום · ${formatHebrewGregorianDate(selectedDay)}`;

    res.json({
      selectedDay,
      latestDay: sortedDays[0] || todayIso,
      todayIso,
      cutoffDay,
      editionType: isSelectedShabbat ? 'shabbat' : 'daily',
      editionTitle,
      editionHebrewDay,
      generatedByModel: dayStories[0]?.generatedByModel || null,
      proofreadByModel: dayStories[0]?.proofreadByModel || null,
      availableDays,
      stories: dayStories
    });
  } catch (err) {
    console.error('Error loading stories:', err);
    res.status(500).json({ error: 'שגיאה בטעינת המהדורה היומית' });
  }
});

// Public endpoint: serve pre-generated deep-bass Hebrew narration MP3 instantly (with full Range support)
app.get('/api/stories/:storyId/audio', async (req, res) => {
  try {
    await ensureSeededStories();
    const storyId = String(req.params.storyId || '').trim();
    if (!storyId || storyId.length > 120) {
      return res.status(400).json({ error: 'מזהה כתבה לא תקין' });
    }

    // Fast path (<50ms): serve pre-generated MP3 from /tmp disk cache or Firestore storyAudio
    const prebuiltPath = await loadPrebuiltStoryAudioFile(storyId);
    if (prebuiltPath) {
      res.set('Cache-Control', 'public, max-age=86400');
      res.type('audio/mpeg');
      return res.sendFile(prebuiltPath);
    }

    // Fallback if a newly published story hasn't finished pre-warming yet: synthesize, persist to Firestore, and sendFile
    const snap = await adminDb.collection('stories').doc(storyId).get();
    if (!snap.exists) {
      return res.status(404).json({ error: 'הכתבה לא נמצאה' });
    }
    const story = { id: snap.id, ...(snap.data() || {}) };
    const mp3Buf = await synthesizeMasteredStoryMp3Buffer(story);
    await savePrebuiltStoryAudioToFirestore(storyId, story.editionDay || '', mp3Buf);
    const savedPath = getPrebuiltDiskPath(storyId);
    if (fs.existsSync(savedPath)) {
      res.set('Cache-Control', 'public, max-age=86400');
      res.type('audio/mpeg');
      return res.sendFile(savedPath);
    }
    res.set('Content-Type', 'audio/mpeg');
    res.set('Content-Length', String(mp3Buf.length));
    return res.send(mp3Buf);
  } catch (err) {
    console.error('Error serving story audio:', err);
    if (!res.headersSent) {
      res.status(502).json({ error: 'לא ניתן היה להפיק קריינות כרגע' });
    } else if (!res.writableEnded) {
      res.end();
    }
  }
});

// Authenticated endpoint: scan live Israeli news RSS feeds and persist cross-camp clusters
app.post('/api/scan-feeds', requireAuth, async (req, res) => {
  try {
    const scanResult = await scanAndClusterIsraeliFeeds();

    const existing = await adminDb.collection('liveClusters').limit(25).get();
    const batch = adminDb.batch();
    for (const doc of existing.docs) {
      batch.delete(doc.ref);
    }
    const savedClusters = [];
    scanResult.clusters.forEach((cluster, idx) => {
      const id = `cluster_${scanResult.scannedAt}_${idx + 1}`;
      const ref = adminDb.collection('liveClusters').doc(id);
      const record = {
        topicTitle: cluster.topicTitle,
        keywords: cluster.keywords,
        estimatedGap: cluster.estimatedGap,
        rightArticles: cluster.rightArticles,
        leftArticles: cluster.leftArticles,
        scannedAt: cluster.scannedAt
      };
      batch.set(ref, record);
      savedClusters.push({ id, ...record });
    });
    await batch.commit();

    res.json({
      scannedAt: scanResult.scannedAt,
      totalArticlesFetched: scanResult.totalArticlesFetched,
      feedHealth: scanResult.feedHealth,
      clusters: savedClusters
    });
  } catch (err) {
    console.error('Error scanning RSS feeds:', err);
    res.status(500).json({ error: 'שגיאה בסריקת ערוצי החדשות' });
  }
});

// Authenticated Chief Editor endpoint: publish an owner-verified EditorDraft to the public Daily Edition
app.post('/api/stories/publish', requireAuth, async (req, res) => {
  try {
    if ((req.user.email || '').toLowerCase() !== CHIEF_EDITOR_EMAIL) {
      return res.status(403).json({
        error: 'רק העורך הראשי של המיזם מורשה לפרסם לציבור הרחב (ניתן לשמור טיוטות אישיות בחדר העריכה)'
      });
    }

    const draftId = String(req.body.draftId || '').trim();
    if (!draftId) {
      return res.status(400).json({ error: 'חסר מזהה טיוטה לפרסום' });
    }

    const draftRef = adminDb.collection('editorDrafts').doc(draftId);
    const draftSnap = await draftRef.get();
    if (!draftSnap.exists) {
      return res.status(404).json({ error: 'הטיוטה לא נמצאה' });
    }
    const draft = draftSnap.data();
    if (draft.ownerId !== req.user.uid) {
      return res.status(403).json({ error: 'אין הרשאה לפרסם טיוטה של משתמש אחר' });
    }

    let rightQuotes = [];
    let leftQuotes = [];
    try {
      rightQuotes = JSON.parse(draft.rightQuotesJson || '[]');
      leftQuotes = JSON.parse(draft.leftQuotesJson || '[]');
    } catch (_) {
      rightQuotes = [];
      leftQuotes = [];
    }

    const agreedFacts = String(draft.agreedFactsText || '')
      .split('\n')
      .map((line) => line.replace(/^[•\-*\d.)\s]+/, '').trim())
      .filter(Boolean);

    const gapScore = Math.min(100, Math.max(0, Number(draft.gapScore) || 75));
    const gapLabel =
      gapScore >= 85 ? 'פער גבוה מאוד' : gapScore >= 65 ? 'פער גבוה' : 'פער בינוני';

    const now = Date.now();
    const editionDay = getIsraelDayISO(new Date(now));
    const storyId = `edition_${editionDay}_${now}`;
    const newStory = {
      status: 'published',
      order: 0,
      editionDay,
      editionHebrewDay: `גיליון יומי · ${formatHebrewCalendarDate(editionDay)}`,
      editionDate: String(draft.editionDate || formatHebrewGregorianDate(editionDay)).slice(0, 80),
      category: String(draft.category || 'אקטואליה').slice(0, 80),
      title: String(draft.title || '').slice(0, 240),
      gapScore,
      gapLabel,
      gapFactors: [
        {
          title: 'פער בבחירת העובדות בכותרת',
          score: Math.min(99, gapScore + 3),
          detail: 'השוואת הכותרות שהוצבו בראש הדיווח בין ערוצי הימין לערוצי המרכז-שמאל באשכול זה.'
        },
        {
          title: 'פער במסגור האחריות והשפה',
          score: gapScore,
          detail: 'הבדלי המינוח והייחוס הסיבתי לאירוע בין המערכות העיתונאיות השונות.'
        },
        {
          title: 'חשיפה לשטח מת',
          score: Math.max(40, gapScore - 5),
          detail: 'מידת השמטת ההקשר או הטענות המרכזיות של הצד הנגדי מתוך הפתיח החדשותי.'
        }
      ],
      agreedFacts: agreedFacts.length ? agreedFacts : ['פרטי האירוע מתעדכנים ממקורות רשמיים.'],
      disputedFacts: String(draft.disputedFacts || 'בבדיקת המערכת מול הודעות הרשויות והציטוטים.').slice(
        0,
        1200
      ),
      rightFeed: {
        outletsSummary: rightQuotes.map((q) => q.outlet).filter(Boolean).join(', ') || 'ערוצי ימין',
        summary: String(draft.rightSummary || '').slice(0, 1500),
        blindspot: String(draft.rightBlindspot || 'דגשים שקיבלו בולטות נמוכה יותר בסיקור זה.').slice(
          0,
          1000
        ),
        pain: String(draft.rightPain || 'החשש המהותי המניע את קוראי המחנה סביב סוגיה זו.').slice(
          0,
          1000
        ),
        quotes: rightQuotes
      },
      leftFeed: {
        outletsSummary:
          leftQuotes.map((q) => q.outlet).filter(Boolean).join(', ') || 'ערוצי מרכז-שמאל',
        summary: String(draft.leftSummary || '').slice(0, 1500),
        blindspot: String(
          draft.leftBlindspot || 'דגשים שקיבלו בולטות נמוכה יותר בסיקור זה.'
        ).slice(0, 1000),
        pain: String(
          draft.leftPain || 'החשש המהותי המניע את קוראי המחנה סביב סוגיה זו.'
        ).slice(0, 1000),
        quotes: leftQuotes
      },
      commonGround: String(draft.commonGround || '').slice(0, 1200),
      shabbatQuestion: String(draft.shabbatQuestion || '').slice(0, 600),
      createdAt: now,
      updatedAt: now
    };

    await adminDb.collection('stories').doc(storyId).set(newStory);
    await draftRef.delete();
    await pruneOldEditions();
    setTimeout(() => triggerBackgroundAudioWarmup(), 800);

    res.json({ id: storyId, story: { id: storyId, ...newStory } });
  } catch (err) {
    console.error('Error publishing draft:', err);
    res.status(500).json({ error: 'שגיאה בפרסום הכתבה למהדורה' });
  }
});

// Nightly & Friday Shabbat automated edition publisher (GitHub Actions OIDC JWT or Chief Editor token)
app.post('/api/cron/publish-edition', async (req, res) => {
  try {
    const authResult = await authorizeCronOrEditor(req);
    const rawStories = Array.isArray(req.body?.stories) ? req.body.stories : [];
    if (rawStories.length === 0 || rawStories.length > 6) {
      return res.status(400).json({ error: 'יש לספק בין 1 ל-6 כתבות למהדורה' });
    }

    const editionType =
      req.body?.editionType === 'shabbat' || rawStories.length > 3 ? 'shabbat' : 'daily';
    const maxStories = editionType === 'shabbat' ? 6 : 3;

    const editionDay =
      typeof req.body?.editionDay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(req.body.editionDay)
        ? req.body.editionDay
        : getIsraelDayISO();
    const editionHebrewDay = String(
      req.body?.editionHebrewDay ||
        `${editionType === 'shabbat' ? 'מהדורת שבת' : 'גיליון יומי'} · ${formatHebrewCalendarDate(editionDay)}`
    )
      .trim()
      .slice(0, 80);

    const now = Date.now();
    const existingForDay = await adminDb
      .collection('stories')
      .where('editionDay', '==', editionDay)
      .limit(15)
      .get();

    const batch = adminDb.batch();
    for (const oldDoc of existingForDay.docs) {
      batch.delete(oldDoc.ref);
      batch.delete(adminDb.collection('storyAudio').doc(oldDoc.id));
      for (let c = 0; c < 8; c += 1) {
        batch.delete(adminDb.collection('storyAudioChunks').doc(`${oldDoc.id}__${c}`));
      }
      try {
        const oldDisk = getPrebuiltDiskPath(oldDoc.id);
        if (fs.existsSync(oldDisk)) fs.unlinkSync(oldDisk);
      } catch (_) {}
    }

    const publishedIds = [];
    rawStories.slice(0, maxStories).forEach((item, idx) => {
      const gapScore = Math.min(100, Math.max(0, Number(item.gapScore) || 76));
      const gapLabel =
        cleanHebrewEditorialText(item.gapLabel).slice(0, 60) ||
        (gapScore >= 85 ? 'פער גבוה מאוד' : gapScore >= 65 ? 'פער גבוה' : 'פער בינוני');

      const agreedFacts = (Array.isArray(item.agreedFacts) ? item.agreedFacts : [])
        .map((f) => cleanHebrewEditorialText(f).slice(0, 650))
        .filter(Boolean)
        .slice(0, 5);

      const rawFactors = (Array.isArray(item.gapFactors) ? item.gapFactors : []).slice(0, 3);
      const factorSum = rawFactors.reduce((acc, f) => acc + (Number(f?.score) || 0), 0);
      const isSplitSum =
        rawFactors.length === 3 &&
        rawFactors.every((f) => (Number(f?.score) || 0) <= 45) &&
        Math.abs(factorSum - gapScore) <= 6;

      const gapFactors = rawFactors
        .map((f) => {
          let sc = Number(f?.score) || gapScore;
          if (isSplitSum) sc = Math.round(sc * 2.7);
          return {
            title: cleanHebrewEditorialText(f?.title).slice(0, 90),
            score: Math.min(99, Math.max(35, sc)),
            detail: cleanHebrewEditorialText(f?.detail).slice(0, 420)
          };
        })
        .filter((f) => f.title && f.detail);

      const rightFeed = sanitizeFeedBlock(item.rightFeed, 'ערוצי ימין');
      const leftFeed = sanitizeFeedBlock(item.leftFeed, 'ערוצי מרכז-שמאל');
      const cleanTitle = cleanHebrewEditorialText(item.title).slice(0, 240);
      if (!cleanTitle || !agreedFacts.length || !rightFeed || !leftFeed) {
        throw new Error(`Invalid story payload at index ${idx}`);
      }

      const harediFeed = sanitizeFeedBlock(item.harediFeed, 'עיתונות חרדית');
      const arabFeed = sanitizeFeedBlock(item.arabFeed, 'תקשורת ערבית-ישראלית');
      const worldFeed = sanitizeFeedBlock(item.worldFeed, 'העיתונות האירופית');

      const docId = `edition_${editionDay}_${idx + 1}`;
      const record = {
        status: 'published',
        editionType,
        order: idx + 1,
        editionDay,
        editionHebrewDay: cleanHebrewEditorialText(editionHebrewDay) || editionHebrewDay,
        editionDate: cleanHebrewEditorialText(
          item.editionDate || formatHebrewGregorianDate(editionDay)
        ).slice(0, 80),
        category: cleanHebrewEditorialText(item.category || 'אקטואליה').slice(0, 80),
        title: cleanTitle,
        gapScore,
        gapLabel,
        gapFactors: gapFactors.length
          ? gapFactors
          : [
              {
                title: 'אילו עובדות פותחות את הדיווח?',
                score: Math.min(99, gapScore + 3),
                detail: 'השוואת הכותרות והפתיחים בין ערוצי הימין לערוצי המרכז-שמאל.'
              },
              {
                title: 'מסגור האחריות והשפה',
                score: gapScore,
                detail: 'הבדלי המינוח וייחוס האחריות לאירוע בין המערכות העיתונאיות.'
              },
              {
                title: 'חשיפה לשטח מת',
                score: Math.max(40, gapScore - 5),
                detail: 'מידת הצנעת הטענות או ההקשר המרכזי של הצד השני.'
              }
            ],
        agreedFacts,
        disputedFacts: cleanHebrewEditorialText(item.disputedFacts).slice(0, 1200),
        rightFeed,
        leftFeed,
        ...(harediFeed ? { harediFeed } : {}),
        ...(arabFeed ? { arabFeed } : {}),
        ...(worldFeed ? { worldFeed } : {}),
        commonGround: cleanHebrewEditorialText(item.commonGround).slice(0, 1200),
        shabbatQuestion: cleanHebrewEditorialText(item.shabbatQuestion).slice(0, 600),
        generatedByModel: String(
          item.generatedByModel || req.body?.generatedByModel || ''
        )
          .trim()
          .slice(0, 80),
        proofreadByModel: String(
          item.proofreadByModel || req.body?.proofreadByModel || ''
        )
          .trim()
          .slice(0, 80),
        publishedBy: authResult.actor,
        createdAt: now,
        updatedAt: now
      };

      batch.set(adminDb.collection('stories').doc(docId), record);
      publishedIds.push(docId);
    });

    await batch.commit();
    const prunedCount = await pruneOldEditions();

    res.json({
      ok: true,
      editionDay,
      editionType,
      publishedIds,
      prunedCount
    });
  } catch (err) {
    console.error('Error in /api/cron/publish-edition:', err);
    const status = /Unauthorized|Missing Bearer|Invalid|expired|Unexpected|configured|Only Chief/i.test(
      err.message
    )
      ? 401
      : 400;
    res.status(status).json({ error: err.message });
  }
});

// Pre-generated MP3 audio uploader for GitHub Actions OIDC / Chief Editor
app.post('/api/cron/publish-story-audio', async (req, res) => {
  try {
    await authorizeCronOrEditor(req);
    const storyId = String(req.body?.storyId || '').trim();
    const editionDay = String(req.body?.editionDay || '').trim();
    const audioBase64 = String(req.body?.audioBase64 || '').trim();
    if (!storyId || storyId.length > 120 || !audioBase64) {
      return res.status(400).json({ error: 'חסרים פרטי מזהה כתבה או נתוני שמע' });
    }
    const mp3Buf = Buffer.from(audioBase64, 'base64');
    if (mp3Buf.length < 1000 || mp3Buf.length > 4 * 1024 * 1024) {
      return res.status(400).json({ error: 'גודל קובץ השמע אינו תקין' });
    }
    await savePrebuiltStoryAudioToFirestore(storyId, editionDay, mp3Buf);
    res.json({ ok: true, storyId, bytes: mp3Buf.length });
  } catch (err) {
    console.error('Error in /api/cron/publish-story-audio:', err);
    const status = /Unauthorized|Missing Bearer|Invalid|expired|Unexpected|configured|Only Chief/i.test(
      err.message
    )
      ? 401
      : 400;
    res.status(status).json({ error: err.message });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

app.listen(PORT, host, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  setTimeout(() => {
    triggerBackgroundAudioWarmup();
  }, 2500);
});
