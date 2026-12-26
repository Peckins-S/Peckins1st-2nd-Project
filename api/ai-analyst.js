const CACHE = new Map();
const MAX_CACHE_ENTRIES = 200;
const CACHE_TTL_MS = 10 * 60 * 1000;
const MAX_BODY_BYTES = 16 * 1024;

function trimCache() {
  while (CACHE.size > MAX_CACHE_ENTRIES) {
    CACHE.delete(CACHE.keys().next().value);
  }
}

function cleanStr(value, maxLen = 120) {
  if (value == null) return "";
  return String(value).replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function cleanNum(value, fallback = null) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function ordinal(rank) {
  const n = Number(rank);
  if (!Number.isFinite(n) || n <= 0) return "";
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  const mod10 = n % 10;
  if (mod10 === 1) return `${n}st`;
  if (mod10 === 2) return `${n}nd`;
  if (mod10 === 3) return `${n}rd`;
  return `${n}th`;
}

function sanitizeBriefing(raw) {
  if (!raw || typeof raw !== "object") return null;
  const badge = cleanStr(raw.badge, 48);
  const headline = cleanStr(raw.headline, 120);
  const summary = cleanStr(raw.summary, 650);
  const outlook = cleanStr(raw.outlook, 320);
  const highlights = Array.isArray(raw.highlights)
    ? raw.highlights.map((item) => cleanStr(item, 220)).filter(Boolean).slice(0, 4)
    : [];
  if (!badge || !headline || !summary || !highlights.length || !outlook) return null;
  return { badge, headline, summary, highlights, outlook };
}

function buildCacheKey(kind, data) {
  const id = cleanStr(data.id || data.name || "unknown", 64).toLowerCase();
  if (kind === "club") {
    return `club:${id}:${cleanNum(data.rank, 0)}:${cleanNum(data.played, 0)}:${cleanNum(data.points, 0)}:${cleanNum(data.goalsFor, 0)}-${cleanNum(data.goalsAgainst, 0)}`;
  }
  return `player:${cleanStr(data.context, 16)}:${id}:${cleanNum(data.appearances, 0)}:${cleanNum(data.goals, 0)}:${cleanNum(data.assists, 0)}:${cleanNum(data.rating, 0)}`;
}

function generateClubBriefing(d) {
  const name = cleanStr(d.name, 80) || "This club";
  const leagueName = cleanStr(d.leagueName, 80) || "the league";
  const rank = cleanNum(d.rank);
  const totalTeams = cleanNum(d.totalTeams);
  const played = cleanNum(d.played, 0);
  const wins = cleanNum(d.wins, 0);
  const draws = cleanNum(d.draws, 0);
  const losses = cleanNum(d.losses, 0);
  const gf = cleanNum(d.goalsFor);
  const ga = cleanNum(d.goalsAgainst);
  const gd = cleanStr(d.goalDifference, 12);
  const points = cleanNum(d.points, 0);
  const ppg = played > 0 ? (points / played).toFixed(2) : cleanStr(d.ppg, 10);
  const pointsToFirst = cleanNum(d.pointsToFirst);
  const pointsAboveDrop = cleanNum(d.pointsAboveDrop);
  const avgAge = cleanNum(d.avgAge);
  const headlineNews = cleanStr(d.headline, 140);

  const recent = Array.isArray(d.recentResults) ? d.recentResults.slice(-5) : [];
  const recWins = recent.filter((r) => r && r.result === "W").length;
  const recDraws = recent.filter((r) => r && r.result === "D").length;
  const recLosses = recent.filter((r) => r && r.result === "L").length;
  const recGf = recent.reduce((sum, r) => sum + (cleanNum(r && r.teamScore, 0) || 0), 0);
  const recGa = recent.reduce((sum, r) => sum + (cleanNum(r && r.oppScore, 0) || 0), 0);
  const formStr = recent.map((r) => cleanStr(r && r.result, 1) || "•").join("");

  const topScorer = d.topScorer && cleanStr(d.topScorer.name, 60)
    ? { name: cleanStr(d.topScorer.name, 60), goals: cleanNum(d.topScorer.goals, 0) }
    : null;
  const topAssister = d.topAssister && cleanStr(d.topAssister.name, 60)
    ? { name: cleanStr(d.topAssister.name, 60), assists: cleanNum(d.topAssister.assists, 0) }
    : null;
  const topKeeper = d.topKeeper && cleanStr(d.topKeeper.name, 60)
    ? { name: cleanStr(d.topKeeper.name, 60), saves: cleanNum(d.topKeeper.saves, 0) }
    : null;
  const nextMatch = d.nextMatch && cleanStr(d.nextMatch.opponent, 70)
    ? {
        opponent: cleanStr(d.nextMatch.opponent, 70),
        isHome: Boolean(d.nextMatch.isHome),
        league: cleanStr(d.nextMatch.league, 70) || leagueName
      }
    : null;

  let badge = "⚽ Season Snapshot";
  let headline = `${name} navigating the ${leagueName} campaign`;
  let raceContext = `sitting in a competitive stretch of ${leagueName}`;

  if (rank === 1) {
    badge = "🏆 League Leaders";
    headline = `${name} are setting the pace in ${leagueName}`;
    raceContext = `leading the ${leagueName} table outright on ${points} points`;
  } else if (rank && totalTeams && rank >= totalTeams - 2) {
    badge = "🚨 Relegation Battle";
    headline = `${name} fighting for survival near the drop zone`;
    const gapText = pointsAboveDrop !== null && pointsAboveDrop < 0
      ? `currently ${Math.abs(pointsAboveDrop)} point${Math.abs(pointsAboveDrop) === 1 ? "" : "s"} adrift of safety`
      : "inside the bottom three";
    raceContext = `${gapText} and badly needing points to climb out of trouble`;
  } else if (rank && totalTeams && pointsAboveDrop !== null && pointsAboveDrop >= 0 && pointsAboveDrop <= 4 && rank > Math.floor(totalTeams / 2)) {
    badge = "⚠️ Looking Over Their Shoulder";
    headline = `${name} need cushion away from the bottom three`;
    raceContext = `holding a slim ${pointsAboveDrop}-point gap above the relegation places`;
  } else if (rank && rank <= 4 && pointsToFirst !== null && pointsToFirst <= 5) {
    badge = "🏆 Title Race Contenders";
    headline = `${name} firmly in the ${leagueName} title hunt`;
    raceContext = `just ${pointsToFirst} point${pointsToFirst === 1 ? "" : "s"} off top spot`;
  } else if (rank && rank <= 4) {
    badge = "🔥 Top-4 Push";
    headline = `${name} holding strong inside the top four`;
    raceContext = `occupying a prime Champions League spot at ${ordinal(rank)} place`;
  } else if (rank && rank <= 7) {
    badge = "🎯 European Qualification Hunt";
    headline = `${name} chasing the European spots`;
    raceContext = `well positioned in ${ordinal(rank)} place to push for European football`;
  } else if (rank) {
    badge = "⚖️ Mid-Table Stability";
    headline = `${name} building consistency in ${leagueName}`;
    raceContext = `placed ${ordinal(rank)}${totalTeams ? ` of ${totalTeams}` : ""} in the standings`;
  }

  if (recent.length >= 4 && recWins >= 4) {
    badge = rank === 1 ? "🏆 Unstoppable Leaders" : "🔥 Red-Hot Form";
  } else if (recent.length >= 4 && recLosses >= 3 && badge !== "🚨 Relegation Battle") {
    badge = "📉 Rough Patch";
  }

  const recordSentence = played > 0
    ? `With ${points} points from ${played} matches (${wins}W-${draws}D-${losses}L, ${ppg} PPG), ${name} are ${raceContext}.`
    : `${name} are ${raceContext}.`;

  let momentumSentence = "";
  if (recent.length) {
    const mood = recWins >= 3
      ? "riding strong winning momentum"
      : recLosses >= 3
        ? "struggling to turn performances into points"
        : recWins === recLosses
          ? "showing mixed, up-and-down form"
          : "staying tough to beat";
    momentumSentence = ` Across their last ${recent.length} games (${formStr}), they are ${mood} with ${recWins}W-${recDraws}D-${recLosses}L, scoring ${recGf} and conceding ${recGa}.`;
  }

  const summary = `${recordSentence}${momentumSentence}`;

  const highlights = [];
  if (played > 0 && gf !== null && ga !== null) {
    const gfpg = (gf / played).toFixed(2);
    const gapg = (ga / played).toFixed(2);
    const styleNote = Number(gfpg) >= 1.9
      ? "free-scoring attack"
      : Number(gapg) <= 0.9
        ? "rock-solid back line"
        : Number(gapg) >= 1.6
          ? "vulnerable defense"
          : "balanced two-way profile";
    highlights.push(`Attack & Defense: ${styleNote} — ${gf} scored (${gfpg}/gm) and ${ga} conceded (${gapg}/gm)${gd ? `, GD ${gd}` : ""}.`);
  }

  const starBits = [];
  if (topScorer && topScorer.goals > 0) starBits.push(`${topScorer.name} leads scoring (${topScorer.goals}G)`);
  if (topAssister && topAssister.assists > 0) starBits.push(`${topAssister.name} drives creativity (${topAssister.assists}A)`);
  if (topKeeper && topKeeper.saves > 0) starBits.push(`${topKeeper.name} has ${topKeeper.saves} saves`);
  if (starBits.length) {
    highlights.push(`Key Drivers: ${starBits.join(" · ")}${avgAge ? ` (squad avg age ${avgAge.toFixed(1)})` : ""}.`);
  } else if (avgAge) {
    highlights.push(`Squad Profile: Average squad age sits at ${avgAge.toFixed(1)} years.`);
  }

  if (recent.length) {
    const last = recent[recent.length - 1];
    const opp = cleanStr(last && last.opponent, 50) || "their last opponent";
    const score = `${cleanNum(last && last.teamScore, 0)}–${cleanNum(last && last.oppScore, 0)}`;
    const outcomeWord = last.result === "W" ? "beat" : last.result === "L" ? "fell to" : "drew with";
    highlights.push(`Latest Result: ${name} ${outcomeWord} ${opp} (${score}) in their most recent outing.`);
  }

  if (headlineNews && highlights.length < 4) {
    highlights.push(`Around the Club: "${headlineNews}"`);
  }

  if (!highlights.length) {
    highlights.push(`Competition Context: Tracking live ${leagueName} fixtures, squad stats, and form for ${name}.`);
  }

  let outlook = `Keep an eye on ${name}'s defensive control and finishing efficiency in their upcoming ${leagueName} run.`;
  if (nextMatch) {
    const venue = nextMatch.isHome ? "at home against" : "away to";
    const stakes = rank === 1
      ? "Taking all three points keeps the pressure firmly on every chasing rival."
      : (rank && totalTeams && rank >= totalTeams - 2)
        ? "It is a huge opportunity to grab vital survival points and spark a turnaround."
        : "A strong result here would boost momentum in the standings.";
    outlook = `Next up: ${name} go ${venue} ${nextMatch.opponent} (${nextMatch.league}). ${stakes}`;
  }

  return { badge, headline, summary, highlights, outlook };
}

function generatePlayerBriefing(d) {
  const name = cleanStr(d.name, 80) || "This player";
  const teamName = cleanStr(d.teamName, 80) || "their club";
  const leagueName = cleanStr(d.leagueName, 80) || "top-flight competition";
  const position = cleanStr(d.position, 50) || "outfield player";
  const age = cleanNum(d.age);
  const nationality = cleanStr(d.nationality, 50);
  const jersey = cleanStr(d.jersey, 6);
  const context = cleanStr(d.context, 16) || "season";
  const apps = cleanNum(d.appearances, 0);
  const starts = cleanNum(d.starts, 0);
  const goals = cleanNum(d.goals, 0);
  const assists = cleanNum(d.assists, 0);
  const shots = cleanNum(d.shots, 0);
  const sot = cleanNum(d.sot, 0);
  const saves = cleanNum(d.saves, 0);
  const goalsConceded = cleanNum(d.goalsConceded, 0);
  const yc = cleanNum(d.yellowCards, 0);
  const rc = cleanNum(d.redCards, 0);
  const rating = cleanNum(d.rating);
  const splits = Array.isArray(d.splits) ? d.splits.slice(0, 6) : [];
  const isGk = /goal|keeper|\bgk\b/i.test(position);
  const isDef = /defend|back|\bcb\b|\blb\b|\brb\b/i.test(position);
  const isMid = /midfield|\bcm\b|\bcdm\b|\bcam\b|\bwing/i.test(position);
  const effApps = apps || starts;
  const totalGA = goals + assists;
  const gaPerGame = effApps > 0 ? totalGA / effApps : 0;

  let badge = "⚽ Squad Player";
  let headline = `${name}'s role and current form at ${teamName}`;

  if (context === "match") {
    if (rating !== null && rating >= 8.5) {
      badge = "🌟 Match-Winning Display";
      headline = `${name} put on a standout show (${rating.toFixed(1)}/10)`;
    } else if (rating !== null && rating >= 7.2) {
      badge = "🔥 Strong Performance";
      headline = `${name} impressed with a ${rating.toFixed(1)}/10 match rating`;
    } else if (rating !== null && rating < 6.0) {
      badge = "📉 Quiet Outing";
      headline = `${name} found it tough to impact this match`;
    } else {
      badge = "⚡ Match Report";
      headline = `${name}'s impact in ${teamName}'s match`;
    }
  } else if (isGk) {
    badge = saves >= 25 ? "🧤 Shot-Stopping Wall" : "🧤 Command Keeper";
    headline = `${name} anchoring the goal for ${teamName}`;
  } else if (age !== null && age <= 21 && (effApps >= 5 || totalGA >= 3)) {
    badge = "🌟 Rising Wonderkid";
    headline = `${age}-year-old ${name} turning heads at ${teamName}`;
  } else if (age !== null && age >= 33 && (totalGA >= 5 || effApps >= 10)) {
    badge = "👑 Veteran Icon";
    headline = `Experienced leader ${name} still delivering for ${teamName}`;
  } else if (goals >= 8 || (effApps >= 5 && goals / effApps >= 0.55)) {
    badge = "⚡ Clinical Finisher";
    headline = `${name} leading the attacking threat for ${teamName}`;
  } else if (assists >= 6 && assists >= goals) {
    badge = "🎯 Creative Playmaker";
    headline = `${name} unlocking defenses for ${teamName}`;
  } else if (totalGA >= 10 || gaPerGame >= 0.7) {
    badge = "🔥 Talismanic Star";
    headline = `${name} producing elite output across competitions`;
  } else if (isDef && effApps >= 5) {
    badge = "🛡️ Defensive Anchor";
    headline = `${name} bringing stability to ${teamName}'s back line`;
  } else if (rc > 0 || yc >= 5) {
    badge = "⚔️ Fierce Competitor";
    headline = `${name} playing with high intensity for ${teamName}`;
  }

  const descriptorParts = [];
  if (nationality) descriptorParts.push(nationality);
  if (age !== null) descriptorParts.push(`${age}-year-old`);
  descriptorParts.push(position.toLowerCase());
  const intro = `${name} is a ${descriptorParts.join(" ")}${jersey ? ` (#${jersey})` : ""} representing ${teamName}`;

  let summary = "";
  if (context === "match") {
    const matchInfo = cleanStr(d.matchSummary, 160);
    const statLine = isGk
      ? `${saves} saves recorded`
      : `${goals} goal${goals === 1 ? "" : "s"}, ${assists} assist${assists === 1 ? "" : "s"}${shots > 0 ? `, ${sot}/${shots} shots on target` : ""}`;
    summary = `${intro}. ${matchInfo ? `${matchInfo}. ` : ""}${rating !== null ? `Earned a ${rating.toFixed(1)}/10 tactical rating with ` : "Finished this fixture with "}${statLine}.`;
  } else if (isGk) {
    summary = `${intro} across ${leagueName}. ${effApps > 0 ? `In ${effApps} appearance${effApps === 1 ? "" : "s"}, they have made ${saves} save${saves === 1 ? "" : "s"} and conceded ${goalsConceded} goal${goalsConceded === 1 ? "" : "s"}.` : "They provide goalkeeping depth and competition for the starting spot."}`;
  } else if (effApps > 0 || totalGA > 0) {
    const compWord = splits.length > 1 ? `across ${splits.length} competitions` : `in ${leagueName}`;
    summary = `${intro}. ${effApps > 0 ? `Across ${effApps} logged appearance${effApps === 1 ? "" : "s"}` : "In current tracked action"} ${compWord}, ${name} has produced ${goals} goal${goals === 1 ? "" : "s"} and ${assists} assist${assists === 1 ? "" : "s"} (${totalGA} total goal contribution${totalGA === 1 ? "" : "s"}).`;
  } else {
    summary = `${intro} in ${leagueName}. Detailed season numbers are limited right now, indicating a developing, returning, or newly tracked squad option.`;
  }

  const highlights = [];
  if (isGk) {
    if (effApps > 0) {
      highlights.push(`Shot-Stopping: ${(saves / effApps).toFixed(1)} saves/game and ${(goalsConceded / effApps).toFixed(2)} goals conceded/game.`);
    } else {
      highlights.push(`Role: Goalkeeper available in ${teamName}'s squad rotation.`);
    }
  } else if (effApps > 0 || shots > 0 || totalGA > 0) {
    const acc = shots > 0 ? `, ${Math.round((sot / shots) * 100)}% shot accuracy (${sot}/${shots})` : "";
    const rate = effApps > 0 ? ` (${gaPerGame.toFixed(2)} G+A/gm)` : "";
    highlights.push(`Output & Efficiency: ${goals}G + ${assists}A${rate}${acc}.`);
  }

  if (age !== null) {
    const arc = age <= 20
      ? "high-upside prospect with years of growth ahead"
      : age <= 24
        ? "emerging talent entering peak development years"
        : age <= 29
          ? "in their prime years with physical and tactical peak"
          : age <= 32
            ? "seasoned competitor offering big-match composure"
            : "veteran leader bringing championship-level experience";
    highlights.push(`Career Stage: At ${age}, ${name} is a ${arc}.`);
  } else {
    const roleLabel = isMid ? "midfield engine" : isDef ? "defensive organizer" : isGk ? "last line of defense" : "attacking option";
    highlights.push(`Profile: Operating as a key ${roleLabel} within ${teamName}'s setup.`);
  }

  if (splits.length > 1) {
    const topSplit = [...splits].sort((a, b) => (cleanNum(b && b.goals, 0) + cleanNum(b && b.assists, 0)) - (cleanNum(a && a.goals, 0) + cleanNum(a && a.assists, 0)))[0];
    if (topSplit && topSplit.name) {
      highlights.push(`Best Competition: ${cleanStr(topSplit.name, 55)} (${cleanNum(topSplit.goals, 0)}G, ${cleanNum(topSplit.assists, 0)}A).`);
    }
  } else if (yc > 0 || rc > 0) {
    highlights.push(`Discipline: ${yc} yellow card${yc === 1 ? "" : "s"}${rc > 0 ? ` and ${rc} red card${rc === 1 ? "" : "s"}` : ""} logged.`);
  }

  if (highlights.length < 3) {
    highlights.push(`Status: Active squad member at ${teamName}${starts > 0 ? ` with ${starts} start${starts === 1 ? "" : "s"}` : ""}.`);
  }

  let outlook = `Watch how ${name} builds consistency and links up with teammates in ${teamName}'s next fixtures.`;
  if (context === "match") {
    outlook = rating !== null && rating >= 7.5
      ? `If ${name} carries this sharpness into the next fixture, they will be one of the biggest difference-makers on the pitch.`
      : `${name} will look to stay active on the ball and sharpen their end product next time out.`;
  } else if (isGk) {
    outlook = `Distribution and command of the penalty box will remain key as ${teamName} chase clean sheets.`;
  } else if (age !== null && age <= 21) {
    outlook = `With high potential and senior minutes at ${teamName}, ${name} is one of the most exciting young profiles to track in ${leagueName}.`;
  } else if (totalGA >= 8) {
    outlook = `Defenses have to stay locked onto ${name} — one half-chance is enough for them to swing a tight match in stoppage time.`;
  }

  return { badge, headline, summary, highlights, outlook };
}

function buildPrompt(kind, data) {
  const subject = kind === "club" ? "soccer club and its current season situation" : "individual soccer player and their current situation/role";
  return [
    `You are the concise, insightful AI football analyst for the app "90+minutes".`,
    `Describe this ${subject} using ONLY the real stats provided below. Never invent trophies, injuries, rumors, or stats not present in the JSON.`,
    `Keep it crisp, engaging, and easy to read for football fans of all ages.`,
    `Return ONLY valid JSON with these exact keys:`,
    `{"badge":"short emoji + 2-3 word status","headline":"punchy max 10 word headline","summary":"2-3 natural sentences describing their situation","highlights":["3 short bullet strings with real stats"],"outlook":"1-2 sentences on what to watch next"}`,
    `DATA:`,
    JSON.stringify(data).slice(0, 6000)
  ].join("\n");
}

async function tryExternalLlm(kind, data) {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  if (!geminiKey && !openaiKey) return null;

  const prompt = buildPrompt(kind, data);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    if (geminiKey) {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json", temperature: 0.5, maxOutputTokens: 500 }
          })
        }
      );
      if (!resp.ok) return null;
      const json = await resp.json();
      const text = json && json.candidates && json.candidates[0] && json.candidates[0].content
        && json.candidates[0].content.parts && json.candidates[0].content.parts[0]
        && json.candidates[0].content.parts[0].text;
      if (!text) return null;
      const parsed = sanitizeBriefing(JSON.parse(text));
      return parsed ? { ...parsed, engine: "gemini" } : null;
    }

    if (openaiKey) {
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
          temperature: 0.5,
          max_tokens: 450,
          messages: [{ role: "user", content: prompt }]
        })
      });
      if (!resp.ok) return null;
      const json = await resp.json();
      const text = json && json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content;
      if (!text) return null;
      const parsed = sanitizeBriefing(JSON.parse(text));
      return parsed ? { ...parsed, engine: "openai" } : null;
    }
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
  return null;
}

module.exports = async function aiAnalyst(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.setHeader("Cache-Control", "no-store");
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

  const kind = body.kind;
  const data = body.data;
  if ((kind !== "club" && kind !== "player") || !data || typeof data !== "object") {
    return res.status(400).json({ error: "Provide kind ('club' or 'player') and a data object." });
  }

  const cacheKey = buildCacheKey(kind, data);
  const cached = CACHE.get(cacheKey);
  if (!body.refresh && cached && cached.expiresAt > Date.now()) {
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=300");
    return res.status(200).json(cached.value);
  }

  let result = await tryExternalLlm(kind, data);
  if (!result) {
    const builtIn = kind === "club" ? generateClubBriefing(data) : generatePlayerBriefing(data);
    result = { ...builtIn, engine: "90+ AI Scout" };
  }

  CACHE.set(cacheKey, { value: result, expiresAt: Date.now() + CACHE_TTL_MS });
  trimCache();

  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=300");
  return res.status(200).json(result);
};
