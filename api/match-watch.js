const CACHE = new Map();
const MAX_CACHE_ENTRIES = 200;
const LIVE_CACHE_TTL_MS = 5 * 60 * 1000;
const POST_CACHE_TTL_MS = 30 * 60 * 1000;

const BROWSER_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const GAMING_OR_SPAM_RE = /\b(ea\s*fc|fc\s*2[4567]|fifa\s*2[0-9]|efootball|pes\s*20|gameplay|career\s*mode|dream\s*league|free\s*live\s*stream|hd\s*stream\s*free|full\s*match\s*free|pirate|crackstreams|totalsportek|hesgoal|rojadirecta|vipbox|buffstreams)\b/i;
const HIGHLIGHTS_EXCLUDE_RE = /\b(watchalong|watch\s*along|live\s*stream|press\s*conference|interview|podcast|starting\s*xi|prediction|fan\s*reaction|reaction|tactical\s*analysis)\b/i;
const HIGHLIGHTS_WORD_RE = /\b(highlights?|extended|all\s*goals|match\s*highlights|goals\s*&\s*highlights|full\s*highlights)\b/i;
const WATCHALONG_WORD_RE = /\b(watchalong|watch\s*along|live|preview|build\s*up|buildup|matchday|reaction|review|tactical|fan\s*cam|post-?match|pre-?match|show)\b/i;
const OFFICIAL_CHANNEL_RE = /\b(nbc\s*sports|sky\s*sports|espn|fubo|cbs\s*sports|tnt\s*sports|dazn|premier\s*league|la\s*liga|laliga|serie\s*a|bundesliga|ligue\s*1|mls|uefa|fox\s*sports|official|football\s*club|fc)\b/i;
const TRUSTED_CREATOR_RE = /\b(talksport|the\s*overlap|overlap|sky\s*sports|cbs\s*sports|espn\s*fc|nbc\s*sports|the\s*united\s*stand|aftv|expressions|mark\s*goldbridge|rory\s*jennings|the\s*club|stretford\s*paddock|tifo|the\s*athletic|bbc\s*sport|itv\s*sport|tnt\s*sports|dazn|optus\s*sport)\b/i;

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

const BROADCASTER_CATALOG = [
  {
    key: "peacock",
    match: /\bpeacock\b/i,
    name: "Peacock",
    url: "https://www.peacocktv.com/sports/premier-league",
    note: "US · Official Live Stream",
    color: "#f59e0b"
  },
  {
    key: "nbc",
    match: /\b(nbc|usa\s*network|usa\s*net|cnbc)\b/i,
    name: "NBC Sports",
    url: "https://www.nbcsports.com/soccer",
    note: "US · Official Broadcast",
    color: "#38bdf8"
  },
  {
    key: "paramount",
    match: /\b(paramount\+?|cbs\s*sports|cbs|golazo)\b/i,
    name: "Paramount+",
    url: "https://www.paramountplus.com/shows/uefa-champions-league/",
    urlByLeague: {
      "ita.1": "https://www.paramountplus.com/shows/serie-a/"
    },
    note: "US · Official Live Stream",
    color: "#3b82f6"
  },
  {
    key: "espn",
    match: /\b(espn\+?|espn\s*deportes|abc)\b/i,
    name: "ESPN+",
    url: "https://www.espn.com/watch/catalog/soccer",
    note: "US · Official Live Stream",
    color: "#ef4444"
  },
  {
    key: "mls-season-pass",
    match: /\b(apple\s*tv|mls\s*season\s*pass|mls)\b/i,
    name: "MLS Season Pass",
    url: "https://tv.apple.com/channel/tvs.sbd.7000",
    note: "Global · Apple TV",
    color: "#e5e7eb"
  },
  {
    key: "bein",
    match: /\bbein\b/i,
    name: "beIN SPORTS",
    url: "https://www.beinsports.com/en-us",
    note: "Official Live Stream",
    color: "#a855f7"
  },
  {
    key: "dazn",
    match: /\bdazn\b/i,
    name: "DAZN",
    url: "https://www.dazn.com/",
    note: "Official Sports Stream",
    color: "#facc15"
  },
  {
    key: "sky",
    match: /\bsky\s*sports|\bsky\b/i,
    name: "Sky Sports",
    url: "https://www.skysports.com/watch",
    note: "UK · Official Broadcast",
    color: "#38bdf8"
  },
  {
    key: "tnt",
    match: /\btnt\s*sports|\btnt\b/i,
    name: "TNT Sports",
    url: "https://www.tntsports.co.uk/football/",
    note: "UK · Official Broadcast",
    color: "#c084fc"
  },
  {
    key: "prime",
    match: /\b(prime\s*video|amazon\s*prime|amazon)\b/i,
    name: "Prime Video",
    url: "https://www.amazon.com/gp/video/sports",
    note: "Official Stream",
    color: "#22d3ee"
  },
  {
    key: "fox",
    match: /\b(fox\s*sports|fox|fs1|fs2)\b/i,
    name: "FOX Sports",
    url: "https://www.foxsports.com/live",
    note: "US · Official Broadcast",
    color: "#60a5fa"
  },
  {
    key: "telemundo",
    match: /\b(telemundo|universo)\b/i,
    name: "Telemundo Deportes",
    url: "https://www.telemundodeportes.com/",
    note: "ES · Official Broadcast",
    color: "#34d399"
  },
  {
    key: "vix",
    match: /\b(tudn|univision|vix)\b/i,
    name: "ViX / TUDN",
    url: "https://vix.com/es-es/deportes",
    note: "Official Stream",
    color: "#fb923c"
  },
  {
    key: "fubo",
    match: /\bfubo\b/i,
    name: "Fubo",
    url: "https://www.fubo.tv/welcome/leagues/soccer",
    note: "US · Live TV Stream",
    color: "#fb7185"
  },
  {
    key: "goltv",
    match: /\bgol\s*tv|\bgoltv\b/i,
    name: "GolTV",
    url: "https://www.goltv.tv/",
    note: "Official Broadcast",
    color: "#34d399"
  },
  {
    key: "fifa-plus",
    match: /\bfifa\+|\bfifa\s*plus\b/i,
    name: "FIFA+",
    url: "https://www.plus.fifa.com/",
    note: "Free Official Stream",
    color: "#34d399"
  }
];

