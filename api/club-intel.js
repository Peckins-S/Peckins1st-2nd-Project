const CACHE = new Map();
const MAX_CACHE_ENTRIES = 200;
const CACHE_TTL_MS = 15 * 60 * 1000;

const LEAGUE_INJURY_CACHE = new Map();
const MAX_LEAGUE_CACHE_ENTRIES = 40;

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const LEAGUE_TO_SG_SLUG = {
  "eng.1": "england-premier-league",
  "eng.2": "england-championship",
  "esp.1": "spain-la-liga",
  "ger.1": "germany-bundesliga",
  "ita.1": "italy-serie-a",
  "fra.1": "france-ligue-1",
  "usa.1": "usa-mls",
  "ned.1": "netherlands-eredivisie",
  "por.1": "portugal-primeira-liga",
  "sco.1": "scotland-premiership",
  "uefa.champions": "uefa-champions-league",
  "uefa.europa": "uefa-europa-league",
  "bra.1": "brazil-serie-a",
  "mex.1": "mexico-liga-mx",
  "tur.1": "turkey-super-lig",
  "bel.1": "belgium-first-division-a"
};

const TEAM_ALIASES = new Map([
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
  ["leicester", "leicester city"],
  ["leeds", "leeds united"],
  ["ipswich", "ipswich town"],
  ["sheffield utd", "sheffield united"],
  ["coventry", "coventry city"],
  ["hull", "hull city"],
  ["psg", "paris saint germain"],
  ["atletico", "atletico madrid"],
  ["inter", "internazionale"],
  ["inter milan", "internazionale"],
  ["bayern", "bayern munich"],
  ["dortmund", "borussia dortmund"],
  ["leverkusen", "bayer leverkusen"],
  ["gladbach", "borussia monchengladbach"],
  ["monchengladbach", "borussia monchengladbach"],
  ["athletic bilbao", "athletic club"],
  ["real betis", "real betis"],
  ["betis", "real betis"],
  ["sociedad", "real sociedad"],
  ["la galaxy", "los angeles galaxy"],
  ["lafc", "los angeles fc"],
  ["nycfc", "new york city fc"],
  ["ny red bulls", "new york red bulls"]
]);

const STOP_TOKENS = new Set([
  "fc", "cf", "sc", "ac", "as", "afc", "rc", "cd", "ud", "sd", "fk", "sk",
  "united", "city", "club", "real", "de", "la", "el", "los", "las", "the",
  "and", "hove", "albion", "town", "athletic", "atletico", "sporting", "saint",
  "st", "borussia", "olympique", "calcio", "hotspur", "wanderers", "rovers"
]);

