const SEASON_CACHE = new Map();
const SEASON_TTL_MS = 24 * 60 * 60 * 1000;

const STATS_CACHE = new Map();
const STATS_TTL_MS = 30 * 60 * 1000;

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const LEAGUE_MAP = {
  "eng.1": { id: 47, slug: "premier-league", fallbackSeason: "36781" },
  "esp.1": { id: 87, slug: "laliga", fallbackSeason: "38843" },
  "ger.1": { id: 54, slug: "bundesliga", fallbackSeason: "1000001451" },
  "ita.1": { id: 55, slug: "serie-a", fallbackSeason: "36072" },
  "fra.1": { id: 53, slug: "ligue-1", fallbackSeason: "1000001834" },
  "uefa.champions": { id: 42, slug: "champions-league", fallbackSeason: "47760" },
  "ned.1": { id: 57, slug: "eredivisie", fallbackSeason: "36577" },
  "por.1": { id: 61, slug: "liga-portugal", fallbackSeason: "40067" },
  "eng.2": { id: 48, slug: "championship", fallbackSeason: "1000000498" }
};

const STAT_DEFS = [
  { id: "goals", file: "goals", name: "Top Scorers", group: "attacking", mode: "direct" },
  { id: "assists", file: "goal_assist", name: "Most Assists", group: "attacking", mode: "direct" },
  { id: "rating", file: "rating", name: "Top Rated", group: "attacking", mode: "rating" },
  { id: "shots", file: "total_scoring_att", name: "Most Shots", group: "attacking", mode: "totalFromPer90" },
  { id: "shotsOnTarget", file: "ontarget_scoring_att", name: "Shots on Target", group: "attacking", mode: "totalFromPer90" },
  { id: "dribbles", file: "won_contest", name: "Most Dribbles", group: "attacking", mode: "totalFromPer90" },
  { id: "accuratePasses", file: "accurate_pass", name: "Most Passes", group: "passing", mode: "totalFromPer90" },
  { id: "chancesCreated", file: "total_att_assist", name: "Chances Created", group: "passing", mode: "direct" },
  { id: "blocks", file: "outfielder_block", name: "Most Blocks", group: "defending", mode: "subTotal" },
  { id: "interceptions", file: "interception", name: "Most Interceptions", group: "defending", mode: "subTotal" },
  { id: "tackles", file: "total_tackle", name: "Most Tackles", group: "defending", mode: "subTotal" },
  { id: "clearances", file: "effective_clearance", name: "Most Clearances", group: "defending", mode: "subTotal" },
  { id: "cleanSheets", file: "clean_sheet", name: "Clean Sheets", group: "goalkeeping", mode: "direct" },
  { id: "saves", file: "saves", name: "Most Saves", group: "goalkeeping", mode: "subTotal" }
];