const LEAGUE_DEFAULT_BROADCASTERS = {
  "eng.1": ["peacock", "nbc", "sky"],
  "esp.1": ["espn", "dazn"],
  "ger.1": ["espn", "sky"],
  "ita.1": ["paramount", "dazn"],
  "fra.1": ["bein", "dazn"],
  "uefa.champions": ["paramount", "tnt", "dazn"],
  "uefa.europa": ["paramount", "tnt", "dazn"],
  "uefa.europa.conf": ["paramount", "tnt", "dazn"],
  "usa.1": ["mls-season-pass", "fox"],
  "ned.1": ["espn", "goltv"],
  "por.1": ["espn", "goltv"],
  "mex.1": ["vix", "telemundo"],
  "fifa.world": ["fox", "telemundo", "fifa-plus"]
};

function trimCache() {
  while (CACHE.size > MAX_CACHE_ENTRIES) {
    CACHE.delete(CACHE.keys().next().value);
  }
}

function cleanParam(value, maxLen = 120) {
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

  for (const [canon, aliases] of Object.entries(TEAM_ALIASES)) {
    if (full === canon || full.includes(canon) || aliases.some((a) => full === a)) {
      if (hay.includes(canon)) return true;
      if (aliases.some((a) => a.length >= 3 && hay.includes(a))) return true;
    }
  }

  const tokens = teamTokens(teamName);
  return tokens.some((tok) => hay.includes(tok));
}

function inferLeagueKey(leagueId, leagueName) {
  const id = normalize(leagueId);
  if (id && LEAGUE_DEFAULT_BROADCASTERS[id]) return id;
  const name = normalize(leagueName);
  if (name.includes("premier league")) return "eng.1";
  if (name.includes("la liga") || name.includes("laliga")) return "esp.1";
  if (name.includes("bundesliga")) return "ger.1";
  if (name.includes("serie a")) return "ita.1";
  if (name.includes("ligue 1")) return "fra.1";
  if (name.includes("champions league")) return "uefa.champions";
  if (name.includes("europa league")) return "uefa.europa";
  if (name.includes("conference league")) return "uefa.europa.conf";
  if (name.includes("mls") || name.includes("major league soccer")) return "usa.1";
  if (name.includes("eredivisie")) return "ned.1";
  if (name.includes("primeira liga")) return "por.1";
  if (name.includes("liga mx")) return "mex.1";
  if (name.includes("world cup")) return "fifa.world";
  return "";
}

function makeBroadcasterItem(entry, leagueKey, detected) {
  const url = (entry.urlByLeague && leagueKey && entry.urlByLeague[leagueKey]) || entry.url;
  return {
    key: entry.key,
    name: entry.name,
    url,
    note: entry.note,
    color: entry.color,
    detected: Boolean(detected)
  };
}

