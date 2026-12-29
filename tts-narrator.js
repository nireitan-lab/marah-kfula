const crypto = require('crypto');
const tls = require('tls');
const fs = require('fs');
const path = require('path');

const BASE_HOST = 'speech.platform.bing.com';
const BASE_PATH = '/consumer/speech/synthesize/readaloud/edge/v1';
const TRUSTED_CLIENT_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
const CHROMIUM_FULL_VERSION = '143.0.3650.75';
const CHROMIUM_MAJOR_VERSION = '143';
const SEC_MS_GEC_VERSION = `2-${CHROMIUM_FULL_VERSION}`;

// Exact deep male bass Hebrew voice settings matching the /about documentary video
const NARRATOR_VOICE = 'he-IL-AvriNeural';
const NARRATOR_RATE = '-12%';
const NARRATOR_PITCH = '-10Hz';
const NARRATOR_VOLUME = '+0%';

const CACHE_DIR = path.join('/tmp', 'marah-kfula-tts-v1');
try {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
} catch (_) {}

// --- Edge Read-Aloud v2 Sec-MS-GEC Token Generator (ported 1:1 from edge-tts drm.py) ---
const WIN_EPOCH = 11644473600;
const S_TO_NS = 1e9;
const U32 = 0xffffffffn;

const SHA256_INITIAL = [
  0x6a09e667n, 0xbb67ae85n, 0x3c6ef372n, 0xa54ff53an,
  0x510e527fn, 0x9b05688cn, 0x1f83d9abn, 0x5be0cd19n
];
const SHA256_STATE = [
  0xfd9fbea2n, 0x91243ce7n, 0xbe499094n, 0xcd2e1e0an,
  0x6c006f49n, 0x04bd35abn, 0xfeb0a7e4n, 0x03effbd2n
];
const SHA256_SCHEDULE = [
  0xeb24bf9en, 0x1558691fn, 0xa0c09ee2n, 0x0cfa32ban,
  0xa622ee8cn, 0xd1dd9491n, 0xc0dd25a0n, 0xf9e70ab6n,
  0xf0c31573n, 0x7058ce4en, 0x7188e606n, 0x00e5ab33n,
  0xd258b060n, 0x72766564n
];
const SHA256_ROUND_CONSTANTS = [
  0x428a2f98n, 0x71374491n, 0xb5c0fbcfn, 0xe9b5dba5n, 0x3956c25bn, 0x59f111f1n, 0x923f82a4n, 0xab1c5ed5n,
  0xd807aa98n, 0x12835b01n, 0x243185ben, 0x550c7dc3n, 0x72be5d74n, 0x80deb1fen, 0x9bdc06a7n, 0xc19bf174n,
  0xe49b69c1n, 0xefbe4786n, 0x0fc19dc6n, 0x240ca1ccn, 0x2de92c6fn, 0x4a7484aan, 0x5cb0a9dcn, 0x76f988dan,
  0x983e5152n, 0xa831c66dn, 0xb00327c8n, 0xbf597fc7n, 0xc6e00bf3n, 0xd5a79147n, 0x06ca6351n, 0x14292967n,
  0x27b70a85n, 0x2e1b2138n, 0x4d2c6dfcn, 0x53380d13n, 0x650a7354n, 0x766a0abbn, 0x81c2c92en, 0x92722c85n,
  0xa2bfe8a1n, 0xa81a664bn, 0xc24b8b70n, 0xc76c51a3n, 0xd192e819n, 0xd6990624n, 0xf40e3585n, 0x106aa070n,
  0x19a4c116n, 0x1e376c08n, 0x2748774cn, 0x34b0bcb5n, 0x391c0cb3n, 0x4ed8aa4an, 0x5b9cca4fn, 0x682e6ff3n,
  0x748f82een, 0x78a5636fn, 0x84c87814n, 0x8cc70208n, 0x90befffan, 0xa4506cebn, 0xbef9a3f7n, 0xc67178f2n
];
const SHA256_ADJUSTMENT = 0xc9dc06a7n;
const SHA256_BLOCK_CONSTANTS = [
  ...SHA256_ROUND_CONSTANTS.slice(0, 14),
  SHA256_ADJUSTMENT,
  ...SHA256_ROUND_CONSTANTS.slice(15)
];
const SHA256_SIGMA0_ADJUSTMENT = 0x059c0b80n;
const SHA256_SIGMA1_ADJUSTMENT = 0x000b92c0n;

