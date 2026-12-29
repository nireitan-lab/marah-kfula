#!/usr/bin/env node
/**
 * Synthesizes the 11-line Hebrew voiceover for the /about documentary video
 * using official Gemini Native TTS (gemini-2.5-flash-preview-tts) in a brisk,
 * lighthearted, optimistic, slightly amused male storyteller tone.
 *
 * Outputs clean 44.1kHz WAVs (+ lightweight MP3 previews for inspection) into /tmp/marah-about-vo.
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const OUT_DIR = '/tmp/marah-about-vo';
fs.mkdirSync(OUT_DIR, { recursive: true });

const LINES = [
  {
    id: 'vo_01',
    spoken: 'אבי ונועה רואים טלוויזיה, וכל אחד נחשף לעולם אחר.',
    subtitle: 'אבי ונועה רואים טלוויזיה — וכל אחד נחשף לעולם אחר.'
  },
  {
    id: 'vo_02',
    spoken: 'כל מסך מספר סיפור הפוך, והכעס הולך ונבנה.',
    subtitle: 'כל מסך מספר סיפור הפוך — והכעס הולך ונבנה.'
  },
  {
    id: 'vo_03',
    spoken: 'כשהם נפגשים ברחוב, תוך שנייה עולים כַּעַס וְבּוּז.',
    subtitle: 'כשהם נפגשים ברחוב — תוך שנייה עולים כעס ובוז.'
  },
  {
    id: 'vo_04',
    spoken: 'כל אחד בטוח שהצד השני שטוף מוח, או ממש האויב.',
    subtitle: 'כל אחד בטוח שהצד השני שטוף מוח — או ממש האויב.'
  },
  {
    id: 'vo_05',
    spoken: 'ואז הם עוצרים רגע, ופותחים בפלאפון את מַרְאָה כְּפוּלָה.',
    subtitle: 'ואז הם עוצרים רגע — ופותחים בפלאפון את ״מראה כפולה״.'
  },
  {
    id: 'vo_06',
    spoken: 'קודם כל רואים את העובדות המוסכמות, בלי פרשנות ובלי רעש.',
    subtitle: 'קודם כל — העובדות המוסכמות, בלי פרשנות ובלי רעש.'
  },
  {
    id: 'vo_07',
    spoken: 'אחרי זה רואים זה לצד זה את הפרשנות בימין ומולה בשמאל, ואת השטח המת של כל צד.',
    subtitle: 'אחרי זה — הפרשנות בימין מול השמאל, והשטח המת של כל צד.'
  },
  {
    id: 'vo_08',
    spoken: 'בלחיצה למטה פותחים עוד תְּמוּנוֹת מְצִיאוּת: של חַנִּי הַחֲרֵדִית, רָאמִי הָעֲרָבִי-יִשְׂרְאֵלִי, וּקְלָרָה מִ-פָּרִיז.',
    subtitle: 'בלחיצה למטה פותחים עוד תמונות מציאות — חני החרדית, ראמי וקלרה מפריז.'
  },
  {
    id: 'vo_09',
    spoken: 'ובסוף, שאלה ורעיונות לשיחה שעוזרים לצאת ולדבר עם סקרנות.',
    subtitle: 'ובסוף — שאלה ורעיונות לשיחה, כדי לצאת ולדבר מתוך סקרנות.'
  },
  {
    id: 'vo_10',
    spoken: 'פתאום מבינים מה הצד השני רואה, ומה באמת כואב לו.',
    subtitle: 'פתאום מבינים מה הצד השני רואה — ומה באמת כואב לו.'
  },
  {
    id: 'vo_11',
    spoken: 'ואז אפשר לשבת באותו החדר, רציניים וקשובים, כדי לברר את האמת ביחד.',
    subtitle: 'ואז יושבים באותו החדר — רציניים וקשובים, כדי לברר את האמת ביחד.'
  }
];

function saveInlineAudioAsWavAndMp3(rawBuf, mimeType, outBaseName) {
  const isWav =
    /^audio\/(wav|x-wav|wave)/i.test(mimeType) ||
    (rawBuf.length > 12 && rawBuf.subarray(0, 4).toString('ascii') === 'RIFF');
  const isMp3 =
    /^audio\/(mp3|mpeg)/i.test(mimeType) ||
    (rawBuf.length > 4 && rawBuf.subarray(0, 3).toString('ascii') === 'ID3');
  const rateMatch = /rate=(\d+)/i.exec(mimeType || '');
  const sampleRate = rateMatch ? Number(rateMatch[1]) || 24000 : 24000;
  const ext = isWav ? 'wav' : isMp3 ? 'mp3' : 'pcm';

  const tmpIn = path.join(OUT_DIR, `_raw_${outBaseName}.${ext}`);
  const wavOut = path.join(OUT_DIR, `${outBaseName}.wav`);
  const mp3Out = path.join(OUT_DIR, `${outBaseName}.mp3`);

  fs.writeFileSync(tmpIn, rawBuf);
  const inputArgs =
    ext === 'pcm' ? ['-f', 's16le', '-ar', String(sampleRate), '-ac', '1', '-i', tmpIn] : ['-i', tmpIn];

  const r1 = spawnSync(
    'ffmpeg',
    [
      '-y',
      '-loglevel',
      'error',
      ...inputArgs,
      '-af',
      'equalizer=f=130:width_type=o:width=1.4:g=2.2,equalizer=f=3400:width_type=o:width=1.2:g=1.5',
      '-ac',
      '1',
      '-ar',
      '44100',
      wavOut
    ],
    { timeout: 45000 }
  );
  if (r1.status !== 0) {
    throw new Error(`ffmpeg wav conversion failed: ${r1.stderr?.toString('utf8')}`);
  }

  const r2 = spawnSync(
    'ffmpeg',
    ['-y', '-loglevel', 'error', '-i', wavOut, '-c:a', 'libmp3lame', '-b:a', '64k', mp3Out],
    { timeout: 45000 }
  );
  if (r2.status !== 0) {
    throw new Error(`ffmpeg mp3 preview conversion failed: ${r2.stderr?.toString('utf8')}`);
  }

  try {
    fs.unlinkSync(tmpIn);
  } catch (_) {}

  return { wavOut, mp3Out };
}

async function synthesizeVoiceCandidate(apiKey, voiceName, outBaseName, linesSubset = LINES) {
  const transcript = linesSubset.map((l) => l.spoken).join('\n\n');
  const prompt =
    `Read the following ${linesSubset.length} short Hebrew lines aloud in a lively, brisk, warm, optimistic, and slightly amused Israeli male storyteller voice — with a gentle witty smile in your tone (never heavy, sad, or overly dramatic), at an upbeat energetic conversational pace, leaving a clear 1.2-second silent pause between each paragraph.\n` +
    'Strict Hebrew pronunciation notes:\n' +
    '1. Pronounce "תְּמוּנוֹת מְצִיאוּת" as "tmunot metzi-ut" (reality, with "ut" at the end — NOT "metzi-ot").\n' +
    '2. Pronounce "חַנִּי הַחֲרֵדִית" clearly in the feminine with the final "t" ("Chani ha-charedit" — NOT "ha-charedi").\n' +
    '3. Pronounce "וּקְלָרָה מִ-פָּרִיז" clearly as two words meaning "and Clara from Paris" ("u-Klara mi-Pariz" — NOT the single verb "mafriz").\n' +
    '4. Pronounce "כַּעַס וְבּוּז" clearly as "ka\'as ve-buz" with a hard "b" and an "oo" / shuruk vowel sound as in "boot" (meaning scorn/contempt — NEVER "ve-boz" with an "o" vowel, and NEVER "uvuz" with a "v" sound!).\n' +
    'Speak ONLY the Hebrew lines after the colon, with no extra intro or outro words:\n\n' +
    transcript;

  const models = ['gemini-2.5-flash-preview-tts', 'gemini-2.5-pro-preview-tts'];
  let lastErr = null;

  for (const modelId of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      modelId
    )}:generateContent`;

    for (let attempt = 1; attempt <= 3; attempt += 1) {
      console.log(`[About VO] Requesting ${modelId} voice=${voiceName} (${outBaseName}, attempt ${attempt}/3)...`);
      const res = await fetch(endpoint, {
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
                  voiceName
                }
              }
            }
          }
        })
      });

      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        lastErr = new Error(`${modelId} (${voiceName}) HTTP ${res.status}: ${errBody.slice(0, 240)}`);
        console.warn(`[About VO] ${lastErr.message}`);
        if ((res.status === 429 || res.status === 503) && attempt < 3) {
          await new Promise((r) => setTimeout(r, 24000));
          continue;
        }
        break;
      }

      const payload = await res.json();
      const parts = payload?.candidates?.[0]?.content?.parts || [];
      const audioPart = parts.find((p) => p?.inlineData?.data);
      if (!audioPart) {
        lastErr = new Error(`${modelId} (${voiceName}) returned empty inlineData`);
        console.warn(`[About VO] ${lastErr.message}`);
        if (attempt < 3) {
          await new Promise((r) => setTimeout(r, 5000));
          continue;
        }
        break;
      }

      const rawBuf = Buffer.from(audioPart.inlineData.data, 'base64');
      const mimeType = String(audioPart.inlineData.mimeType || 'audio/L16;rate=24000');
      const { wavOut, mp3Out } = saveInlineAudioAsWavAndMp3(rawBuf, mimeType, outBaseName);
      console.log(
        `[About VO] Saved ${wavOut} (${(fs.statSync(wavOut).size / 1024).toFixed(1)} KB) & ${mp3Out}`
      );
      return;
    }
  }
  throw lastErr || new Error(`Failed to synthesize ${voiceName}`);
}

async function main() {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is required');
  }

  fs.writeFileSync(path.join(OUT_DIR, 'lines.json'), JSON.stringify(LINES, null, 2), 'utf8');

  // Take 1: Focused 3-line context take (vo_02 + vo_03 + vo_04) with Puck for seamless surgical splice
  await synthesizeVoiceCandidate(apiKey, 'Puck', 'trio_vo03_puck', [LINES[1], LINES[2], LINES[3]]);

  // Respect Free-Tier RPM window cleanly before Take 2
  await new Promise((r) => setTimeout(r, 16000));

  // Take 2: Full 11-line script with Puck (backup take & complete canonical script output)
  await synthesizeVoiceCandidate(apiKey, 'Puck', 'full_puck', LINES);

  console.log('[About VO] Puck voiceover takes synthesized successfully.');
}

main().catch((err) => {
  console.error('[About VO] Fatal error:', err);
  process.exit(1);
});