function resolveOfficialBroadcasters(rawBroadcasts, leagueId, leagueName) {
  const leagueKey = inferLeagueKey(leagueId, leagueName);
  const byKey = new Map(BROADCASTER_CATALOG.map((item) => [item.key, item]));
  const result = [];
  const seen = new Set();

  const names = String(rawBroadcasts || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  for (const name of names) {
    for (const entry of BROADCASTER_CATALOG) {
      if (entry.match.test(name)) {
        if (!seen.has(entry.name)) {
          seen.add(entry.name);
          result.push(makeBroadcasterItem(entry, leagueKey, true));
        }
        break;
      }
    }
  }

  const hasDetected = result.length > 0;
  if (result.length < 2) {
    const fallbackKeys = LEAGUE_DEFAULT_BROADCASTERS[leagueKey] || ["espn", "peacock", "paramount"];
    for (const key of fallbackKeys) {
      const entry = byKey.get(key);
      if (entry && !seen.has(entry.name)) {
        seen.add(entry.name);
        result.push(makeBroadcasterItem(entry, leagueKey, false));
      }
    }
  }

  return {
    broadcasters: result.slice(0, 4),
    broadcasterSource: hasDetected ? "match" : "league"
  };
}

async function fetchYouTubeSearch(query, liveOnly = false) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);
  try {
    const sp = liveOnly ? "&sp=EgJAAQ%253D%253D" : "";
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}${sp}`;
    const resp = await fetch(url, {
      headers: {
        "User-Agent": BROWSER_UA,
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
      const slice = html.slice(m.index, m.index + 5000);
      const ownerMatch = slice.match(/"ownerText":\{"runs":\[\{"text":"((?:\\.|[^"\\])+)"/);
      const channel = ownerMatch ? decodeJsonStr(ownerMatch[1]) : "";
      const lenMatch = slice.match(/"lengthText":\{[^}]*"simpleText":"(\d{1,2}:\d{2}(?::\d{2})?)"/);
      const overlayMatch = slice.match(/"thumbnailOverlayTimeStatusRenderer":\{[^}]*"text":\{[^}]*"simpleText":"(\d{1,2}:\d{2}(?::\d{2})?)"/);
      const duration = lenMatch ? lenMatch[1] : (overlayMatch ? overlayMatch[1] : "");
      const isLive = /BADGE_STYLE_TYPE_LIVE_NOW|"iconType":"LIVE"|"style":"LIVE"/.test(slice);

      results.push({
        videoId,
        title,
        channel,
        duration: isLive ? "LIVE" : duration,
        durationSec: isLive ? null : parseDurationSeconds(duration),
        isLive
      });
    }
    return results;
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

function scoreHighlight(cand, ctx) {
  const titleNorm = normalize(cand.title);
  if (!titleNorm || GAMING_OR_SPAM_RE.test(titleNorm) || HIGHLIGHTS_EXCLUDE_RE.test(titleNorm)) {
    return -100;
  }

  let score = 0;
  const hasHome = ctx.home ? matchesTeam(titleNorm, ctx.home) : false;
  const hasAway = ctx.away ? matchesTeam(titleNorm, ctx.away) : false;
  if (hasHome && hasAway) score += 55;
  else if (hasHome || hasAway) score += 16;
  else return -80;

  if (HIGHLIGHTS_WORD_RE.test(titleNorm)) score += 35;
  if (OFFICIAL_CHANNEL_RE.test(normalize(cand.channel))) score += 32;
  if (cand.isLive) score -= 40;

  if (cand.durationSec !== null) {
    if (cand.durationSec >= 60 && cand.durationSec <= 1200) score += 20;
    else if (cand.durationSec < 40) score -= 18;
    else if (cand.durationSec > 1800) score -= 15;
  }

  if (ctx.year && titleNorm.includes(ctx.year)) score += 12;
  if (ctx.league && titleNorm.includes(normalize(ctx.league))) score += 8;
  return score;
}

function scoreWatchalong(cand, ctx) {
  const titleNorm = normalize(cand.title);
  const channelNorm = normalize(cand.channel);
  if (!titleNorm || GAMING_OR_SPAM_RE.test(titleNorm)) return -100;

  const hasHome = ctx.home ? matchesTeam(titleNorm, ctx.home) : false;
  const hasAway = ctx.away ? matchesTeam(titleNorm, ctx.away) : false;
  const hasLeague = ctx.league ? titleNorm.includes(normalize(ctx.league)) : false;
  if (!hasHome && !hasAway && !hasLeague) return -80;

  let score = 0;
  if (cand.isLive) score += 60;
  if (hasHome && hasAway) score += 35;
  else if (hasHome || hasAway) score += 15;
  else if (hasLeague) score += 8;

  if (WATCHALONG_WORD_RE.test(titleNorm)) score += 20;
  if (TRUSTED_CREATOR_RE.test(channelNorm)) score += 24;
  if (OFFICIAL_CHANNEL_RE.test(channelNorm)) score += 14;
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

function toPublicVideo(cand, kind) {
  return {
    videoId: cand.videoId,
    title: cand.title,
    channel: cand.channel || (kind === "highlight" ? "Official Channel" : "Matchday Stream"),
    duration: cand.duration || (cand.isLive ? "LIVE" : ""),
    isLive: Boolean(cand.isLive),
    kind,
    source: "youtube",
    thumbnail: `https://i.ytimg.com/vi/${cand.videoId}/hqdefault.jpg`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${cand.videoId}?autoplay=1&rel=0`,
    watchUrl: `https://www.youtube.com/watch?v=${cand.videoId}`
  };
}