const NON_SOCCER_PROMO_RE = /\b(nfl|nba|mlb|nhl|betting odds|promo code|free bet|casino|odds to win|parlay|sportsbook|draftkings|fanduel|betmgm)\b/i;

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
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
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
    .replace(/&rsquo;/g, "'")
    .replace(/&lsquo;/g, "'")
    .replace(/&rdquo;/g, '"')
    .replace(/&ldquo;/g, '"')
    .replace(/&ndash;/g, "-")
    .replace(/&mdash;/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(html) {
  return decodeEntities(String(html || "").replace(/<[^>]*>/g, " "));
}

function normalizeTeamName(name) {
  return decodeEntities(name)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’'`]/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function canonicalTeamName(name) {
  const norm = normalizeTeamName(name);
  if (!norm) return "";
  if (TEAM_ALIASES.has(norm)) return TEAM_ALIASES.get(norm);
  // Strip common suffixes/prefixes like "fc", "afc", "cf"
  const stripped = norm
    .split(" ")
    .filter((tok) => !["fc", "afc", "cf", "sc", "ac"].includes(tok))
    .join(" ")
    .trim();
  if (TEAM_ALIASES.has(stripped)) return TEAM_ALIASES.get(stripped);
  return stripped || norm;
}

function significantTokens(name) {
  return canonicalTeamName(name)
    .split(" ")
    .filter((tok) => tok.length >= 3 && !STOP_TOKENS.has(tok));
}

function safeHttpUrl(url) {
  if (typeof url !== "string") return "";
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return "";
}

function normalizePosition(raw) {
  const txt = String(raw || "").trim().toUpperCase();
  if (txt === "G" || txt === "GK" || txt === "GOALKEEPER") return "GK";
  if (txt === "D" || txt === "DF" || txt === "DEFENDER") return "DEF";
  if (txt === "M" || txt === "MF" || txt === "MIDFIELDER") return "MID";
  if (txt === "F" || txt === "FW" || txt === "FORWARD" || txt === "STRIKER") return "FWD";
  return txt.slice(0, 8);
}

function parseIntOrZero(raw) {
  const num = parseInt(String(raw || "").replace(/[^0-9-]/g, ""), 10);
  return Number.isFinite(num) && num >= 0 ? num : 0;
}

function cleanExpectedReturn(raw) {
  const val = String(raw || "").trim();
  if (!val || /^[-–—?]+$/.test(val) || /^unknown$/i.test(val) || /^n\/a$/i.test(val)) {
    return "";
  }
  return val.slice(0, 40);
}

function extractSpanText(rowHtml, className) {
  const re = new RegExp(`<span[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*>([\\s\\S]*?)<\\/span>`, "i");
  const match = rowHtml.match(re);
  return match ? stripTags(match[1]) : "";
}

function parseSportsGamblerHtml(html) {
  const teamsMap = new Map();
  if (!html || !html.includes("injury-block")) return teamsMap;

  const blocks = html.split('<div class="injury-block">');
  for (let i = 1; i < blocks.length; i += 1) {
    const block = blocks[i];
    const titleMatch = block.match(/<h3[^>]*class="[^"]*injuries-title[^"]*"[^>]*>(?:<a[^>]*>)?([^<]+)(?:<\/a>)?<\/h3>/i);
    if (!titleMatch) continue;
    const rawTeamName = decodeEntities(titleMatch[1]);
    if (!rawTeamName) continue;

    // Cut off before any unrelated trailing sections or promo blocks
    const rowsPart = block.split(/<div class="injury-block">/i)[0] || block;
    const rowSplits = rowsPart.split('<div class="inj-row">');
    const players = [];
    const seenPlayers = new Set();

    for (let j = 1; j < rowSplits.length; j += 1) {
      const rowChunk = rowSplits[j];
      // Strictly inspect the primary .inj-container inside this row only
      const containerMatch = rowChunk.match(/<div[^>]*class="inj-container"[^>]*>([\s\S]*?)<\/div>/i);
      if (!containerMatch) continue;
      const containerHtml = containerMatch[1];

      const name = extractSpanText(containerHtml, "inj-player");
      if (!name) continue;
      const nameKey = normalizeTeamName(name);
      if (!nameKey || seenPlayers.has(nameKey)) continue;
      seenPlayers.add(nameKey);

      const typeMatch = containerHtml.match(/<span[^>]*class="[^"]*\binj-type\b([^"]*)"/i);
      const typeClasses = typeMatch ? typeMatch[1].toLowerCase() : "";
      let status = "out";
      let statusLabel = "Out";
      if (typeClasses.includes("redcard")) {
        status = "suspended";
        statusLabel = "Suspended";
      } else if (typeClasses.includes("questionmark")) {
        status = "doubtful";
        statusLabel = "Doubtful";
      }

      const rawInjury = extractSpanText(containerHtml, "inj-info");
      const injury = rawInjury && rawInjury !== "-" ? rawInjury.slice(0, 64) : (status === "suspended" ? "Suspended" : "Injury");

      const position = normalizePosition(extractSpanText(containerHtml, "inj-position"));
      const matches = parseIntOrZero(extractSpanText(containerHtml, "inj-game"));
      const goals = parseIntOrZero(extractSpanText(containerHtml, "inj-goals"));
      const assists = parseIntOrZero(extractSpanText(containerHtml, "inj-assist"));
      const expectedReturn = cleanExpectedReturn(extractSpanText(containerHtml, "inj-return"));

      players.push({
        name: name.slice(0, 80),
        position,
        status,
        statusLabel,
        injury,
        expectedReturn,
        matches,
        goals,
        assists
      });
    }

    teamsMap.set(rawTeamName, players);
  }

  return teamsMap;
}

function findTeamInjuries(teamsMap, targetTeamName) {
  if (!teamsMap || teamsMap.size === 0) return { matched: false, injuries: [] };

  const targetNorm = normalizeTeamName(targetTeamName);
  const targetCanon = canonicalTeamName(targetTeamName);
  const targetTokens = significantTokens(targetTeamName);

  // 1) Exact normalized match
  for (const [key, list] of teamsMap.entries()) {
    if (normalizeTeamName(key) === targetNorm) {
      return { matched: true, injuries: list };
    }
  }

  // 2) Alias / canonical match
  for (const [key, list] of teamsMap.entries()) {
    const keyCanon = canonicalTeamName(key);
    if (targetCanon && keyCanon === targetCanon) {
      return { matched: true, injuries: list };
    }
  }

  // 3) Substring containment (length >= 4)
  for (const [key, list] of teamsMap.entries()) {
    const keyCanon = canonicalTeamName(key);
    if (targetCanon.length >= 4 && keyCanon.length >= 4) {
      if (targetCanon.includes(keyCanon) || keyCanon.includes(targetCanon)) {
        return { matched: true, injuries: list };
      }
    }
  }

  // 4) Significant token overlap
  if (targetTokens.length > 0) {
    let bestScore = 0;
    let bestList = null;
    for (const [key, list] of teamsMap.entries()) {
      const keyTokens = significantTokens(key);
      if (!keyTokens.length) continue;
      let overlap = 0;
      for (const tok of targetTokens) {
        if (keyTokens.includes(tok)) overlap += 1;
      }
      if (overlap > bestScore) {
        bestScore = overlap;
        bestList = list;
      }
    }
    if (bestScore > 0 && bestList) {
      return { matched: true, injuries: bestList };
    }
  }

  return { matched: false, injuries: [] };
}

async function fetchLeagueInjuryMap(sgSlug) {
  const cached = LEAGUE_INJURY_CACHE.get(sgSlug);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const url = `https://www.sportsgambler.com/injuries/football/${encodeURIComponent(sgSlug)}/`;
    const resp = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9"
      },
      signal: controller.signal
    });
    if (!resp.ok) return null;
    const html = await resp.text();
    const map = parseSportsGamblerHtml(html);
    if (map.size > 0) {
      LEAGUE_INJURY_CACHE.set(sgSlug, { value: map, expiresAt: Date.now() + CACHE_TTL_MS });
      trimMap(LEAGUE_INJURY_CACHE, MAX_LEAGUE_CACHE_ENTRIES);
      return map;
    }
    return null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchStructuredInjuries(teamName, leagueSlug) {
  const sgSlug = LEAGUE_TO_SG_SLUG[String(leagueSlug || "").toLowerCase()];
  if (!sgSlug) {
    return { supported: false, injuries: [] };
  }
  const map = await fetchLeagueInjuryMap(sgSlug);
  if (!map) {
    return { supported: false, injuries: [] };
  }
  const match = findTeamInjuries(map, teamName);
  return {
    supported: true,
    injuries: match.injuries
  };
}

