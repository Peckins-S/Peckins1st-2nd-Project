const aiAnalyst = require("./ai-analyst");

const MAX_BODY_BYTES = 64 * 1024;
const PLAYER_CACHE = new Map();
const MAX_PLAYER_CACHE = 150;
const PLAYER_TTL_MS = 6 * 60 * 60 * 1000;
const WIKI_UA = "90PlusMinutes/1.0 (https://peckins1st-2nd-project.vercel.app; peckinssmart@gmail.com)";

const CLUB_STOP_WORDS = new Set([
  "why", "what", "who", "how", "when", "where", "which", "yes", "yeah", "yep",
  "no", "nah", "nope", "ok", "okay", "cool", "nice", "thanks", "thank", "hi",
  "hey", "hello", "yo", "sup", "help", "more", "again", "else", "really", "wow",
  "lol", "lmao", "haha", "true", "false", "agree", "disagree", "defense",
  "defence", "attack", "form", "table", "standings", "points", "injuries",
  "injury", "fitness", "transfers", "transfer", "rumours", "rumors", "news",
  "headlines", "squad", "roster", "manager", "coach", "boss", "tactics",
  "formation", "stadium", "ground", "history", "trophies", "rating", "rate",
  "grade", "cooked", "washed", "good", "bad", "next", "match", "fixture",
  "fixtures", "schedule", "home", "away", "youngest", "oldest", "best", "worst",
  "title", "relegation", "europe", "ucl", "sign", "buy", "sell", "january",
  "window", "midfielder", "midfield", "defender", "striker", "forward",
  "winger", "goalkeeper", "keeper", "players", "player", "team", "club", "them",
  "they", "their", "this", "that", "about", "tell", "me", "should", "could",
  "would", "will", "can", "are", "is", "do", "does", "did", "was", "were",
  "for", "with", "and", "the", "from", "into", "out", "over", "under", "please",
  "bro", "mate", "man", "guy", "one", "two", "him", "her", "his", "its", "my"
]);

function cleanStr(value, maxLen = 320) {
  if (value == null) return "";
  return String(value).replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function normText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escapeRegExp(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function sanitizeHistory(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const role = item.role === "assistant" ? "assistant" : item.role === "user" ? "user" : null;
      const text = cleanStr(item.text || item.content || "", 800);
      return role && text ? { role, text } : null;
    })
    .filter(Boolean)
    .slice(-12);
}

function buildCompactClubContext(clubData) {
  const d = clubData && typeof clubData === "object" ? clubData : {};
  return {
    club: d.name || "",
    league: d.leagueName || "",
    venue: d.venue || "",
    standingsPosition: d.rank ?? null,
    totalTeams: d.totalTeams ?? null,
    played: d.played ?? 0,
    record: { wins: d.wins ?? 0, draws: d.draws ?? 0, losses: d.losses ?? 0 },
    goalsFor: d.goalsFor ?? null,
    goalsAgainst: d.goalsAgainst ?? null,
    goalDifference: d.goalDifference ?? "",
    points: d.points ?? 0,
    ppg: d.ppg ?? "",
    pointsToFirst: d.pointsToFirst ?? null,
    pointsAboveDrop: d.pointsAboveDrop ?? null,
    homeRecord: d.homeRecord || null,
    awayRecord: d.awayRecord || null,
    recentForm: Array.isArray(d.recentResults) ? d.recentResults.slice(-8) : [],
    upcomingMatches: Array.isArray(d.upcomingMatches) ? d.upcomingMatches.slice(0, 4) : [],
    topScorer: d.topScorer || null,
    topAssister: d.topAssister || null,
    topKeeper: d.topKeeper || null,
    avgAge: d.avgAge ?? null,
    squadSize: d.squadSize ?? null,
    squad: Array.isArray(d.squad) ? d.squad.slice(0, 28) : (Array.isArray(d.keyPlayers) ? d.keyPlayers.slice(0, 12) : []),
    injuries: Array.isArray(d.injuries) ? d.injuries.slice(0, 10) : [],
    transferRumours: Array.isArray(d.rumours) ? d.rumours.slice(0, 6) : [],
    headlines: Array.isArray(d.headlines) ? d.headlines.slice(0, 4) : [],
    leagueTable: Array.isArray(d.leagueTable) ? d.leagueTable.slice(0, 20) : []
  };
}