const CS64_COEFFICIENTS = [
  [0xe82e91b1n, 0xb32700d0n],
  [0x44de24c6n, 0x88dff51dn],
  [0x3beb65bcn, 0x29514038n],
  [0xc89c5933n, 0xb328cbdfn],
  [0x8d1ec211n, 0xd405b4d5n],
  [0x314ef5d5n, 0x26e55f3cn],
  [0xe92491b1n, 0x607801c6n],
  [0xf0a5b9d5n, 0x82b2c1fbn],
  [0x06064cf3n, 0xfa51a3dan],
  [0xda79fa60n, 0x207cc464n],
  [0xbed20560n, 0x3c3c74f3n],
  [0x89f9c9f8n, 0xd2d14b61n],
  [0x35fa38c6n, 0xbb04a2c1n],
  [0xcb49e3c6n, 0xc5626167n]
];
const CS64_FACTOR = 0x82893933n;
const CS64_ADJUSTMENT0 = 0xf2f90b1an;
const CS64_ADJUSTMENT1 = 0x0b1a0000n;

let clockSkewSeconds = 0;

function rol16(val) {
  const v = val & U32;
  return ((v << 16n) | (v >> 16n)) & U32;
}

function sigma0(v) {
  return ((v >> 7n) ^ (v << 25n) ^ (v >> 18n) ^ (v << 14n) ^ (v >> 3n)) & U32;
}

function sigma1(v) {
  return ((v >> 17n) ^ (v << 15n) ^ (v >> 19n) ^ (v << 13n) ^ (v >> 10n)) & U32;
}

function rotr32(v, n) {
  const x = v & U32;
  return ((x >> n) | (x << (32n - n))) & U32;
}

function sha256Rounds(state, words, firstRound = 0) {
  let [a, b, c, d, e, f, g, h] = state;
  const constants = firstRound === 14 ? SHA256_BLOCK_CONSTANTS : SHA256_ROUND_CONSTANTS;
  for (let i = firstRound; i < 64; i += 1) {
    const s1 = rotr32(e, 6n) ^ rotr32(e, 11n) ^ rotr32(e, 25n);
    const ch = g ^ (e & (f ^ g));
    const t1 = (h + s1 + ch + constants[i] + words[i]) & U32;
    const s0 = rotr32(a, 2n) ^ rotr32(a, 13n) ^ rotr32(a, 22n);
    const maj = (a & b) | (c & (a | b));
    const t2 = (s0 + maj) & U32;
    h = g;
    g = f;
    f = e;
    e = (d + t1) & U32;
    d = c;
    c = b;
    b = a;
    a = (t1 + t2) & U32;
  }
  return [a, b, c, d, e, f, g, h];
}

function expandSha256Schedule(words, firstWord = 16) {
  for (let i = firstWord; i < 64; i += 1) {
    const s1 = sigma1(words[i - 2]);
    const s0 = sigma0(words[i - 15]);
    words.push((s1 + words[i - 7] + s0 + words[i - 16]) & U32);
  }
}

function sha256Init(prefix7) {
  const words = new Array(14).fill(0n);
  words.push(BigInt((prefix7[0] << 16) | (prefix7[1] << 8) | prefix7[2]));
  words.push(BigInt(prefix7.readUInt32BE(3)));
  for (let i = 16; i < 30; i += 1) {
    let value = SHA256_SCHEDULE[i - 16];
    if (i - 2 >= 14) {
      value += i === 16 ? sigma1(words[i - 2]) ^ SHA256_SIGMA1_ADJUSTMENT : sigma1(words[i - 2]);
    }
    if (i - 7 >= 14) {
      value += words[i - 7];
    }
    if (i - 15 >= 14) {
      value += i === 29 ? sigma0(words[i - 15]) ^ SHA256_SIGMA0_ADJUSTMENT : sigma0(words[i - 15]);
    }
    words.push(value & U32);
  }
  words.push(
    (sigma1(words[28]) +
      words[23] +
      sigma0(words[15]) +
      words[14] +
      SHA256_ADJUSTMENT -
      SHA256_ROUND_CONSTANTS[14] +
      0x100000000n) &
      U32
  );
  expandSha256Schedule(words, 31);
  const working = sha256Rounds(SHA256_STATE, words, 14);
  return SHA256_INITIAL.map((x, idx) => (x + working[idx]) & U32);
}

function customSha256Digest(dataBuf) {
  const length = 57 + dataBuf.length;
  const tail = dataBuf.subarray(7);
  const zeroPadLen = (((55 - length) % 64) + 64) % 64;
  const padded = Buffer.alloc(tail.length + 1 + zeroPadLen + 8, 0);
  tail.copy(padded, 0);
  padded[tail.length] = 0x80;
  padded.writeBigUInt64BE(BigInt(length) * 8n, padded.length - 8);

  let state = sha256Init(dataBuf.subarray(0, 7));
  for (let offset = 0; offset < padded.length; offset += 64) {
    const words = [];
    for (let j = 0; j < 16; j += 1) {
      words.push(BigInt(padded.readUInt32BE(offset + j * 4)));
    }
    expandSha256Schedule(words, 16);
    const working = sha256Rounds(state, words, 0);
    state = state.map((x, idx) => (x + working[idx]) & U32);
  }
  const out = Buffer.alloc(32);
  state.forEach((w, idx) => out.writeUInt32BE(Number(w), idx * 4));
  return out;
}

