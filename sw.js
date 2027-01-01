/* Service Worker for エルゼン王国 星灯りの育成物語
 * - Strictly scoped to this game's directory (GitHub Pages subdirectory-safe)
 * - Uses game-specific cache prefix so sibling games on the same origin are never touched
 * - Atomic versioned core precache + hash-tracked media cache
 * - Safe update flow: waits until client signals SKIP_WAITING at a safe boundary (never interrupts gameplay)
 * - Never touches localStorage / save data
 */
'use strict';

// __PWA_MANIFEST_START__
const PWA_MANIFEST = {
  "appId": "elsen-starlight-raising",
  "cachePrefix": "elsen-starlight-cache-",
  "version": "v1-898baceda753",
  "core": {
    "./audio.css": "cbdb8bdbb4",
    "./audio.js": "b03399ed19",
    "./bgm.css": "2e228720c5",
    "./bgm.js": "e2cebf2405",
    "./cinematic.css": "ec53b124a7",
    "./desktop-game.html": "190c1d81b7",
    "./ending-story.js": "3be0b7481d",
    "./ending.css": "0f86145e95",
    "./event-story-v3.js": "d06f56b99b",
    "./favicon.ico": "4a7989fbe0",
    "./game.js": "85f8d2f69e",
    "./i18n-en-data.js": "fa3890c3b0",
    "./i18n-es-data.js": "68980afd19",
    "./i18n-ko-kr-data.js": "f5bb2f9b4d",
    "./i18n-pt-br-data.js": "c5dcd336eb",
    "./i18n-zh-tw-data.js": "bd1d6fef47",
    "./i18n.js": "086ca34f10",
    "./index.html": "eee5bb947c",
    "./manifest.webmanifest": "1fab260d49",
    "./pwa.js": "4edd4fca52",
    "./style.css": "c4fea5b5ca",
    "./title.css": "4fc171f0e6",
    "./training-ui.css": "79adec70d4",
    "./training-ui.js": "614950efc6",
    "./whole-canvas-touch.js": "afcbf9111a",
    "./whole-canvas.js": "34416d213b",
    "./world.css": "353634f919",
    "./assets/elsen_training_ui_bg_v2.webp": "faa542f306",
    "./assets/icons/apple-touch-icon.png": "fafed13b47",
    "./assets/icons/favicon-16.png": "a1b427d2c0",
    "./assets/icons/favicon-32.png": "eb67b27cd5",
    "./assets/icons/favicon.svg": "e7c33d08c7",
    "./assets/icons/icon-192.png": "484bbb9185",
    "./assets/icons/icon-512.png": "dcd29e35b7",
    "./assets/icons/icon-maskable-192.png": "4ca54f54e3",
    "./assets/icons/icon-maskable-512.png": "3899ff44ca",
    "./assets/starlight_daily_splendid.ogg": "9283091128",
    "./assets/title_screen_en.webp": "c71394694d",
    "./assets/title_screen_es.webp": "8d9ac761d6",
    "./assets/title_screen_ko_kr.webp": "af7c16996c",
    "./assets/title_screen_pt_br.webp": "b87903c5a8",
    "./assets/title_screen_zh_tw.webp": "aa85ec88f1",
    "./assets/title_screen.webp": "fb1a65e56e",
    "./assets/ui_button_v2.webp": "c6a9a813ad",
    "./assets/ui_dialogue_v2.webp": "325b51aa1c",
    "./assets/ui_nameplate_v2.webp": "8c0f1dd128"
  },
  "media": {
    "./assets/bg_academy_classroom.webp": "09292cd5f8",
    "./assets/bg_art_workshop.webp": "10bc9c7f2a",
    "./assets/bg_etiquette_hall.webp": "ac9fff547e",
    "./assets/bg_forest_path.webp": "a3b03ca09d",
    "./assets/bg_home_room.webp": "1f68893026",
    "./assets/bg_knight_training.webp": "b08a3f77f6",
    "./assets/bg_magic_classroom.webp": "49010056dc",
    "./assets/bg_market.webp": "2d07b98d89",
    "./assets/birthday_13.webp": "d36c7f3e95",
    "./assets/birthday_14.webp": "52f41ecddb",
    "./assets/birthday_15.webp": "e75d04113c",
    "./assets/birthday_16.webp": "99054013bf",
    "./assets/birthday_17.webp": "cdb0d52e84",
    "./assets/birthday_18.webp": "317eb7e836",
    "./assets/ch_lilia_12_adventure.webp": "453f5ea4da",
    "./assets/ch_lilia_12_art.webp": "4ba153935b",
    "./assets/ch_lilia_12_etiquette.webp": "d40a6a12b4",
    "./assets/ch_lilia_12_magic.webp": "b7f92eef5b",
    "./assets/ch_lilia_12_rest.webp": "0f89ba6d06",
    "./assets/ch_lilia_12_study.webp": "ad1e7a9ab3",
    "./assets/ch_lilia_12_training.webp": "2f04374b77",
    "./assets/ch_lilia_12_work.webp": "f08581b3c6",
    "./assets/ch_lilia_14_adventure.webp": "f7a95b77f4",
    "./assets/ch_lilia_14_art.webp": "ab6262e4b2",
    "./assets/ch_lilia_14_etiquette.webp": "957257afed",
    "./assets/ch_lilia_14_magic.webp": "c0cf1d7ebf",
    "./assets/ch_lilia_14_rest.webp": "03df779ed9",
    "./assets/ch_lilia_14_study.webp": "3113a90a32",
    "./assets/ch_lilia_14_training.webp": "91a126cc09",
    "./assets/ch_lilia_14_work.webp": "1b8b72d9c1",
    "./assets/ch_lilia_16_adventure.webp": "73b031ffd7",
    "./assets/ch_lilia_16_art.webp": "d8e08d7a87",
    "./assets/ch_lilia_16_etiquette.webp": "9de9005b59",
    "./assets/ch_lilia_16_magic.webp": "2dd236ff19",
    "./assets/ch_lilia_16_rest.webp": "c767fafa97",
    "./assets/ch_lilia_16_study.webp": "dfcb853a7d",
    "./assets/ch_lilia_16_training.webp": "43f2bf8f45",
    "./assets/ch_lilia_16_work.webp": "43a26bccea",
    "./assets/ending_artist.webp": "842cf19679",
    "./assets/ending_citizen.webp": "fea064948f",
    "./assets/ending_knight.webp": "c839438550",
    "./assets/ending_mage.webp": "bc3e2b8a94",
    "./assets/ending_merchant.webp": "4e68a65e34",
    "./assets/ending_scholar.webp": "0eac1ba090",
    "./assets/event_academy_praise.webp": "4ea94f73bb",
    "./assets/event_art_exhibition.webp": "fbb6a571c4",
    "./assets/event_dream_mature.webp": "014f8d43ee",
    "./assets/event_dream_middle.webp": "672c37b4e8",
    "./assets/event_dream_young.webp": "8c263c0368",
    "./assets/event_forest_gathering.webp": "318272396d",
    "./assets/event_harvest_festival.webp": "608105cc45",
    "./assets/event_knight_tournament.webp": "bb394b6523",
    "./assets/event_lake_festival.webp": "6a66d49d67",
    "./assets/event_lantern_festival.webp": "b56bbc7221",
    "./assets/event_light_magic.webp": "62a67fd0e0",
    "./assets/event_market_mistake.webp": "fb01ba1fcc",
    "./assets/event_market_pricing.webp": "3e5ba4a242",
    "./assets/event_new_friend.webp": "85c15fd32d",
    "./assets/event_new_school_year.webp": "1301283c5d",
    "./assets/event_old_records.webp": "3136acf77d",
    "./assets/event_rainy_day.webp": "a5688da23f",
    "./assets/event_training_injury.webp": "5158fe109c",
    "./assets/event_trust_100_12_13.webp": "c3bf9c9580",
    "./assets/event_trust_100_14_15.webp": "efc30b37c7",
    "./assets/event_trust_100_16_17.webp": "06434f018f",
    "./assets/event_winter_night.webp": "ebd6c8d4d9",
    "./assets/opening_01_capital.webp": "cf1fd45f27",
    "./assets/opening_02_letter.webp": "1dac77675a",
    "./assets/opening_03_first_meeting.webp": "dcc2f3494f",
    "./assets/result_mature.webp": "9c832f6250",
    "./assets/result_middle.webp": "fa2b8ed68d",
    "./assets/result_young.webp": "02bad2ca13",
    "./assets/starlight_ending_splendid.ogg": "ec9a8c5509",
    "./assets/training_character_12_13.webp": "650e81f022",
    "./assets/training_character_14_15.webp": "f50b5495e9",
    "./assets/training_character_16_17.webp": "d1e71e8be2"
  },
  "warmMedia": [
    "./assets/bg_academy_classroom.webp",
    "./assets/bg_art_workshop.webp",
    "./assets/bg_etiquette_hall.webp",
    "./assets/bg_forest_path.webp",
    "./assets/bg_home_room.webp",
    "./assets/bg_knight_training.webp",
    "./assets/bg_magic_classroom.webp",
    "./assets/bg_market.webp",
    "./assets/birthday_13.webp",
    "./assets/birthday_14.webp",
    "./assets/birthday_15.webp",
    "./assets/birthday_16.webp",
    "./assets/birthday_17.webp",
    "./assets/birthday_18.webp",
    "./assets/ch_lilia_12_adventure.webp",
    "./assets/ch_lilia_12_art.webp",
    "./assets/ch_lilia_12_etiquette.webp",
    "./assets/ch_lilia_12_magic.webp",
    "./assets/ch_lilia_12_rest.webp",
    "./assets/ch_lilia_12_study.webp",
    "./assets/ch_lilia_12_training.webp",
    "./assets/ch_lilia_12_work.webp",
    "./assets/ch_lilia_14_adventure.webp",
    "./assets/ch_lilia_14_art.webp",
    "./assets/ch_lilia_14_etiquette.webp",
    "./assets/ch_lilia_14_magic.webp",
    "./assets/ch_lilia_14_rest.webp",
    "./assets/ch_lilia_14_study.webp",
    "./assets/ch_lilia_14_training.webp",
    "./assets/ch_lilia_14_work.webp",
    "./assets/ch_lilia_16_adventure.webp",
    "./assets/ch_lilia_16_art.webp",
    "./assets/ch_lilia_16_etiquette.webp",
    "./assets/ch_lilia_16_magic.webp",
    "./assets/ch_lilia_16_rest.webp",
    "./assets/ch_lilia_16_study.webp",
    "./assets/ch_lilia_16_training.webp",
    "./assets/ch_lilia_16_work.webp",
    "./assets/ending_artist.webp",
    "./assets/ending_citizen.webp",
    "./assets/ending_knight.webp",
    "./assets/ending_mage.webp",
    "./assets/ending_merchant.webp",
    "./assets/ending_scholar.webp",
    "./assets/event_academy_praise.webp",
    "./assets/event_art_exhibition.webp",
    "./assets/event_dream_mature.webp",
    "./assets/event_dream_middle.webp",
    "./assets/event_dream_young.webp",
    "./assets/event_forest_gathering.webp",
    "./assets/event_harvest_festival.webp",
    "./assets/event_knight_tournament.webp",
    "./assets/event_lake_festival.webp",
    "./assets/event_lantern_festival.webp",
    "./assets/event_light_magic.webp",
    "./assets/event_market_mistake.webp",
    "./assets/event_market_pricing.webp",
    "./assets/event_new_friend.webp",
    "./assets/event_new_school_year.webp",
    "./assets/event_old_records.webp",
    "./assets/event_rainy_day.webp",
    "./assets/event_training_injury.webp",
    "./assets/event_trust_100_12_13.webp",
    "./assets/event_trust_100_14_15.webp",
    "./assets/event_trust_100_16_17.webp",
    "./assets/event_winter_night.webp",
    "./assets/opening_01_capital.webp",
    "./assets/opening_02_letter.webp",
    "./assets/opening_03_first_meeting.webp",
    "./assets/result_mature.webp",
    "./assets/result_middle.webp",
    "./assets/result_young.webp",
    "./assets/starlight_ending_splendid.ogg",
    "./assets/training_character_12_13.webp",
    "./assets/training_character_14_15.webp",
    "./assets/training_character_16_17.webp"
  ]
};
// __PWA_MANIFEST_END__

