const CACHE = new Map();
const MAX_CACHE_ENTRIES = 250;
const CACHE_TTL_MS = 30 * 60 * 1000;

const BLOCKED_TITLE_RE = /\b(ea\s*fc|fc\s*2[4567]|fifa\s*2[0-9]|efootball|pes\s*20|gameplay|career\s*mode|watchalong|watch\s*along|live\s*stream|prediction|preview|press\s*conference|post-?match|interview|tactical\s*analysis|reaction)\b/i;
const GOAL_WORD_RE = /\b(goal|goals|scores|scored|golazo|strike|header|volley|penalty|free\s*kick|curler|banger|rocket|finish)\b/i;
const OFFICIAL_CHANNEL_RE = /\b(nbc\s*sports|sky\s*sports|espn|fubo|cbs\s*sports|tnt\s*sports|dazn|premier\s*league|la\s*liga|laliga|serie\s*a|bundesliga|ligue\s*1|mls|uefa|official|football\s*club|fc)\b/i;

function trimCache() {
  while (CACHE.size > MAX_CACHE_ENTRIES) {
    CACHE.delete(CACHE.keys().next().value);
  }
}

function cleanParam(value, maxLen = 60) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function decodeJsonStr(raw) {
  try {
    return JSON.parse(`"${raw}"`);
  } catch {
    return String(raw || "")
      .replace(/\\u0026/g, "&")
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, "\\");
  }
}

function parseDurationSeconds(text) {
  if (!text) return null;
  const parts = String(text).trim().split(":").map((n) => Number(n));
  if (parts.some((n) => !Number.isFinite(n))) return null;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}

function teamTokens(teamName) {
  const stop = new Set(["fc", "cf", "sc", "ac", "as", "afc", "united", "city", "club", "athletic", "real", "de", "la", "and", "hove", "albion"]);
  return normalize(teamName)
    .split(/[^a-z0-9]+/)
    .filter((tok) => tok.length >= 3 && !stop.has(tok));
}

function matchesTeam(haystack, teamName) {
  const full = normalize(teamName);
  if (full.length >= 4 && haystack.includes(full)) return true;
  const tokens = teamTokens(teamName);
  return tokens.some((tok) => haystack.includes(tok));
}

