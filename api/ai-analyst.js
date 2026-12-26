const CACHE = new Map();
const MAX_CACHE_ENTRIES = 200;
const CACHE_TTL_MS = 10 * 60 * 1000;
const MAX_BODY_BYTES = 24 * 1024;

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
  const badge = cleanStr(raw.badge, 56);
  const headline = cleanStr(raw.headline, 140);
  const summary = cleanStr(raw.summary, 900);
  const outlook = cleanStr(raw.outlook, 600);
  const highlights = Array.isArray(raw.highlights)
    ? raw.highlights.map((item) => cleanStr(item, 260)).filter(Boolean).slice(0, 5)
    : [];
  const sections = Array.isArray(raw.sections)
    ? raw.sections
        .map((sec) => {
          if (!sec || typeof sec !== "object") return null;
          const heading = cleanStr(sec.heading, 90);
          const body = cleanStr(sec.body, 1100);
          return heading && body ? { heading, body } : null;
        })
        .filter(Boolean)
        .slice(0, 5)
    : [];
  if (!badge || !headline || !summary || !highlights.length || !outlook || sections.length < 2) {
    return null;
  }
  return { badge, headline, summary, sections, highlights, outlook };
}

function buildCacheKey(kind, data) {
  const id = cleanStr(data.id || data.name || "unknown", 64).toLowerCase();
  if (kind === "club") {
    return `v2:club:${id}:${cleanNum(data.rank, 0)}:${cleanNum(data.played, 0)}:${cleanNum(data.points, 0)}:${cleanNum(data.goalsFor, 0)}-${cleanNum(data.goalsAgainst, 0)}`;
  }
  return `v2:player:${cleanStr(data.context, 16)}:${id}:${cleanNum(data.appearances, 0)}:${cleanNum(data.goals, 0)}:${cleanNum(data.assists, 0)}:${cleanNum(data.rating, 0)}`;
}