const SCOPE_URL = new URL('./', self.location.href);
const CACHE_PREFIX = PWA_MANIFEST.cachePrefix || 'elsen-starlight-cache-';
const CORE_CACHE_NAME = `${CACHE_PREFIX}core-${PWA_MANIFEST.version}`;
const MEDIA_CACHE_NAME = `${CACHE_PREFIX}media-v1`;
const MEDIA_INDEX_URL = new URL('./__elsen_media_index__.json', SCOPE_URL).href;

let mediaIndexPromise = null;
let warmInFlight = false;

function toCanonicalRelKey(requestUrl) {
  let url;
  try {
    url = new URL(requestUrl, SCOPE_URL);
  } catch {
    return null;
  }
  if (url.origin !== SCOPE_URL.origin) return null;
  if (!url.pathname.startsWith(SCOPE_URL.pathname)) return null;
  const subPath = url.pathname.slice(SCOPE_URL.pathname.length);
  if (!subPath || subPath === '/' || subPath.endsWith('/')) {
    return './index.html';
  }
  return './' + subPath.replace(/^\/+/, '');
}

function toCanonicalHref(relKey) {
  return new URL(relKey, SCOPE_URL).href;
}

function toVersionedFetchUrl(relKey, hash) {
  const url = new URL(relKey, SCOPE_URL);
  if (hash) url.searchParams.set('pwa_rev', hash);
  return url.href;
}