function extractXmlTag(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const match = block.match(re);
  return match ? decodeEntities(match[1]) : "";
}

async function fetchGoogleNewsRss(query, limit = 16) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);
  try {
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-US&gl=US&ceid=US:en`;
    const resp = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        "Accept": "application/rss+xml,application/xml,text/xml,*/*"
      },
      signal: controller.signal
    });
    if (!resp.ok) return [];
    const xml = await resp.text();
    const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];
    const items = [];
    const seenKeys = new Set();

    for (const rawItem of itemMatches) {
      if (items.length >= limit) break;
      const rawTitle = extractXmlTag(rawItem, "title");
      const source = extractXmlTag(rawItem, "source") || "Sports News";
      const link = safeHttpUrl(extractXmlTag(rawItem, "link"));
      const pubDateRaw = extractXmlTag(rawItem, "pubDate");
      if (!rawTitle || !link) continue;

      let title = rawTitle;
      const suffix = ` - ${source}`;
      if (source && title.endsWith(suffix)) {
        title = title.slice(0, -suffix.length).trim();
      } else {
        const dashIdx = title.lastIndexOf(" - ");
        if (dashIdx > 25 && title.length - dashIdx <= 40) {
          title = title.slice(0, dashIdx).trim();
        }
      }

      if (!title || NON_SOCCER_PROMO_RE.test(title)) continue;

      const dedupeKey = title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 48);
      if (!dedupeKey || seenKeys.has(dedupeKey)) continue;
      seenKeys.add(dedupeKey);

      const parsedDate = pubDateRaw ? Date.parse(pubDateRaw) : NaN;
      items.push({
        title: title.slice(0, 180),
        source: source.slice(0, 60),
        link,
        publishedAt: Number.isFinite(parsedDate) ? new Date(parsedDate).toISOString() : ""
      });
    }

    items.sort((a, b) => (Date.parse(b.publishedAt || 0) || 0) - (Date.parse(a.publishedAt || 0) || 0));
    return items;
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

function classifyRumour(title) {
  const txt = String(title || "");
  if (/\bloan\b/i.test(txt)) {
    return { category: "loan", tagLabel: "Loan" };
  }
  if (/\b(contract|extension|renewal|new deal|free agent|release clause)\b/i.test(txt)) {
    return { category: "contract", tagLabel: "Contract" };
  }
  if (/\b(exit|leave|leaving|sell|selling|departure|depart|offload|set to leave|could leave|bids?\s+for\s+.*star)\b/i.test(txt)) {
    return { category: "outgoing", tagLabel: "Outgoing" };
  }
  if (/\b(sign|signing|signings|target|targeting|eye|eyeing|chase|chasing|pursuing|transfer bid|make a bid|swoop|prepared to sign|close to signing|plot|plotting|keen on|keen to sign|want|wants|race for|linked with|approach|interested in|monitor|working on .* deal)\b/i.test(txt)) {
    return { category: "incoming", tagLabel: "Incoming" };
  }
  return { category: "rumour", tagLabel: "Rumour" };
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const teamId = cleanParam(req.query && req.query.teamId, 40);
  const teamName = cleanParam(req.query && req.query.teamName, 80);
  const leagueSlug = cleanParam(req.query && req.query.leagueSlug, 40).toLowerCase();

  if (!teamName || teamName.length < 2) {
    return res.status(400).json({ error: "Missing or invalid teamName parameter" });
  }

  const cacheKey = `${leagueSlug}:${normalizeTeamName(teamName)}`;
  const cached = CACHE.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=900, stale-while-revalidate=900");
    return res.status(200).json(cached.value);
  }

  const safeQueryName = teamName.replace(/["']/g, "").trim();
  const rumoursQuery = `"${safeQueryName}" (transfer OR rumour OR rumor OR signing OR bid OR target OR loan OR "linked with" OR "interested in") (football OR soccer) when:21d`;
  const injuryNewsQuery = `"${safeQueryName}" (injury OR injured OR "ruled out" OR fitness OR setback OR recovery OR sideline) (football OR soccer) when:14d`;

  const [injuryRes, rumoursRes, injuryNewsRes] = await Promise.allSettled([
    fetchStructuredInjuries(teamName, leagueSlug),
    fetchGoogleNewsRss(rumoursQuery, 18),
    fetchGoogleNewsRss(injuryNewsQuery, 10)
  ]);

  const injuryPayload = injuryRes.status === "fulfilled" && injuryRes.value
    ? injuryRes.value
    : { supported: false, injuries: [] };

  const rawRumours = rumoursRes.status === "fulfilled" && Array.isArray(rumoursRes.value)
    ? rumoursRes.value
    : [];

  const rumours = rawRumours.map((item) => {
    const tag = classifyRumour(item.title);
    return {
      ...item,
      category: tag.category,
      tagLabel: tag.tagLabel
    };
  });

  const injuryNews = injuryNewsRes.status === "fulfilled" && Array.isArray(injuryNewsRes.value)
    ? injuryNewsRes.value
    : [];

  const payload = {
    ok: true,
    teamId,
    teamName,
    leagueSlug,
    updatedAt: new Date().toISOString(),
    injuryListSupported: injuryPayload.supported,
    injuries: injuryPayload.injuries,
    rumours,
    injuryNews
  };

  if (rumours.length > 0 || injuryPayload.injuries.length > 0 || injuryNews.length > 0) {
    // Use shorter TTL when rumours transiently came back empty
    const ttl = rumours.length > 0 ? CACHE_TTL_MS : 60 * 1000;
    CACHE.set(cacheKey, { value: payload, expiresAt: Date.now() + ttl });
    trimMap(CACHE, MAX_CACHE_ENTRIES);
  }

  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=900, stale-while-revalidate=900");
  return res.status(200).json(payload);
};
