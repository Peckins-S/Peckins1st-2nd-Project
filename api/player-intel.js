const SEARCH_CACHE = new Map();
const MAX_SEARCH_CACHE = 500;
const SEARCH_TTL_MS = 24 * 60 * 60 * 1000;

const CAREER_CACHE = new Map();
const MAX_CAREER_CACHE = 300;
const CAREER_TTL_MS = 6 * 60 * 60 * 1000;

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const CLUB_ALIASES = new Map([
  ["man utd", "manchester united"],
  ["man united", "manchester united"],
  ["man city", "manchester city"],
  ["nott m forest", "nottingham forest"],
  ["nottm forest", "nottingham forest"],
  ["spurs", "tottenham hotspur"],
  ["tottenham", "tottenham hotspur"],
  ["wolves", "wolverhampton wanderers"],
  ["brighton", "brighton hove albion"],
  ["west ham", "west ham united"],
  ["newcastle", "newcastle united"],
  ["leeds", "leeds united"],
  ["leicester", "leicester city"],
  ["ipswich", "ipswich town"],
  ["psg", "paris saint germain"],
  ["paris sg", "paris saint germain"],
  ["inter", "internazionale"],
  ["inter milan", "internazionale"],
  ["atletico", "atletico madrid"],
  ["atletico de madrid", "atletico madrid"],
  ["bayern", "bayern munich"],
  ["fc bayern munich", "bayern munich"],
  ["fc bayern munchen", "bayern munich"],
  ["dortmund", "borussia dortmund"],
  ["leverkusen", "bayer leverkusen"],
  ["gladbach", "borussia monchengladbach"],
  ["athletic bilbao", "athletic club"],
  ["barca", "barcelona"],
  ["miami", "inter miami"],
  ["inter miami cf", "inter miami"],
  ["lafc", "los angeles fc"],
  ["la galaxy", "los angeles galaxy"]
]);

const CLUB_STOP_WORDS = new Set([
  "fc", "cf", "sc", "ac", "as", "afc", "rc", "cd", "ud", "sd", "fk", "sk",
  "sfc", "ssc", "sv", "tsg", "vfb", "rb", "bc", "de", "la", "el", "los",
  "las", "the", "and", "club", "football", "calcio", "sporting", "united",
  "city", "real", "saint", "st"
]);

function trimMap(map, maxEntries) {
  while (map.size > maxEntries) {
    map.delete(map.keys().next().value);
  }
}

function cleanParam(value, maxLen = 80) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function decodeEntities(raw) {
  if (!raw) return "";
  return String(raw)
    .replace(/&#(\d+);/g, (_, num) => {
      const code = Number(num);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&euro;/g, "€")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeText(str) {
  return decodeEntities(str)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’'`.-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function canonicalClub(name) {
  const norm = normalizeText(name);
  if (!norm) return "";
  if (CLUB_ALIASES.has(norm)) return CLUB_ALIASES.get(norm);
  const stripped = norm
    .split(" ")
    .filter((tok) => !["fc", "afc", "cf", "sc", "ac", "sfc", "ssc"].includes(tok))
    .join(" ")
    .trim();
  if (CLUB_ALIASES.has(stripped)) return CLUB_ALIASES.get(stripped);
  return stripped || norm;
}

function clubMatches(tmClub, targetTeam) {
  if (!tmClub || !targetTeam) return false;
  const a = canonicalClub(tmClub);
  const b = canonicalClub(targetTeam);
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.length >= 4 && b.length >= 4 && (a.includes(b) || b.includes(a))) return true;
  const aTokens = a.split(" ").filter((t) => t.length >= 3 && !CLUB_STOP_WORDS.has(t));
  const bTokens = b.split(" ").filter((t) => t.length >= 3 && !CLUB_STOP_WORDS.has(t));
  if (!aTokens.length || !bTokens.length) return false;
  return aTokens.some((tok) => bTokens.includes(tok));
}

function parseMarketValueEur(text) {
  const raw = decodeEntities(text).replace(/,/g, ".").trim();
  const match = raw.match(/€?\s*([\d.]+)\s*(bn|b|m|k|th)?/i);
  if (!match) return 0;
  const num = parseFloat(match[1]);
  if (!Number.isFinite(num) || num <= 0) return 0;
  const unit = (match[2] || "").toLowerCase();
  if (unit === "bn" || unit === "b") return Math.round(num * 1_000_000_000);
  if (unit === "m") return Math.round(num * 1_000_000);
  if (unit === "k" || unit === "th") return Math.round(num * 1_000);
  return Math.round(num);
}

