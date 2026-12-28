const LEAGUE_ARCHIVE_CACHE = new Map();
const MAX_ARCHIVE_CACHE = 30;
const ARCHIVE_TTL_MS = 6 * 60 * 60 * 1000;

const SEASON_DETAIL_CACHE = new Map();
const MAX_SEASON_CACHE = 200;
const SEASON_TTL_MS = 24 * 60 * 60 * 1000;

const USER_AGENT = "90PlusMinutes/1.0 (https://peckins1st-2nd-project.vercel.app; contact@90plusminutes.app)";
const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const ESPN_TEAMS_CACHE = new Map();
const CLUB_LOGO_CACHE = new Map();
const MAX_CLUB_LOGO_CACHE = 800;

const LEAGUE_ESPN_TEAM_SLUGS = {
  "eng.1": ["eng.1", "eng.2", "eng.3"],
  "esp.1": ["esp.1", "esp.2"],
  "ger.1": ["ger.1", "ger.2"],
  "ita.1": ["ita.1", "ita.2"],
  "fra.1": ["fra.1", "fra.2"],
  "usa.1": ["usa.1"],
  "ned.1": ["ned.1"],
  "por.1": ["por.1"],
  "uefa.champions": ["uefa.champions", "eng.1", "esp.1", "ger.1", "ita.1", "fra.1"],
  "fifa.world": ["fifa.world", "uefa.euro", "conmebol.america"]
};

const CLUB_NAME_ALIASES = {
  "man united": "manchester united",
  "man utd": "manchester united",
  "man city": "manchester city",
  "spurs": "tottenham hotspur",
  "tottenham": "tottenham hotspur",
  "wolves": "wolverhampton wanderers",
  "brighton": "brighton hove albion",
  "brighton and hove albion": "brighton hove albion",
  "newcastle": "newcastle united",
  "west ham": "west ham united",
  "nottm forest": "nottingham forest",
  "nottingham forest": "nottingham forest",
  "qpr": "queens park rangers",
  "queens park rangers": "queens park rangers",
  "sheff wed": "sheffield wednesday",
  "sheff utd": "sheffield united",
  "inter": "internazionale",
  "inter milan": "internazionale",
  "ac milan": "milan",
  "psg": "paris saint germain",
  "olympique lyonnais": "lyon",
  "olympique marseille": "marseille",
  "stade rennais": "rennes",
  "stade brestois": "brest",
  "stade reims": "reims",
  "bayern": "bayern munich",
  "bayern munchen": "bayern munich",
  "dortmund": "borussia dortmund",
  "leverkusen": "bayer leverkusen",
  "koln": "fc cologne",
  "fc koln": "fc cologne",
  "cologne": "fc cologne",
  "hoffenheim": "tsg hoffenheim",
  "mainz": "mainz",
  "gladbach": "borussia monchengladbach",
  "atletico": "atletico madrid",
  "atletico de madrid": "atletico madrid",
  "athletic bilbao": "athletic club",
  "madrid fc": "real madrid",
  "deportivo la coruna": "deportivo la coruna",
  "az": "az alkmaar",
  "psv": "psv eindhoven",
  "estrela da amadora": "estrela",
  "estrela amadora": "estrela",
  "sporting lisbon": "sporting cp",
  "sporting": "sporting cp",
  "chievo": "chievo verona",
  "hellas verona": "verona",
  "west germany": "germany",
  "czechoslovakia": "czechia",
  "soviet union": "russia",
  "yugoslavia": "serbia"
};