function buildSystemInstruction(clubData) {
  const compact = buildCompactClubContext(clubData);
  return [
    "You are 90+ AI Scout, a concise football analyst.",
    "Answer the user's exact question directly using the provided club data.",
    "Always pay attention to the conversation history for follow-up questions.",
    "If the user asks about a specific player or rumour, focus on that player and how they fit the club's current needs.",
    "Do not return generic stats unless they directly support your answer.",
    "Sound natural, sharp, and conversational — like a real football analyst chatting with a fan. Keep replies concise (1 to 3 short paragraphs; you may use **bold** for key names and numbers). Never invent stats, scores, injuries, or rumours that aren't grounded in the data or well-established football facts.",
    'Respond in strict JSON with this exact shape: {"reply": "string", "followUps": ["short follow-up 1", "short follow-up 2", "short follow-up 3"]}',
    "",
    "LIVE_CLUB_DATA_JSON:",
    JSON.stringify(compact)
  ].join("\n");
}

function parseLlmJsonOutput(rawText) {
  const trimmed = String(rawText || "").trim();
  if (!trimmed) return null;
  try {
    const cleaned = trimmed.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    const parsed = JSON.parse(cleaned);
    if (parsed && typeof parsed.reply === "string" && parsed.reply.trim()) {
      const followUps = Array.isArray(parsed.followUps)
        ? parsed.followUps.map((q) => cleanStr(q, 70)).filter(Boolean).slice(0, 3)
        : [];
      return {
        reply: parsed.reply.replace(/\r\n/g, "\n").trim().slice(0, 1800),
        followUps
      };
    }
  } catch {
    // Fall through to plain text reply
  }
  return {
    reply: trimmed.slice(0, 1800),
    followUps: []
  };
}

async function callExternalLlm(systemInstruction, history, message) {
  const geminiKey = process.env.GEMINI_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  if (!geminiKey && !groqKey && !openaiKey) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 11000);

  try {
    if (geminiKey) {
      const contents = [
        ...history.map((turn) => ({
          role: turn.role === "assistant" ? "model" : "user",
          parts: [{ text: turn.text }]
        })),
        { role: "user", parts: [{ text: message }] }
      ];
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents,
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.72,
              maxOutputTokens: 850
            }
          })
        }
      );
      if (resp.ok) {
        const json = await resp.json();
        const text = json && json.candidates && json.candidates[0] && json.candidates[0].content
          && json.candidates[0].content.parts && json.candidates[0].content.parts[0]
          && json.candidates[0].content.parts[0].text;
        const parsed = parseLlmJsonOutput(text);
        if (parsed) return { ...parsed, engine: "gemini", liveLlm: true };
      }
    }

    if (groqKey) {
      const messages = [
        { role: "system", content: systemInstruction },
        ...history.map((turn) => ({ role: turn.role, content: turn.text })),
        { role: "user", content: message }
      ];
      const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          response_format: { type: "json_object" },
          temperature: 0.72,
          max_tokens: 850,
          messages
        })
      });
      if (resp.ok) {
        const json = await resp.json();
        const text = json && json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content;
        const parsed = parseLlmJsonOutput(text);
        if (parsed) return { ...parsed, engine: "groq", liveLlm: true };
      }
    }

    if (openaiKey) {
      const messages = [
        { role: "system", content: systemInstruction },
        ...history.map((turn) => ({ role: turn.role, content: turn.text })),
        { role: "user", content: message }
      ];
      const resp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: "gpt-4o-mini",
          response_format: { type: "json_object" },
          temperature: 0.72,
          max_tokens: 850,
          messages
        })
      });
      if (resp.ok) {
        const json = await resp.json();
        const text = json && json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content;
        const parsed = parseLlmJsonOutput(text);
        if (parsed) return { ...parsed, engine: "openai", liveLlm: true };
      }
    }
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
  return null;
}