function dedupeByVideoId(list) {
  const out = [];
  const seen = new Set();
  for (const item of list) {
    if (!item || !item.videoId || seen.has(item.videoId)) continue;
    seen.add(item.videoId);
    out.push(item);
  }
  return out;
}

async function pickEmbeddableTop(candidates, kind, limit = 4) {
  const toCheck = candidates.slice(0, 8);
  const checks = await Promise.all(toCheck.map((cand) => checkEmbeddable(cand.videoId)));
  const verified = [];
  for (let i = 0; i < toCheck.length && verified.length < limit; i++) {
    if (checks[i]) verified.push(toPublicVideo(toCheck[i], kind));
  }
  return verified;
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const home = cleanParam(req.query.home, 60);
  const away = cleanParam(req.query.away, 60);
  const league = cleanParam(req.query.league, 60);
  const leagueId = cleanParam(req.query.leagueId, 40);
  const dateRaw = cleanParam(req.query.date, 32);
  const matchState = cleanParam(req.query.state, 16) || "pre";
  const rawBroadcasts = cleanParam(req.query.broadcasts, 220);

  const { broadcasters, broadcasterSource } = resolveOfficialBroadcasters(rawBroadcasts, leagueId, league);
  const yearMatch = dateRaw.match(/(\d{4})/);
  const year = yearMatch ? yearMatch[1] : "";
  const ctx = { home, away, league, leagueId, year, state: matchState };

  res.setHeader(
    "Cache-Control",
    matchState === "post"
      ? "s-maxage=1800, stale-while-revalidate=3600"
      : "s-maxage=300, stale-while-revalidate=600"
  );

  if (!home && !away) {
    return res.status(200).json({
      broadcasters,
      broadcasterSource,
      highlights: [],
      watchalongs: [],
      fetchedAt: new Date().toISOString()
    });
  }

  const cacheKey = normalize(`${home}|${away}|${leagueId || league}|${year}|${matchState}|${rawBroadcasts}`);
  const ttl = matchState === "post" ? POST_CACHE_TTL_MS : LIVE_CACHE_TTL_MS;
  const cached = CACHE.get(cacheKey);
  if (cached && Date.now() - cached.ts < ttl) {
    return res.status(200).json(cached.data);
  }

  try {
    const matchup = [home, away].filter(Boolean).join(" vs ");
    const hlPrimaryQuery = [matchup, "highlights", league].filter(Boolean).join(" ");
    const waQueries = matchState === "post"
      ? [fetchYouTubeSearch(`${matchup} watchalong reaction review`, false)]
      : [
          fetchYouTubeSearch(`${matchup} live watchalong`, true),
          fetchYouTubeSearch(`${matchup} watchalong preview`, false)
        ];

    const [hlPrimary, ...waRawLists] = await Promise.all([
      fetchYouTubeSearch(hlPrimaryQuery, false),
      ...waQueries
    ]);

    let hlCandidates = dedupeByVideoId(hlPrimary)
      .map((cand) => ({ cand, score: scoreHighlight(cand, ctx) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    if (hlCandidates.length < 3 && home && away) {
      const hlFallback = await fetchYouTubeSearch(`${home} ${away} highlights`, false);
      hlCandidates = dedupeByVideoId([...hlPrimary, ...hlFallback])
        .map((cand) => ({ cand, score: scoreHighlight(cand, ctx) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score);
    }

    const waCandidates = dedupeByVideoId(waRawLists.flat())
      .map((cand) => ({ cand, score: scoreWatchalong(cand, ctx) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => {
        if (Boolean(a.cand.isLive) !== Boolean(b.cand.isLive)) {
          return a.cand.isLive ? -1 : 1;
        }
        return b.score - a.score;
      });

    const [highlights, watchalongs] = await Promise.all([
      pickEmbeddableTop(hlCandidates.map((x) => x.cand), "highlight", 4),
      pickEmbeddableTop(waCandidates.map((x) => x.cand), "watchalong", 4)
    ]);

    const data = {
      broadcasters,
      broadcasterSource,
      highlights,
      watchalongs,
      fetchedAt: new Date().toISOString()
    };

    CACHE.set(cacheKey, { ts: Date.now(), data });
    trimCache();
    return res.status(200).json(data);
  } catch {
    return res.status(200).json({
      broadcasters,
      broadcasterSource,
      highlights: [],
      watchalongs: [],
      fetchedAt: new Date().toISOString()
    });
  }
};