async function readMediaIndex(mediaCache) {
  try {
    const res = await mediaCache.match(MEDIA_INDEX_URL);
    if (!res) return {};
    const parsed = await res.json();
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

async function writeMediaIndex(mediaCache, indexObj) {
  try {
    const res = new Response(JSON.stringify(indexObj), {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
    await mediaCache.put(MEDIA_INDEX_URL, res);
  } catch {
    // Quota or storage write failure must not break playback
  }
}

async function getMediaIndex() {
  if (!mediaIndexPromise) {
    mediaIndexPromise = caches.open(MEDIA_CACHE_NAME).then((cache) => readMediaIndex(cache));
  }
  return mediaIndexPromise;
}

async function buildRangeResponse(fullResponse, rangeHeader) {
  try {
    const match = /^bytes=(\d*)-(\d*)$/i.exec((rangeHeader || '').trim());
    if (!match) return fullResponse;
    const buf = await fullResponse.arrayBuffer();
    const total = buf.byteLength;
    let start = match[1] === '' ? 0 : Number(match[1]);
    let end = match[2] === '' ? total - 1 : Number(match[2]);
    if (match[1] === '' && match[2] !== '') {
      // Suffix byte range: bytes=-500
      const suffix = Number(match[2]);
      start = Math.max(0, total - suffix);
      end = total - 1;
    }
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= total) {
      return new Response(null, {
        status: 416,
        headers: { 'Content-Range': `bytes */${total}` },
      });
    }
    end = Math.min(end, total - 1);
    const sliced = buf.slice(start, end + 1);
    const headers = new Headers(fullResponse.headers);
    headers.set('Content-Range', `bytes ${start}-${end}/${total}`);
    headers.set('Content-Length', String(sliced.byteLength));
    headers.set('Accept-Ranges', 'bytes');
    return new Response(sliced, {
      status: 206,
      statusText: 'Partial Content',
      headers,
    });
  } catch {
    return fullResponse;
  }
}

async function respondWithOptionalRange(cachedResponse, request) {
  const rangeHeader = request.headers && request.headers.get('range');
  if (rangeHeader && cachedResponse.status === 200) {
    return buildRangeResponse(cachedResponse.clone(), rangeHeader);
  }
  return cachedResponse;
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const coreEntries = Object.entries(PWA_MANIFEST.core || {});
    const coreCache = await caches.open(CORE_CACHE_NAME);

    // Fetch and verify all core assets atomically before install completes.
    // If any required core file fails, throw so the previous SW stays active.
    const concurrency = 6;
    let cursor = 0;

    async function worker() {
      while (cursor < coreEntries.length) {
        const idx = cursor++;
        const [relKey, hash] = coreEntries[idx];
        const canonicalHref = toCanonicalHref(relKey);
        const fetchUrl = toVersionedFetchUrl(relKey, hash);
        const res = await fetch(new Request(fetchUrl, { cache: 'no-cache' }));
        if (!res || !res.ok || res.status !== 200) {
          throw new Error(`Core precache failed for ${relKey} (status ${res ? res.status : 'network'})`);
        }
        await coreCache.put(canonicalHref, res.clone());
      }
    }

    const workers = [];
    for (let i = 0; i < Math.min(concurrency, coreEntries.length); i++) {
      workers.push(worker());
    }
    await Promise.all(workers);
    // Intentionally do NOT call self.skipWaiting() unconditionally here:
    // returning users will apply the update safely on the Title screen via SKIP_WAITING.
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const allCacheNames = await caches.keys();
    // Delete ONLY obsolete caches belonging to this game; never touch sibling games' caches
    const obsolete = allCacheNames.filter(
      (name) =>
        name.startsWith(CACHE_PREFIX) &&
        name !== CORE_CACHE_NAME &&
        name !== MEDIA_CACHE_NAME
    );
    await Promise.all(obsolete.map((name) => caches.delete(name)));

    // Prune stale or removed entries inside this game's media cache based on content hash
    try {
      const mediaCache = await caches.open(MEDIA_CACHE_NAME);
      const storedIndex = await readMediaIndex(mediaCache);
      const currentMedia = PWA_MANIFEST.media || {};
      const nextIndex = {};
      const cachedRequests = await mediaCache.keys();

      for (const req of cachedRequests) {
        if (req.url === MEDIA_INDEX_URL) continue;
        const relKey = toCanonicalRelKey(req.url);
        const expectedHash = relKey ? currentMedia[relKey] : null;
        const storedHash = relKey ? storedIndex[relKey] : null;
        if (!expectedHash || (storedHash && storedHash !== expectedHash)) {
          await mediaCache.delete(req);
        } else {
          nextIndex[relKey] = expectedHash;
        }
      }
      await writeMediaIndex(mediaCache, nextIndex);
      mediaIndexPromise = Promise.resolve(nextIndex);
    } catch {
      // Never block activation if media cleanup encounters storage constraints
    }

    await self.clients.claim();
  })());
});