function cleanVenueRecord(rec) {
  if (!rec || typeof rec !== "object") return null;
  const played = cleanNum(rec.played, 0);
  if (played <= 0) return null;
  return {
    played,
    wins: cleanNum(rec.wins, 0),
    draws: cleanNum(rec.draws, 0),
    losses: cleanNum(rec.losses, 0),
    gf: cleanNum(rec.gf, 0),
    ga: cleanNum(rec.ga, 0)
  };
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
  const ppgNum = played > 0 ? points / played : null;
  const ppg = ppgNum !== null ? ppgNum.toFixed(2) : cleanStr(d.ppg, 10);
  const pointsToFirst = cleanNum(d.pointsToFirst);
  const pointsAboveDrop = cleanNum(d.pointsAboveDrop);
  const avgAge = cleanNum(d.avgAge);
  const squadSize = cleanNum(d.squadSize);
  const homeRec = cleanVenueRecord(d.homeRecord);
  const awayRec = cleanVenueRecord(d.awayRecord);

  const headlines = Array.isArray(d.headlines) && d.headlines.length
    ? d.headlines.map((h) => cleanStr(h, 150)).filter(Boolean).slice(0, 3)
    : (d.headline ? [cleanStr(d.headline, 150)] : []);

  const recent = Array.isArray(d.recentResults)
    ? d.recentResults.slice(-8).map((r) => ({
        result: cleanStr(r && r.result, 1) || "•",
        teamScore: cleanNum(r && r.teamScore, 0),
        oppScore: cleanNum(r && r.oppScore, 0),
        opponent: cleanStr(r && r.opponent, 55) || "their opponent",
        isHome: r && typeof r.isHome === "boolean" ? r.isHome : null,
        league: cleanStr(r && r.league, 55) || ""
      }))
    : [];

  const upcoming = Array.isArray(d.upcomingMatches) && d.upcomingMatches.length
    ? d.upcomingMatches.slice(0, 3).map((m) => ({
        opponent: cleanStr(m && m.opponent, 65) || "Opponent",
        isHome: Boolean(m && m.isHome),
        league: cleanStr(m && m.league, 65) || leagueName
      }))
    : (d.nextMatch && cleanStr(d.nextMatch.opponent, 65)
        ? [{
            opponent: cleanStr(d.nextMatch.opponent, 65),
            isHome: Boolean(d.nextMatch.isHome),
            league: cleanStr(d.nextMatch.league, 65) || leagueName
          }]
        : []);

  const topScorer = d.topScorer && cleanStr(d.topScorer.name, 60)
    ? { name: cleanStr(d.topScorer.name, 60), goals: cleanNum(d.topScorer.goals, 0) }
    : null;
  const topAssister = d.topAssister && cleanStr(d.topAssister.name, 60)
    ? { name: cleanStr(d.topAssister.name, 60), assists: cleanNum(d.topAssister.assists, 0) }
    : null;
  const topKeeper = d.topKeeper && cleanStr(d.topKeeper.name, 60)
    ? { name: cleanStr(d.topKeeper.name, 60), saves: cleanNum(d.topKeeper.saves, 0) }
    : null;

  const recWins = recent.filter((r) => r.result === "W").length;
  const recDraws = recent.filter((r) => r.result === "D").length;
  const recLosses = recent.filter((r) => r.result === "L").length;
  const recPts = recWins * 3 + recDraws;
  const recPpg = recent.length > 0 ? recPts / recent.length : null;
  const recGf = recent.reduce((sum, r) => sum + r.teamScore, 0);
  const recGa = recent.reduce((sum, r) => sum + r.oppScore, 0);
  const cleanSheets = recent.filter((r) => r.oppScore === 0).length;
  const blanks = recent.filter((r) => r.teamScore === 0).length;
  const formStr = recent.map((r) => r.result).join("");

  let badge = "⚽ Season Deep Dive";
  let headline = `${name}'s campaign inside the ${leagueName} standings`;
  let situationFrame = `navigating a competitive stretch of the ${leagueName} campaign`;
  let pressureNote = "Every result over the next month will clarify whether they climb into the upper bracket or slip toward the pack.";

  if (rank === 1) {
    badge = "🏆 League Leaders";
    headline = `Why ${name} are setting the pace in ${leagueName}`;
    situationFrame = `sitting outright at the top of the ${leagueName} table on ${points} points`;
    pressureNote = "As league leaders, every opponent treats facing them like a cup final, so maintaining discipline and consistency is the price of staying number one.";
  } else if (rank && totalTeams && rank >= totalTeams - 2) {
    badge = "🚨 Relegation Battle";
    headline = `Why ${name} are stuck in a survival fight`;
    const gapText = pointsAboveDrop !== null && pointsAboveDrop < 0
      ? `sitting ${Math.abs(pointsAboveDrop)} point${Math.abs(pointsAboveDrop) === 1 ? "" : "s"} adrift of safety`
      : "stuck inside the bottom three";
    situationFrame = `${gapText} in ${ordinal(rank)} place out of ${totalTeams}`;
    pressureNote = "The margin for error is razor thin right now, meaning tight defensive mistakes and dropped points in close games carry massive consequences.";
  } else if (rank && totalTeams && pointsAboveDrop !== null && pointsAboveDrop >= 0 && pointsAboveDrop <= 4 && rank > Math.floor(totalTeams / 2)) {
    badge = "⚠️ Under Pressure";
    headline = `Why ${name} are still looking over their shoulder`;
    situationFrame = `holding only a ${pointsAboveDrop}-point buffer above the relegation zone in ${ordinal(rank)} place`;
    pressureNote = "One bad two-week run could pull them directly into the drop zone, so turning tight matches into points is critical right now.";
  } else if (rank && rank <= 4 && pointsToFirst !== null && pointsToFirst <= 5) {
    badge = "🏆 Title Race Contenders";
    headline = `Why ${name} are right in the ${leagueName} title hunt`;
    situationFrame = `trailing the leaders by just ${pointsToFirst} point${pointsToFirst === 1 ? "" : "s"} in ${ordinal(rank)} place`;
    pressureNote = "They are close enough that a single decisive swing week could put them top of the table, making every dropped point costly.";
  } else if (rank && rank <= 4) {
    badge = "🔥 Top-4 Push";
    headline = `Why ${name} hold a strong grip on the top four`;
    situationFrame = `occupying ${ordinal(rank)} place inside the prime Champions League spots`;
    pressureNote = "With rivals chasing hard behind them, keeping their points-per-game pace intact is the key to locking down European football early.";
  } else if (rank && rank <= 7) {
    badge = "🎯 European Chase";
    headline = `Why ${name} are battling for European qualification`;
    situationFrame = `positioned ${ordinal(rank)} in ${leagueName} and hunting down the top spots`;
    pressureNote = "They have shown enough quality to hang with the contenders, but cutting out inconsistent spells will determine whether they break into the top tier.";
  } else if (rank) {
    badge = "⚖️ Mid-Table Reality";
    headline = `Why ${name} sit ${ordinal(rank)} in ${leagueName}`;
    situationFrame = `placed ${ordinal(rank)}${totalTeams ? ` of ${totalTeams}` : ""} in the middle of the table`;
    pressureNote = "Neither completely safe from sliding downward nor firmly inside the trophy conversation yet, their season hinges on building a sustained run of wins.";
  }

  if (recent.length >= 5 && recWins >= 4) {
    badge = rank === 1 ? "🏆 Unstoppable Leaders" : "🔥 Red-Hot Form";
  } else if (recent.length >= 5 && recLosses >= 3 && badge !== "🚨 Relegation Battle") {
    badge = "📉 Rough Patch";
  }

  // Opening big-picture summary
  const recordPart = played > 0
    ? `With ${points} points from ${played} matches (${wins}W-${draws}D-${losses}L, averaging ${ppg} points per game), ${name} find themselves ${situationFrame}.`
    : `${name} are currently ${situationFrame}.`;
  const summary = `${recordPart} ${pressureNote}`;

  // Section 1: Deep Root Causes (WHY they are in this situation)
  const rootParts = [];
  if (played > 0 && gf !== null && ga !== null) {
    const gfpg = gf / played;
    const gapg = ga / played;
    const gdNum = gf - ga;
    if (gfpg >= 1.9 && gapg <= 1.0) {
      rootParts.push(`The primary reason ${name} occupy this position is complete control at both ends of the pitch: they are firing in ${gf} goals (${gfpg.toFixed(2)} per match) while allowing just ${ga} (${gapg.toFixed(2)} per match), producing a commanding ${gd || (gdNum >= 0 ? `+${gdNum}` : String(gdNum))} goal difference. Teams that dominate both boxes rarely drop unexpected points over a long season.`);
    } else if (gfpg >= 1.75 && gapg >= 1.45) {
      rootParts.push(`What explains ${name}'s spot in the table is a classic imbalance between attack and defense. Going forward they have real firepower (${gf} goals scored, ${gfpg.toFixed(2)} per game), yet giving up ${ga} goals (${gapg.toFixed(2)} per game) has repeatedly cancelled out strong attacking displays and forced them to outscore problems rather than manage leads calmly.`);
    } else if (gfpg <= 1.15 && gapg <= 1.15) {
      rootParts.push(`The main story behind ${name}'s league position is low-scoring, cagey football. Their defense has held up well by conceding just ${ga} goals (${gapg.toFixed(2)} per game), but scoring only ${gf} goals (${gfpg.toFixed(2)} per game) has made every fixture a knife-edge contest where a single moment decides whether they take three points or leave frustrated.`);
    } else if (gapg >= 1.6) {
      rootParts.push(`Defensive vulnerability sits right at the heart of ${name}'s situation. Conceding ${ga} goals across ${played} games (${gapg.toFixed(2)} per match) leaves them constantly chasing matches from behind, and when paired with ${gf} goals scored (${gfpg.toFixed(2)} per match), their ${gd || String(gdNum)} goal difference clearly reveals why points have been so hard to collect.`);
    } else if (gfpg >= 1.65) {
      rootParts.push(`${name}'s position has been fueled largely by consistent attacking output — ${gf} goals scored (${gfpg.toFixed(2)} per game) against ${ga} conceded (${gapg.toFixed(2)} per game) for a ${gd || (gdNum >= 0 ? `+${gdNum}` : String(gdNum))} goal difference. Maintaining sharpness in front of goal has allowed them to stay competitive even in tighter stretches.`);
    } else {
      rootParts.push(`Their numbers tell a balanced but telling story: ${gf} goals scored (${gfpg.toFixed(2)} per game) and ${ga} conceded (${gapg.toFixed(2)} per game) add up to a ${gd || (gdNum >= 0 ? `+${gdNum}` : String(gdNum))} goal difference. Without a decisive edge in either box, small margins and finishing moments have largely dictated where ${name} sit right now.`);
    }
  }

  if (draws >= 4 && played >= 8) {
    const droppedPts = draws * 2;
    rootParts.push(`Draws have also shaped their story significantly: ${draws} stalemates mean ${droppedPts} potential extra points were left on the table in games they did not lose — turning just two or three of those into wins would completely transform their standing.`);
  } else if (losses >= 6 && played >= 10) {
    rootParts.push(`Frequent defeats (${losses} losses in ${played} outings) have prevented them from building real upward traction, since every positive result has quickly been undercut by a setback.`);
  }

  if (homeRec && awayRec) {
    const homePpg = (homeRec.wins * 3 + homeRec.draws) / homeRec.played;
    const awayPpg = (awayRec.wins * 3 + awayRec.draws) / awayRec.played;
    const diff = homePpg - awayPpg;
    if (diff >= 0.7) {
      rootParts.push(`Venue splits expose another huge reason: ${name} are much stronger at home (${homeRec.wins}W-${homeRec.draws}D-${homeRec.losses}L, ${homeRec.gf}-${homeRec.ga}) than on the road (${awayRec.wins}W-${awayRec.draws}D-${awayRec.losses}L, ${awayRec.gf}-${awayRec.ga}). Away struggles are holding them back from an even higher ceiling.`);
    } else if (diff <= -0.7) {
      rootParts.push(`Unusually, their home record (${homeRec.wins}W-${homeRec.draws}D-${homeRec.losses}L) has actually lagged behind their away form (${awayRec.wins}W-${awayRec.draws}D-${awayRec.losses}L) — dropping points in front of their own supporters is a major factor in why they are not higher right now.`);
    } else {
      rootParts.push(`Their results have been steady across both venues (${homeRec.wins}W-${homeRec.draws}D-${homeRec.losses}L at home and ${awayRec.wins}W-${awayRec.draws}D-${awayRec.losses}L away), showing that their league spot reflects genuine season-long consistency rather than a single home or away anomaly.`);
    }
  }

  const rootBody = rootParts.join(" ")
    || `With the current sample of live data, ${name}'s standing reflects a mix of recent matchday consistency and how sharply they convert chances in tight league fixtures.`;

  // Section 2: Recent Momentum & Turning Points
  let momentumBody = "";
  if (recent.length) {
    const recPpgStr = recPpg.toFixed(2);
    let trendPhrase = `holding closely to their season-long pace`;
    if (ppgNum !== null && recPpg - ppgNum >= 0.35) {
      trendPhrase = `clearly surging above their season average (${recPpgStr} recent PPG vs. ${ppg} overall PPG)`;
    } else if (ppgNum !== null && recPpg - ppgNum <= -0.35) {
      trendPhrase = `sliding noticeably below their season average (${recPpgStr} recent PPG vs. ${ppg} overall PPG)`;
    }

    const recentDescriptions = recent.slice(-4).map((r) => {
      const verb = r.result === "W" ? "beating" : r.result === "L" ? "losing to" : "drawing with";
      const venueTag = r.isHome === true ? " (H)" : r.isHome === false ? " (A)" : "";
      return `${verb} ${r.opponent}${venueTag} ${r.teamScore}–${r.oppScore}`;
    });
    const recentListText = recentDescriptions.length > 1
      ? `${recentDescriptions.slice(0, -1).join(", ")}, and ${recentDescriptions[recentDescriptions.length - 1]}`
      : recentDescriptions[0];

    const shutoutNote = cleanSheets >= 2
      ? ` Keeping ${cleanSheets} clean sheets during that stretch highlights growing defensive organization.`
      : blanks >= 2
        ? ` Failing to score in ${blanks} of those games shows why attacking rhythm has been a hurdle.`
        : "";

    momentumBody = `Looking across their last ${recent.length} completed matches (${formStr}), ${name} have posted ${recWins}W-${recDraws}D-${recLosses}L while scoring ${recGf} goals and conceding ${recGa} — meaning they are ${trendPhrase}. Their latest sequence included ${recentListText}.${shutoutNote}`;
  } else {
    momentumBody = `No completed recent match sequence is available yet for ${name}, so their next few fixtures will provide the clearest picture of whether momentum is tilting upward or downward.`;
  }

  // Section 3: Squad Identity, Star Reliance & Club Context
  const squadParts = [];
  if (topScorer && topScorer.goals > 0) {
    const share = gf && gf > 0 ? Math.round((topScorer.goals / gf) * 100) : null;
    if (share !== null && share >= 32) {
      squadParts.push(`${name}'s attack relies heavily on ${topScorer.name}, who has scored ${topScorer.goals} goals — roughly ${share}% of the team's league scoring output. That level of finishing is a massive weapon, though it also means opponents know exactly who to double-mark and stopping them can slow the entire side down.`);
    } else if (share !== null) {
      squadParts.push(`${topScorer.name} leads the club with ${topScorer.goals} goals (around ${share}% of their league total), which shows a healthy, shared scoring load where threats arrive from multiple positions rather than just one player.`);
    } else {
      squadParts.push(`In the final third, ${topScorer.name} has been the chief finisher with ${topScorer.goals} goals.`);
    }
  }
  if (topAssister && topAssister.assists > 0) {
    squadParts.push(`Creativity flows through ${topAssister.name}, whose ${topAssister.assists} assists keep unlocking tight defenses and creating high-value chances.`);
  }
  if (topKeeper && topKeeper.saves > 0) {
    squadParts.push(`Behind the defense, goalkeeper ${topKeeper.name} has already been called upon for ${topKeeper.saves} saves, underscoring how vital their shot-stopping has been in preserving points.`);
  }
  if (avgAge) {
    const ageProfile = avgAge < 24.5
      ? "a young, energetic squad built on high pressing, pace, and rapid development — exciting to watch, though youth can occasionally bring swings in consistency"
      : avgAge > 27.2
        ? "an experienced, battle-tested squad with plenty of tactical maturity and big-match know-how, where managing fitness and energy across heavy weeks matters"
        : "a well-balanced squad hitting its prime competitive window with a healthy mix of experienced leaders and athletic peak-age players";
    squadParts.push(`With an average age of ${avgAge.toFixed(1)}${squadSize ? ` across ${squadSize} tracked players` : ""}, this is ${ageProfile}.`);
  }
  if (headlines.length) {
    const newsJoined = headlines.slice(0, 2).map((h) => `"${h}"`).join(" and ");
    squadParts.push(`Recent club news adds extra context around the camp, led by headlines such as ${newsJoined}.`);
  }
  const squadBody = squadParts.join(" ")
    || `Squad identity continues to evolve around ${name}'s core starters as they push through a demanding ${leagueName} schedule.`;

  // Section 4: Road Ahead & What Can Change Their Situation
  let roadBody = "";
  if (upcoming.length) {
    const fixtureList = upcoming.map((m) => `${m.isHome ? "home vs." : "away at"} ${m.opponent} (${m.league})`);
    const joined = fixtureList.length > 1
      ? `${fixtureList.slice(0, -1).join(", ")}, and ${fixtureList[fixtureList.length - 1]}`
      : fixtureList[0];
    const homeCount = upcoming.filter((m) => m.isHome).length;
    const venueEdge = upcoming.length >= 2
      ? (homeCount >= 2 ? "Having home advantage in most of this stretch gives them a real opportunity to dictate tempo and stack points." : "With tough road trips mixed into this run, defensive focus and smart game management away from home will be tested immediately.")
      : "Preparing sharply for that fixture could set the tone for the entire month ahead.";
    const impact = rank === 1
      ? "Winning this sequence keeps chasing rivals firmly under pressure."
      : (rank && totalTeams && rank >= totalTeams - 2)
        ? "Taking points right here is essential to spark momentum and haul themselves closer to safety."
        : "A strong run through these matches could meaningfully shift their position in the table.";
    roadBody = `Looking ahead, ${name}'s immediate test features ${joined}. ${venueEdge} ${impact}`;
  } else {
    roadBody = `Once upcoming fixtures are scheduled, how ${name} manage defensive transitions and squad rotation will determine whether they climb higher in ${leagueName}.`;
  }

  const sections = [
    { heading: "🔍 Why They Are In This Situation", body: rootBody },
    { heading: "📈 Recent Momentum & Turning Points", body: momentumBody },
    { heading: "⭐ Squad Identity, Key Stars & Context", body: squadBody },
    { heading: "🔮 Road Ahead & What Shifts The Table", body: roadBody }
  ];

  const highlights = [];
  if (played > 0 && gf !== null && ga !== null) {
    highlights.push(`Attack vs. Defense: ${gf} GF (${(gf / played).toFixed(2)}/gm) · ${ga} GA (${(ga / played).toFixed(2)}/gm)${gd ? ` · GD ${gd}` : ""}.`);
  }
  if (draws >= 4 && played >= 8) {
    highlights.push(`Margins: ${draws} draws = ${draws * 2} potential extra points dropped in unbeaten games.`);
  }
  if (homeRec && awayRec) {
    highlights.push(`Home vs. Away: ${homeRec.wins}W-${homeRec.draws}D-${homeRec.losses}L home · ${awayRec.wins}W-${awayRec.draws}D-${awayRec.losses}L away.`);
  }
  if (topScorer && topScorer.goals > 0) {
    highlights.push(`Top Output: ${topScorer.name} (${topScorer.goals}G)${topAssister && topAssister.assists > 0 ? ` · ${topAssister.name} (${topAssister.assists}A)` : ""}.`);
  }
  if (recent.length) {
    highlights.push(`Last ${recent.length}: ${formStr} (${recWins}W-${recDraws}D-${recLosses}L, ${recGf}-${recGa}).`);
  }
  if (!highlights.length) {
    highlights.push(`Competition Context: Tracking live ${leagueName} standings, fixtures, and squad output.`);
  }

  let outlook = `The defining factor for ${name} moving forward is turning close matches into consistent three-point hauls while tightening up their weakest box.`;
  if (upcoming.length) {
    const first = upcoming[0];
    outlook = `Immediate verdict: ${name} head ${first.isHome ? "home against" : "away to"} ${first.opponent} (${first.league}). ${rank === 1 ? "Maintaining control keeps the title race in their own hands." : (rank && totalTeams && rank >= totalTeams - 2) ? "Every point now is survival gold — a win could change the mood across the entire club." : "A decisive performance here would either validate their upward push or expose the flaws keeping them behind the leaders."}`;
  }

  return { badge, headline, summary, sections, highlights: highlights.slice(0, 5), outlook };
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
  const formation = cleanStr(d.formation, 20);
  const appearance = cleanStr(d.appearance, 40);
  const apps = cleanNum(d.appearances, 0);
  const starts = cleanNum(d.starts, 0);
  const subIns = cleanNum(d.subIns, 0);
  const goals = cleanNum(d.goals, 0);
  const assists = cleanNum(d.assists, 0);
  const shots = cleanNum(d.shots, 0);
  const sot = cleanNum(d.sot, 0);
  const saves = cleanNum(d.saves, 0);
  const goalsConceded = cleanNum(d.goalsConceded, 0);
  const foulsSuffered = cleanNum(d.foulsSuffered, 0);
  const foulsCommitted = cleanNum(d.foulsCommitted, 0);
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
  const shotAcc = shots > 0 ? Math.round((sot / shots) * 100) : null;
  const conversion = shots > 0 ? Math.round((goals / shots) * 100) : null;

  let badge = "⚽ Squad Player";
  let headline = `Why ${name} matters to ${teamName} right now`;

  if (context === "match") {
    if (rating !== null && rating >= 8.5) {
      badge = "🌟 Match-Winning Display";
      headline = `Why ${name} dominated with a ${rating.toFixed(1)}/10 rating`;
    } else if (rating !== null && rating >= 7.2) {
      badge = "🔥 Strong Performance";
      headline = `Why ${name} stood out (${rating.toFixed(1)}/10) for ${teamName}`;
    } else if (rating !== null && rating < 6.0) {
      badge = "📉 Tough Outing";
      headline = `Why ${name} struggled to influence this match`;
    } else {
      badge = "⚡ Match Deep Dive";
      headline = `Breaking down ${name}'s display for ${teamName}`;
    }
  } else if (isGk) {
    badge = saves >= 25 ? "🧤 Shot-Stopping Wall" : "🧤 Command Keeper";
    headline = `Why ${name} anchors ${teamName}'s goal`;
  } else if (age !== null && age <= 21 && (effApps >= 5 || totalGA >= 3)) {
    badge = "🌟 Rising Wonderkid";
    headline = `Why ${age}-year-old ${name} is turning heads at ${teamName}`;
  } else if (age !== null && age >= 33 && (totalGA >= 5 || effApps >= 10)) {
    badge = "👑 Veteran Icon";
    headline = `Why experienced leader ${name} is still delivering`;
  } else if (goals >= 8 || (effApps >= 5 && goals / effApps >= 0.55)) {
    badge = "⚡ Clinical Finisher";
    headline = `Why ${name} is ${teamName}'s most dangerous finisher`;
  } else if (assists >= 6 && assists >= goals) {
    badge = "🎯 Creative Playmaker";
    headline = `Why ${name} drives ${teamName}'s chance creation`;
  } else if (totalGA >= 10 || gaPerGame >= 0.7) {
    badge = "🔥 Talismanic Star";
    headline = `Why ${name} is producing elite numbers across competitions`;
  } else if (isDef && effApps >= 5) {
    badge = "🛡️ Defensive Anchor";
    headline = `Why ${name} gives stability to ${teamName}'s back line`;
  } else if (rc > 0 || yc >= 5) {
    badge = "⚔️ Fierce Competitor";
    headline = `Why ${name}'s intensity shapes matches for ${teamName}`;
  }

  const descriptorBits = [];
  if (nationality) descriptorBits.push(nationality);
  if (age !== null) descriptorBits.push(`${age}-year-old`);
  descriptorBits.push(position.toLowerCase());
  const rolePhrase = context === "match" && appearance
    ? `who featured as a ${appearance.toLowerCase()}`
    : starts >= effApps * 0.7 && effApps >= 5
      ? "operating as a regular starter"
      : subIns >= effApps * 0.5 && effApps >= 4
        ? "used primarily as an impact substitute"
        : "competing for minutes inside the squad";
  const summary = `${name} is a ${descriptorBits.join(" ")}${jersey ? ` (#${jersey})` : ""} representing ${teamName} in ${leagueName}, ${rolePhrase}. ${context === "match"
    ? `${rating !== null ? `Their ${rating.toFixed(1)}/10 rating` : "Their match report"} reflects exactly how much they shaped the flow of play in this fixture.`
    : effApps > 0
      ? `Across ${effApps} logged appearance${effApps === 1 ? "" : "s"}, the underlying stats clearly explain why their current form, role, and reputation sit where they do right now.`
      : `Current public match stats are still light, meaning upcoming games will reveal how big a role they carve out this season.`}`;

  // Section 1: Why Their Form Looks Like This
  let perfBody = "";
  if (context === "match") {
    const matchInfo = cleanStr(d.matchSummary, 160);
    const tacticText = formation ? ` within ${teamName}'s ${formation} shape` : "";
    const evalText = rating !== null
      ? (rating >= 8.5
          ? "That rating is reserved for genuinely match-defining performances — consistently winning duels, creating danger, and punishing mistakes in decisive areas."
          : rating >= 7.2
            ? "A rating in that bracket shows strong end-to-end reliability: making smart decisions on the ball, contributing directly to key moments, and staying influential under pressure."
            : rating < 6.0
              ? "Lower ratings typically happen when the opponent cuts off passing lanes, wins the key physical duels, or limits clear-cut chances in the box."
              : "It was a solid, disciplined outing built on doing the fundamentals well and keeping ${teamName} connected across the pitch.".replace("${teamName}", teamName))
      : "This summary reflects the tracked attacking and defensive actions recorded during the fixture.";
    const outputText = isGk
      ? `In goal, ${name} logged ${saves} save${saves === 1 ? "" : "s"} to help protect the box.`
      : `Statistically, they recorded ${goals} goal${goals === 1 ? "" : "s"}, ${assists} assist${assists === 1 ? "" : "s"}${shots > 0 ? `, and ${sot}/${shots} shots on target${shotAcc !== null ? ` (${shotAcc}% accuracy)` : ""}` : ""}.`;
    perfBody = `${matchInfo ? `During ${matchInfo}, ` : ""}${name} lined up as a ${position.toLowerCase()}${tacticText}. ${outputText} ${evalText}`;
  } else if (isGk) {
    const totalShotsFaced = saves + goalsConceded;
    const savePct = totalShotsFaced > 0 ? Math.round((saves / totalShotsFaced) * 100) : null;
    if (effApps > 0) {
      perfBody = `In ${effApps} tracked appearance${effApps === 1 ? "" : "s"}, ${name} has made ${saves} saves (${(saves / effApps).toFixed(1)} per game) and conceded ${goalsConceded} goals (${(goalsConceded / effApps).toFixed(2)} per game)${savePct !== null ? `, working out to roughly a ${savePct}% estimated save rate` : ""}. ${saves / effApps >= 3.2 ? "That high save volume shows they are facing frequent pressure and routinely keeping matches alive through sharp reflexes." : "A calmer save count usually reflects solid defensive protection in front of them — meaning concentration during rare counter-attacks becomes their biggest test."}`;
    } else {
      perfBody = `Goalkeepers depend heavily on rhythm, shot-stopping confidence, and command of the penalty area. With limited logged starts so far, ${name} remains ready to step into the net whenever rotation or form calls for a change.`;
    }
  } else if (effApps > 0 || shots > 0 || totalGA > 0) {
    let whyClause = "";
    if (conversion !== null && conversion >= 22 && goals >= 4) {
      whyClause = `What makes their output jump off the page is ruthless efficiency: converting ${conversion}% of shots (${goals} goals from ${shots} attempts) with ${shotAcc}% hitting the target shows elite composure rather than just taking speculative efforts.`;
    } else if (shots >= 25 && conversion !== null && conversion < 14) {
      whyClause = `They are clearly getting into dangerous positions regularly (${shots} shots taken), though a ${conversion}% conversion rate explains why their goal tally could be even higher with sharper finishing luck.`;
    } else if (assists > goals && assists >= 4) {
      whyClause = `Their game leans heavily toward unlocking teammates — producing ${assists} assists alongside ${goals} goals proves defenses have to respect both their vision and final pass.`;
    } else if (isDef) {
      whyClause = `Because defenders are judged primarily on structure, positioning, and preventing danger, contributing ${totalGA} goal involvement${totalGA === 1 ? "" : "s"} from the back line is an added bonus on top of their defensive workload.`;
    } else if (totalGA >= 8) {
      whyClause = `Averaging ${gaPerGame.toFixed(2)} goal contributions per game (${goals}G, ${assists}A) is strong top-flight production and explains why opponents treat ${name} as a primary tactical threat every week.`;
    } else {
      whyClause = `Their output of ${goals} goals and ${assists} assists (${gaPerGame.toFixed(2)} G+A per game) reflects a player focusing heavily on team structure, link-up play, and creating space rather than only chasing final stats.`;
    }
    perfBody = `${effApps > 0 ? `Across ${effApps} appearance${effApps === 1 ? "" : "s"} (${starts} starts${subIns > 0 ? `, ${subIns} off the bench` : ""}), ` : "In current action, "}${name} has delivered ${goals} goal${goals === 1 ? "" : "s"} and ${assists} assist${assists === 1 ? "" : "s"}${shots > 0 ? ` from ${shots} total shots (${sot} on target)` : ""}. ${whyClause}`;
  } else {
    perfBody = `${name}'s season profile currently reflects limited tracked minutes, which often happens for recovering players, academy call-ups, or recent squad additions still building match sharpness.`;
  }

  // Section 2: Multi-Competition Impact, Work Rate & Discipline
  const compParts = [];
  if (splits.length > 1) {
    const sortedSplits = [...splits].sort((a, b) => (cleanNum(b && b.goals, 0) + cleanNum(b && b.assists, 0)) - (cleanNum(a && a.goals, 0) + cleanNum(a && a.assists, 0)));
    const best = sortedSplits[0];
    const summaryList = sortedSplits.slice(0, 3).map((sp) => `${cleanStr(sp.name, 42)} (${cleanNum(sp.goals, 0)}G/${cleanNum(sp.assists, 0)}A)`).join(", ");
    compParts.push(`Across ${splits.length} tracked competitions — including ${summaryList} — their most productive stage has been ${cleanStr(best.name, 48)} (${cleanNum(best.goals, 0)} goals, ${cleanNum(best.assists, 0)} assists in ${cleanNum(best.apps, 0)} apps). Producing across different tournaments and styles of opposition is a strong indicator of adaptability.`);
  }
  if (foulsSuffered >= 8) {
    compParts.push(`Defenders have committed ${foulsSuffered} fouls on ${name}, showing how difficult they are to dispossess legally when dribbling or holding up play.`);
  }
  if (yc > 0 || rc > 0 || foulsCommitted >= 10) {
    const discNote = rc > 0
      ? `Having picked up ${yc} yellow card${yc === 1 ? "" : "s"} and ${rc} red card${rc === 1 ? "" : "s"}, emotional control and timing in tackles will be something coaches monitor closely.`
      : yc >= 5
        ? `With ${yc} yellow cards${foulsCommitted ? ` and ${foulsCommitted} fouls committed` : ""}, they bring a fierce physical edge that occasionally flirts with suspension trouble.`
        : `Their disciplinary record (${yc} yellow card${yc === 1 ? "" : "s"}${rc ? `, ${rc} red` : ""}) stays fairly controlled for the intensity of ${leagueName}.`;
    compParts.push(discNote);
  }
  if (!compParts.length) {
    const roleDesc = isMid ? "linking defense to attack and dictating tempo"
      : isDef ? "winning aerial and ground duels while keeping the back line organized"
        : isGk ? "organizing set pieces and calming high-pressure moments"
          : "stretching defenses and timing runs inside the box";
    compParts.push(`Beyond pure headline stats, ${name}'s biggest day-to-day value at ${teamName} comes from ${roleDesc} — the kind of work that doesn't always show up in highlights but keeps managers trusting them.`);
  }

  // Section 3: Career Stage & Standing at the Club
  let careerBody = "";
  if (age !== null) {
    if (age <= 20) {
      careerBody = `At just ${age} years old, ${name} is still in the earliest phase of their senior career — which makes every appearance against full-grown top-flight defenders huge for their growth. Young players naturally experience small dips in consistency, yet their combination of energy, bravery on the ball, and massive long-term ceiling makes them one of the most exciting profiles in ${teamName}'s squad.`;
    } else if (age <= 24) {
      careerBody = `Now ${age}, ${name} is moving out of the prospect label and into the breakout window where managers expect regular influence every week. Their tactical understanding is catching up to their athleticism, meaning this stretch of career is often when players take a massive leap into true league stardom.`;
    } else if (age <= 29) {
      careerBody = `At ${age}, ${name} is right in the physical and tactical prime of a footballer's career. This is the exact stage where decision-making, fitness, and confidence peak together — so ${teamName} naturally look to them as a reliable cornerstone who sets standards in big matches.`;
    } else if (age <= 32) {
      careerBody = `With ${age} years of experience behind them, ${name} brings calm composure and sharp game IQ that younger teammates often lean on. Knowing where to run half a second earlier and how to manage tight final minutes is why seasoned players remain so valuable during long campaigns.`;
    } else {
      careerBody = `At ${age}, ${name} is operating as a true veteran leader — relying on world-class anticipation, elite technical execution, and big-match mentality rather than raw sprint volume alone. Managing recovery across busy fixture weeks helps keep them fresh for the decisive moments where experience wins games.`;
    }
  } else {
    careerBody = `Their current standing inside ${teamName}'s squad reflects a balance of tactical fit, training consistency, and how effectively they take advantage of chances in ${leagueName}.`;
  }

  const sections = [
    { heading: "🔍 Why Their Form Looks Like This", body: perfBody },
    { heading: "📊 Competitions, Work Rate & Discipline", body: compParts.join(" ") },
    { heading: "🧬 Career Stage & Club Role", body: careerBody }
  ];

  const highlights = [];
  if (isGk && effApps > 0) {
    highlights.push(`Goalkeeping: ${saves} saves (${(saves / effApps).toFixed(1)}/gm) · ${goalsConceded} conceded (${(goalsConceded / effApps).toFixed(2)}/gm).`);
  } else if (effApps > 0 || totalGA > 0) {
    highlights.push(`Direct Output: ${goals}G + ${assists}A (${gaPerGame.toFixed(2)} G+A/gm)${shotAcc !== null ? ` · ${shotAcc}% shots on target` : ""}.`);
  }
  if (conversion !== null && !isGk) {
    highlights.push(`Finishing Efficiency: ${conversion}% shot conversion (${goals}/${shots} attempts).`);
  }
  if (splits.length > 1) {
    highlights.push(`Multi-Competition: Logged action across ${splits.length} separate tournaments.`);
  } else if (foulsSuffered >= 8) {
    highlights.push(`Ball-Carrying Threat: Drew ${foulsSuffered} fouls from opponents.`);
  }
  if (age !== null) {
    highlights.push(`Age Trajectory: ${age} years old${jersey ? ` · Squad #${jersey}` : ""}.`);
  }
  if (!highlights.length) {
    highlights.push(`Role: Active ${position.toLowerCase()} in ${teamName}'s squad.`);
  }

  let outlook = `Keep tracking ${name}'s touches, movement, and sharpness over ${teamName}'s next run of fixtures — they have the profile to sway close games.`;
  if (context === "match") {
    outlook = rating !== null && rating >= 7.5
      ? `Carrying this exact level of confidence and sharpness into the next fixture makes ${name} a major threat opponents must plan around specifically.`
      : `Expect ${name} to look for quicker combinations and cleaner chances early in the next match to stamp their authority on the game.`;
  } else if (age !== null && age <= 21) {
    outlook = `With high upside and senior minutes already stacking up, ${name} is one of the brightest young talents in ${leagueName} to keep watching closely.`;
  } else if (totalGA >= 8) {
    outlook = `One slip in marking is all ${name} needs — in tight matches or 90+ minute drama, they are exactly the type of player capable of deciding everything.`;
  }

  return { badge, headline, summary, sections, highlights: highlights.slice(0, 5), outlook };
}