function wordsLe4Even(buf) {
  const padLen = (4 - (buf.length % 4)) % 4;
  const padded = padLen ? Buffer.concat([buf, Buffer.alloc(padLen, 0)]) : buf;
  if (!padded.length) return [];
  const words = [];
  for (let i = 0; i < padded.length; i += 4) {
    words.push(BigInt(padded.readUInt32LE(i)));
  }
  if (words.length % 2 === 1) words.push(0n);
  return words;
}

function cs64Digest(dataBuf, digestBuf) {
  const keyA = BigInt(digestBuf.readUInt32LE(0)) | 1n;
  const keyB = BigInt(digestBuf.readUInt32LE(4)) | 1n;
  const factors = [(keyA * CS64_FACTOR) & U32, (keyB * CS64_FACTOR) & U32];
  const terms = CS64_COEFFICIENTS.map(([coeff], idx) => (coeff * factors[idx % 2]) & U32);
  const offsets = CS64_COEFFICIENTS.map(([, off]) => off);

  const prefixed = Buffer.concat([Buffer.from([0x00]), dataBuf]);
  const extraWords = wordsLe4Even(prefixed);
  extraWords.forEach((word, idx) => {
    let term = word * (idx % 2 === 0 ? keyA : keyB);
    let offset = rol16(word) * (idx % 2 === 0 ? 0xef0569fbn : 0xc31713dbn);
    if (idx === 0) {
      term += CS64_ADJUSTMENT0 * factors[0];
      offset += CS64_ADJUSTMENT1;
    }
    terms.push(term & U32);
    offsets.push(offset & U32);
  });

  let swapAcc = 0n;
  let swapLast = 0n;
  let state = 0n;
  let acc = 0n;

  for (let i = 0; i < terms.length; i += 2) {
    const x = terms[i];
    const y = terms[i + 1];
    let t = rol16((offsets[i] + x) & U32);
    let q = (t * 0x76f50f34n) & U32;
    swapAcc += (rol16(q) * 0xc3efea97n + q) & U32;

    t = rol16((offsets[i + 1] + y) & U32);
    q = (t * 0x1881ce3cn) & U32;
    swapLast = (rol16(q) * 0x35bd1ec9n + q) & U32;
    swapAcc = (swapAcc + swapLast) & U32;

    state = (state * keyA + x) & U32;
    state = (rol16(state) * 0xcf98b111n) & U32;
    state = (rol16(state) * 0x87085b9fn) & U32;
    state = (rol16(state) * 0x12ceb96dn) & U32;
    state = (rol16(state) * 0x257e1d83n) & U32;
    acc += state;

    t = (state * keyB + y) & U32;
    t = (rol16(t) * 0xa27416f5n) & U32;
    t = (rol16(t) * 0xd38396ffn) & U32;
    state = (rol16((rol16(t) * 0x7c932b89n) & U32) * 0xbfa49f69n) & U32;
    acc = (acc + state) & U32;
  }

  return [(swapLast ^ state) & U32, (swapAcc ^ acc) & U32];
}