async function handleCoreRequest(request, relKey) {
  const canonicalHref = toCanonicalHref(relKey);
  const coreCache = await caches.open(CORE_CACHE_NAME);
  const cached = await coreCache.match(canonicalHref);
  if (cached) {
    return respondWithOptionalRange(cached, request);
  }

  try {
    const hash = PWA_MANIFEST.core[relKey];
    const networkRes = await fetch(new Request(toVersionedFetchUrl(relKey, hash), { cache: 'no-cache' }));
    if (networkRes && networkRes.ok && networkRes.status === 200) {
      await coreCache.put(canonicalHref, networkRes.clone());
      return respondWithOptionalRange(networkRes, request);
    }
    return networkRes;
  } catch {
    if (request.mode === 'navigate') {
      const fallback = await coreCache.match(toCanonicalHref('./index.html'));
      if (fallback) return fallback;
    }
    return new Response('Offline', { status: 503, statusText: 'Offline' });
  }
}

async function handleMediaRequest(request, relKey) {
  const canonicalHref = toCanonicalHref(relKey);
  const expectedHash = PWA_MANIFEST.media[relKey];
  const mediaCache = await caches.open(MEDIA_CACHE_NAME);
  const index = await getMediaIndex();

  const cached = await mediaCache.match(canonicalHref);
  if (cached && (!index[relKey] || index[relKey] === expectedHash)) {
    return respondWithOptionalRange(cached, request);
  }

  try {
    const fetchUrl = toVersionedFetchUrl(relKey, expectedHash);
    const networkRes = await fetch(new Request(fetchUrl, { cache: 'no-cache' }));
    if (networkRes && networkRes.ok && networkRes.status === 200) {
      try {
        await mediaCache.put(canonicalHref, networkRes.clone());
        index[relKey] = expectedHash;
        await writeMediaIndex(mediaCache, index);
      } catch {
        // Storage quota reached — still return the network response cleanly
      }
      return respondWithOptionalRange(networkRes, request);
    }
    if (cached) return respondWithOptionalRange(cached, request);
    return networkRes;
  } catch {
    if (cached) return respondWithOptionalRange(cached, request);
    return new Response('Offline media unavailable', { status: 503, statusText: 'Offline' });
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (!request || request.method !== 'GET') return;

  const relKey = toCanonicalRelKey(request.url);
  if (!relKey) return;

  // Never intercept sw.js itself so browser SW update checks always hit the network cleanly
  if (relKey === './sw.js') return;

  // Version check endpoint: always prefer network so updates are never blocked by stale cache
  if (relKey === './pwa-version.json') {
    event.respondWith((async () => {
      try {
        return await fetch(new Request(request.url, { cache: 'no-store' }));
      } catch {
        return new Response(JSON.stringify(PWA_MANIFEST), {
          status: 200,
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
        });
      }
    })());
    return;
  }

  if (Object.prototype.hasOwnProperty.call(PWA_MANIFEST.core || {}, relKey)) {
    event.respondWith(handleCoreRequest(request, relKey));
    return;
  }

  if (Object.prototype.hasOwnProperty.call(PWA_MANIFEST.media || {}, relKey)) {
    event.respondWith(handleMediaRequest(request, relKey));
    return;
  }

  // Fallback for any other in-scope GET request (network first, then offline fallback for navigations)
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        return await fetch(request);
      } catch {
        const coreCache = await caches.open(CORE_CACHE_NAME);
        const fallback = await coreCache.match(toCanonicalHref('./index.html'));
        return fallback || new Response('Offline', { status: 503, statusText: 'Offline' });
      }
    })());
  }
});