function cleanParam(val, maxLen = 40) {
  if (typeof val !== "string") return "";
  return val.trim().toLowerCase().slice(0, maxLen);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, { timeoutMs = 6500, accept = "application/json,*/*" } = {}, retries = 1) {
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const resp = await fetch(url, {
        headers: {
          "User-Agent": USER_AGENT,
          "Accept": accept,
          "Accept-Language": "en-US,en;q=0.9",
          "Connection": "close"
        },
        signal: controller.signal
      });
      if (!resp.ok) return null;
      return await resp.text();
    } catch {
      if (attempt < retries) await sleep(200);
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

async function resolveSeasonId(leagueKey, cfg) {
  const cached = SEASON_CACHE.get(leagueKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  const html = await fetchWithRetry(
    `https://www.fotmob.com/leagues/${cfg.id}/stats/${cfg.slug}`,
    { timeoutMs: 6500, accept: "text/html,application/xhtml+xml,*/*" },
    1
  );
  if (html) {
    const re = new RegExp(`https://data\\.fotmob\\.com/stats/${cfg.id}/season/(\\d+)/goals\\.json`);
    const match = html.match(re);
    if (match && match[1]) {
      SEASON_CACHE.set(leagueKey, { value: match[1], expiresAt: Date.now() + SEASON_TTL_MS });
      return match[1];
    }
  }
  return cfg.fallbackSeason;
}

function computeLeaderMetric(row, def) {
  const statVal = Number(row.StatValue) || 0;
  const subVal = Number(row.SubStatValue) || 0;
  const mins = Number(row.MinutesPlayed) || 0;
  const apps = Number(row.MatchesPlayed) || 0;

  if (def.mode === "rating") {
    if (mins < 270) return null;
    return {
      sortValue: statVal,
      displayValue: statVal.toFixed(2),
      subLabel: apps ? `${apps} apps` : ""
    };
  }

  if (def.mode === "direct") {
    if (statVal <= 0) return null;
    const subLabel = def.id === "chancesCreated" && subVal > 0
      ? `${subVal}/90`
      : apps ? `${apps} apps` : "";
    return {
      sortValue: statVal,
      displayValue: Number.isInteger(statVal) ? String(statVal) : statVal.toFixed(1),
      subLabel
    };
  }

  if (def.mode === "totalFromPer90") {
    const estTotal = Math.round((statVal * mins) / 90);
    if (estTotal <= 0) return null;
    const subLabel = def.id === "accuratePasses" && subVal > 0
      ? `${subVal}% acc`
      : `${statVal}/90`;
    return {
      sortValue: estTotal,
      displayValue: String(estTotal),
      subLabel
    };
  }

  // subTotal (blocks, interceptions, tackles, clearances, saves)
  const total = subVal > 0 ? Math.round(subVal) : Math.round((statVal * mins) / 90);
  if (total <= 0) return null;
  return {
    sortValue: total,
    displayValue: String(total),
    subLabel: `${statVal}/90`
  };
}

function parseStatCategory(rawText, def) {
  if (!rawText) return null;
  let data;
  try {
    data = JSON.parse(rawText);
  } catch {
    return null;
  }
  const tl = data && Array.isArray(data.TopLists) ? data.TopLists[0] : null;
  const list = tl && Array.isArray(tl.StatList) ? tl.StatList : [];
  if (!list.length) return null;

  const mapped = [];
  for (const row of list) {
    if (!row || !row.ParticipantName) continue;
    const metric = computeLeaderMetric(row, def);
    if (!metric) continue;
    const fmId = row.ParticiantId || row.ParticipantId || "";
    const headshot = /^\d+$/.test(String(fmId))
      ? `https://images.fotmob.com/image_resources/playerimages/${fmId}.png`
      : "";
    mapped.push({
      name: String(row.ParticipantName).trim(),
      fotmobId: String(fmId),
      headshot,
      team: String(row.TeamName || "").trim(),
      teamColor: /^#[0-9a-f]{6}$/i.test(row.TeamColor || "") ? row.TeamColor : "#22c55e",
      value: metric.displayValue,
      sortValue: metric.sortValue,
      subLabel: metric.subLabel,
      matches: Number(row.MatchesPlayed) || 0,
      minutes: Number(row.MinutesPlayed) || 0,
      per90: Number(row.StatValue) || 0
    });
  }

  if (!mapped.length) return null;
  mapped.sort((a, b) => (b.sortValue - a.sortValue) || (b.per90 - a.per90) || (b.matches - a.matches));

  return {
    id: def.id,
    name: def.name,
    group: def.group,
    leaders: mapped.slice(0, 25)
  };
}

async function runPool(items, concurrency, fn) {
  const out = new Array(items.length);
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const i = idx;
      idx += 1;
      out[i] = await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => worker()));
  return out;
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const leagueKey = cleanParam(req.query && req.query.league, 40);
  if (!leagueKey) {
    return res.status(400).json({ error: "Missing league parameter" });
  }

  const cfg = LEAGUE_MAP[leagueKey];
  if (!cfg) {
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600");
    return res.status(200).json({ ok: true, supported: false, categories: [] });
  }

  const cached = STATS_CACHE.get(leagueKey);
  if (cached && cached.expiresAt > Date.now()) {
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=1800, stale-while-revalidate=1800");
    return res.status(200).json(cached.value);
  }

  const seasonId = await resolveSeasonId(leagueKey, cfg);
  const categoriesRaw = await runPool(STAT_DEFS, 5, async (def) => {
    const url = `https://data.fotmob.com/stats/${cfg.id}/season/${encodeURIComponent(seasonId)}/${def.file}.json`;
    const text = await fetchWithRetry(url, { timeoutMs: 6500 }, 1);
    return parseStatCategory(text, def);
  });

  const categories = categoriesRaw.filter(Boolean);
  const payload = {
    ok: true,
    supported: categories.length > 0,
    league: leagueKey,
    seasonId,
    updatedAt: new Date().toISOString(),
    categories
  };

  if (categories.length > 0) {
    STATS_CACHE.set(leagueKey, { value: payload, expiresAt: Date.now() + STATS_TTL_MS });
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=1800, stale-while-revalidate=1800");
  } else {
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=120");
  }
  return res.status(200).json(payload);
};