function extractTargetFootballerName(message, clubData, history) {
  const raw = String(message || "").trim();
  const q = normText(raw);
  const words = q.replace(/[^a-z0-9\s'-]/g, " ").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return null;

  // Build clue corpus from previous assistant message and live rumours
  const lastAssistant = [...(history || [])].reverse().find((m) => m.role === "assistant");
  const rumourText = (Array.isArray(clubData.rumours) ? clubData.rumours : [])
    .map((r) => `${r && r.title ? r.title : ""}`)
    .join(" ");
  const clueCorpus = normText(`${lastAssistant ? lastAssistant.text : ""} ${rumourText}`);

  // Skip if it clearly matches a club inside the league table
  const clubNames = Array.isArray(clubData.leagueTable)
    ? clubData.leagueTable.map((t) => normText(t && t.name)).filter(Boolean)
    : [];
  if (clubNames.some((cn) => words.some((w) => w.length >= 4 && cn.includes(w)))) {
    // Allow explicit "should they sign X" even if substring collides
    if (!/\b(sign|about|fit|target)\b/i.test(q)) return null;
  }

  // Pattern 1: "what about X", "tell me about X", "should they sign X", "is X good", "how about X", "thoughts on X"
  const explicitMatch = raw.match(/(?:what about|how about|tell me about|thoughts on|opinion on|should (?:they|we|united|[a-z ]+) sign|would you sign|is|check|info on)\s+([A-Za-zÀ-ÿ'’.-]+(?:\s+[A-Za-zÀ-ÿ'’.-]+){0,2})/i);
  if (explicitMatch && explicitMatch[1]) {
    const candidate = explicitMatch[1]
      .replace(/\b(good|bad|worth|better|injured|fit|leaving|coming|linked|available)\b.*$/i, "")
      .replace(/[?.!,]+$/g, "")
      .trim();
    const candTokens = normText(candidate).split(/\s+/).filter((t) => t.length >= 3 && !CLUB_STOP_WORDS.has(t));
    if (candTokens.length >= 1) {
      return candidate;
    }
  }

  // Pattern 2: Short 1-2 word follow-up like "quansah?", "john stones?", "nusa?"
  const meaningful = words.filter((w) => w.length >= 3 && !CLUB_STOP_WORDS.has(w));
  if (words.length <= 3 && meaningful.length >= 1 && meaningful.length <= 2) {
    const token = meaningful[meaningful.length - 1];
    const inSquad = (Array.isArray(clubData.squad) ? clubData.squad : [])
      .some((p) => p && normText(p.name).includes(token));
    if (!inSquad) {
      if (clueCorpus.includes(token) || (words.length <= 2 && raw.includes("?"))) {
        return meaningful.join(" ");
      }
      if (words.length === 1 && token.length >= 4 && !CLUB_STOP_WORDS.has(token)) {
        return token;
      }
    }
  }

  // Pattern 3: Any word from the query directly appears as a capitalized name in rumours or last assistant reply
  const rumourCandidates = Array.from(
    String(`${lastAssistant ? lastAssistant.text : ""} ${rumourText}`).matchAll(/\b([A-Z][a-z]{3,}(?:\s+[A-Z][a-z]{3,})?)\b/g),
    (m) => m[1]
  );
  for (const name of rumourCandidates) {
    const normName = normText(name);
    if (CLUB_STOP_WORDS.has(normName) || normText(clubData.name || "").includes(normName)) continue;
    const parts = normName.split(/\s+/);
    if (parts.some((p) => p.length >= 4 && !CLUB_STOP_WORDS.has(p) && new RegExp(`\\b${escapeRegExp(p)}\\b`).test(q))) {
      return name;
    }
  }

  return null;
}

async function fetchFootballerBio(targetName, clueContext = "") {
  const cleanName = cleanStr(targetName, 60);
  if (!cleanName) return null;
  const key = normText(cleanName);
  const cached = PLAYER_CACHE.get(key);
  if (cached && cached.expiresAt > Date.now()) return cached.data;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);
  try {
    const searchQuery = `${cleanName} footballer`;
    const sUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchQuery)}&srlimit=5&format=json`;
    const sResp = await fetch(sUrl, { headers: { "User-Agent": WIKI_UA }, signal: controller.signal });
    if (!sResp.ok) return null;
    const sJson = await sResp.json();
    const hits = (sJson && sJson.query && Array.isArray(sJson.query.search)) ? sJson.query.search : [];
    if (!hits.length) return null;

    const targetTokens = normText(cleanName).split(/\s+/).filter((t) => t.length >= 3);
    const clueNorm = normText(clueContext);
    const scored = hits.map((h) => {
      const titleNorm = normText(h.title || "");
      const snipNorm = normText(String(h.snippet || "").replace(/<[^>]+>/g, ""));
      let score = 0;
      if (targetTokens.every((t) => titleNorm.includes(t))) score += 50;
      else if (targetTokens.some((t) => titleNorm.includes(t))) score += 20;
      if (/\b(footballer|soccer|defender|centre-back|center-back|midfielder|forward|striker|winger|goalkeeper)\b/.test(snipNorm)) score += 30;
      if (/\b(premier league|la liga|bundesliga|serie a|ligue 1|england|france|germany|spain|brazil|liverpool|manchester|arsenal|chelsea|barcelona|madrid|bayern|psg|bayer|leipzig|rb)\b/.test(snipNorm)) score += 12;
      if (/\b(actor|politician|singer|band|album|film|movie|village|town|river|cricket|rugby|baseball|basketball)\b/.test(`${titleNorm} ${snipNorm}`)) score -= 60;
      if (clueNorm && titleNorm.split(/\s+/).some((w) => w.length >= 4 && clueNorm.includes(w))) score += 10;
      return { title: h.title, score };
    }).sort((a, b) => b.score - a.score);

    const best = scored[0];
    if (!best || best.score < 25) return null;

    const pUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&titles=${encodeURIComponent(best.title)}&redirects=1&format=json`;
    const pResp = await fetch(pUrl, { headers: { "User-Agent": WIKI_UA }, signal: controller.signal });
    if (!pResp.ok) return null;
    const pJson = await pResp.json();
    const pages = pJson && pJson.query && pJson.query.pages;
    if (!pages) return null;
    const page = Object.values(pages)[0];
    const extract = String((page && page.extract) || "").replace(/\s+/g, " ").trim();
    if (!extract || !/\b(football|soccer|defender|midfielder|forward|striker|winger|goalkeeper|club|league)\b/i.test(extract.slice(0, 320))) {
      return null;
    }
    const sentences = extract.match(/[^.!?]+[.!?]+/g) || [extract];
    const cleanTitle = String(page.title || best.title).replace(/\s*\(footballer[^)]*\)\s*/i, "").trim();
    const data = {
      name: cleanTitle,
      bio: sentences.slice(0, 2).join(" ").trim().slice(0, 360),
      fullIntro: extract.slice(0, 600)
    };
    while (PLAYER_CACHE.size >= MAX_PLAYER_CACHE) PLAYER_CACHE.delete(PLAYER_CACHE.keys().next().value);
    PLAYER_CACHE.set(key, { data, expiresAt: Date.now() + PLAYER_TTL_MS });
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