function buildPrompt(kind, data) {
  const subject = kind === "club"
    ? "soccer club — thoroughly explaining WHY the club is in its current table/form situation (attack vs defense balance, home vs away splits, draws/dropped points, recent turning points, star reliance, squad age, news headlines, and upcoming stakes)"
    : "individual soccer player — thoroughly explaining WHY their current form, rating, and role look the way they do (efficiency/conversion, shot volume or goalkeeping load, competition splits, discipline, fouls won, and career age trajectory)";
  return [
    `You are the senior, deeply insightful AI football analyst for the app "90+minutes".`,
    `Write a long, thorough, multi-section report about this ${subject}.`,
    `Use ONLY the real stats and headlines provided below. Never invent trophies, injuries, transfer rumors, or numbers not present in the JSON.`,
    `Make every paragraph read like a real sports analyst explaining the WHY behind the numbers in clear, engaging prose.`,
    `Return ONLY valid JSON with these exact keys:`,
    `{"badge":"short emoji + 2-3 word status","headline":"punchy max 12 word headline","summary":"2-3 big-picture sentences","sections":[{"heading":"emoji + section title","body":"detailed 3-5 sentence causal analysis paragraph"}],"highlights":["4-5 concise stat takeaway strings"],"outlook":"2-sentence bottom-line verdict on what to watch next"}`,
    `Include ${kind === "club" ? "4" : "3"} rich sections.`,
    `DATA:`,
    JSON.stringify(data).slice(0, 8000)
  ].join("\n");
}

async function tryExternalLlm(kind, data) {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  if (!geminiKey && !openaiKey) return null;

  const prompt = buildPrompt(kind, data);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9500);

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
            generationConfig: { responseMimeType: "application/json", temperature: 0.55, maxOutputTokens: 1400 }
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
          temperature: 0.55,
          max_tokens: 1300,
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