function normalizeClubKey(name) {
  const raw = decodeHtml(name)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[’'`.-]/g, " ")
    .replace(/\b(1899|1860|1848|1909|1907|1904|04|05|96|98|fc|afc|cf|sc|ac|as|us|ss|acf|ogc|osc|fsv|vfl|bv|bsc|ksc|sl|cp|sfc|ssc|sv|tsg|vfb|rb|bc|fk|sk|cd|ud|rc|rcd|sd|de|da|do|1|and)\b/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return CLUB_NAME_ALIASES[raw] || raw;
}

function safeEspnLogoUrl(url) {
  if (typeof url !== "string") return "";
  const trimmed = url.trim();
  return /^https:\/\/a\.espncdn\.com\//i.test(trimmed) ? trimmed : "";
}

async function fetchJsonBrowser(url, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, {
      headers: { "User-Agent": BROWSER_UA, "Accept": "application/json" },
      signal: controller.signal
    });
    if (!resp.ok) return null;
    return await resp.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function getLeagueClubDirectory(leagueKey) {
  const cached = ESPN_TEAMS_CACHE.get(leagueKey);
  if (cached && cached.expiresAt > Date.now()) return cached.value;

  const slugs = LEAGUE_ESPN_TEAM_SLUGS[leagueKey] || [];
  const map = new Map();
  if (!slugs.length) return map;

  const responses = await Promise.all(
    slugs.map((slug) =>
      fetchJsonBrowser(`https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(slug)}/teams?limit=60`, 5500)
    )
  );

  for (const data of responses) {
    const teams = (data && data.sports && data.sports[0] && data.sports[0].leagues && data.sports[0].leagues[0] && data.sports[0].leagues[0].teams) || [];
    for (const entry of teams) {
      const t = entry && entry.team;
      if (!t || !t.id) continue;
      const logo = safeEspnLogoUrl(t.logos && t.logos[0] && t.logos[0].href)
        || `https://a.espncdn.com/i/teamlogos/soccer/500/${t.id}.png`;
      const info = { id: String(t.id), logo, name: t.displayName || t.name || "" };
      for (const variant of [t.displayName, t.shortDisplayName, t.name, t.location]) {
        const key = normalizeClubKey(variant);
        if (key && key.length >= 2 && !map.has(key)) {
          map.set(key, info);
        }
      }
    }
  }

  if (map.size > 0) {
    ESPN_TEAMS_CACHE.set(leagueKey, { value: map, expiresAt: Date.now() + SEASON_TTL_MS });
  }
  return map;
}

function findClubInDirectory(dir, clubName) {
  if (!dir || !dir.size || !clubName) return null;
  const key = normalizeClubKey(clubName);
  if (!key) return null;
  if (dir.has(key)) return dir.get(key);

  // Fuzzy prefix/containment match for clubs like "Wolverhampton Wanderers" vs "Wolves"
  for (const [k, info] of dir.entries()) {
    if (key.length >= 5 && k.length >= 5 && (k === key || (k.startsWith(key) && Math.abs(k.length - key.length) <= 8) || (key.startsWith(k) && Math.abs(k.length - key.length) <= 8))) {
      return info;
    }
  }
  // Unique significant token fallback (e.g. "1899 Hoffenheim" -> "hoffenheim", "Estrela da Amadora" -> "estrela")
  const tokens = key.split(" ").filter((t) => t.length >= 6 && !["united", "athletic", "atletico", "sporting", "racing", "dynamo", "olympique", "borussia", "real", "inter", "saint", "madrid", "london", "city"].includes(t));
  for (const tok of tokens) {
    const matches = [];
    for (const [k, info] of dir.entries()) {
      if (k.split(" ").includes(tok)) {
        if (!matches.some((m) => m.id === info.id)) matches.push(info);
      }
    }
    if (matches.length === 1) return matches[0];
  }
  return null;
}

async function lookupEspnClubLogo(clubName) {
  const key = normalizeClubKey(clubName);
  if (!key || key.length < 2) return null;
  const cached = CLUB_LOGO_CACHE.get(key);
  if (cached && cached.expiresAt > Date.now()) return cached.value;

  const queryTerm = CLUB_NAME_ALIASES[key] || key || clubName;
  const data = await fetchJsonBrowser(
    `https://site.web.api.espn.com/apis/common/v3/search?query=${encodeURIComponent(queryTerm)}&type=team&sport=soccer&limit=5`,
    4500
  );
  const items = (data && Array.isArray(data.items)) ? data.items : [];
  let best = null;
  let bestScore = 0;

  for (const it of items) {
    if (!it || it.sport !== "soccer" || !it.id) continue;
    const rawLogo = it.logos && it.logos[0] && it.logos[0].href;
    const logo = safeEspnLogoUrl(rawLogo) || `https://a.espncdn.com/i/teamlogos/soccer/500/${it.id}.png`;
    const candKey = normalizeClubKey(it.displayName || it.name || "");
    let sc = 0;
    if (candKey === key) sc += 100;
    else if (candKey && (candKey.includes(key) || key.includes(candKey))) sc += 55;
    else {
      const aTok = key.split(" ").filter((t) => t.length >= 4);
      const bTok = candKey.split(" ").filter((t) => t.length >= 4);
      if (aTok.some((t) => bTok.includes(t))) sc += 30;
    }
    if (rawLogo) sc += 5;
    if (sc > bestScore) {
      bestScore = sc;
      best = { id: String(it.id), logo, name: it.displayName || it.name || clubName };
    }
  }

  const result = bestScore >= 30 ? best : null;
  CLUB_LOGO_CACHE.set(key, { value: result, expiresAt: Date.now() + (result ? SEASON_TTL_MS : 60 * 60 * 1000) });
  trimMap(CLUB_LOGO_CACHE, MAX_CLUB_LOGO_CACHE);
  return result;
}

async function runLogoPool(items, concurrency, fn) {
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const i = idx;
      idx += 1;
      await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => worker()));
}

async function enrichStandingsLogos(standings, leagueKey) {
  if (!Array.isArray(standings) || !standings.length) return standings;
  const dir = await getLeagueClubDirectory(leagueKey);
  const missing = [];

  for (const row of standings) {
    const hit = findClubInDirectory(dir, row.team);
    if (hit) {
      row.teamId = hit.id;
      row.teamLogo = hit.logo;
    } else {
      row.teamId = "";
      row.teamLogo = "";
      missing.push(row);
    }
  }

  if (missing.length > 0) {
    await runLogoPool(missing, 6, async (row) => {
      const hit = await lookupEspnClubLogo(row.team);
      if (hit) {
        row.teamId = hit.id;
        row.teamLogo = hit.logo;
      }
    });
  }
  return standings;
}