function generateSecMsGecV2(explicitUnixSeconds) {
  const unixSec =
    typeof explicitUnixSeconds === 'number'
      ? Math.floor(explicitUnixSeconds)
      : Math.floor(Date.now() / 1000 + clockSkewSeconds);
  let ticks = BigInt(unixSec) + BigInt(WIN_EPOCH);
  ticks -= ticks % 300n;
  const ticks100ns = ticks * 10000000n;
  const dataBuf = Buffer.from(`${ticks100ns.toString()}${TRUSTED_CLIENT_TOKEN}`, 'ascii');
  const digest = customSha256Digest(dataBuf);
  const [w0, w1] = cs64Digest(dataBuf, digest);
  const csBuf = Buffer.alloc(8);
  csBuf.writeUInt32LE(Number(w0), 0);
  csBuf.writeUInt32LE(Number(w1), 4);
  return `${csBuf.toString('hex').toUpperCase()}-${digest.toString('hex').toUpperCase()}`;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function edgeTimestampString() {
  const d = new Date();
  const pad2 = (n) => String(n).padStart(2, '0');
  return (
    `${DAYS[d.getUTCDay()]} ${MONTHS[d.getUTCMonth()]} ${pad2(d.getUTCDate())} ${d.getUTCFullYear()} ` +
    `${pad2(d.getUTCHours())}:${pad2(d.getUTCMinutes())}:${pad2(d.getUTCSeconds())} ` +
    'GMT+0000 (Coordinated Universal Time)'
  );
}

function escapeXml(str) {
  return String(str || '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, ' ')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function synthesizeSingleChunkMp3(textChunk, onPacket = null, timeoutMs = 8500) {
  return new Promise((resolve, reject) => {
    const connId = crypto.randomUUID().replace(/-/g, '');
    const muid = crypto.randomBytes(16).toString('hex').toUpperCase();
    const secGec = generateSecMsGecV2();
    const url =
      `wss://${BASE_HOST}${BASE_PATH}?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}` +
      `&ConnectionId=${connId}&Sec-MS-GEC=${secGec}&Sec-MS-GEC-Version=${SEC_MS_GEC_VERSION}`;

    let settled = false;
    let turnEnded = false;
    const audioParts = [];
    let timer = null;

    const ws = new WebSocket(url, {
      headers: {
        Pragma: 'no-cache',
        'Cache-Control': 'no-cache',
        Origin: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
        'User-Agent': `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${CHROMIUM_MAJOR_VERSION}.0.0.0 Safari/537.36 Edg/${CHROMIUM_MAJOR_VERSION}.0.0.0`,
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'en-US,en;q=0.9',
        Cookie: `muid=${muid};`
      }
    });
    ws.binaryType = 'arraybuffer';

    const finish = (err, result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
          ws.close();
        }
      } catch (_) {}
      if (err) reject(err);
      else resolve(result);
    };

    const resetWatchdog = () => {
      if (settled) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        finish(new Error('TTS WebSocket inactivity timeout'));
      }, timeoutMs);
    };
    resetWatchdog();

    ws.onopen = () => {
      resetWatchdog();
      const ts = edgeTimestampString();
      const configMsg =
        `X-Timestamp:${ts}\r\n` +
        'Content-Type:application/json; charset=utf-8\r\n' +
        'Path:speech.config\r\n\r\n' +
        '{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"true","wordBoundaryEnabled":"false"},"outputFormat":"audio-24khz-48kbitrate-mono-mp3"}}}}\r\n';
      ws.send(configMsg);

      const ssml =
        "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'>" +
        `<voice name='${NARRATOR_VOICE}'>` +
        `<prosody pitch='${NARRATOR_PITCH}' rate='${NARRATOR_RATE}' volume='${NARRATOR_VOLUME}'>` +
        `${escapeXml(textChunk)}` +
        '</prosody></voice></speak>';
      const reqId = crypto.randomUUID().replace(/-/g, '');
      const ssmlMsg =
        `X-RequestId:${reqId}\r\n` +
        'Content-Type:application/ssml+xml\r\n' +
        `X-Timestamp:${edgeTimestampString()}Z\r\n` +
        `Path:ssml\r\n\r\n${ssml}`;
      ws.send(ssmlMsg);
    };

    ws.onmessage = (ev) => {
      resetWatchdog();
      if (typeof ev.data === 'string') {
        if (ev.data.includes('Path:turn.end')) {
          turnEnded = true;
          if (audioParts.length > 0) {
            finish(null, Buffer.concat(audioParts));
          } else {
            finish(new Error('TTS finished without audio data'));
          }
        }
        return;
      }

      const msgBuf = Buffer.from(ev.data);
      if (msgBuf.length < 2) return;
      const headerLen = msgBuf.readUInt16BE(0);
      if (2 + headerLen > msgBuf.length) return;
      const headerStr = msgBuf.subarray(2, 2 + headerLen).toString('utf8');
      const audioData = msgBuf.subarray(2 + headerLen);
      if (headerStr.includes('Path:audio') && audioData.length > 0) {
        const copy = Buffer.from(audioData);
        audioParts.push(copy);
        if (typeof onPacket === 'function') {
          try {
            onPacket(copy);
          } catch (_) {}
        }
      }
    };

    ws.onerror = (ev) => {
      const msg = ev?.error?.message || ev?.message || 'TTS WebSocket error';
      finish(new Error(msg));
    };

    ws.onclose = (ev) => {
      if (!settled) {
        if (turnEnded && audioParts.length > 0) {
          finish(null, Buffer.concat(audioParts));
        } else {
          finish(new Error(`TTS WebSocket closed (${ev?.code || 0}) before turn.end`));
        }
      }
    };
  });
}

async function synthesizeChunkWithRetry(textChunk, retries = 3, onPacket = null) {
  let lastErr = null;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    let streamedInAttempt = false;
    try {
      return await synthesizeSingleChunkMp3(textChunk, (pkt) => {
        streamedInAttempt = true;
        if (typeof onPacket === 'function') onPacket(pkt);
      });
    } catch (err) {
      lastErr = err;
      // Only retry cleanly if no partial bytes were already flushed on this chunk
      if (streamedInAttempt || attempt >= retries) {
        break;
      }
      await new Promise((r) => setTimeout(r, 1200 * (attempt + 1)));
    }
  }
  throw lastErr;
}

