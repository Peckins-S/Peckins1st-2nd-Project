const CACHE = new Map();
const MAX_CACHE_ENTRIES = 250;
const CACHE_TTL_MS = 30 * 60 * 1000;

const BLOCKED_TITLE_RE = /\b(ea\s*fc|fc\s*2[4567]|fifa\s*2[0-9]|efootball|pes\s*20|gameplay|career\s*mode|watchalong|watch\s*along|live\s*stream|prediction|preview|press\s*conference|post-?match|interview|tactical\s*analysis|fan\s*reaction|reaction|celebration|crying|says\b|to\s*stay|suffering|skills|all\s*touches|full\s*match|we\s*were|relegation\s*zone|starting\s*xi|podcast)\b/i;
const GOAL_WORD_RE = /\b(goal|goals|scores|scored|golazo|strike|header|volley|penalty|free\s*kick|curler|banger|rocket|finish|equalizer|winner)\b/i;
const OFFICIAL_CHANNEL_RE = /\b(nbc\s*sports|sky\s*sports|espn|fubo|cbs\s*sports|tnt\s*sports|dazn|premier\s*league|la\s*liga|laliga|serie\s*a|bundesliga|ligue\s*1|mls|uefa|official|football\s*club|fc)\b/i;

const TEAM_ALIASES = {
  "manchester united": ["man united", "man utd", "mufc"],
  "manchester city": ["man city", "mcfc"],
  "nottingham forest": ["nottm forest", "nott m forest", "forest"],
  "tottenham hotspur": ["tottenham", "spurs"],
  "wolverhampton wanderers": ["wolves", "wolverhampton"],
  "paris saint germain": ["psg", "paris sg"],
  "barcelona": ["barca", "fc barcelona"],
  "internazionale": ["inter", "inter milan"],
  "atletico madrid": ["atletico", "atleti"],
  "bayern munich": ["bayern", "fc bayern"],
  "newcastle united": ["newcastle"],
  "west ham united": ["west ham"],
  "brighton and hove albion": ["brighton"],
  "brighton hove albion": ["brighton"],
  "leeds united": ["leeds"],
  "leicester city": ["leicester"],
  "ipswich town": ["ipswich"],
  "sheffield united": ["sheffield utd", "sheffield"]
};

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
  const full = normalize(teamName).replace(/[^a-z0-9]+/g, " ").trim();
  const hay = normalize(haystack).replace(/[^a-z0-9]+/g, " ").trim();
  if (!full || !hay) return false;
  if (full.length >= 4 && hay.includes(full)) return true;

  // Check alias map (exact key or key contained in normalized team name)
  for (const [canon, aliases] of Object.entries(TEAM_ALIASES)) {
    if (full === canon || full.includes(canon) || aliases.some((a) => full === a)) {
      if (hay.includes(canon)) return true;
      if (aliases.some((a) => a.length >= 3 && hay.includes(a))) return true;
    }
  }

  const tokens = teamTokens(teamName);
  return tokens.some((tok) => hay.includes(tok));
}