const HISTORY_LEAGUES = {
  "eng.1": {
    name: "Premier League & English Top Flight",
    shortName: "Premier League",
    founded: 1888,
    modernEra: 1992,
    wikiPage: "List_of_English_football_champions",
    extraScorersPage: "List_of_Premier_League_seasons",
    assistsPage: "Premier_League_Playmaker_of_the_Season"
  },
  "esp.1": {
    name: "La Liga",
    shortName: "La Liga",
    founded: 1929,
    wikiPage: "List_of_Spanish_football_champions"
  },
  "ger.1": {
    name: "Bundesliga & German Championship",
    shortName: "Bundesliga",
    founded: 1963,
    wikiPage: "List_of_German_football_champions"
  },
  "ita.1": {
    name: "Serie A",
    shortName: "Serie A",
    founded: 1929,
    wikiPage: "List_of_Italian_football_champions"
  },
  "fra.1": {
    name: "Ligue 1",
    shortName: "Ligue 1",
    founded: 1932,
    wikiPage: "List_of_French_football_champions"
  },
  "uefa.champions": {
    name: "UEFA Champions League & European Cup",
    shortName: "Champions League",
    founded: 1955,
    wikiPage: "List_of_European_Cup_and_UEFA_Champions_League_finals"
  },
  "usa.1": {
    name: "Major League Soccer (MLS)",
    shortName: "MLS",
    founded: 1996,
    wikiPage: "MLS_Cup"
  },
  "ned.1": {
    name: "Eredivisie",
    shortName: "Eredivisie",
    founded: 1956,
    wikiPage: "List_of_Dutch_football_champions"
  },
  "por.1": {
    name: "Primeira Liga",
    shortName: "Primeira Liga",
    founded: 1934,
    wikiPage: "List_of_Portuguese_football_champions"
  },
  "fifa.world": {
    name: "FIFA World Cup",
    shortName: "World Cup",
    founded: 1930,
    wikiPage: "List_of_FIFA_World_Cup_finals"
  }
};

let PL_ASSISTS_CACHE = { expiresAt: 0, map: new Map() };

function trimMap(map, maxEntries) {
  while (map.size > maxEntries) {
    map.delete(map.keys().next().value);
  }
}

function cleanParam(val, maxLen = 120) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function isSafeWikiPage(page) {
  if (!page || page.length < 2 || page.length > 140) return false;
  if (page.includes("..") || page.includes("://") || page.includes("#") || page.includes("?") || page.includes("\\")) return false;
  if (/[\x00-\x1f\x7f]/.test(page)) return false;
  return true;
}