function cleanTextForSpeech(text) {
  return String(text || '')
    .replace(/\.\.\.|…/g, ', ')
    .replace(/[״"']/g, '')
    .replace(/;/g, ',')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/·/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isShabbatStoryForTts(story) {
  if (!story) return false;
  if (story.editionType === 'shabbat') return true;
  if (story.editionType === 'daily') return false;
  const dayIso = String(story.editionDay || '');
  if (/^\d{4}-\d{2}-\d{2}$/.test(dayIso)) {
    const [y, m, d] = dayIso.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d, 12, 0, 0)).getUTCDay() === 5;
  }
  return /שבת/.test(String(story.editionDate || ''));
}

function buildStoryNarrationChunks(story, extraKeys = []) {
  const segments = [];

  segments.push(
    cleanTextForSpeech(
      `מראה כפולה. ${story.category || 'חדשות היום'}. ${story.title}. מדד פער המציאות בין הפידים: ${Number(story.gapScore) || 75} אחוזים.`
    )
  );

  const facts = Array.isArray(story.agreedFacts) ? story.agreedFacts.filter(Boolean) : [];
  if (facts.length) {
    const factsJoined = facts.map((f) => cleanTextForSpeech(f)).join(' ');
    const disputed = story.disputedFacts
      ? ` במחלוקת עובדתית: ${cleanTextForSpeech(story.disputedFacts)}`
      : '';
    segments.push(`סעיף א. הדיווח העובדתי המוסכם. ${factsJoined}${disputed}`);
  }

  if (story.rightFeed?.summary) {
    const r = story.rightFeed;
    segments.push(
      cleanTextForSpeech(
        `סעיף ב. אותו אירוע משני צידי המתרס. מה אבי רואה בפיד שלו מימין: ${r.summary} ` +
          (r.blindspot ? `השטח המת בפיד שלו: ${r.blindspot} ` : '') +
          (r.pain ? `ומה באמת כואב ומדאיג מתחת לכותרות: ${r.pain}` : '')
      )
    );
  }

  if (story.leftFeed?.summary) {
    const l = story.leftFeed;
    segments.push(
      cleanTextForSpeech(
        `ומנגד, מה נועה רואה בפיד שלה מהמרכז שמאל: ${l.summary} ` +
          (l.blindspot ? `השטח המת בפיד שלה: ${l.blindspot} ` : '') +
          (l.pain ? `ומה באמת כואב ומדאיג מתחת לכותרות: ${l.pain}` : '')
      )
    );
  }

  const extraMeta = {
    haredi: { field: 'harediFeed', intro: 'נקודת מבט נוספת, חני, מהזווית החרדית:' },
    arab: { field: 'arabFeed', intro: 'נקודת מבט נוספת, ראמי, מהזווית הערבית ישראלית:' },
    world: { field: 'worldFeed', intro: 'נקודת מבט נוספת, קלרה מפריז, העיתונות האירופית:' }
  };

  for (const key of extraKeys) {
    const m = extraMeta[key];
    const feed = m && story[m.field];
    if (feed && feed.summary) {
      segments.push(
        cleanTextForSpeech(
          `${m.intro} ${feed.summary} ` + (feed.pain ? `מה מדאיג מתחת לכותרות: ${feed.pain}` : '')
        )
      );
    }
  }

  if (story.commonGround || story.shabbatQuestion) {
    const isShab = isShabbatStoryForTts(story);
    const secHeading = isShab
      ? 'סעיף ג. סביב שולחן השבת.'
      : 'סעיף ג. המשך לשיחת אמת, מה רואים כשמחברים את שתי התמונות.';
    const qPrefix = isShab ? 'והשאלה לשולחן השבת:' : 'והשאלה להמשך שיחת אמת:';
    segments.push(
      cleanTextForSpeech(
        `${secHeading} ${story.commonGround || ''} ` +
          (story.shabbatQuestion ? `${qPrefix} ${story.shabbatQuestion}` : '')
      )
    );
  }

  // Pack into <= 380 UTF-8 byte sentence units (he-IL-AvriNeural synthesizes single-sentence
  // units reliably with zero SSML multi-sentence stalls!)
  const MAX_UTF8_BYTES = 380;
  const rawSentences = segments
    .join(' ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const units = [];
  for (const sent of rawSentences) {
    if (Buffer.byteLength(sent, 'utf8') <= MAX_UTF8_BYTES) {
      units.push(sent);
    } else {
      const clauses = sent
        .split(/(?<=[,:])\s+/)
        .map((c) => c.trim())
        .filter(Boolean);
      for (const cl of clauses) {
        units.push(cl);
      }
    }
  }

  const packed = [];
  let cur = '';
  for (const unit of units) {
    const candidate = cur ? `${cur} ${unit}` : unit;
    if (cur && Buffer.byteLength(candidate, 'utf8') > MAX_UTF8_BYTES) {
      packed.push(cur);
      cur = unit;
    } else {
      cur = candidate;
    }
  }
  if (cur) packed.push(cur);
  return packed;
}

const inFlightMap = new Map();

function getCachePathForChunks(chunks) {
  const fullKey = `${NARRATOR_VOICE}|${NARRATOR_RATE}|${NARRATOR_PITCH}|${chunks.join('\n')}`;
  const hash = crypto.createHash('sha256').update(fullKey, 'utf8').digest('hex').slice(0, 28);
  return { hash, cachedFile: path.join(CACHE_DIR, `story_${hash}.mp3`) };
}

async function getOrSynthesizeStoryAudioFile(story, extraKeys = []) {
  const chunks = buildStoryNarrationChunks(story, extraKeys);
  const { hash, cachedFile } = getCachePathForChunks(chunks);

  if (fs.existsSync(cachedFile) && fs.statSync(cachedFile).size > 1000) {
    return cachedFile;
  }

  if (inFlightMap.has(hash)) {
    return inFlightMap.get(hash);
  }

  const job = (async () => {
    const mp3Buffers = [];
    for (let i = 0; i < chunks.length; i += 1) {
      const buf = await synthesizeChunkWithRetry(chunks[i], 3);
      mp3Buffers.push(buf);
      if (i < chunks.length - 1) {
        await new Promise((r) => setTimeout(r, 220));
      }
    }
    const merged = Buffer.concat(mp3Buffers);
    const tmpFile = `${cachedFile}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmpFile, merged);
    fs.renameSync(tmpFile, cachedFile);
    return cachedFile;
  })().finally(() => {
    inFlightMap.delete(hash);
  });

  inFlightMap.set(hash, job);
  return job;
}

async function streamOrServeStoryAudio(story, extraKeys, req, res) {
  const chunks = buildStoryNarrationChunks(story, extraKeys);
  const { cachedFile } = getCachePathForChunks(chunks);

  if (fs.existsSync(cachedFile) && fs.statSync(cachedFile).size > 1000) {
    res.set('Cache-Control', 'public, max-age=86400');
    res.type('audio/mpeg');
    return res.sendFile(cachedFile);
  }

  // Real-time packet streaming: first MP3 bytes arrive in ~1s while full file caches on completion!
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Accel-Buffering', 'no');

  const collected = [];
  let clientClosed = false;
  req.on('close', () => {
    clientClosed = true;
  });

  for (let i = 0; i < chunks.length; i += 1) {
    const buf = await synthesizeChunkWithRetry(chunks[i], 3, (pkt) => {
      if (!clientClosed && !res.writableEnded) {
        res.write(pkt);
      }
    });
    collected.push(buf);
    if (i < chunks.length - 1) {
      await new Promise((r) => setTimeout(r, 220));
    }
  }

  if (collected.length === chunks.length) {
    try {
      const merged = Buffer.concat(collected);
      const tmpFile = `${cachedFile}.${process.pid}.${Date.now()}.tmp`;
      fs.writeFileSync(tmpFile, merged);
      fs.renameSync(tmpFile, cachedFile);
    } catch (_) {}
  }

  if (!res.writableEnded) {
    res.end();
  }
}

function getPrebuiltDiskPath(storyId) {
  const safeId = String(storyId || 'story').replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 90);
  return path.join(CACHE_DIR, `prebuilt_${safeId}.mp3`);
}

function tryApplyFfmpegWarmBassEq(rawMp3Buffer) {
  const { spawnSync } = require('child_process');
  const tmpIn = path.join(CACHE_DIR, `eq_in_${process.pid}_${Date.now()}.mp3`);
  const tmpOut = path.join(CACHE_DIR, `eq_out_${process.pid}_${Date.now()}.mp3`);
  try {
    fs.writeFileSync(tmpIn, rawMp3Buffer);
    const res = spawnSync(
      'ffmpeg',
      [
        '-y',
        '-loglevel',
        'error',
        '-i',
        tmpIn,
        '-af',
        'equalizer=f=115:width_type=o:width=1.4:g=3.1,equalizer=f=3200:width_type=o:width=1.2:g=1.2',
        '-ac',
        '1',
        '-ar',
        '24000',
        '-c:a',
        'libmp3lame',
        '-b:a',
        '32k',
        tmpOut
      ],
      { timeout: 30000 }
    );
    if (res.status === 0 && fs.existsSync(tmpOut) && fs.statSync(tmpOut).size > 1000) {
      return fs.readFileSync(tmpOut);
    }
  } catch (_) {
    // ffmpeg not installed (e.g. inside minimal Cloud Run nodejs24 image) — return clean 48kbps raw MP3
  } finally {
    try {
      if (fs.existsSync(tmpIn)) fs.unlinkSync(tmpIn);
    } catch (_) {}
    try {
      if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut);
    } catch (_) {}
  }
  return rawMp3Buffer;
}

let cachedGeminiTtsModels = null;

async function discoverGeminiTtsModels(apiKey) {
  if (cachedGeminiTtsModels) return cachedGeminiTtsModels;
  const preferred = [
    process.env.GEMINI_TTS_MODEL,
    'gemini-2.5-flash-preview-tts',
    'gemini-3.8-flash-tts',
    'gemini-2.5-pro-preview-tts'
  ].filter(Boolean);
  const discovered = [];
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`,
      { signal: AbortSignal.timeout(15000) }
    );
    if (res.ok) {
      const data = await res.json();
      for (const m of data.models || []) {
        const name = String(m.name || '').replace(/^models\//, '');
        if (
          /tts/i.test(name) &&
          !/lite|3\.1-flash-tts/i.test(name) &&
          Array.isArray(m.supportedGenerationMethods) &&
          m.supportedGenerationMethods.includes('generateContent')
        ) {
          discovered.push(name);
        }
      }
    }
  } catch (_) {}

  const merged = [];
  for (const id of [...preferred, ...discovered]) {
    if (id && !merged.includes(id)) merged.push(id);
  }
  cachedGeminiTtsModels = merged;
  console.log(`[TTS Gemini] Candidate Gemini TTS models: ${merged.join(', ')}`);
  return merged;
}

function buildFullStoryTranscript(story) {
  const paragraphs = [];
  paragraphs.push(
    cleanTextForSpeech(
      `מראה כפולה. ${story.category || 'חדשות היום'}. ${story.title}. מדד פער המציאות בין הפידים: ${Number(story.gapScore) || 75} אחוזים.`
    )
  );

  const facts = Array.isArray(story.agreedFacts) ? story.agreedFacts.filter(Boolean) : [];
  if (facts.length) {
    const factsJoined = facts.map((f) => cleanTextForSpeech(f)).join(' ');
    const disputed = story.disputedFacts
      ? ` במחלוקת עובדתית: ${cleanTextForSpeech(story.disputedFacts)}`
      : '';
    paragraphs.push(`סעיף א. הדיווח העובדתי המוסכם. ${factsJoined}${disputed}`);
  }

  if (story.rightFeed?.summary) {
    const r = story.rightFeed;
    paragraphs.push(
      cleanTextForSpeech(
        `סעיף ב. אותו אירוע משני צידי המתרס. מה אבי רואה בפיד שלו מימין: ${r.summary} ` +
          (r.blindspot ? `השטח המת בפיד שלו: ${r.blindspot} ` : '') +
          (r.pain ? `ומה באמת כואב ומדאיג מתחת לכותרות: ${r.pain}` : '')
      )
    );
  }

  if (story.leftFeed?.summary) {
    const l = story.leftFeed;
    paragraphs.push(
      cleanTextForSpeech(
        `ומנגד, מה נועה רואה בפיד שלה מהמרכז שמאל: ${l.summary} ` +
          (l.blindspot ? `השטח המת בפיד שלה: ${l.blindspot} ` : '') +
          (l.pain ? `ומה באמת כואב ומדאיג מתחת לכותרות: ${l.pain}` : '')
      )
    );
  }

  if (story.commonGround || story.shabbatQuestion) {
    const isShab = isShabbatStoryForTts(story);
    const secHeading = isShab
      ? 'סעיף ג. סביב שולחן השבת.'
      : 'סעיף ג. המשך לשיחת אמת, מה רואים כשמחברים את שתי התמונות.';
    const qPrefix = isShab ? 'והשאלה לשולחן השבת:' : 'והשאלה להמשך שיחת אמת:';
    paragraphs.push(
      cleanTextForSpeech(
        `${secHeading} ${story.commonGround || ''} ` +
          (story.shabbatQuestion ? `${qPrefix} ${story.shabbatQuestion}` : '')
      )
    );
  }

  return paragraphs.join('\n\n');
}

function convertGeminiInlineAudioToMasteredMp3(rawAudioBuf, mimeType) {
  const { spawnSync } = require('child_process');
  const isWav =
    /^audio\/(wav|x-wav|wave)/i.test(mimeType) ||
    (rawAudioBuf.length > 12 && rawAudioBuf.subarray(0, 4).toString('ascii') === 'RIFF');
  const isMp3 =
    /^audio\/(mp3|mpeg)/i.test(mimeType) ||
    (rawAudioBuf.length > 4 && rawAudioBuf.subarray(0, 3).toString('ascii') === 'ID3');

  const rateMatch = /rate=(\d+)/i.exec(mimeType || '');
  const sampleRate = rateMatch ? Number(rateMatch[1]) || 24000 : 24000;
  const ext = isWav ? 'wav' : isMp3 ? 'mp3' : 'pcm';
  const tmpIn = path.join(CACHE_DIR, `gem_tts_in_${process.pid}_${Date.now()}.${ext}`);
  const tmpOut = path.join(CACHE_DIR, `gem_tts_out_${process.pid}_${Date.now()}.mp3`);

  try {
    fs.writeFileSync(tmpIn, rawAudioBuf);
    const inputArgs =
      ext === 'pcm' ? ['-f', 's16le', '-ar', String(sampleRate), '-ac', '1', '-i', tmpIn] : ['-i', tmpIn];
    const res = spawnSync(
      'ffmpeg',
      [
        '-y',
        '-loglevel',
        'error',
        ...inputArgs,
        '-af',
        'equalizer=f=115:width_type=o:width=1.4:g=3.1,equalizer=f=3200:width_type=o:width=1.2:g=1.2',
        '-ac',
        '1',
        '-ar',
        '24000',
        '-c:a',
        'libmp3lame',
        '-b:a',
        '32k',
        tmpOut
      ],
      { timeout: 45000 }
    );
    if (res.status !== 0 || !fs.existsSync(tmpOut) || fs.statSync(tmpOut).size < 1000) {
      const stderr = res.stderr ? res.stderr.toString('utf8').slice(0, 240) : '';
      throw new Error(`ffmpeg MP3 mastering failed (${res.status}): ${stderr}`);
    }
    return fs.readFileSync(tmpOut);
  } finally {
    try {
      if (fs.existsSync(tmpIn)) fs.unlinkSync(tmpIn);
    } catch (_) {}
    try {
      if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut);
    } catch (_) {}
  }
}

async function synthesizeWithGeminiNativeTtsMp3(story, apiKey) {
  const models = await discoverGeminiTtsModels(apiKey);
  const transcript = buildFullStoryTranscript(story);
  const prompt =
    'הקרא את כתבת העיתון הבאה בעברית תקנית וברורה, בקול גברי עמוק, חם, רגוע וסמכותי של קריין חדשות תיעודי, בקצב מתון ובהטעמה טבעית עם הפסקות קצרות בין הסעיפים (הקרא אך ורק את הטקסט שלהלן ללא שום מילות פתיחה או סיום משלך):\n\n' +
    transcript;

  let lastErr = null;
  for (const modelId of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      modelId
    )}:generateContent`;

    for (let attempt = 1; attempt <= 2; attempt += 1) {
      let res;
      try {
        res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey
          },
          signal: AbortSignal.timeout(135000),
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: 'Charon'
                  }
                }
              }
            }
          })
        });
      } catch (netErr) {
        lastErr = new Error(`Gemini TTS ${modelId} network error: ${netErr.message}`);
        console.warn(`[TTS Gemini] ${lastErr.message} (attempt ${attempt}/2)`);
        if (attempt < 2) {
          await new Promise((r) => setTimeout(r, 4000));
          continue;
        }
        break;
      }

      if (!res.ok) {
        const errText = await res.text().catch(() => '');
        lastErr = new Error(`Gemini TTS ${modelId} HTTP ${res.status}: ${errText.slice(0, 220)}`);
        if ((res.status === 429 || res.status === 503) && attempt < 2) {
          const waitMs = res.status === 429 ? 22000 : 4500;
          console.warn(`[TTS Gemini] ${lastErr.message} — waiting ${waitMs}ms before retry...`);
          await new Promise((r) => setTimeout(r, waitMs));
          continue;
        }
        console.warn(`[TTS Gemini] ${lastErr.message} — trying next TTS model...`);
        break;
      }

      const payload = await res.json();
      const parts = payload?.candidates?.[0]?.content?.parts || [];
      const audioPart = parts.find((p) => p?.inlineData?.data);
      if (!audioPart) {
        lastErr = new Error(`Gemini TTS ${modelId} returned no inlineData audio`);
        console.warn(`[TTS Gemini] ${lastErr.message} (attempt ${attempt}/2)`);
        if (attempt < 2) {
          await new Promise((r) => setTimeout(r, 3000));
          continue;
        }
        break;
      }

      const rawBuf = Buffer.from(audioPart.inlineData.data, 'base64');
      const mimeType = String(audioPart.inlineData.mimeType || 'audio/L16;rate=24000');
      const mp3Buf = convertGeminiInlineAudioToMasteredMp3(rawBuf, mimeType);
      console.log(
        `[TTS Gemini] Synthesized & mastered ${story.id || 'story'} via ${modelId} (voice=Charon, ${(
          mp3Buf.length / 1024
        ).toFixed(1)} KB MP3)`
      );
      return mp3Buf;
    }
  }
  throw lastErr || new Error('All Gemini TTS models failed');
}

async function synthesizeMasteredStoryMp3Buffer(story) {
  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (geminiKey) {
    try {
      return await synthesizeWithGeminiNativeTtsMp3(story, geminiKey);
    } catch (gemErr) {
      console.warn(
        `[TTS Gemini] Falling back to Edge TTS for ${story.id || 'story'}: ${gemErr.message}`
      );
    }
  }
  const filePath = await getOrSynthesizeStoryAudioFile(story, []);
  const rawBuf = fs.readFileSync(filePath);
  return tryApplyFfmpegWarmBassEq(rawBuf);
}

module.exports = {
  CACHE_DIR,
  generateSecMsGecV2,
  buildStoryNarrationChunks,
  getPrebuiltDiskPath,
  getOrSynthesizeStoryAudioFile,
  synthesizeMasteredStoryMp3Buffer,
  streamOrServeStoryAudio
};