function safeTmUrl(url) {
  if (typeof url !== "string") return "";
  const trimmed = url.trim();
  if (/^https:\/\/img\.a\.transfermarkt\.technology\//i.test(trimmed)) return trimmed;
  return "";
}

function extractYear(dateStr, timestampMs) {
  const m = String(dateStr || "").match(/(\d{4})/);
  if (m) return Number(m[1]);
  if (Number.isFinite(Number(timestampMs)) && Number(timestampMs) > 0) {
    return new Date(Number(timestampMs)).getUTCFullYear();
  }
  return null;
}

function parseTransfermarktSearchRows(html) {
  if (!html) return [];
  const marker = html.indexOf("Search results for players");
  if (marker === -1) return [];
  const nextMarker = html.indexOf("Search results:", marker + 30);
  const section = html.slice(marker, nextMarker > marker ? nextMarker : marker + 28000);
  const chunks = section.split(/<tr class="(?:odd|even)">/i).slice(1, 14);
  const candidates = [];

  for (const chunk of chunks) {
    const pidMatch = chunk.match(/\/profil\/spieler\/(\d+)/);
    if (!pidMatch) continue;
    const tmId = pidMatch[1];

    const nameMatch = chunk.match(/<a[^>]*title="([^"]+)"[^>]*href="[^"]*\/profil\/spieler\/\d+"/i);
    const name = nameMatch ? decodeEntities(nameMatch[1]) : "";
    if (!name) continue;

    const imgMatch = chunk.match(/https:\/\/img\.a\.transfermarkt\.technology\/portrait\/[^"'\s]+/i);
    let portraitUrl = "";
    if (imgMatch && !/default\.jpg/i.test(imgMatch[0])) {
      portraitUrl = imgMatch[0].replace(/\/(small|tiny|medium)\//i, "/header/");
    }

    const clubMatch = chunk.match(/href="[^"]*\/startseite\/verein\/\d+"[^>]*>([^<]+)<\/a>|<a[^>]*title="([^"]+)"[^>]*href="[^"]*\/startseite\/verein\/\d+"/i);
    const club = clubMatch ? decodeEntities(clubMatch[1] || clubMatch[2] || "") : "";

    const mvMatch = chunk.match(/<td class="rechts hauptlink">([^<]+)<\/td>/i);
    let marketValue = mvMatch ? decodeEntities(mvMatch[1]) : "";
    if (marketValue === "-" || marketValue === "—") marketValue = "";

    candidates.push({
      tmId,
      name,
      club,
      marketValue,
      valueEur: parseMarketValueEur(marketValue),
      portraitUrl
    });
  }

  return candidates;
}

function scoreCandidate(cand, queryName, targetTeam) {
  const qNorm = normalizeText(queryName);
  const cNorm = normalizeText(cand.name);
  if (!qNorm || !cNorm) return 0;

  const qTokens = qNorm.split(" ").filter((t) => t.length >= 2);
  const cTokens = cNorm.split(" ").filter((t) => t.length >= 2);
  const qLast = qTokens[qTokens.length - 1] || "";
  const cLast = cTokens[cTokens.length - 1] || "";

  let score = 0;
  if (qNorm === cNorm) {
    score += 100;
  } else if (qTokens.length > 0 && qTokens.every((t) => cTokens.includes(t))) {
    score += 68;
  } else if (cTokens.length > 0 && cTokens.every((t) => qTokens.includes(t))) {
    score += 64;
  } else if (qLast.length >= 3 && (cLast === qLast || cTokens.includes(qLast))) {
    score += 36;
  }

  if (score === 0) return 0;

  if (targetTeam && clubMatches(cand.club, targetTeam)) {
    score += 85;
  }

  if (cand.portraitUrl) {
    score += 4;
  }

  if (cand.valueEur > 0) {
    score += Math.min(20, Math.log10(cand.valueEur + 1) * 2.4);
  }

  return score;
}

async function fetchSearchCandidates(query) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);
  try {
    const url = `https://www.transfermarkt.com/schnellsuche/ergebnis/schnellsuche?query=${encodeURIComponent(query)}`;
    const resp = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9"
      },
      signal: controller.signal
    });
    if (!resp.ok) return [];
    const html = await resp.text();
    return parseTransfermarktSearchRows(html);
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

async function resolveTransfermarktPlayer(name, team) {
  const cleanName = cleanParam(name, 80);
  const cleanTeam = cleanParam(team, 80);
  const cacheKey = `${normalizeText(cleanName)}|${normalizeText(cleanTeam)}`;
  if (!cleanName || cleanName.length < 2) return null;

  const cached = SEARCH_CACHE.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  let candidates = await fetchSearchCandidates(cleanName);
  let best = null;
  let bestScore = 0;

  for (const cand of candidates) {
    const sc = scoreCandidate(cand, cleanName, cleanTeam);
    if (sc > bestScore) {
      bestScore = sc;
      best = cand;
    }
  }

  // Retry with first + last word if full multi-word name returned no match
  if ((!best || bestScore < 35)) {
    const parts = cleanName.split(/\s+/).filter(Boolean);
    if (parts.length >= 3) {
      const shortQuery = `${parts[0]} ${parts[parts.length - 1]}`;
      const retryCandidates = await fetchSearchCandidates(shortQuery);
      for (const cand of retryCandidates) {
        const sc = scoreCandidate(cand, cleanName, cleanTeam);
        if (sc > bestScore) {
          bestScore = sc;
          best = cand;
        }
      }
    }
  }

  const result = best && bestScore >= 35
    ? {
        tmId: best.tmId,
        name: best.name,
        club: best.club,
        marketValue: best.marketValue,
        portraitUrl: best.portraitUrl
      }
    : null;

  if (result) {
    SEARCH_CACHE.set(cacheKey, { value: result, expiresAt: Date.now() + SEARCH_TTL_MS });
  } else {
    // Shorter negative cache so transient upstream hiccups recover quickly
    SEARCH_CACHE.set(cacheKey, { value: null, expiresAt: Date.now() + 5 * 60 * 1000 });
  }
  trimMap(SEARCH_CACHE, MAX_SEARCH_CACHE);
  return result;
}

async function fetchJsonWithTimeout(url, timeoutMs = 7000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        "Accept": "application/json,text/plain,*/*",
        "Referer": "https://www.transfermarkt.com/"
      },
      signal: controller.signal
    });
    if (!resp.ok) return null;
    return await resp.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function runWithConcurrency(items, concurrency, fn) {
  const results = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const idx = cursor;
      cursor += 1;
      results[idx] = await fn(items[idx], idx);
    }
  }
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