function decodeHtml(str) {
  return String(str || "")
    .replace(/&#(\d+);/g, (_, n) => {
      const code = Number(n);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => {
      const code = parseInt(h, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—");
}

function stripCellHtml(html) {
  return decodeHtml(
    String(html || "")
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
      .replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, "")
      .replace(/<span[^>]*class="[^"]*sortkey[^"]*"[^>]*>[\s\S]*?<\/span>/gi, "")
      .replace(/<span[^>]*style="[^"]*display\s*:\s*none[^"]*"[^>]*>[\s\S]*?<\/span>/gi, "")
      .replace(/<br\s*\/?>/gi, " / ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\s+/g, " ")
    .replace(/\s*\/\s*/g, " / ")
    .replace(/[†‡*#]+/g, "")
    .trim();
}

function extractFirstWikiLink(html) {
  const match = String(html || "").match(/href="\/wiki\/([^"#?]+)"/i);
  if (!match || !match[1]) return "";
  try {
    const decoded = decodeURIComponent(match[1]);
    if (decoded.startsWith("File:") || decoded.startsWith("Template:") || decoded.startsWith("Category:")) return "";
    return isSafeWikiPage(decoded) ? decoded : "";
  } catch {
    return "";
  }
}

function normalizeSeasonKey(raw) {
  const s = String(raw || "").replace(/[–—-]/g, "-").replace(/\s+/g, "").trim();
  const fullRange = s.match(/(\d{4})-(\d{2,4})/);
  if (fullRange) {
    const start = fullRange[1];
    const end = fullRange[2].length === 4 ? fullRange[2].slice(2) : fullRange[2];
    return `${start}-${end}`;
  }
  const single = s.match(/(\d{4})/);
  return single ? single[1] : s.toLowerCase();
}

function extractYearNum(seasonStr) {
  const m = String(seasonStr || "").match(/(\d{4})/);
  return m ? Number(m[1]) : 0;
}

function cleanClubName(raw) {
  return String(raw || "")
    .replace(/\(\s*\d+\s*\)/g, "")
    .replace(/\s*\[[^\]]*\]/g, "")
    .replace(/^\s*\/?\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanGoalCount(raw) {
  const m = String(raw || "").match(/(\d+)/);
  return m ? m[1] : "";
}

async function wikiFetch(page, extraParams = "") {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8500);
  try {
    const url = `https://en.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(page)}&format=json&redirects=1${extraParams}`;
    const resp = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        "Accept": "application/json"
      },
      signal: controller.signal
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!data || data.error || !data.parse) return null;
    return data.parse;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Parses HTML wikitable(s) with full rowspan/colspan expansion so tied rows
 * (e.g., Rank = "2" or Goals = "18" spanning 3 players) keep exact columns.
 */
function parseWikitables(html) {
  const tables = [];
  if (!html) return tables;
  const tableMatches = html.match(/<table[^>]*class="[^"]*wikitable[^"]*"[^>]*>[\s\S]*?<\/table>/gi) || [];

  for (const tblHtml of tableMatches) {
    const trMatches = tblHtml.match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || [];
    if (trMatches.length < 2) continue;

    const activeRowspans = []; // colIndex -> { remaining, text, link, isHeader }
    const grid = [];

    for (const trHtml of trMatches) {
      const cellRe = /<(t[hd])([^>]*)>([\s\S]*?)<\/\1>/gi;
      const row = [];
      let col = 0;

      const fillSpanned = () => {
        while (activeRowspans[col] && activeRowspans[col].remaining > 0) {
          row[col] = {
            text: activeRowspans[col].text,
            link: activeRowspans[col].link,
            isHeader: activeRowspans[col].isHeader
          };
          activeRowspans[col].remaining -= 1;
          if (activeRowspans[col].remaining === 0) activeRowspans[col] = null;
          col += 1;
        }
      };

      let m;
      while ((m = cellRe.exec(trHtml)) !== null) {
        fillSpanned();
        const isHeader = m[1].toLowerCase() === "th";
        const attrs = m[2] || "";
        const inner = m[3] || "";
        const rsMatch = attrs.match(/rowspan="?(\d+)"?/i);
        const csMatch = attrs.match(/colspan="?(\d+)"?/i);
        const rowspan = rsMatch ? Math.max(1, Math.min(25, Number(rsMatch[1]))) : 1;
        const colspan = csMatch ? Math.max(1, Math.min(20, Number(csMatch[1]))) : 1;
        const text = stripCellHtml(inner);
        const link = extractFirstWikiLink(inner);

        for (let c = 0; c < colspan; c += 1) {
          row[col] = { text, link, isHeader };
          if (rowspan > 1) {
            activeRowspans[col] = { remaining: rowspan - 1, text, link, isHeader };
          }
          col += 1;
        }
      }
      fillSpanned();
      if (row.length) grid.push(row);
    }

    if (grid.length < 2) continue;
    const headers = grid[0].map((cell) => (cell ? cell.text : ""));
    const rows = grid.slice(1).map((r) => ({
      cells: r.map((cell) => (cell ? cell.text : "")),
      links: r.map((cell) => (cell ? cell.link : ""))
    }));
    tables.push({ headers, rows });
  }

  return tables;
}

function findCol(headers, regexes, excludeIdx = -1) {
  for (const re of regexes) {
    const idx = headers.findIndex((h, i) => i !== excludeIdx && re.test(String(h || "").toLowerCase()));
    if (idx !== -1) return idx;
  }
  return -1;
}

async function fetchPremierLeagueAssistsMap() {
  if (PL_ASSISTS_CACHE.expiresAt > Date.now() && PL_ASSISTS_CACHE.map.size > 0) {
    return PL_ASSISTS_CACHE.map;
  }
  const map = new Map();
  const parsed = await wikiFetch("Premier_League_Playmaker_of_the_Season", "&prop=text");
  const html = parsed && parsed.text && parsed.text["*"];
  if (!html) return map;
  const tables = parseWikitables(html);

  for (const tbl of tables) {
    const sIdx = findCol(tbl.headers, [/^season/, /^year/]);
    const pIdx = findCol(tbl.headers, [/^player/]);
    const cIdx = findCol(tbl.headers, [/^club/, /^team/]);
    const aIdx = findCol(tbl.headers, [/assist/]);
    if (sIdx === -1 || pIdx === -1 || aIdx === -1) continue;

    for (const row of tbl.rows) {
      const seasonRaw = row.cells[sIdx] || "";
      const key = normalizeSeasonKey(seasonRaw);
      const player = (row.cells[pIdx] || "").trim();
      const club = cIdx !== -1 ? cleanClubName(row.cells[cIdx] || "") : "";
      const assists = cleanGoalCount(row.cells[aIdx] || "");
      if (!key || !player || !assists || !/^\d{4}/.test(key)) continue;

      if (!map.has(key)) map.set(key, []);
      map.get(key).push({ player, club, assists });
    }
  }

  if (map.size > 0) {
    PL_ASSISTS_CACHE = { expiresAt: Date.now() + ARCHIVE_TTL_MS, map };
  }
  return map;
}

async function fetchPremierLeagueScorersMap() {
  const map = new Map();
  const parsed = await wikiFetch("List_of_Premier_League_seasons", "&prop=text");
  const html = parsed && parsed.text && parsed.text["*"];
  if (!html) return map;
  const tables = parseWikitables(html);

  for (const tbl of tables) {
    const sIdx = findCol(tbl.headers, [/^season/]);
    const pIdx = findCol(tbl.headers, [/player/, /top scorer/]);
    const gIdx = findCol(tbl.headers, [/goal/]);
    if (sIdx === -1 || pIdx === -1) continue;

    for (const row of tbl.rows) {
      const key = normalizeSeasonKey(row.cells[sIdx] || "");
      const player = (row.cells[pIdx] || "").trim();
      const goals = gIdx !== -1 ? cleanGoalCount(row.cells[gIdx] || "") : "";
      if (!key || !player || !/^\d{4}/.test(key)) continue;
      if (!map.has(key)) {
        map.set(key, { player, goals });
      } else {
        const cur = map.get(key);
        if (!cur.player.includes(player)) cur.player = `${cur.player} / ${player}`;
      }
    }
  }
  return map;
}

function parseGenericArchiveTable(leagueKey, tables) {
  // Promote row 1 as header when row 0 is a grouped banner (e.g. Primeira Liga: ["Clubs", "Players"])
  const normalizedTables = tables.map((t) => {
    const h0 = t.headers.map((x) => x.toLowerCase()).join(" | ");
    if (!/(season|year)/.test(h0) && t.rows.length > 2) {
      const h1 = (t.rows[0].cells || []).map((x) => x.toLowerCase()).join(" | ");
      if (/(season|year)/.test(h1) && /(champion|winner)/.test(h1)) {
        return { headers: t.rows[0].cells, rows: t.rows.slice(1) };
      }
    }
    return t;
  });

  let candidates = normalizedTables.filter((t) => {
    const h = t.headers.map((x) => x.toLowerCase());
    const hStr = h.join(" | ");
    // Skip summary tally tables (e.g. MLS Cup "Apps | Team | Champion(s)")
    if (h[0] && /^(apps|rank|club|team)$/.test(h[0].trim())) return false;
    return (/(season|year)/.test(hStr) && /(champion|winner)/.test(hStr) && t.rows.length >= 15);
  });

  // Prefer the longest chronological champions table across leagues
  candidates.sort((a, b) => b.rows.length - a.rows.length);
  const best = candidates[0];
  if (!best) return [];

  const h = best.headers;
  const seasonIdx = findCol(h, [/^season/, /^year/]);
  const champIdx = findCol(h, [/^champion/, /^winner/, /mls cup champion/]);
  const runnerIdx = findCol(h, [/runner/, /second/, /runners-up/]);
  const thirdIdx = findCol(h, [/third/]);
  const scoreIdx = findCol(h, [/^score/, /^result/]);
  const scorerIdx = findCol(h, [/top scorer/, /goalscorer/]);
  const clubScorerIdx = findCol(h, [/top scorer's club/, /club\(s\)/]);
  const goalsIdx = findCol(h, [/^goals/, /\(goals\)/]);
  const ptsIdx = findCol(h, [/^pts$/, /points/]);

  const seenSeasons = new Set();
  const seasons = [];

  for (const row of best.rows) {
    const seasonColOffset = !/\d{4}/.test(row.cells[seasonIdx] || "") && h[seasonIdx + 1] === h[seasonIdx] && /\d{4}/.test(row.cells[seasonIdx + 1] || "")
      ? 1
      : 0;
    const cellAt = (idx) => (idx !== -1 ? (row.cells[idx] || "") : "");
    const linkAt = (idx) => (idx !== -1 ? (row.links[idx] || "") : "");

    const rawSeason = cellAt(seasonIdx + seasonColOffset);
    const yearNum = extractYearNum(rawSeason);
    if (!yearNum || yearNum < 1880 || yearNum > 2030) continue;
    // Skip section divider rows that repeat the same year or lack a champion
    const rawChamp = cellAt(champIdx);
    if (!rawChamp || /^(no competition|suspended|cancelled|abandoned|world war)/i.test(rawChamp)) continue;
    if (/(football league|premier league \(|serie a \(|bundesliga \(|division 1)/i.test(rawSeason) && rawChamp === rawSeason) continue;

    const seasonKey = normalizeSeasonKey(rawSeason);
    const dedupeKey = `${seasonKey}:${cleanClubName(rawChamp).toLowerCase()}`;
    if (seenSeasons.has(dedupeKey)) continue;
    seenSeasons.add(dedupeKey);

    let topScorer = cellAt(scorerIdx).trim();
    let topScorerGoals = cleanGoalCount(cellAt(goalsIdx));

    // Serie A & Bundesliga often combine "Player (Club) (29)" in one cell
    if (topScorer && !topScorerGoals) {
      const gm = topScorer.match(/\((\d+)\)\s*$/);
      if (gm) {
        topScorerGoals = gm[1];
        topScorer = topScorer.replace(/\(\d+\)\s*$/, "").trim();
      }
    }
    if (clubScorerIdx !== -1 && topScorer && cellAt(clubScorerIdx)) {
      topScorer = `${topScorer} (${cleanClubName(cellAt(clubScorerIdx))})`;
    }
    if (/^(not awarded|—|-|tbd|n\/a)$/i.test(topScorer)) topScorer = "";

    const rawWiki = linkAt(seasonIdx + seasonColOffset);
    const wikiPage = rawWiki && !/List_of_/i.test(rawWiki) ? rawWiki : "";

    const runnerUp = cleanClubName(cellAt(runnerIdx));
    const thirdPlace = cleanClubName(cellAt(thirdIdx));
    const score = cellAt(scoreIdx).trim();
    const championPts = cleanGoalCount(cellAt(ptsIdx));

    seasons.push({
      season: rawSeason.replace(/\s*\(.*?\)\s*/g, "").trim(),
      seasonKey,
      year: yearNum,
      wikiPage,
      champion: cleanClubName(rawChamp),
      championPts,
      runnerUp: /^(-|—|n\/a)$/i.test(runnerUp) ? "" : runnerUp,
      thirdPlace: /^(-|—|n\/a)$/i.test(thirdPlace) ? "" : thirdPlace,
      score,
      topScorer,
      topScorerGoals,
      topAssister: "",
      topAssists: ""
    });
  }

  return seasons;
}

function buildAllTimeTitles(seasons) {
  const counts = new Map();
  for (const s of seasons) {
    const club = cleanClubName(s.champion);
    if (!club || club.length < 2) continue;
    counts.set(club, (counts.get(club) || 0) + 1);
  }
  return [...counts.entries()]
    .map(([club, titles]) => ({ club, titles }))
    .sort((a, b) => b.titles - a.titles || a.club.localeCompare(b.club))
    .slice(0, 10);
}

async function loadLeagueArchive(leagueKey) {
  const cfg = HISTORY_LEAGUES[leagueKey];
  if (!cfg) return null;

  const cached = LEAGUE_ARCHIVE_CACHE.get(leagueKey);
  if (cached && cached.expiresAt > Date.now()) return cached.value;

  const jobs = [wikiFetch(cfg.wikiPage, "&prop=text"), getLeagueClubDirectory(leagueKey)];
  if (leagueKey === "eng.1") {
    jobs.push(fetchPremierLeagueScorersMap(), fetchPremierLeagueAssistsMap());
  }

  const [mainParsed, clubDir, plScorersMap, plAssistsMap] = await Promise.all(jobs);
  const html = mainParsed && mainParsed.text && mainParsed.text["*"];
  if (!html) return null;

  const tables = parseWikitables(html);
  const seasons = parseGenericArchiveTable(leagueKey, tables);

  // Enrich Premier League seasons (1992-93+) with Golden Boot & Playmaker Assists
  if (leagueKey === "eng.1") {
    for (const s of seasons) {
      if (plScorersMap && plScorersMap.has(s.seasonKey)) {
        const sc = plScorersMap.get(s.seasonKey);
        if (!s.topScorer && sc.player) s.topScorer = sc.player;
        if (!s.topScorerGoals && sc.goals) s.topScorerGoals = sc.goals;
      }
      if (plAssistsMap && plAssistsMap.has(s.seasonKey)) {
        const arr = plAssistsMap.get(s.seasonKey);
        if (arr && arr.length) {
          s.topAssister = arr.map((x) => (x.club ? `${x.player} (${x.club})` : x.player)).join(" / ");
          s.topAssists = arr[0].assists;
        }
      }
    }
  }

  // Attach official club logos for champions, runners-up & all-time title chips
  for (const s of seasons) {
    const ch = findClubInDirectory(clubDir, s.champion);
    s.championLogo = ch ? ch.logo : "";
    s.championId = ch ? ch.id : "";
    const ru = findClubInDirectory(clubDir, s.runnerUp);
    s.runnerUpLogo = ru ? ru.logo : "";
  }

  // Sort newest first
  seasons.sort((a, b) => b.year - a.year);

  const hasScorers = seasons.some((s) => Boolean(s.topScorer));
  const hasAssists = seasons.some((s) => Boolean(s.topAssister));
  const allTimeTitles = buildAllTimeTitles(seasons).map((t) => {
    const hit = findClubInDirectory(clubDir, t.club);
    return { ...t, logo: hit ? hit.logo : "", teamId: hit ? hit.id : "" };
  });

  // Backfill missing logos for top All-Time Titles clubs and apply back to seasons
  const missingTitles = allTimeTitles.filter((t) => !t.logo);
  if (missingTitles.length > 0) {
    await runLogoPool(missingTitles, 5, async (t) => {
      const hit = await lookupEspnClubLogo(t.club);
      if (hit) {
        t.logo = hit.logo;
        t.teamId = hit.id;
      }
    });
    const backfilled = new Map(allTimeTitles.filter((t) => t.logo).map((t) => [normalizeClubKey(t.club), t]));
    for (const s of seasons) {
      if (!s.championLogo) {
        const hit = backfilled.get(normalizeClubKey(s.champion));
        if (hit) { s.championLogo = hit.logo; s.championId = hit.teamId; }
      }
      if (!s.runnerUpLogo) {
        const hit = backfilled.get(normalizeClubKey(s.runnerUp));
        if (hit) s.runnerUpLogo = hit.logo;
      }
    }
  }

  const payload = {
    ok: true,
    league: leagueKey,
    name: cfg.name,
    shortName: cfg.shortName,
    founded: cfg.founded,
    modernEra: cfg.modernEra || null,
    seasonCount: seasons.length,
    hasScorers,
    hasAssists,
    allTimeTitles,
    seasons,
    sourceUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(cfg.wikiPage)}`
  };

  if (seasons.length > 0) {
    LEAGUE_ARCHIVE_CACHE.set(leagueKey, { value: payload, expiresAt: Date.now() + ARCHIVE_TTL_MS });
    trimMap(LEAGUE_ARCHIVE_CACHE, MAX_ARCHIVE_CACHE);
  }
  return payload;
}

function extractLeadParagraphs(html, maxParagraphs = 3) {
  if (!html) return [];
  const pMatches = html.match(/<p[^>]*>[\s\S]*?<\/p>/gi) || [];
  const out = [];
  for (const p of pMatches) {
    const clean = stripCellHtml(p);
    if (clean.length < 55) continue;
    if (/^(coordinates:|mw-parser)/i.test(clean)) continue;
    out.push(clean.slice(0, 520));
    if (out.length >= maxParagraphs) break;
  }
  return out;
}

function parseStandingsFromTables(tables) {
  for (const tbl of tables) {
    const h = tbl.headers.map((x) => x.toLowerCase());
    const posIdx = findCol(h, [/^pos/, /^#/]);
    const teamIdx = findCol(h, [/^team/, /^club/]);
    const pldIdx = findCol(h, [/^pld$/, /^p$/, /^mp$/]);
    const ptsIdx = findCol(h, [/^pts$/, /points/]);
    if (teamIdx === -1 || pldIdx === -1 || ptsIdx === -1 || tbl.rows.length < 8) continue;

    const wIdx = findCol(h, [/^w$/, /^won$/]);
    const dIdx = findCol(h, [/^d$/, /^drawn$/]);
    const lIdx = findCol(h, [/^l$/, /^lost$/]);
    const gfIdx = findCol(h, [/^gf$/, /^f$/, /^for$/]);
    const gaIdx = findCol(h, [/^ga$/, /^a$/, /^against$/]);
    const gdIdx = findCol(h, [/^gd$/]);

    const rows = [];
    for (let i = 0; i < tbl.rows.length; i += 1) {
      const cells = tbl.rows[i].cells;
      const rawTeam = cells[teamIdx] || "";
      if (!rawTeam || /^team|club$/i.test(rawTeam)) continue;
      const isChamp = /\(C\)/i.test(rawTeam) || i === 0;
      const isRel = /\(R\)/i.test(rawTeam);
      const team = rawTeam.replace(/\s*\([A-Z,\s]+\)\s*/g, " ").replace(/\s+/g, " ").trim();
      const posRaw = posIdx !== -1 ? cleanGoalCount(cells[posIdx] || "") : String(rows.length + 1);
      rows.push({
        pos: Number(posRaw) || rows.length + 1,
        team,
        played: cleanGoalCount(cells[pldIdx] || ""),
        won: wIdx !== -1 ? cleanGoalCount(cells[wIdx] || "") : "",
        drawn: dIdx !== -1 ? cleanGoalCount(cells[dIdx] || "") : "",
        lost: lIdx !== -1 ? cleanGoalCount(cells[lIdx] || "") : "",
        gf: gfIdx !== -1 ? cleanGoalCount(cells[gfIdx] || "") : "",
        ga: gaIdx !== -1 ? cleanGoalCount(cells[gaIdx] || "") : "",
        gd: gdIdx !== -1 ? (cells[gdIdx] || "").replace(/[−–]/g, "-").trim() : "",
        points: cleanGoalCount(cells[ptsIdx] || ""),
        isChamp,
        isRelegated: isRel
      });
    }
    if (rows.length >= 8) return rows;
  }
  return [];
}

function parsePlayerStatTable(tables, valueRegex) {
  for (const tbl of tables) {
    const h = tbl.headers.map((x) => x.toLowerCase());
    const playerIdx = findCol(h, [/^player/, /^name/]);
    const valIdx = findCol(h, [valueRegex]);
    if (playerIdx === -1 || valIdx === -1) continue;
    const rankIdx = findCol(h, [/^rank/, /^pos/]);
    const clubIdx = findCol(h, [/^club/, /^team/]);

    const out = [];
    for (const row of tbl.rows) {
      const player = (row.cells[playerIdx] || "").trim();
      const val = cleanGoalCount(row.cells[valIdx] || "");
      if (!player || !val || /^(player|name|total)$/i.test(player)) continue;
      out.push({
        rank: rankIdx !== -1 ? cleanGoalCount(row.cells[rankIdx] || "") : String(out.length + 1),
        player,
        club: clubIdx !== -1 ? cleanClubName(row.cells[clubIdx] || "") : "",
        value: val
      });
      if (out.length >= 15) break;
    }
    if (out.length > 0) return out;
  }
  return [];
}

async function loadSeasonDetail(leagueKey, wikiPage, seasonLabel) {
  if (!isSafeWikiPage(wikiPage)) return null;
  const cacheKey = `${leagueKey}:${wikiPage}`;
  const cached = SEASON_DETAIL_CACHE.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.value;

  const [secParsed, leadParsed] = await Promise.all([
    wikiFetch(wikiPage, "&prop=sections"),
    wikiFetch(wikiPage, "&prop=text&section=0")
  ]);

  if (!secParsed && !leadParsed) return null;

  const title = (secParsed && secParsed.title) || (leadParsed && leadParsed.title) || wikiPage.replace(/_/g, " ");
  const leadHtml = leadParsed && leadParsed.text && leadParsed.text["*"];
  const summaryParagraphs = extractLeadParagraphs(leadHtml, 3);

  const sections = (secParsed && Array.isArray(secParsed.sections)) ? secParsed.sections : [];
  const wantedIndices = new Set();

  const pickSection = (re) => {
    const found = sections.find((s) => re.test(String(s.line || "")));
    if (found && found.index) wantedIndices.add(String(found.index));
  };

  pickSection(/^(league table|final standings|standings|final table)$/i);
  pickSection(/^season statistics$/i);
  if (wantedIndices.size < 2) {
    pickSection(/^(top scorers|top goalscorers|goalscorers)$/i);
    pickSection(/^(top assists|assists)$/i);
    pickSection(/^clean sheets$/i);
  } else {
    // Also grab dedicated Top assists / Top scorers if separate top-level sections exist
    const assistSec = sections.find((s) => /^(top assists|assists)$/i.test(String(s.line || "")) && Number(s.toclevel) <= 2);
    if (assistSec) wantedIndices.add(String(assistSec.index));
  }

  const indicesToFetch = [...wantedIndices].slice(0, 4);
  const sectionResults = await Promise.all(
    indicesToFetch.map((idx) => wikiFetch(wikiPage, `&prop=text&section=${encodeURIComponent(idx)}`))
  );

  const allTables = [];
  for (const sr of sectionResults) {
    const html = sr && sr.text && sr.text["*"];
    if (html) allTables.push(...parseWikitables(html));
  }

  const standings = await enrichStandingsLogos(parseStandingsFromTables(allTables), leagueKey);
  const topScorers = parsePlayerStatTable(allTables, /^goals?$/);
  let topAssists = parsePlayerStatTable(allTables, /^assists?$/);
  const cleanSheets = parsePlayerStatTable(allTables, /clean\s*sheets?/);

  // Enrich Premier League seasons with official Playmaker Assists when wiki page lacks an assists table
  if (leagueKey === "eng.1" && topAssists.length === 0) {
    const sKey = normalizeSeasonKey(seasonLabel || title);
    const plAssistsMap = await fetchPremierLeagueAssistsMap();
    if (plAssistsMap.has(sKey)) {
      topAssists = plAssistsMap.get(sKey).map((a, idx) => ({
        rank: String(idx + 1),
        player: a.player,
        club: a.club,
        value: a.assists
      }));
    }
  }

  const payload = {
    ok: true,
    league: leagueKey,
    wikiPage,
    season: seasonLabel || title,
    title,
    summaryParagraphs,
    standings,
    topScorers,
    topAssists,
    cleanSheets,
    wikiUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(wikiPage)}`
  };

  SEASON_DETAIL_CACHE.set(cacheKey, { value: payload, expiresAt: Date.now() + SEASON_TTL_MS });
  trimMap(SEASON_DETAIL_CACHE, MAX_SEASON_CACHE);
  return payload;
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const leagueKey = cleanParam(req.query && req.query.league, 40).toLowerCase() || "eng.1";
  const wikiPage = cleanParam(req.query && req.query.wikiPage, 140);
  const seasonLabel = cleanParam(req.query && req.query.season, 40);

  if (wikiPage) {
    if (!isSafeWikiPage(wikiPage)) {
      return res.status(400).json({ error: "Invalid wikiPage parameter" });
    }
    const detail = await loadSeasonDetail(leagueKey, wikiPage, seasonLabel);
    if (!detail) {
      return res.status(404).json({ error: "Season archive unavailable" });
    }
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=86400, stale-while-revalidate=86400");
    return res.status(200).json(detail);
  }

  if (!HISTORY_LEAGUES[leagueKey]) {
    return res.status(400).json({
      error: "Unsupported league",
      supportedLeagues: Object.keys(HISTORY_LEAGUES)
    });
  }

  const archive = await loadLeagueArchive(leagueKey);
  if (!archive) {
    return res.status(502).json({ error: "Could not load league history right now" });
  }

  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=21600, stale-while-revalidate=21600");
  return res.status(200).json(archive);
};