async function fetchYouTubeCandidates(query) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);
  try {
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    const resp = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9"
      },
      signal: controller.signal
    });
    if (!resp.ok) return [];
    const html = await resp.text();

    const results = [];
    const seen = new Set();
    const blockRe = /"videoRenderer":\{"videoId":"([a-zA-Z0-9_-]{11})".*?"title":\{"runs":\[\{"text":"((?:\\.|[^"\\])+)"\}\]/g;
    let m;
    while ((m = blockRe.exec(html)) !== null && results.length < 16) {
      const videoId = m[1];
      if (seen.has(videoId)) continue;
      seen.add(videoId);

      const title = decodeJsonStr(m[2]);
      const windowSlice = html.slice(m.index, m.index + 3200);
      const ownerMatch = windowSlice.match(/"ownerText":\{"runs":\[\{"text":"((?:\\.|[^"\\])+)"/);
      const channel = ownerMatch ? decodeJsonStr(ownerMatch[1]) : "";
      const lenMatch = windowSlice.match(/"lengthText":\{[^}]*"simpleText":"(\d{1,2}:\d{2}(?::\d{2})?)"/);
      const duration = lenMatch ? lenMatch[1] : "";

      results.push({
        videoId,
        title,
        channel,
        duration,
        durationSec: parseDurationSeconds(duration)
      });
    }
    return results;
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

function scoreCandidate(cand, ctx) {
  const titleNorm = normalize(cand.title);
  if (!titleNorm || BLOCKED_TITLE_RE.test(titleNorm)) return -100;

  let score = 0;

  const scorerNorm = normalize(ctx.scorer);
  const scorerParts = scorerNorm.split(/\s+/).filter((p) => p.length >= 4);
  const lastName = scorerParts.length ? scorerParts[scorerParts.length - 1] : scorerNorm;
  if (scorerNorm && ((scorerNorm.length >= 4 && titleNorm.includes(scorerNorm)) || (lastName.length >= 4 && titleNorm.includes(lastName)))) {
    score += 45;
  }

  if (GOAL_WORD_RE.test(titleNorm)) score += 20;
  if (/\bhighlights\b/i.test(titleNorm)) score += 16;

  const hasHome = ctx.home ? matchesTeam(titleNorm, ctx.home) : false;
  const hasAway = ctx.away ? matchesTeam(titleNorm, ctx.away) : false;
  if (hasHome && hasAway) score += 35;
  else if (hasHome || hasAway) score += 12;

  if (cand.durationSec !== null && cand.durationSec > 0 && cand.durationSec <= 180) {
    score += 22;
  } else if (cand.durationSec !== null && cand.durationSec <= 600) {
    score += 8;
  }

  if (OFFICIAL_CHANNEL_RE.test(normalize(cand.channel))) {
    score += 25;
  }

  if (ctx.year && titleNorm.includes(ctx.year)) score += 10;
  else if (titleNorm.includes("2026") || titleNorm.includes("2025")) score += 6;

  return score;
}

async function checkEmbeddable(videoId) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`;
    const resp = await fetch(oembedUrl, { signal: controller.signal });
    return resp.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

function toPublicClip(cand) {
  return {
    videoId: cand.videoId,
    embedUrl: `https://www.youtube-nocookie.com/embed/${cand.videoId}?autoplay=1&rel=0`,
    watchUrl: `https://www.youtube.com/watch?v=${cand.videoId}`,
    thumbnail: `https://i.ytimg.com/vi/${cand.videoId}/hqdefault.jpg`,
    title: cand.title,
    channel: cand.channel,
    duration: cand.duration
  };
}

module.exports = async function goalVideo(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.setHeader("Cache-Control", "no-store");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const q = req.query || {};
  const home = cleanParam(q.home, 60);
  const away = cleanParam(q.away, 60);
  const scorer = cleanParam(q.scorer, 60);
  const league = cleanParam(q.league, 60);
  const year = /^\d{4}$/.test(cleanParam(q.year, 4)) ? cleanParam(q.year, 4) : "";

  if (!home && !scorer) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(400).json({ error: "Provide at least 'home' or 'scorer'." });
  }

  const cacheKey = normalize(`${home}|${away}|${scorer}|${league}|${year}`);
  const cached = CACHE.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=1800, stale-while-revalidate=1800");
    return res.status(200).json(cached.value);
  }

  const queries = [];
  if (scorer) {
    queries.push(`${scorer} goal ${home} ${away} ${year}`.trim());
  }
  if (home || away) {
    queries.push(`${home} vs ${away} ${league} highlights ${year}`.trim());
  }

  const queryResults = await Promise.all(queries.map((qs) => fetchYouTubeCandidates(qs)));
  const merged = [];
  const seenIds = new Set();
  for (const list of queryResults) {
    for (const item of list) {
      if (seenIds.has(item.videoId)) continue;
      seenIds.add(item.videoId);
      merged.push(item);
    }
  }

  const ctx = { home, away, scorer, league, year };
  const ranked = merged
    .map((cand) => ({ cand, score: scoreCandidate(cand, ctx) }))
    .filter((x) => x.score >= 20)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  const checks = await Promise.allSettled(
    ranked.map((x) => checkEmbeddable(x.cand.videoId))
  );

  const verified = [];
  ranked.forEach((x, idx) => {
    if (checks[idx].status === "fulfilled" && checks[idx].value === true) {
      verified.push(toPublicClip(x.cand));
    }
  });

  const payload = {
    video: verified[0] || null,
    alternates: verified.slice(1, 3)
  };

  CACHE.set(cacheKey, { value: payload, expiresAt: Date.now() + CACHE_TTL_MS });
  trimCache();

  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=1800, stale-while-revalidate=1800");
  return res.status(200).json(payload);
};