module.exports = async function handler(req, res) {
  if (req.method === "POST") {
    let body = req.body;
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ error: "Invalid JSON body" });
      }
    }
    const mode = body && body.mode;
    const rawPlayers = body && Array.isArray(body.players) ? body.players : null;
    if (mode !== "faces" || !rawPlayers || !rawPlayers.length) {
      return res.status(400).json({ error: "Expected { mode: 'faces', players: [...] }" });
    }

    const deduped = [];
    const seen = new Set();
    for (const entry of rawPlayers.slice(0, 24)) {
      const pName = cleanParam(entry && entry.name, 80);
      const pTeam = cleanParam(entry && entry.team, 80);
      if (!pName || pName.length < 2) continue;
      const key = `${normalizeText(pName)}|${normalizeText(pTeam)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      deduped.push({ key, name: pName, team: pTeam });
    }

    const resolved = await runWithConcurrency(deduped, 5, async (item) => {
      const info = await resolveTransfermarktPlayer(item.name, item.team);
      return { key: item.key, info };
    });

    const results = {};
    for (const r of resolved) {
      results[r.key] = r.info;
    }

    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600, stale-while-revalidate=3600");
    return res.status(200).json({ ok: true, results });
  }

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const name = cleanParam(req.query && req.query.name, 80);
  const team = cleanParam(req.query && req.query.team, 80);
  if (!name || name.length < 2) {
    return res.status(400).json({ error: "Missing or invalid name parameter" });
  }

  const careerKey = `${normalizeText(name)}|${normalizeText(team)}`;
  const cached = CAREER_CACHE.get(careerKey);
  if (cached && cached.expiresAt > Date.now()) {
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=21600, stale-while-revalidate=21600");
    return res.status(200).json(cached.value);
  }

  const player = await resolveTransfermarktPlayer(name, team);
  if (!player) {
    const missPayload = { ok: true, found: false };
    CAREER_CACHE.set(careerKey, { value: missPayload, expiresAt: Date.now() + 10 * 60 * 1000 });
    trimMap(CAREER_CACHE, MAX_CAREER_CACHE);
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=600");
    return res.status(200).json(missPayload);
  }

  const [graphRes, transfersRes] = await Promise.allSettled([
    fetchJsonWithTimeout(`https://www.transfermarkt.com/ceapi/marketValueDevelopment/graph/${encodeURIComponent(player.tmId)}`),
    fetchJsonWithTimeout(`https://www.transfermarkt.com/ceapi/transferHistory/list/${encodeURIComponent(player.tmId)}`)
  ]);

  const graph = graphRes.status === "fulfilled" ? graphRes.value : null;
  const transfersData = transfersRes.status === "fulfilled" ? transfersRes.value : null;

  const rawList = graph && Array.isArray(graph.list) ? graph.list : [];
  const history = rawList
    .filter((pt) => pt && Number.isFinite(Number(pt.y)) && Number(pt.y) >= 0)
    .map((pt) => ({
      timestamp: Number(pt.x) || 0,
      value: Number(pt.y) || 0,
      displayValue: decodeEntities(pt.mw || ""),
      date: decodeEntities(pt.datum_mw || ""),
      year: extractYear(pt.datum_mw, pt.x),
      club: decodeEntities(pt.verein || ""),
      age: String(pt.age || "").trim(),
      clubLogo: safeTmUrl(pt.wappen)
    }))
    .sort((a, b) => a.timestamp - b.timestamp);

  const first = history[0] || null;
  const last = history[history.length - 1] || null;
  const peak = history.reduce((best, pt) => (pt.value > (best ? best.value : -1) ? pt : best), null);

  const currentValue = (graph && graph.current && decodeEntities(graph.current)) || (last && last.displayValue) || player.marketValue || "";
  const peakValue = (graph && graph.highest && decodeEntities(graph.highest)) || (peak && peak.displayValue) || currentValue;
  const peakDate = (graph && graph.highest_date && decodeEntities(graph.highest_date)) || (peak && peak.date) || "";

  const rawTransfers = transfersData && Array.isArray(transfersData.transfers) ? transfersData.transfers : [];
  const transfers = rawTransfers.slice(0, 12).map((t) => ({
    season: decodeEntities(t.season || ""),
    date: decodeEntities(t.date || ""),
    fromClub: decodeEntities((t.from && t.from.clubName) || ""),
    fromLogo: safeTmUrl(t.from && (t.from["clubEmblem-2x"] || t.from["clubEmblem-1x"])),
    toClub: decodeEntities((t.to && t.to.clubName) || ""),
    toLogo: safeTmUrl(t.to && (t.to["clubEmblem-2x"] || t.to["clubEmblem-1x"])),
    fee: decodeEntities(t.fee || ""),
    marketValue: decodeEntities(t.marketValue || "")
  }));

  const payload = {
    ok: true,
    found: true,
    tmId: player.tmId,
    name: player.name,
    club: player.club,
    portraitUrl: player.portraitUrl,
    currentValue,
    currentValueEur: last ? last.value : parseMarketValueEur(currentValue),
    peakValue,
    peakValueEur: peak ? peak.value : parseMarketValueEur(peakValue),
    peakDate,
    peakClub: peak ? peak.club : "",
    debutValue: first ? first.displayValue : "",
    debutValueEur: first ? first.value : 0,
    debutDate: first ? first.date : "",
    debutYear: first ? first.year : null,
    debutAge: first ? first.age : "",
    debutClub: first ? first.club : "",
    history,
    transfers
  };

  if (history.length > 0 || transfers.length > 0) {
    CAREER_CACHE.set(careerKey, { value: payload, expiresAt: Date.now() + CAREER_TTL_MS });
    trimMap(CAREER_CACHE, MAX_CAREER_CACHE);
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=21600, stale-while-revalidate=21600");
  } else {
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=300");
  }
  return res.status(200).json(payload);
};