function buildFitAnalysis(bioText, clubData) {
  const clubName = cleanStr(clubData.name, 60) || "this club";
  const bio = normText(bioText);
  const played = Number(clubData.played) || 0;
  const gf = clubData.goalsFor != null ? Number(clubData.goalsFor) : null;
  const ga = clubData.goalsAgainst != null ? Number(clubData.goalsAgainst) : null;
  const gfpg = played > 0 && gf !== null ? gf / played : null;
  const gapg = played > 0 && ga !== null ? ga / played : null;

  const isDefender = /\b(centre-back|center-back|defender|full-back|left-back|right-back|wing-back)\b/.test(bio);
  const isMidfielder = /\b(midfielder|defensive midfielder|attacking midfielder|central midfielder|playmaker)\b/.test(bio);
  const isAttacker = /\b(forward|striker|winger|attacker)\b/.test(bio);
  const isKeeper = /\b(goalkeeper)\b/.test(bio);

  if (isDefender) {
    if (gapg !== null && gapg >= 1.4) {
      return `**How he fits ${clubName}:** That's actually a direct match for their biggest weakness — ${clubName} are conceding **${gapg.toFixed(2)} goals/game** (${ga} in ${played}), so adding defensive athleticism and composure at the back makes total sense.`;
    }
    return `**How he fits ${clubName}:** He'd add quality rotation and long-term depth to the backline${gapg !== null ? ` alongside a defense allowing **${gapg.toFixed(2)}/game**` : ""}.`;
  }
  if (isAttacker) {
    if (gfpg !== null && gfpg <= 1.4) {
      return `**How he fits ${clubName}:** ${clubName} have scored just **${gfpg.toFixed(2)} goals/game** (${gf} in ${played}), so adding an attacking threat who brings pace and end product directly targets their biggest problem up front.`;
    }
    return `**How he fits ${clubName}:** He'd sharpen competition in the final third${gfpg !== null ? `, giving extra firepower to an attack averaging **${gfpg.toFixed(2)}/game**` : ""}.`;
  }
  if (isMidfielder) {
    if (gapg !== null && gapg >= 1.45) {
      return `**How he fits ${clubName}:** Control and ball progression in midfield matter huge right now with ${clubName} shipping **${gapg.toFixed(2)} goals/game** — a midfielder who shields the defense and links play could steady the whole team.`;
    }
    return `**How he fits ${clubName}:** He'd boost midfield energy, ball retention, and depth across a demanding fixture list.`;
  }
  if (isKeeper) {
    return `**How he fits ${clubName}:** Bringing in another reliable shot-stopper increases competition between the posts${gapg !== null ? ` for a defense allowing **${gapg.toFixed(2)}/game**` : ""}.`;
  }
  return `**How he fits ${clubName}:** He'd be an intriguing option depending on the fee and role — especially alongside ${clubName}'s current push in ${clubData.leagueName || "the league"}.`;
}