function getScorerLastName(name) {
  const norm = normalize(name).replace(/[^a-z0-9\s]+/g, " ").trim();
  if (!norm) return "";
  const parts = norm.split(/\s+/).filter((p) => p.length >= 4);
  return parts.length ? parts[parts.length - 1] : (norm.length >= 4 ? norm : "");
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
  const lastName = getScorerLastName(ctx.scorer);
  const hasFullScorer = Boolean(scorerNorm && scorerNorm.length >= 4 && titleNorm.includes(scorerNorm));
  const hasLastName = Boolean(lastName && lastName.length >= 4 && titleNorm.includes(lastName));
  const hasOurScorer = hasFullScorer || hasLastName;

  const fullPos = hasFullScorer ? titleNorm.indexOf(scorerNorm) : -1;
  const lastPos = hasLastName ? titleNorm.indexOf(lastName) : -1;
  const scorerPos = fullPos !== -1 ? fullPos : lastPos;

  const isHighlights = /\b(highlights?|all\s*goals|extended)\b/i.test(titleNorm);
  const hasGoalWord = GOAL_WORD_RE.test(titleNorm);

  if (ctx.scorer) {
    const others = Array.isArray(ctx.otherScorerLastNames) ? ctx.otherScorerLastNames : [];
    const matchedOtherPositions = [];
    for (const oLast of others) {
      const idx = titleNorm.indexOf(oLast);
      if (idx !== -1) matchedOtherPositions.push(idx);
    }

    // Hard reject videos clearly about a different scorer in the same match
    if (matchedOtherPositions.length > 0 && !hasOurScorer) {
      return -120;
    }

    if (hasFullScorer) score += 60;
    else if (hasLastName) score += 42;

    if (hasOurScorer && hasGoalWord && scorerPos >= 0 && scorerPos < 34) {
      score += 42; // Strong solo-scorer goal clip bonus
    }

    if (hasOurScorer && ctx.opponent && matchesTeam(titleNorm, ctx.opponent)) {
      score += 28;
    }

    if (matchedOtherPositions.length > 0 && hasOurScorer) {
      const earliestOther = Math.min(...matchedOtherPositions);
      if (earliestOther < scorerPos) {
        score -= 40; // Multi-goal reel listing the other scorer FIRST (e.g. "Tielemans & Rashford Goals")
      } else {
        score -= 18; // Still a multi-goal compilation rather than a solo goal clip
      }
    }

    if (isHighlights) {
      score -= 28; // Prefer solo goal clips over full match highlights reels
    }
  } else if (isHighlights) {
    score += 18;
  }

  if (hasGoalWord) score += 20;

  const hasHome = ctx.home ? matchesTeam(titleNorm, ctx.home) : false;
  const hasAway = ctx.away ? matchesTeam(titleNorm, ctx.away) : false;
  if (hasHome && hasAway) score += 24;
  else if (hasHome || hasAway) score += 10;

  // Reject videos mentioning neither our scorer nor both teams
  if (ctx.scorer && !hasOurScorer && !(hasHome && hasAway)) {
    return -50;
  }

  if (cand.durationSec !== null && cand.durationSec > 0 && cand.durationSec <= 180) {
    score += 24;
  } else if (cand.durationSec !== null && cand.durationSec <= 600) {
    score += 8;
  }

  if (OFFICIAL_CHANNEL_RE.test(normalize(cand.channel))) {
    score += 15;
  }

  if (ctx.year && titleNorm.includes(ctx.year)) score += 8;
  else if (titleNorm.includes("2026") || titleNorm.includes("2025")) score += 4;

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
  const opponent = cleanParam(q.opponent, 60);
  const otherScorersRaw = cleanParam(q.otherScorers, 200);
  const league = cleanParam(q.league, 60);
  const year = /^\d{4}$/.test(cleanParam(q.year, 4)) ? cleanParam(q.year, 4) : "";

  if (!home && !scorer) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(400).json({ error: "Provide at least 'home' or 'scorer'." });
  }

  const ourLast = getScorerLastName(scorer);
  const otherScorerLastNames = [...new Set(
    otherScorersRaw
      .split(",")
      .map((s) => getScorerLastName(s))
      .filter((ln) => ln && ln.length >= 4 && ln !== ourLast)
  )];

  const cacheKey = normalize(`${home}|${away}|${scorer}|${opponent}|${otherScorerLastNames.join(",")}|${league}|${year}`);
  const cached = CACHE.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=1800, stale-while-revalidate=1800");
    return res.status(200).json(cached.value);
  }

  const queries = [];
  if (scorer && opponent) {
    queries.push(`${scorer} goal vs ${opponent} ${year}`.trim());
  }
  if (scorer) {
    queries.push(`${scorer} goal ${home} ${away} ${year}`.trim());
  }
  if (!scorer && (home || away)) {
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

  const ctx = { home, away, scorer, opponent, otherScorerLastNames, league, year };
  let ranked = merged
    .map((cand) => ({ cand, score: scoreCandidate(cand, ctx) }))
    .filter((x) => x.score >= 20)
    .sort((a, b) => b.score - a.score);

  // Fallback to match highlights only if fewer than 2 solo scorer candidates matched
  const scorerMatchCount = scorer
    ? ranked.filter((x) => {
        const tn = normalize(x.cand.title);
        return ourLast && tn.includes(ourLast);
      }).length
    : ranked.length;

  if (scorer && scorerMatchCount < 2 && (home || away)) {
    const hlList = await fetchYouTubeCandidates(`${home} vs ${away} ${league} highlights ${year}`.trim());
    for (const item of hlList) {
      if (seenIds.has(item.videoId)) continue;
      seenIds.add(item.videoId);
      merged.push(item);
    }
    ranked = merged
      .map((cand) => ({ cand, score: scoreCandidate(cand, ctx) }))
      .filter((x) => x.score >= 15)
      .sort((a, b) => b.score - a.score);
  }

  ranked = ranked.slice(0, 8);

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