async function broadcast(message) {
  try {
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: false });
    for (const client of clients) {
      client.postMessage(message);
    }
  } catch {
    // Ignore broadcast failures
  }
}

async function hasStorageHeadroom(minFreeBytes) {
  try {
    if (!self.navigator || !self.navigator.storage || typeof self.navigator.storage.estimate !== 'function') {
      return true;
    }
    const { quota, usage } = await self.navigator.storage.estimate();
    if (!quota || typeof usage !== 'number') return true;
    return quota - usage >= minFreeBytes;
  } catch {
    return true;
  }
}

async function warmOfflineMedia(includeHeavy) {
  if (warmInFlight) return;
  warmInFlight = true;
  try {
    const warmList = Array.isArray(PWA_MANIFEST.warmMedia) ? PWA_MANIFEST.warmMedia.slice() : [];
    const targets = includeHeavy
      ? Object.keys(PWA_MANIFEST.media || {})
      : warmList;

    const mediaCache = await caches.open(MEDIA_CACHE_NAME);
    const index = await getMediaIndex();
    let cachedCount = 0;
    let skippedQuota = false;

    for (const relKey of targets) {
      const canonicalHref = toCanonicalHref(relKey);
      const expectedHash = PWA_MANIFEST.media[relKey];
      const existing = await mediaCache.match(canonicalHref);
      if (existing && index[relKey] === expectedHash) {
        cachedCount++;
        continue;
      }

      // Leave generous storage headroom (80MB) so we never destabilize mobile browsers
      const okSpace = await hasStorageHeadroom(80 * 1024 * 1024);
      if (!okSpace) {
        skippedQuota = true;
        break;
      }

      try {
        const res = await fetch(new Request(toVersionedFetchUrl(relKey, expectedHash), { cache: 'no-cache' }));
        if (res && res.ok && res.status === 200) {
          await mediaCache.put(canonicalHref, res.clone());
          index[relKey] = expectedHash;
          cachedCount++;
        }
      } catch {
        // Offline or transient failure: stop warming quietly without errors
        break;
      }
    }

    await writeMediaIndex(mediaCache, index);
    await broadcast({
      type: 'WARM_PROGRESS',
      version: PWA_MANIFEST.version,
      cached: cachedCount,
      total: targets.length,
      done: cachedCount >= targets.length,
      skippedQuota,
    });
  } finally {
    warmInFlight = false;
  }
}

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (data.type === 'GET_VERSION') {
    const reply = {
      type: 'VERSION_INFO',
      version: PWA_MANIFEST.version,
      appId: PWA_MANIFEST.appId,
      cachePrefix: PWA_MANIFEST.cachePrefix,
    };
    if (event.ports && event.ports[0]) {
      event.ports[0].postMessage(reply);
    } else if (event.source && typeof event.source.postMessage === 'function') {
      event.source.postMessage(reply);
    }
  } else if (data.type === 'WARM_OFFLINE_CACHE') {
    event.waitUntil(warmOfflineMedia(Boolean(data.includeHeavy)));
  }
});