async function tryRumourOrEntityFollowUp(clubData, message, history) {
  const targetName = extractTargetFootballerName(message, clubData, history);
  if (!targetName) return null;

  const rumours = Array.isArray(clubData.rumours) ? clubData.rumours : [];
  const targetNorm = normText(targetName);
  const targetLast = targetNorm.split(/\s+/).pop() || targetNorm;
  const linkedRumour = rumours.find((r) => r && normText(r.title || "").includes(targetLast)) || null;
  const clueContext = linkedRumour ? linkedRumour.title : "";

  const bio = await fetchFootballerBio(targetName, clueContext);
  if (!bio) return null;

  const fit = buildFitAnalysis(`${bio.fullIntro} ${bio.bio}`, clubData);
  const parts = [`**${bio.name}** — ${bio.bio}`, fit];
  if (linkedRumour) {
    parts.push(`**Linked rumour:** “${linkedRumour.title}”`);
  }

  // Suggest another player mentioned in the same rumour if available
  const otherRumourNames = [];
  if (linkedRumour && linkedRumour.title) {
    for (const m of linkedRumour.title.matchAll(/\b([A-Z][a-z]{4,})\b/g)) {
      const candidate = m[1];
      const cn = normText(candidate);
      if (!CLUB_STOP_WORDS.has(cn) && !normText(bio.name).includes(cn) && !normText(clubData.name || "").includes(cn) && !/^(football|transfer|rumour|rumors|january|window|preview|budget|united|manchester|arsenal|liverpool|chelsea|potential|exits|needs)$/.test(cn)) {
        otherRumourNames.push(candidate);
      }
    }
  }
  const followUps = [
    otherRumourNames[0] ? `What about ${otherRumourNames[0]}?` : "Who else are they linked with?",
    "Rate their season out of 10",
    "Why are they in this situation?"
  ];

  return {
    reply: parts.join("\n\n"),
    followUps,
    engine: "90+ AI Scout",
    liveLlm: false
  };
}

module.exports = async function scoutHandler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  let body = req.body;
  if (typeof body === "string") {
    if (body.length > MAX_BODY_BYTES) {
      return res.status(413).json({ error: "Request payload too large." });
    }
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON payload." });
    }
  }
  if (!body || typeof body !== "object") {
    return res.status(400).json({ error: "Missing request body." });
  }
  try {
    if (JSON.stringify(body).length > MAX_BODY_BYTES) {
      return res.status(413).json({ error: "Request payload too large." });
    }
  } catch {
    return res.status(400).json({ error: "Invalid request payload." });
  }

  const clubData = (body.clubData && typeof body.clubData === "object")
    ? body.clubData
    : (body.data && typeof body.data === "object" ? body.data : null);
  const message = cleanStr(body.message, 320);
  if (!clubData) {
    return res.status(400).json({ error: "Missing clubData object." });
  }
  if (!message) {
    return res.status(400).json({ error: "Please enter a message for 90+ AI Scout." });
  }

  const history = sanitizeHistory(body.history);

  // 1. Primary path: Real multi-turn LLM (Gemini / Groq / OpenAI) via Vercel Environment Variables
  const systemInstruction = buildSystemInstruction(clubData);
  const llmResult = await callExternalLlm(systemInstruction, history, message);
  if (llmResult) {
    return res.status(200).json(llmResult);
  }

  // 2. Smart fallback path (before an API key is configured): handle player & rumour follow-ups like "quansah?"
  const entityFollowUp = await tryRumourOrEntityFollowUp(clubData, message, history);
  if (entityFollowUp) {
    return res.status(200).json(entityFollowUp);
  }

  // 3. Structured club-data fallback
  const wikiFacts = aiAnalyst.WIKI_INTENT_RE && aiAnalyst.WIKI_INTENT_RE.test(message) && aiAnalyst.fetchClubWikiFacts
    ? await aiAnalyst.fetchClubWikiFacts(clubData.name)
    : null;
  const fallback = aiAnalyst.generateClubChatReply(clubData, message, history, wikiFacts);
  return res.status(200).json({ ...fallback, liveLlm: false });
};
