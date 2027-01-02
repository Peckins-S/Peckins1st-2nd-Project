const leagues = [
  { id: "eng.1", espnId: "700", name: "Premier League", country: "England", mark: "PL", badge: "badges/premier-league.png" },
  { id: "esp.1", espnId: "740", name: "La Liga", country: "Spain", mark: "LL", badge: "badges/laliga.png" },
  { id: "ger.1", espnId: "720", name: "Bundesliga", country: "Germany", mark: "BL", badge: "badges/bundesliga.png" },
  { id: "ita.1", espnId: "730", name: "Serie A", country: "Italy", mark: "SA", badge: "badges/serie-a.png" },
  { id: "fra.1", espnId: "710", name: "Ligue 1", country: "France", mark: "L1", badge: "badges/ligue-1.png" }
];
const internationalCompetitions = [
  { id: "espn-775", espnId: "775", apiSlug: "uefa.champions", name: "UEFA Champions League", country: "Europe", mark: "UCL", badge: "badges/champions-league.png" },
  { id: "espn-776", espnId: "776", apiSlug: "uefa.europa", name: "UEFA Europa League", country: "Europe", mark: "UEL", badge: "badges/europa-league.png" },
  { id: "espn-20296", espnId: "20296", apiSlug: "uefa.europa.conf", name: "UEFA Conference League", country: "Europe", mark: "UECL", badge: "badges/conference-league.svg" }
];
const otherCompetitions = [
  { id: "espn-715", espnId: "715", name: "Primeira Liga", country: "Portugal", mark: "POR", badge: "badges/primeira-liga.png" },
  { id: "espn-725", espnId: "725", name: "Eredivisie", country: "Netherlands", mark: "NED", badge: "badges/eredivisie.png" },
  { id: "espn-630", espnId: "630", name: "Brasileirão Série A", country: "Brazil", mark: "BRA", badge: "badges/brasileirao.png" },
  { id: "espn-745", espnId: "745", name: "Primera División", country: "Argentina", mark: "ARG", badge: "badges/primera-division-arg.png" },
  { id: "espn-770", espnId: "770", name: "Major League Soccer", country: "USA", mark: "MLS", badge: "badges/mls.png" },
  { id: "espn-21231", espnId: "21231", name: "Saudi Pro League", country: "Saudi Arabia", mark: "SPL", badge: "badges/saudi-pro-league.svg" },
  { id: "espn-735", espnId: "735", name: "Scottish Premiership", country: "Scotland", mark: "SPL", badge: "badges/scottish-premiership.png" },
  { id: "espn-3946", espnId: "3946", name: "Turkish Süper Lig", country: "Türkiye", mark: "TSL", badge: "badges/super-lig.png" },
  { id: "espn-3901", espnId: "3901", name: "Belgian Pro League", country: "Belgium", mark: "BEL", badge: "badges/belgian-pro-league.png" },
  { id: "espn-760", espnId: "760", name: "Liga MX", country: "Mexico", mark: "MX", badge: "badges/liga-mx.png" },
  { id: "espn-3951", espnId: "3951", name: "Copa del Rey", country: "Spain", mark: "CDR", badge: "badges/copa-del-rey.png" },
  { id: "espn-3952", espnId: "3952", name: "Coupe de France", country: "France", mark: "CDF", badge: "badges/coupe-de-france.png" },
  { id: "espn-3914", espnId: "3914", name: "EFL Championship", country: "England", mark: "EFL", badge: "badges/efl-championship.png" },
  { id: "espn-18481", espnId: "18481", name: "FA Cup / EFL Trophy", country: "England", mark: "FAC", badge: "badges/fa-cup.png" },
  { id: "espn-5454", espnId: "5454", name: "Copa Libertadores", country: "South America", mark: "CS", badge: "badges/copa-libertadores.png" }
];

const leagueBadgeMap = {
  "eng.1": "badges/premier-league.png",
  "700": "badges/premier-league.png",
  "esp.1": "badges/laliga.png",
  "740": "badges/laliga.png",
  "ger.1": "badges/bundesliga.png",
  "720": "badges/bundesliga.png",
  "ita.1": "badges/serie-a.png",
  "730": "badges/serie-a.png",
  "fra.1": "badges/ligue-1.png",
  "710": "badges/ligue-1.png",
  "775": "badges/champions-league.png",
  "espn-775": "badges/champions-league.png",
  "776": "badges/europa-league.png",
  "espn-776": "badges/europa-league.png",
  "20296": "badges/conference-league.svg",
  "espn-20296": "badges/conference-league.svg",
  "715": "badges/primeira-liga.png",
  "725": "badges/eredivisie.png",
  "630": "badges/brasileirao.png",
  "4007": "badges/brasileirao.png",
  "745": "badges/primera-division-arg.png",
  "3903": "badges/primera-division-arg.png",
  "3904": "badges/primera-division-arg.png",
  "770": "badges/mls.png",
  "8301": "badges/mls.png",
  "760": "badges/liga-mx.png",
  "23541": "badges/liga-mx.png",
  "3932": "badges/liga-mx.png",
  "21231": "badges/saudi-pro-league.svg",
  "735": "badges/scottish-premiership.png",
  "3940": "badges/scottish-premiership.png",
  "3959": "badges/scottish-premiership.png",
  "3946": "badges/super-lig.png",
  "3901": "badges/belgian-pro-league.png",
  "3951": "badges/copa-del-rey.png",
  "3952": "badges/coupe-de-france.png",
  "17": "badges/dfb-pokal.png",
  "3914": "badges/efl-championship.png",
  "3915": "badges/efl-league-one.png",
  "3916": "badges/efl-league-two.png",
  "18481": "badges/fa-cup.png",
  "20226": "badges/fa-cup.png",
  "5454": "badges/copa-libertadores.png",
  "all": "badges/all-competitions.svg"
};

function resolveLeagueBadge(league) {
  if (!league) return "badges/default-crest.svg";
  if (league.badge && typeof league.badge === "string" && league.badge.trim()) {
    return league.badge.trim();
  }
  if (league.badge_url && typeof league.badge_url === "string" && league.badge_url.trim()) {
    return league.badge_url.trim();
  }
  const id = String(league.id || "");
  const espnId = String(league.espnId || "");
  if (leagueBadgeMap[id]) return leagueBadgeMap[id];
  if (leagueBadgeMap[espnId]) return leagueBadgeMap[espnId];

  const name = String(league.name || "").toLowerCase();
  if (/premier\s*league/i.test(name)) return "badges/premier-league.png";
  if (/la\s*liga/i.test(name)) return "badges/laliga.png";
  if (/bundesliga/i.test(name)) return "badges/bundesliga.png";
  if (/serie\s*a/i.test(name)) return "badges/serie-a.png";
  if (/ligue\s*1/i.test(name)) return "badges/ligue-1.png";
  if (/champions\s*league/i.test(name)) return "badges/champions-league.png";
  if (/europa\s*league/i.test(name)) return "badges/europa-league.png";
  if (/conference\s*league/i.test(name)) return "badges/conference-league.svg";
  if (/eredivisie/i.test(name)) return "badges/eredivisie.png";
  if (/primeira\s*liga/i.test(name)) return "badges/primeira-liga.png";
  if (/brasil|brasileir/i.test(name)) return "badges/brasileirao.png";
  if (/argentin|primera.*divisi/i.test(name)) return "badges/primera-division-arg.png";
  if (/major\s*league\s*soccer|\bmls\b/i.test(name)) return "badges/mls.png";
  if (/saudi/i.test(name)) return "badges/saudi-pro-league.svg";
  if (/scottish/i.test(name)) return "badges/scottish-premiership.png";
  if (/super\s*lig|s\u00fcper\s*lig/i.test(name)) return "badges/super-lig.png";
  if (/belgian|pro\s*league/i.test(name)) return "badges/belgian-pro-league.png";
  if (/liga\s*mx/i.test(name)) return "badges/liga-mx.png";
  if (/copa\s*del\s*rey/i.test(name)) return "badges/copa-del-rey.png";
  if (/coupe\s*de\s*france/i.test(name)) return "badges/coupe-de-france.png";
  if (/dfb/i.test(name)) return "badges/dfb-pokal.png";
  if (/fa\s*cup/i.test(name)) return "badges/fa-cup.png";
  if (/championship/i.test(name)) return "badges/efl-championship.png";
  if (/libertadores|sudamericana/i.test(name)) return "badges/copa-libertadores.png";

  return "badges/default-crest.svg";
}

const featuredLeagueChoices = [
  { id: "700", name: "Premier League" },
  { id: "740", name: "La Liga" },
  { id: "720", name: "Bundesliga" },
  { id: "730", name: "Serie A" },
  { id: "710", name: "Ligue 1" },
  { id: "715", name: "Primeira Liga" },
  { id: "725", name: "Eredivisie" },
  { id: "630", name: "Brasileirão Série A" },
  { id: "745", name: "Argentina Primera División" }
];
const defaultFeaturedCompetitionIds = featuredLeagueChoices.map((league) => league.id);
let featuredCompetitionIds = new Set(defaultFeaturedCompetitionIds);

const fotmobLeagueStatsUrls = {
  "700": "https://www.fotmob.com/leagues/47/stats/premier-league/players",
  "740": "https://www.fotmob.com/leagues/87/stats/laliga/players",
  "720": "https://www.fotmob.com/leagues/54/stats/bundesliga/players",
  "730": "https://www.fotmob.com/leagues/55/stats/serie-a/players",
  "710": "https://www.fotmob.com/leagues/53/stats/ligue-1/players"
};

const globalLeagueNames = {
  "775": ["UEFA Champions League", "Europe", "UCL"],
  "776": ["UEFA Europa League", "Europe", "UEL"],
  "20296": ["UEFA Conference League", "Europe", "UECL"],
  "19483": ["UEFA Women's Champions League", "Europe", "UWCL"],
  "23390": ["English WSL Players Cup", "England", "WPC"],
  "24079": ["UEFA Women's Europa Cup", "Europe", "UWEC"],
  "18505": ["Indian Football League", "India", "IFL"],
  "3951": ["Spanish Copa del Rey", "Spain", "CDR"],
  "3952": ["Coupe de France", "France", "CDF"],
  "20381": ["Spanish Copa de la Reina", "Spain", "CDR"],
  "8315": ["Africa Cup of Nations Qualifying", "Africa", "AFCON"],
  "2395": ["UEFA Nations League", "Europe", "UNL"],
  "20114": ["UEFA European Under-21 Championship Qualifying", "Europe", "U21"],
  "18481": ["English EFL Trophy", "England", "EFLT"],
  "23284": ["Copa Bolivia", "Bolivia", "BOL"],
  "18914": ["SAFF Championship", "South Asia", "SAFF"],
  "19267": ["Concacaf Nations League", "North America", "CNL"],
  "23286": ["Northern Super League", "Canada", "NSL"],
  "8107": ["Copa Argentina", "Argentina", "CA"],
  "8313": ["Copa Colombia", "Colombia", "CC"],
  "5454": ["CONMEBOL Sudamericana", "South America", "CS"],
  "2466": ["AFC Champions League Two", "Asia", "ACL2"],
  "5331": ["Scottish League Challenge Cup", "Scotland", "CHC"],
  "8312": ["Copa Chile", "Chile", "CC"],
  "18969": ["Concacaf W Championship", "North America", "CWC"],
  "770": ["Major League Soccer", "USA", "MLS"],
  "8301": ["National Women's Soccer League", "USA", "NWSL"],
  "760": ["Liga MX", "Mexico", "MX"],
  "725": ["Eredivisie", "Netherlands", "NED"],
  "8097": ["Women's Super League", "England", "WSL"],
  "3914": ["EFL Championship", "England", "EFL"],
  "23633": ["USL Super League", "USA", "USL"],
  "20226": ["Women's FA Cup", "England", "FAC"],
  "20956": ["Liga F", "Spain", "F"],
  "20955": ["Premiere Ligue", "France", "D1"],
  "735": ["Scottish Premiership", "Scotland", "SPL"],
  "3959": ["Scottish Cup", "Scotland", "SC"],
  "3906": ["A-League Men", "Australia", "A"],
  "18992": ["A-League Women", "Australia", "AW"],
  "21231": ["Saudi Pro League", "Saudi Arabia", "SPL"],
  "715": ["Primeira Liga", "Portugal", "POR"],
  "3946": ["Turkish Super Lig", "Türkiye", "TSL"],
  "4002": ["USL Championship", "USA", "USLC"],
  "19915": ["USL League One", "USA", "USL1"],
  "3932": ["Liga de Expansión MX", "Mexico", "MX"],
  "23541": ["Liga MX", "Mexico", "MX"],
  "3939": ["Russian Premier League", "Russia", "RPL"],
  "3901": ["Belgian Pro League", "Belgium", "BEL"],
  "3921": ["Segunda División", "Spain", "2ª"],
  "3927": ["2. Bundesliga", "Germany", "2BL"],
  "3931": ["Serie B", "Italy", "B"],
  "3926": ["Ligue 2", "France", "L2"],
  "3907": ["Austrian Bundesliga", "Austria", "AUT"],
  "3955": ["Greek Super League", "Greece", "GRE"],
  "8376": ["Chinese Super League", "China", "CSL"],
  "20865": ["FIFA U-17 World Cup", "International", "U17"],
  "3915": ["EFL League One", "England", "L1"],
  "3916": ["EFL League Two", "England", "L2"],
  "3917": ["National League", "England", "NL"],
  "3940": ["Scottish Championship", "Scotland", "SC"],
  "3933": ["Eerste Divisie", "Netherlands", "ED"],
  "3945": ["Allsvenskan", "Sweden", "SWE"],
  "3960": ["Eliteserien", "Norway", "NOR"],
  "745": ["Primera División", "Argentina", "ARG"],
  "3903": ["Primera Nacional", "Argentina", "PN"],
  "3904": ["Primera B Metropolitana", "Argentina", "PB"],
  "630": ["Brasileirão Série A", "Brazil", "BRA"],
  "4007": ["Brasileirão Série B", "Brazil", "BRB"],
  "640": ["Primera División", "Chile", "CHI"],
  "680": ["Primera División", "Uruguay", "URU"],
  "650": ["Primera A", "Colombia", "COL"],
  "670": ["Primera División", "Peru", "PER"],
  "3934": ["Primera División", "Paraguay", "PAR"],
  "660": ["LigaPro Serie A", "Ecuador", "ECU"],
  "620": ["División Profesional", "Bolivia", "BOL"],
  "750": ["J1 League", "Japan", "J1"],
  "3929": ["Liga Nacional", "Honduras", "HON"],
  "4005": ["Primera División", "Costa Rica", "CRC"],
  "3928": ["Liga Nacional", "Guatemala", "GUA"],
  "3943": ["Primera División", "El Salvador", "SLV"],
  "8316": ["Indian Super League", "India", "ISL"],
  "2391": ["CAF Champions League", "Africa", "CAF"],
  "18000": ["Egyptian Premier League", "Egypt", "EGY"],
  "5487": ["NCAA Division I Men's Soccer", "USA", "NCAA"],
  "5499": ["NCAA Division I Women's Soccer", "USA", "NCAA"]
};

const competitionOrder = [
  "775", "776", "20296", "700", "740", "720", "730", "710",
  "715", "725", "630", "745", "760", "23541", "770", "21231", "3946", "3901",
  "735", "3939", "3907", "3955", "750", "3945", "3960", "8376", "640", "650",
  "660", "680", "670", "620", "8316",
  "8301", "8097", "20956", "18992", "20955", "23633",
  "3914", "3927", "3931", "3926", "3921", "3933", "3940", "4002", "4007",
  "3932", "3903", "3904", "19915", "3915", "3916", "3917", "3929", "3928",
  "4005", "3943",
  "20226", "3959", "20865", "2391", "18000", "5487", "5499"
];
const competitionRanks = new Map(competitionOrder.map((id, index) => [id, index]));
const openLigaScheduleCache = new Map();
const openLigaScheduleRequests = new Map();
const competitionApiSlugCache = new Map();
const competitionApiSlugRequests = new Map();

const state = {
  matches: [],
  competitions: [...leagues, ...internationalCompetitions, ...otherCompetitions],
  standings: new Map(),
  standingsErrors: new Map(),
  leagueStats: new Map(),
  selectedDate: dateKey(new Date()),
  selectedLeague: "eng.1",
  filter: "upcoming",
  page: "fixtures",
  favoritesOnly: false,
  favoriteIds: readFavorites(),
  loading: false,
  matchesLoaded: false,
  detailMatchId: null,
  detailTab: "overview",
  detailData: null,
  detailLoading: false,
  detailError: "",
  detailRequest: 0,
  matchError: "",
  matchSource: "",
  spoilerShield: false,
  revealedMatchIds: new Set(),
  liveTableOpen: false,
  liveTableLeagueId: null,
  liveTableRequest: 0,
  activeCalendarMatch: null,
  lineupSummaries: new Map(),
  lineupsMatchId: null,
  lineupsLoading: false,
  lineupsError: "",
  lineupsRequest: 0,
  teamDetail: null,
  teamTab: "overview",
  teamCache: new Map(),
  teamFixtureFilter: "all",
  teamRumourFilter: "all",
  teamSquadQuery: "",
  teamStatsSort: "goals",
  teamRequest: 0,
  globalSearchCache: new Map(),
  globalSearchRequest: 0,
  globalSearchTimer: null,
  globalSearchItems: [],
  globalSearchActiveIndex: -1,
  playerProfileCache: new Map(),
  playerProfileRequest: 0,
  aiCache: new Map(),
  aiPending: new Set(),
  aiChatByClub: new Map(),
  aiLastPlayerPayload: null,
  goalReplayCache: [],
  goalReplayRaf: 0,
  activeGoalReplay: null,
  activeGoalTab: "video",
  goalVideoLookupCache: new Map(),
  goalVideoLookupRequest: 0,
  activeGoalAlternateIndex: 0,
  faceImageCache: new Map(),
  realFaceCache: new Map(),
  realFacePending: new Set(),
  playerCareerValueCache: new Map(),
  activePlayerValueHistory: null,
  leagueStatsGroup: "all",
  expandedStatCards: new Set(),
  leagueHistoryCache: new Map(),
  seasonDetailCache: new Map(),
  historyLeague: "eng.1",
  historyDecade: "all",
  historyQuery: "",
  activeHistorySeason: null,
  historyLoading: false,
  seasonDetailLoading: false,
  historyRequest: 0,
  standingsSeason: "current",
  standingsSeasonLoading: false,
  standingsSeasonRequest: 0,
  matchWatchCache: new Map(),
  matchWatchLoading: false,
  matchWatchError: "",
  matchWatchRequest: 0,
  activeWatchVideo: null,
  activeWatchPlaying: false,
  playerDialog: document.querySelector("#player-dialog"),
  playerDialogBody: document.querySelector("#player-dialog-body")
};

const elements = {
  appLayout: document.querySelector("#fixtures"),
  headerDate: document.querySelector("#header-date"),
  goalVideoDialog: document.querySelector("#goal-video-dialog"),
  goalVideoBody: document.querySelector("#goal-video-body"),
  goalVideoClose: document.querySelector("#goal-video-close"),
  globalSearch: document.querySelector("#global-search"),
  globalSearchInput: document.querySelector("#global-search-input"),
  globalSearchClear: document.querySelector("#global-search-clear"),
  globalSearchResults: document.querySelector("#global-search-results"),
  leagueFilters: document.querySelector("#league-filters"),
  dateStrip: document.querySelector("#date-strip"),
  datePicker: document.querySelector("#date-picker"),
  matchList: document.querySelector("#match-list"),
  matchCount: document.querySelector("#match-count"),
  lastUpdated: document.querySelector("#last-updated"),
  refreshButton: document.querySelector("#refresh-button"),
  searchInput: document.querySelector("#search-input"),
  favoritesToggle: document.querySelector("#favorites-toggle"),
  spoilerToggle: document.querySelector("#spoiler-toggle"),
  liveTableToggle: document.querySelector("#live-table-toggle"),
  liveStandingsDrawer: document.querySelector("#live-standings-drawer"),
  liveStandingsLeagueName: document.querySelector("#live-standings-league-name"),
  liveStandingsLeagueSelect: document.querySelector("#live-standings-league-select"),
  liveStandingsBody: document.querySelector("#live-standings-body"),
  liveStandingsClose: document.querySelector("#live-standings-close"),
  calendarDialog: document.querySelector("#calendar-dialog"),
  calendarDialogClose: document.querySelector("#calendar-dialog-close"),
  calendarDialogMatch: document.querySelector("#calendar-dialog-match"),
  calendarDialogTime: document.querySelector("#calendar-dialog-time"),
  calendarGoogleLink: document.querySelector("#calendar-google-link"),
  calendarIcsBtn: document.querySelector("#calendar-ics-btn"),
  matchView: document.querySelector("#match-view"),
  lineupsView: document.querySelector("#lineups-view"),
  lineupsPageTitle: document.querySelector("#lineups-page-title"),
  lineupsPageSubtitle: document.querySelector("#lineups-page-subtitle"),
  lineupsPageSource: document.querySelector("#lineups-page-source"),
  lineupsMatchPicker: document.querySelector("#lineups-match-picker"),
  lineupsPageContent: document.querySelector("#lineups-page-content"),
  standingsView: document.querySelector("#standings-view"),
  standingsTitle: document.querySelector("#standings-title"),
  standingsSource: document.querySelector("#standings-source"),
  standingsContent: document.querySelector("#standings-content"),
  standingsSeasonControls: document.querySelector("#standings-season-controls"),
  standingsSeasonSelect: document.querySelector("#standings-season-select"),
  standingsSeasonPrev: document.querySelector("#standings-season-prev"),
  standingsSeasonNext: document.querySelector("#standings-season-next"),
  leagueStatsView: document.querySelector("#league-stats-view"),
  leagueStatsTitle: document.querySelector("#league-stats-title"),
  leagueStatsSource: document.querySelector("#league-stats-source"),
  leagueStatsContent: document.querySelector("#league-stats-content"),
  historyView: document.querySelector("#history-view"),
  historyTitle: document.querySelector("#history-title"),
  historySource: document.querySelector("#history-source"),
  historyContent: document.querySelector("#history-content"),
  detailView: document.querySelector("#match-detail-view"),
  detailContent: document.querySelector("#match-detail-content"),
  detailUpdated: document.querySelector("#detail-updated"),
  teamDetailView: document.querySelector("#team-detail-view"),
  teamDetailContent: document.querySelector("#team-detail-content"),
  teamDetailUpdated: document.querySelector("#team-detail-updated"),
  teamDetailBack: document.querySelector("#team-detail-back"),
  siteAnnouncement: document.querySelector("#site-announcement"),
  topAdvert: document.querySelector("#top-advert"),
  popupAdvert: document.querySelector("#popup-advert")
};

function dateKey(date) {
  return `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
}

function parseDate(key) {
  return new Date(Number(key.slice(0, 4)), Number(key.slice(4, 6)) - 1, Number(key.slice(6, 8)));
}

function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem("touchline-favorites") || "[]");
    return new Set(Array.isArray(saved) ? saved.map(String) : []);
  } catch (error) {
    console.warn("Could not read saved favorites.", error);
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem("touchline-favorites", JSON.stringify([...state.favoriteIds]));
  } catch (error) {
    console.warn("Could not save favorites in this browser.", error);
  }
}

function formatDate(date, options) {
  return new Intl.DateTimeFormat(undefined, options).format(date);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function teamLogo(team) {
  if (!team || typeof team !== "object") return "";
  const logos = Array.isArray(team.logos) ? team.logos
    : Array.isArray(team.teamLogos) ? team.teamLogos : [];
  const preferred = logos.find((logo) => logo.rel && logo.rel.includes("default")) || logos[0];
  const url = preferred && (preferred.href || preferred.url)
    || typeof (team.logo || team.teamLogo) === "string" && (team.logo || team.teamLogo)
    || (team.logo || team.teamLogo) && ((team.logo || team.teamLogo).href || (team.logo || team.teamLogo).url)
    || (team.id || team.teamId) && `https://a.espncdn.com/i/teamlogos/soccer/500/${encodeURIComponent(team.id || team.teamId)}.png`;
  return typeof url === "string" && /^https:\/\/[a-z0-9.-]+\/.+/i.test(url) ? url : "";
}

function clubBadge(team, sizeClass = "") {
  const name = team && (team.displayName || team.name) || "Club";
  const logo = teamLogo(team);
  return `<span class="club-badge ${sizeClass}" role="img" aria-label="${escapeHtml(name)}">
    ${logo ? `<img class="club-badge-image" src="${escapeHtml(logo)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ""}
    <span class="club-badge-fallback"${logo ? " hidden" : ""} aria-hidden="true">${escapeHtml(initials(team || {}))}</span>
  </span>`;
}

document.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  if (image.classList.contains("match-media-image")) {
    const card = image.closest(".match-media-card");
    if (card) card.hidden = true;
    return;
  }
  if (image.classList.contains("goal-cast-img") || image.classList.contains("injury-avatar") || image.classList.contains("stats-face-img")) {
    const fb = image.dataset.illusFallback;
    if (fb && image.dataset.illusApplied !== "1" && image.src !== fb) {
      image.dataset.illusApplied = "1";
      image.src = fb;
    }
    return;
  }
  if (image.classList.contains("player-dialog-headshot-img")) {
    const fb = image.dataset.illusFallback;
    if (fb && image.dataset.illusApplied !== "1" && image.src !== fb) {
      image.dataset.illusApplied = "1";
      image.src = fb;
      return;
    }
    image.hidden = true;
    const fallback = image.nextElementSibling;
    if (fallback) fallback.hidden = false;
    return;
  }
  if (image.classList.contains("global-search-avatar-img")) {
    image.hidden = true;
    const fallback = image.nextElementSibling;
    if (fallback) fallback.hidden = false;
    return;
  }
  if (!image.classList.contains("club-badge-image")) return;
  image.hidden = true;
  const fallback = image.nextElementSibling;
  if (fallback) fallback.hidden = false;
}, true);

function renderHeaderDate() {
  elements.headerDate.textContent = formatDate(new Date(), {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
}

function renderLeagueFilters() {
  const competitions = state.competitions.filter((league) => league.id !== "all");
  const allButton = document.querySelector('[data-league="all"]');
  if (allButton) {
    allButton.classList.toggle("selected", state.selectedLeague === "all");
  }

  const topLeaguesSet = new Set(["eng.1", "esp.1", "ger.1", "ita.1", "fra.1", "espn-775", "espn-776", "espn-20296", "700", "740", "720", "730", "710", "775", "776", "20296"]);
  const topLeagues = competitions.filter((l) => topLeaguesSet.has(l.id) || topLeaguesSet.has(l.espnId));
  const moreLeagues = competitions.filter((l) => !topLeaguesSet.has(l.id) && !topLeaguesSet.has(l.espnId));

  function renderLeagueItem(league) {
    const isSelected = league.id === state.selectedLeague || (state.selectedLeague === "eng.1" && (league.id === "eng.1" || league.espnId === "700"));
    const badge = resolveLeagueBadge(league);
    const country = league.country || "League";
    return `
      <button class="league-filter${isSelected ? " selected" : ""}" type="button" data-league="${escapeHtml(league.id)}" title="${escapeHtml(league.name)} (${escapeHtml(country)})">
        <img class="league-badge" src="${escapeHtml(badge)}" alt="${escapeHtml(league.name)} badge" loading="lazy" onerror="this.onerror=null; this.src='badges/default-crest.svg';">
        <span class="league-text">
          <span class="league-name">${escapeHtml(league.name)}</span>
          <span class="league-country">${escapeHtml(country)}</span>
        </span>
      </button>
    `;
  }

  let html = `<div class="sidebar-section-title">TOP LEAGUES</div>`;
  html += topLeagues.map(renderLeagueItem).join("");

  if (moreLeagues.length) {
    html += `<div class="sidebar-section-title">MORE LEAGUES</div>`;
    html += moreLeagues.map(renderLeagueItem).join("");
  }

  elements.leagueFilters.innerHTML = html;
}

function compareCompetitions(a, b) {
  const isAPremier = a.id === "eng.1" || a.espnId === "700" || /premier\s*league/i.test(a.name || "");
  const isBPremier = b.id === "eng.1" || b.espnId === "700" || /premier\s*league/i.test(b.name || "");
  if (isAPremier !== isBPremier) return isAPremier ? -1 : 1;

  if (a.isCustom && !b.isCustom) return -1;
  if (!a.isCustom && b.isCustom) return 1;

  const topOrder = ["eng.1", "esp.1", "ger.1", "ita.1", "fra.1", "espn-775", "espn-776", "espn-20296", "700", "740", "720", "730", "710", "775", "776", "20296"];
  const aTopIndex = topOrder.indexOf(a.id) !== -1 ? topOrder.indexOf(a.id) : topOrder.indexOf(a.espnId);
  const bTopIndex = topOrder.indexOf(b.id) !== -1 ? topOrder.indexOf(b.id) : topOrder.indexOf(b.espnId);
  if (aTopIndex !== -1 && bTopIndex !== -1) return aTopIndex - bTopIndex;
  if (aTopIndex !== -1) return -1;
  if (bTopIndex !== -1) return 1;

  const aRank = competitionRanks.get(String(a.espnId || "")) ?? Number.MAX_SAFE_INTEGER;
  const bRank = competitionRanks.get(String(b.espnId || "")) ?? Number.MAX_SAFE_INTEGER;
  if (aRank !== bRank) return aRank - bRank;

  return (a.country || "").localeCompare(b.country || "") || (a.name || "").localeCompare(b.name || "");
}

function renderDateStrip() {
  const today = new Date();
  elements.datePicker.value = `${state.selectedDate.slice(0, 4)}-${state.selectedDate.slice(4, 6)}-${state.selectedDate.slice(6, 8)}`;
  elements.dateStrip.innerHTML = Array.from({ length: 11 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index - 3);
    const key = dateKey(date);
    const selected = key === state.selectedDate;
    return `
      <button class="date-button${selected ? " selected" : ""}" type="button" data-date="${key}" aria-pressed="${selected}">
        <span class="date-day">${key === dateKey(today) ? "Today" : formatDate(date, { weekday: "short" })}</span>
        <span class="date-number">${formatDate(date, { month: "short", day: "numeric" })}</span>
      </button>
    `;
  }).join("");
}

function getEventLeague(event, fallbackId) {
  const leagueUid = event.uid && event.uid.match(/~l:(\d+)/);
  const espnId = leagueUid ? leagueUid[1] : "";
  const knownLeague = [...leagues, ...internationalCompetitions].find((league) => league.espnId === espnId);
  if (knownLeague) return knownLeague;

  const mapped = globalLeagueNames[espnId];
  const seasonSlug = event.season && event.season.slug || "";
  const cleanSlug = seasonSlug.replace(/^\d{4}(?:-\d{2})?-/, "");
  const isTournamentStage = /(?:^|-)(?:league-phase|group-stage|playoffs?|quarterfinals?|semifinals?|finals?|first-round|second-round|third-round|seventh-round|round-of-\d+)(?:$|-)/i.test(cleanSlug);
  const slugName = cleanSlug && !isTournamentStage
    ? cleanSlug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ")
    : "";
  const name = mapped ? mapped[0] : slugName || `Soccer competition ${espnId || fallbackId}`;
  const generated = {
    id: `espn-${espnId || fallbackId}`,
    espnId,
    name,
    country: mapped ? mapped[1] : "International",
    mark: mapped ? mapped[2] : name.split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase()
  };
  return generated;
}

function mapEvent(event, league) {
  const competition = event.competitions && event.competitions[0];
  const competitors = (competition && competition.competitors) || [];
  const home = competitors.find((team) => team.homeAway === "home") || competitors[0] || {};
  const away = competitors.find((team) => team.homeAway === "away") || competitors[1] || {};
  const status = (event.status && event.status.type) || {};
  const rawBroadcasts = (competition && competition.broadcasts) || event.broadcasts || [];
  const broadcasts = Array.isArray(rawBroadcasts)
    ? rawBroadcasts.flatMap((b) => b.names || (b.name ? [b.name] : [])).filter(Boolean)
    : [];
  const clock = (event.status && (event.status.displayClock || event.status.clock)) || "";
  const period = event.status && event.status.period;
  return {
    id: String(event.id),
    league,
    home: home.team || {},
    away: away.team || {},
    homeScore: home.score,
    awayScore: away.score,
    date: event.date,
    state: status.state || "pre",
    status: status.shortDetail || status.detail || "",
    clock: String(clock),
    period,
    broadcasts: Array.from(new Set(broadcasts)),
    note: competition && competition.notes && competition.notes[0]
      ? competition.notes[0].headline : ""
  };
}

async function fetchJson(url) {
  const parsedUrl = new URL(url, location.href);
  const providerHosts = ["site.api.espn.com", "site.web.api.espn.com", "api.openligadb.de"];
  const requestUrl = location.protocol !== "file:" && providerHosts.includes(parsedUrl.hostname)
    ? `/api/football?url=${encodeURIComponent(parsedUrl.href)}`
    : url;
  const response = await fetch(requestUrl);
  if (!response.ok) throw new Error(`Feed request failed (${response.status}).`);
  return response.json();
}

function getSeasonStartYear(date) {
  return date.getMonth() >= 6 ? date.getFullYear() : date.getFullYear() - 1;
}

function mapOpenLigaMatch(match, league) {
  const date = match.matchDateTimeUTC;
  const timestamp = Date.parse(date);
  if (!Number.isFinite(timestamp)) return null;

  const results = Array.isArray(match.matchResults) ? match.matchResults : [];
  const result = results.find((item) => item.resultTypeKind === "After90Minutes")
    || results.slice().sort((a, b) => b.resultOrderID - a.resultOrderID)[0];
  const ageInHours = (Date.now() - timestamp) / 3600000;
  const isLive = !match.matchIsFinished && ageInHours >= 0 && ageInHours <= 4;
  const home = match.team1 || {};
  const away = match.team2 || {};
  const competitionName = (match.leagueName || league.leagueName || "Football")
    .replace(/\s+\d{4}(?:\/\d{2,4})?.*$/, "");
  const internationalCompetition = internationalCompetitions.find((item) =>
    item.name.toLowerCase().includes("champions league") && /champions league/i.test(competitionName)
    || item.name.toLowerCase().includes("europa league") && /europa league/i.test(competitionName)
    || item.name.toLowerCase().includes("conference league") && /conference league/i.test(competitionName)
  );
  const competitionId = internationalCompetition
    ? internationalCompetition.id : `openligadb-${match.leagueId || league.leagueId}`;

  return {
    id: `openligadb-${match.matchID}`,
    provider: "openligadb",
    league: {
      id: competitionId,
      espnId: internationalCompetition ? internationalCompetition.espnId : match.leagueShortcut || league.leagueShortcut,
      name: internationalCompetition ? internationalCompetition.name : competitionName,
      country: /champions league|europa league|conference league/i.test(competitionName)
        ? "Europe"
        : /premier league/i.test(competitionName) ? "England"
          : /laliga|la liga/i.test(competitionName) ? "Spain" : "Germany",
      mark: internationalCompetition ? internationalCompetition.mark
        : /champions league/i.test(competitionName) ? "UCL"
        : /europa league/i.test(competitionName) ? "UEL"
          : /conference league/i.test(competitionName) ? "UECL"
            : /premier league/i.test(competitionName) ? "PL"
              : /laliga|la liga/i.test(competitionName) ? "LL"
                : /2\./.test(competitionName) ? "2BL" : "BL"
    },
    home: { id: String(home.teamId || ""), name: home.teamName || "Home", displayName: home.teamName || "Home" },
    away: { id: String(away.teamId || ""), name: away.teamName || "Away", displayName: away.teamName || "Away" },
    homeScore: result && result.pointsTeam1,
    awayScore: result && result.pointsTeam2,
    date,
    state: match.matchIsFinished ? "post" : isLive ? "in" : "pre",
    status: match.matchIsFinished ? "Full time" : isLive ? "LIVE" : "",
    note: match.group && match.group.groupName || ""
  };
}

async function fetchOpenLigaSchedule(season) {
  const cached = openLigaScheduleCache.get(season);
  if (cached && Date.now() - cached.fetchedAt < 5 * 60 * 1000) return cached.matches;
  if (openLigaScheduleRequests.has(season)) return openLigaScheduleRequests.get(season);

  const request = (async () => {
    const available = await fetchJson(`https://api.openligadb.de/getavailableleagues/${season}`);
    const footballLeagues = available.filter((league) => league
      && Number(league.leagueSeason) === season
      && (!league.sport || /fu(?:ß|ss)ball/i.test(league.sport.sportName || ""))
      && !/test/i.test(league.leagueName || ""));
    const competitions = [
      { pattern: /^1\.\s*(?:fu(?:ß|ss)ball-)?bundesliga/i, preferred: "bl1" },
      { pattern: /^2\.\s*(?:fu(?:ß|ss)ball-)?bundesliga/i, preferred: "bl2" },
      { pattern: /^premier league \d/i, preferred: "pl" },
      { pattern: /^laliga ea sports \d|^la liga español/i, preferred: "la1" },
      { pattern: /^champions league \d/i, preferred: "ucl" },
      { pattern: /^europa league \d/i, preferred: `uel${season}` },
      { pattern: /^conference league \d/i, preferred: `uecl${season}` }
    ];
    const selected = competitions.map((competition) => {
      const candidates = footballLeagues.filter((league) => competition.pattern.test(league.leagueName || ""));
      return candidates.find((league) => league.leagueShortcut === competition.preferred)
        || candidates.sort((a, b) => (a.leagueShortcut || "").length - (b.leagueShortcut || "").length)[0];
    }).filter(Boolean);

    if (!selected.length) throw new Error(`No backup competition schedules are available for ${season}.`);
    const results = await Promise.allSettled(selected.map(async (league) => ({
      league,
      matches: await fetchJson(`https://api.openligadb.de/getmatchdata/${encodeURIComponent(league.leagueShortcut)}/${season}`)
    })));
    const successful = results.filter((result) => result.status === "fulfilled");
    if (!successful.length) {
      throw new Error(`The backup fixture feed could not load schedules for ${season}.`);
    }

    const matches = successful.flatMap((result) =>
      result.value.matches.map((match) => mapOpenLigaMatch(match, result.value.league)).filter(Boolean)
    );
    openLigaScheduleCache.set(season, { fetchedAt: Date.now(), matches });
    if (successful.length !== selected.length) {
      console.warn("Some backup competition schedules could not be loaded.");
    }
    return matches;
  })().finally(() => {
    openLigaScheduleRequests.delete(season);
  });

  openLigaScheduleRequests.set(season, request);
  return request;
}

function getSupabaseConfig() {
  const config = window.SUPABASE_CONFIG;
  if (!config || typeof config.url !== "string" || typeof config.anonKey !== "string"
    || !config.url.trim() || !config.anonKey.trim()
    || config.url.includes("YOUR_PROJECT") || config.anonKey.includes("YOUR_SUPABASE")) {
    return null;
  }
  return config;
}

function validAdvertImageUrl(value) {
  if (!value || typeof value !== "string") return "";
  if (value.startsWith("data:image/")) return value;
  try {
    const image = new URL(value, location.origin);
    if (image.protocol === "https:" || image.protocol === "http:") {
      return image.href;
    }
    return "";
  } catch {
    return "";
  }
}

function configureAdvertImage(image, source) {
  const safeSource = validAdvertImageUrl(source);
  image.hidden = !safeSource;
  image.removeAttribute("src");
  if (safeSource) {
    image.src = safeSource;
    image.addEventListener("error", () => { image.hidden = true; }, { once: true });
  }
}

function configureAdvertLink(link, advert) {
  let destination;
  try {
    destination = new URL(advert.button_url);
  } catch {
    return false;
  }
  if (destination.protocol !== "https:" && destination.protocol !== "http:") return false;
  link.href = destination.href;
  link.textContent = advert.button_text;
  return true;
}

async function trackAdvertClick(advertId) {
  if (!advertId) return;
  try {
    const raw = localStorage.getItem("90minutes_site_adverts");
    if (raw) {
      const list = JSON.parse(raw);
      const item = list.find((a) => a.id === advertId);
      if (item) {
        item.click_count = (item.click_count || 0) + 1;
        localStorage.setItem("90minutes_site_adverts", JSON.stringify(list));
      }
    }

    const config = getSupabaseConfig();
    if (config) {
      const baseUrl = config.url.replace(/\/+$/, "");
      await fetch(`${baseUrl}/rest/v1/rpc/increment_advert_click`, {
        method: "POST",
        headers: {
          apikey: config.anonKey,
          Authorization: `Bearer ${config.anonKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ p_advert_id: advertId })
      }).catch(() => {});
    }
  } catch (e) {
    console.warn("Could not track advert click", e);
  }
}

function renderAdvertPlacement(placement, advert) {
  const isBanner = placement === "top_banner";
  const prefix = isBanner ? "top-advert" : "popup-advert";
  const container = isBanner ? elements.topAdvert : elements.popupAdvert;
  if (!container) return;

  if (!advert || !advert.is_published || !advert.is_enabled) {
    container.hidden = true;
    return;
  }

  // Check optional start and end date validity
  const today = new Date().toISOString().slice(0, 10);
  if (advert.start_date && today < advert.start_date) {
    container.hidden = true;
    return;
  }
  if (advert.end_date && today > advert.end_date) {
    container.hidden = true;
    return;
  }

  const background = document.querySelector(`#${prefix}-background`);
  const logo = document.querySelector(`#${prefix}-logo`);
  const headline = document.querySelector(`#${prefix}-headline`);
  const description = document.querySelector(`#${prefix}-description`);
  const cta = document.querySelector(`#${prefix}-cta`);

  headline.textContent = advert.headline;
  description.textContent = advert.description;
  configureAdvertImage(background, advert.background_image_url);
  configureAdvertImage(logo, advert.logo_image_url);
  if (!configureAdvertLink(cta, advert)) {
    container.hidden = true;
    return;
  }

  cta.onclick = () => {
    trackAdvertClick(advert.id);
  };

  container.hidden = false;
}

const DEFAULT_SITE_ADVERTS = [
  {
    id: "default-top-fc25",
    placement: "top_banner",
    headline: "EA SPORTS FC™ 25 — The World's Game",
    description: "Play with 19,000+ authentic players across 700+ clubs and 30+ leagues. Experience true football immersion today.",
    button_text: "Get FC 25 Now",
    button_url: "https://www.ea.com/games/ea-sports-fc/fc-25",
    background_image_url: "badges/all-competitions.svg",
    logo_image_url: "badges/premier-league.png",
    is_published: true,
    is_enabled: true,
    click_count: 0
  },
  {
    id: "default-popup-ucl",
    placement: "popup",
    headline: "UEFA Champions League Official Store",
    description: "Shop official match balls, authentic jerseys, winner merchandise, and matchday souvenirs with worldwide delivery.",
    button_text: "Shop Official Gear",
    button_url: "https://store.uefa.com",
    background_image_url: "badges/all-competitions.svg",
    logo_image_url: "badges/champions-league.png",
    is_published: true,
    is_enabled: true,
    click_count: 0
  }
];

async function loadPublicAdverts() {
  let localAdverts = [];
  let deletedIds = [];
  try {
    deletedIds = JSON.parse(localStorage.getItem("90minutes_deleted_advert_ids") || "[]");
    const raw = localStorage.getItem("90minutes_site_adverts");
    if (raw) {
      const list = JSON.parse(raw);
      if (Array.isArray(list)) {
        localAdverts = list.filter((r) => r && r.headline && r.headline.toLowerCase() !== "testing");
        if (raw.toLowerCase().includes('"testing"')) {
          localStorage.setItem("90minutes_site_adverts", JSON.stringify(localAdverts));
        }
      }
    }
  } catch {}

  let remoteAdverts = [];
  const config = getSupabaseConfig();
  if (config) {
    try {
      const baseUrl = config.url.replace(/\/+$/, "");
      const response = await fetch(
        `${baseUrl}/rest/v1/site_adverts?select=*&order=updated_at.desc`,
        {
          headers: {
            apikey: config.anonKey,
            Authorization: `Bearer ${config.anonKey}`
          }
        }
      );
      if (response.ok) {
        const rows = await response.json();
        if (Array.isArray(rows)) {
          // Filter out dummy placeholder test adverts
          remoteAdverts = rows.filter((r) => r && r.headline && r.headline.toLowerCase() !== "testing");
        }
      }
    } catch (e) {
      console.warn("Could not load adverts from Supabase API:", e);
    }
  }

  const mergedMap = new Map();
  for (const ad of remoteAdverts) {
    if (ad && ad.id && !deletedIds.includes(ad.id)) {
      mergedMap.set(ad.id, ad);
    }
  }
  for (const ad of localAdverts) {
    if (ad && ad.id && !deletedIds.includes(ad.id)) {
      mergedMap.set(ad.id, ad);
    }
  }

  const adverts = Array.from(mergedMap.values());
  for (const placement of ["top_banner", "popup"]) {
    let activeAdvert = adverts.find((advert) => advert.placement === placement && advert.is_enabled && advert.is_published);
    if (!activeAdvert && !deletedIds.includes(`default-${placement}`)) {
      const fallback = DEFAULT_SITE_ADVERTS.find((ad) => ad.placement === placement);
      if (fallback && !deletedIds.includes(fallback.id)) {
        activeAdvert = fallback;
      }
    }
    renderAdvertPlacement(placement, activeAdvert);
  }
}

async function recordSiteVisit() {
  const config = getSupabaseConfig();
  if (!config) return;
  try {
    const cookieName = "90plus-visit-session";
    const cookieValue = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${cookieName}=`));
    const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    let sessionId = cookieValue && cookieValue.slice(cookieName.length + 1);
    if (!uuidPattern.test(sessionId || "")) {
      sessionId = localStorage.getItem(cookieName);
      if (!uuidPattern.test(sessionId || "")) sessionId = crypto.randomUUID();
      const secure = location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${cookieName}=${sessionId}; Max-Age=3888000; Path=/; SameSite=Lax${secure}`;
      if (!document.cookie.split("; ").some((cookie) => cookie === `${cookieName}=${sessionId}`)) {
        localStorage.setItem(cookieName, sessionId);
      }
    }
    const response = await fetch(`${config.url.replace(/\/+$/, "")}/rest/v1/rpc/record_site_visit`, {
      method: "POST",
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${config.anonKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ p_session_id: sessionId })
    });
    if (!response.ok) throw new Error(`Visitor count request failed (${response.status}).`);
  } catch (error) {
    console.error("Could not record an anonymous visitor session.", error);
  }
}

const ANNOUNCEMENT_SHOWCASE_SLIDES = [
  {
    tag: "DOMAIN LAUNCH",
    tone: "sky",
    text: "Big news: 90+minutes is getting its own official domain very soon — bookmark us and stay tuned!",
    ctaLabel: "Explore Stats →",
    ctaPage: "stats"
  },
  {
    tag: "TRANSFERS & UCL",
    tone: "amber",
    text: "Champions League matches, live stats & January Transfer Window rumours are live — open any club's Rumours & Injuries tab!",
    ctaLabel: "Live Scores →",
    ctaPage: "scores"
  },
  {
    tag: "SPONSOR US",
    tone: "violet",
    text: "Want your brand featured at the top of 90+minutes? Reach football fans every day on our top banner!",
    ctaLabel: "Sponsor Us ↗",
    ctaHref: "sponsor.html"
  }
];

const ANNOUNCEMENT_DISMISS_KEY = "90m-announcement-dismissed";
const ANNOUNCEMENT_ROTATE_MS = 6500;
const announcementState = {
  slides: [],
  index: 0,
  timerId: null,
  paused: false,
  key: "",
  showSlide: null
};

function stopAnnouncementRotation() {
  if (announcementState.timerId !== null) {
    window.clearInterval(announcementState.timerId);
    announcementState.timerId = null;
  }
}

function startAnnouncementRotation() {
  stopAnnouncementRotation();
  if (announcementState.paused || announcementState.slides.length <= 1) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  announcementState.timerId = window.setInterval(() => {
    if (announcementState.paused || typeof announcementState.showSlide !== "function") return;
    announcementState.showSlide(announcementState.index + 1, true);
  }, ANNOUNCEMENT_ROTATE_MS);
}

function buildAnnouncementSlides(rawAnnouncement) {
  const trimmed = typeof rawAnnouncement === "string" ? rawAnnouncement.trim() : "";
  if (!trimmed) return [];
  const seen = new Set();
  const slides = [];
  trimmed.split("|").forEach((part) => {
    const text = part.trim();
    if (!text) return;
    const key = text.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    slides.push({
      tag: "NEW UPDATE",
      tone: "emerald",
      text,
      ctaLabel: "Explore History →",
      ctaPage: "history"
    });
  });
  ANNOUNCEMENT_SHOWCASE_SLIDES.forEach((slide) => {
    const key = slide.text.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    slides.push(slide);
  });
  return slides;
}

function renderAnnouncementBanner(rawAnnouncement) {
  const container = elements.siteAnnouncement;
  if (!container) return;
  stopAnnouncementRotation();

  const normalized = typeof rawAnnouncement === "string" ? rawAnnouncement.trim() : "";
  const slides = buildAnnouncementSlides(normalized);
  if (!slides.length) {
    announcementState.slides = [];
    announcementState.index = 0;
    announcementState.key = "";
    announcementState.showSlide = null;
    container.replaceChildren();
    container.hidden = true;
    return;
  }

  let dismissedValue = "";
  try {
    dismissedValue = window.sessionStorage.getItem(ANNOUNCEMENT_DISMISS_KEY) || "";
  } catch {}
  if (dismissedValue === normalized) {
    announcementState.slides = [];
    announcementState.showSlide = null;
    container.replaceChildren();
    container.hidden = true;
    return;
  }

  announcementState.slides = slides;
  announcementState.index = 0;
  announcementState.key = normalized;
  announcementState.paused = false;

  const inner = document.createElement("div");
  inner.className = "site-announcement__inner";

  const main = document.createElement("div");
  main.className = "site-announcement__main";

  const badge = document.createElement("span");
  badge.className = "site-announcement__badge";
  const dot = document.createElement("span");
  dot.className = "site-announcement__dot";
  dot.setAttribute("aria-hidden", "true");
  const tag = document.createElement("span");
  tag.className = "site-announcement__tag";
  badge.append(dot, tag);

  const textEl = document.createElement("p");
  textEl.className = "site-announcement__text";
  main.append(badge, textEl);

  const actions = document.createElement("div");
  actions.className = "site-announcement__actions";

  const ctaSlot = document.createElement("span");
  ctaSlot.className = "site-announcement__cta-slot";
  actions.append(ctaSlot);

  const dotButtons = [];
  if (slides.length > 1) {
    const nav = document.createElement("div");
    nav.className = "site-announcement__nav";

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "site-announcement__arrow";
    prevBtn.setAttribute("aria-label", "Previous announcement");
    prevBtn.textContent = "‹";
    prevBtn.addEventListener("click", () => {
      showSlide(announcementState.index - 1, true);
      startAnnouncementRotation();
    });

    const dotsWrap = document.createElement("div");
    dotsWrap.className = "site-announcement__dots";
    dotsWrap.setAttribute("role", "tablist");
    dotsWrap.setAttribute("aria-label", "Announcements");

    slides.forEach((_, idx) => {
      const dotBtn = document.createElement("button");
      dotBtn.type = "button";
      dotBtn.className = "site-announcement__dot-btn";
      dotBtn.setAttribute("role", "tab");
      dotBtn.setAttribute("aria-label", `Announcement ${idx + 1} of ${slides.length}`);
      dotBtn.addEventListener("click", () => {
        showSlide(idx, true);
        startAnnouncementRotation();
      });
      dotButtons.push(dotBtn);
      dotsWrap.append(dotBtn);
    });

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "site-announcement__arrow";
    nextBtn.setAttribute("aria-label", "Next announcement");
    nextBtn.textContent = "›";
    nextBtn.addEventListener("click", () => {
      showSlide(announcementState.index + 1, true);
      startAnnouncementRotation();
    });

    nav.append(prevBtn, dotsWrap, nextBtn);
    actions.append(nav);
  }

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "site-announcement__close";
  closeBtn.setAttribute("aria-label", "Dismiss announcement");
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", () => {
    try {
      window.sessionStorage.setItem(ANNOUNCEMENT_DISMISS_KEY, normalized);
    } catch {}
    stopAnnouncementRotation();
    announcementState.showSlide = null;
    container.hidden = true;
  });
  actions.append(closeBtn);

  inner.append(main, actions);
  container.replaceChildren(inner);
  container.hidden = false;

  function showSlide(nextIndex, animate) {
    const total = announcementState.slides.length;
    if (!total) return;
    const wrapped = ((nextIndex % total) + total) % total;
    const slide = announcementState.slides[wrapped];
    announcementState.index = wrapped;
    container.dataset.tone = slide.tone || "emerald";
    tag.textContent = slide.tag || "UPDATE";
    textEl.textContent = slide.text;

    ctaSlot.replaceChildren();
    if (slide.ctaHref) {
      const link = document.createElement("a");
      link.className = "site-announcement__cta";
      link.href = slide.ctaHref;
      link.textContent = slide.ctaLabel;
      ctaSlot.append(link);
    } else if (slide.ctaPage) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "site-announcement__cta";
      btn.textContent = slide.ctaLabel;
      btn.addEventListener("click", () => {
        state.detailMatchId = null;
        state.detailRequest += 1;
        state.teamDetail = null;
        history.replaceState(null, "", `#${slide.ctaPage}`);
        selectPage(slide.ctaPage);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      ctaSlot.append(btn);
    }

    dotButtons.forEach((btn, idx) => {
      const active = idx === wrapped;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (animate) {
      textEl.classList.remove("is-entering");
      void textEl.offsetWidth;
      textEl.classList.add("is-entering");
    }
  }

  announcementState.showSlide = showSlide;

  if (container.dataset.announcementBound !== "true") {
    container.dataset.announcementBound = "true";
    container.addEventListener("mouseenter", () => {
      announcementState.paused = true;
      stopAnnouncementRotation();
    });
    container.addEventListener("mouseleave", () => {
      announcementState.paused = false;
      startAnnouncementRotation();
    });
    container.addEventListener("focusin", () => {
      announcementState.paused = true;
      stopAnnouncementRotation();
    });
    container.addEventListener("focusout", (event) => {
      if (container.contains(event.relatedTarget)) return;
      announcementState.paused = false;
      startAnnouncementRotation();
    });
  }

  showSlide(0, false);
  startAnnouncementRotation();
}

function applySiteSettings(settings) {
  if (!settings || typeof settings !== "object") return;
  const brandName = typeof settings.brand_name === "string" ? settings.brand_name.trim() : "";
  if (brandName) {
    const brandText = document.querySelector("[data-site-brand]");
    brandText.textContent = brandName;
    document.querySelector(".brand").setAttribute("aria-label", `${brandName} home`);
    document.title = `${brandName} — Soccer Fixtures`;
  }

  if (elements.siteAnnouncement && typeof settings.announcement === "string") {
    renderAnnouncementBanner(settings.announcement);
  }

  if (Array.isArray(settings.featured_competitions)) {
    const selected = settings.featured_competitions
      .filter((id) => typeof id === "string" && defaultFeaturedCompetitionIds.includes(id));
    if (selected.length) featuredCompetitionIds = new Set(selected);
  }
}

async function loadPublicSiteSettings() {
  const config = getSupabaseConfig();
  if (!config) return false;
  try {
    const baseUrl = config.url.replace(/\/+$/, "");
    const response = await fetch(`${baseUrl}/rest/v1/site_settings?id=eq.true&select=brand_name,announcement,featured_competitions`, {
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${config.anonKey}`
      }
    });
    if (!response.ok) throw new Error(`Settings request failed (${response.status}).`);
    const rows = await response.json();
    if (Array.isArray(rows) && rows[0]) applySiteSettings(rows[0]);
    return Array.isArray(rows) && Boolean(rows[0]);
  } catch (error) {
    console.error("Could not load shared site settings.", error);
    return false;
  }
}

async function loadCustomLeagues(initialList) {
  let list = Array.isArray(initialList) ? initialList : [];
  if (!list.length) {
    try {
      const raw = localStorage.getItem("90minutes_custom_leagues");
      if (raw) list = JSON.parse(raw);
    } catch {}
  }

  const config = getSupabaseConfig();
  if (config) {
    try {
      const baseUrl = config.url.replace(/\/+$/, "");
      const response = await fetch(`${baseUrl}/rest/v1/custom_leagues?select=*`, {
        headers: {
          apikey: config.anonKey,
          Authorization: `Bearer ${config.anonKey}`
        }
      });
      if (response.ok) {
        const rows = await response.json();
        if (Array.isArray(rows) && rows.length) {
          list = rows.map((item) => ({
            id: item.id,
            name: item.name,
            country: item.country || "International",
            badge: item.badge_url || item.badge || "badges/default-crest.svg",
            espnId: item.espn_id || item.espnId || "",
            isCustom: true
          }));
          try {
            localStorage.setItem("90minutes_custom_leagues", JSON.stringify(list));
          } catch {}
        }
      }
    } catch (e) {
      console.warn("Could not load custom leagues from Supabase API", e);
    }
  }

  if (Array.isArray(list) && list.length) {
    for (const cl of list) {
      if (!cl || !cl.name) continue;
      const leagueObj = {
        id: cl.id || `custom-${cl.name.toLowerCase().replace(/\s+/g, "-")}`,
        espnId: cl.espnId || cl.espn_id || "",
        name: cl.name,
        country: cl.country || "Custom",
        badge: cl.badge || cl.badge_url || "badges/default-crest.svg",
        isCustom: true
      };
      const existingIdx = state.competitions.findIndex((c) => c.id === leagueObj.id);
      if (existingIdx !== -1) {
        state.competitions[existingIdx] = leagueObj;
      } else {
        state.competitions.push(leagueObj);
      }
    }
    state.competitions.sort(compareCompetitions);
    renderLeagueFilters();
  }
}

async function fetchMatches() {
  const selectedDate = parseDate(state.selectedDate);
  const selectedDateKey = state.selectedDate;
  let scoreboard;
  try {
    scoreboard = await fetchJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/all/scoreboard?dates=${selectedDateKey}&limit=1000`);
  } catch (primaryError) {
    const season = getSeasonStartYear(selectedDate);
    try {
      state.matches = (await fetchOpenLigaSchedule(season))
        .filter((match) => dateKey(new Date(match.date)) === selectedDateKey);
      state.matchSource = state.matches.length ? "backup" : "primary";
    } catch (backupError) {
      state.matches = [];
      state.matchSource = "";
      throw new Error(`The main fixture feed failed: ${primaryError.message} The backup feed failed: ${backupError.message}`);
    }
    if (!state.matches.length) {
      throw new Error(`The main fixture feed failed: ${primaryError.message} The backup feed confirmed no fixtures.`);
    }
    state.matches.sort((a, b) => new Date(a.date) - new Date(b.date));
    updateCompetitionsFromMatches();
    return 1;
  }

  state.matches = (scoreboard.events || [])
    .filter((event) => event.date && dateKey(new Date(event.date)) === selectedDateKey)
    .map((event) => {
    const competition = { ...getEventLeague(event, event.id), eventId: String(event.id) };
    return mapEvent(event, competition);
  });

  state.matchSource = "primary";
  state.matches.sort((a, b) => new Date(a.date) - new Date(b.date));
  updateCompetitionsFromMatches();
  return 0;
}

function updateCompetitionsFromMatches() {
  const allKnown = [...leagues, ...internationalCompetitions, ...otherCompetitions, ...state.competitions, ...state.matches.map((match) => match.league)];
  const competitionMap = new Map(allKnown.map((league) => [league.id, league]));
  state.competitions = [...competitionMap.values()].sort(compareCompetitions);
  const isSelectedPremier = state.selectedLeague === "eng.1" || state.selectedLeague === "700";
  if (state.selectedLeague !== "all"
    && !isSelectedPremier
    && !state.competitions.some((league) => league.id === state.selectedLeague)) {
    state.selectedLeague = "eng.1";
  }
  renderLeagueFilters();
}

function selectedCompetitions() {
  if (state.selectedLeague === "all") return leagues;
  const isSelectedPremier = state.selectedLeague === "eng.1" || state.selectedLeague === "700";
  if (isSelectedPremier) {
    const pl = state.competitions.find((league) => league.id === "eng.1" || league.espnId === "700" || /premier\s*league/i.test(league.name || ""));
    if (pl) return [pl];
  }
  return [state.competitions.find((league) => league.id === state.selectedLeague || league.espnId === state.selectedLeague)].filter(Boolean);
}

function flattenStandings(node) {
  if (!node || typeof node !== "object") return [];
  const entries = node.standings && Array.isArray(node.standings.entries)
    ? node.standings.entries : [];
  return entries.concat((node.children || []).flatMap(flattenStandings));
}

function statValue(entry, names) {
  const stat = (entry.stats || []).find((item) => names.includes(item.name));
  return stat ? stat.displayValue ?? stat.value ?? "—" : "—";
}

function mapStanding(entry, index) {
  return {
    rank: statValue(entry, ["rank", "playoffSeed"]) || index + 1,
    team: entry.team && entry.team.displayName || "Team",
    teamId: entry.team && entry.team.id || "",
    teamLogos: entry.team && entry.team.logos || [],
    teamLogo: entry.team && entry.team.logo || "",
    played: statValue(entry, ["gamesPlayed", "games"]),
    wins: statValue(entry, ["wins"]),
    draws: statValue(entry, ["ties", "draws"]),
    losses: statValue(entry, ["losses"]),
    goalsFor: statValue(entry, ["pointsFor", "goalsFor"]),
    goalsAgainst: statValue(entry, ["pointsAgainst", "goalsAgainst"]),
    goalDifference: statValue(entry, ["pointDifferential", "goalDifference"]),
    points: statValue(entry, ["points"]),
    standingNote: entry.note && (entry.note.description || entry.note.name) || "",
    standingColor: entry.note && entry.note.color || ""
  };
}

async function resolveCompetitionApiSlug(league) {
  if (league.apiSlug) return league.apiSlug;
  const international = internationalCompetitions.find((item) => item.id === league.id
    || item.espnId === String(league.espnId || ""));
  if (international && international.apiSlug) return international.apiSlug;
  if (competitionApiSlugCache.has(league.id)) return competitionApiSlugCache.get(league.id);
  if (competitionApiSlugRequests.has(league.id)) return competitionApiSlugRequests.get(league.id);

  const request = (async () => {
    if (/^[a-z]{3}\.\d+$/i.test(league.id)) {
      competitionApiSlugCache.set(league.id, league.id);
      return league.id;
    }
    if (!league.eventId) throw new Error(`Competition details are not available for ${league.name}.`);

    const summary = await fetchJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/all/summary?event=${encodeURIComponent(league.eventId)}`);
    const apiSlug = summary.header && summary.header.league && summary.header.league.slug;
    if (!apiSlug) throw new Error(`The data provider did not identify ${league.name}.`);
    competitionApiSlugCache.set(league.id, apiSlug);
    return apiSlug;
  })().finally(() => {
    competitionApiSlugRequests.delete(league.id);
  });
  competitionApiSlugRequests.set(league.id, request);
  return request;
}

async function fetchStandingsForLeague(league, force = false) {
  if (!force && state.standings.has(league.id)) return;
  try {
    const apiSlug = await resolveCompetitionApiSlug(league);
    const url = `https://site.web.api.espn.com/apis/v2/sports/soccer/${encodeURIComponent(apiSlug)}/standings?region=us&lang=en&contentorigin=espn`;
    const data = await fetchJson(url);
    const entries = flattenStandings(data);
    if (!entries.length) {
      state.standings.delete(league.id);
      state.standingsErrors.set(league.id, "The data provider does not publish a standings table for this competition.");
      return;
    }
    state.standings.set(league.id, entries.map(mapStanding));
    state.standingsErrors.delete(league.id);
  } catch (error) {
    state.standings.delete(league.id);
    state.standingsErrors.set(league.id, error.message.includes("(404)")
      ? "The data provider does not publish a standings table for this competition."
      : error.message);
  }
}

async function loadStandings(force = false) {
  const selectedLeagues = selectedCompetitions();
  const pending = selectedLeagues.filter((league) => force || !state.standings.has(league.id)
    && !state.standingsErrors.has(league.id));
  if (!pending.length) {
    renderStandings();
    return;
  }
  pending.forEach((league) => state.standingsErrors.set(league.id, "Loading standings…"));
  renderStandings();
  for (let index = 0; index < pending.length; index += 2) {
    await Promise.all(pending.slice(index, index + 2).map((league) => fetchStandingsForLeague(league, force)));
  }
  renderStandings();
}

function inferStatGroup(idOrName) {
  const key = String(idOrName || "").toLowerCase();
  if (/clean[\s_-]?sheet|save|conceded|keeper/.test(key)) return "goalkeeping";
  if (/block|intercept|tackle|clearance|foul|card|recovery/.test(key)) return "defending";
  if (/pass|chance|key[\s_-]?pass|cross|through/.test(key)) return "passing";
  return "attacking";
}

function mapLeagueStatCategory(category) {
  const id = category.name || category.abbreviation || category.displayName;
  const name = (category.displayName || category.name || "Player statistics").replace(/\s+leaders$/i, "");
  return {
    id,
    name,
    group: category.group || inferStatGroup(`${id} ${name}`),
    leaders: (category.leaders || []).map((leader) => {
      const ath = leader.athlete || {};
      const athId = String(ath.id || "");
      const espnHs = safeEspnUrl(ath.headshot && ath.headshot.href, ["espncdn.com", "akamaized.net"])
        || (/^\d+$/.test(athId) ? `https://a.espncdn.com/i/headshots/soccer/players/full/${athId}.png` : "");
      return {
        athleteId: athId,
        headshot: espnHs,
        name: ath.displayName || ath.fullName || "Player",
        team: ath.team && ath.team.displayName || "",
        teamId: ath.team && ath.team.id || "",
        teamLogos: ath.team && ath.team.logos || [],
        teamLogo: ath.team && ath.team.logo || "",
        value: leader.value ?? leader.displayValue ?? "—",
        subLabel: leader.subLabel || "",
        detail: leader.displayValue || ""
      };
    })
  };
}

function findTeamLogoFromStandings(leagueId, teamName) {
  const rows = state.standings.get(leagueId) || [];
  const norm = normalizeIntelName(teamName);
  if (!norm || !rows.length) return { teamId: "", teamLogo: "", teamLogos: [] };
  const exact = rows.find((r) => normalizeIntelName(r.team) === norm);
  if (exact) return { teamId: String(exact.teamId || ""), teamLogo: exact.teamLogo || "", teamLogos: exact.teamLogos || [] };
  const partial = rows.find((r) => {
    const rn = normalizeIntelName(r.team);
    return rn && (rn.includes(norm) || norm.includes(rn));
  });
  return partial ? { teamId: String(partial.teamId || ""), teamLogo: partial.teamLogo || "", teamLogos: partial.teamLogos || [] } : { teamId: "", teamLogo: "", teamLogos: [] };
}

async function fetchLeagueStats(league) {
  const apiSlug = await resolveCompetitionApiSlug(league);
  const [richRes, espnRes] = await Promise.allSettled([
    location.protocol === "file:"
      ? Promise.resolve(null)
      : fetch(`/api/league-stats?league=${encodeURIComponent(apiSlug)}`).then((r) => (r.ok ? r.json() : null)),
    fetchJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(apiSlug)}/statistics`).catch(() => null)
  ]);

  const richData = richRes.status === "fulfilled" ? richRes.value : null;
  const espnData = espnRes.status === "fulfilled" ? espnRes.value : null;
  const espnCategories = (espnData && Array.isArray(espnData.stats) ? espnData.stats : [])
    .map(mapLeagueStatCategory)
    .filter((category) => category.leaders.length);

  // Build quick ESPN athleteId + team logo lookup from ESPN leaders
  const espnLookup = new Map();
  for (const cat of espnCategories) {
    for (const l of cat.leaders) {
      const k = normalizeIntelName(l.name);
      if (k && l.athleteId && !espnLookup.has(k)) {
        espnLookup.set(k, {
          athleteId: l.athleteId,
          teamId: l.teamId || "",
          teamLogo: l.teamLogo || "",
          teamLogos: Array.isArray(l.teamLogos) ? l.teamLogos : []
        });
      }
    }
  }

  if (richData && richData.supported && Array.isArray(richData.categories) && richData.categories.length) {
    const categories = richData.categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      group: cat.group || inferStatGroup(`${cat.id} ${cat.name}`),
      leaders: (cat.leaders || []).map((l) => {
        const espnInfo = espnLookup.get(normalizeIntelName(l.name)) || null;
        const standingInfo = findTeamLogoFromStandings(league.id, l.team || "");
        return {
          athleteId: espnInfo ? espnInfo.athleteId : "",
          fotmobId: l.fotmobId || "",
          headshot: l.headshot || "",
          name: l.name,
          team: l.team || "",
          teamId: (espnInfo && espnInfo.teamId) || standingInfo.teamId || "",
          teamLogos: (espnInfo && espnInfo.teamLogos && espnInfo.teamLogos.length) ? espnInfo.teamLogos : standingInfo.teamLogos,
          teamLogo: (espnInfo && espnInfo.teamLogo) || standingInfo.teamLogo || "",
          value: l.value,
          subLabel: l.subLabel || "",
          detail: l.subLabel || ""
        };
      })
    }));
    const seasonLabel = (espnData && espnData.season && espnData.season.displayName) || "2026-27 Season";
    return { season: `${seasonLabel} · 14 stat boards`, categories };
  }

  if (!espnCategories.length) throw new Error(`No player leader stats were returned for ${league.name}.`);
  return { season: espnData && espnData.season && espnData.season.displayName || "", categories: espnCategories };
}

async function loadLeagueStats(force = false) {
  const selectedLeagues = selectedCompetitions();
  const requests = selectedLeagues.map((league) => async () => {
    if (!force && state.leagueStats.has(league.id)) return;
    state.leagueStats.set(league.id, { loading: true, categories: [], season: "", error: "" });
    try {
      const data = await fetchLeagueStats(league);
      state.leagueStats.set(league.id, { ...data, loading: false, error: "" });
    } catch (error) {
      state.leagueStats.set(league.id, {
        loading: false,
        categories: [],
        season: "",
        error: error.message.includes("(404)")
          ? `The data provider does not publish player statistics for ${league.name}.`
          : error.message
      });
    }
    renderLeagueStats();
  });

  renderLeagueStats();
  for (let index = 0; index < requests.length; index += 2) {
    await Promise.all(requests.slice(index, index + 2).map((request) => request()));
  }
}

function listFrom(value) {
  if (Array.isArray(value)) return value;
  if (value && Array.isArray(value.items)) return value.items;
  if (value && Array.isArray(value.events)) return value.events;
  return [];
}

function sameTeam(candidate, team) {
  if (!candidate || !team) return false;
  const candidateId = candidate.id || candidate.team && candidate.team.id;
  if (candidateId && team.id && String(candidateId) === String(team.id)) return true;
  const name = candidate.displayName || candidate.name
    || candidate.team && (candidate.team.displayName || candidate.team.name);
  return Boolean(name && name === (team.displayName || team.name));
}

function shortenPlayerName(fullName) {
  const clean = String(fullName || "Player").trim();
  const parts = clean.split(/\s+/);
  if (parts.length <= 1) return clean;
  const last = parts.slice(-1)[0];
  const particle = parts.length >= 3 && /^(de|da|do|dos|das|van|von|di|del|la|le|el|al)$/i.test(parts[parts.length - 2])
    ? `${parts[parts.length - 2]} `
    : "";
  return `${parts[0].charAt(0)}. ${particle}${last}`;
}

function sanitizeKitHex(rawColor, fallback) {
  const hex = String(rawColor || "").trim().replace(/^#/, "");
  return /^[0-9a-f]{6}$/i.test(hex) ? `#${hex.toLowerCase()}` : fallback;
}

function hexToRgb(hex) {
  const clean = String(hex || "#1f2937").replace(/^#/, "");
  return {
    r: Number.parseInt(clean.slice(0, 2), 16) || 30,
    g: Number.parseInt(clean.slice(2, 4), 16) || 41,
    b: Number.parseInt(clean.slice(4, 6), 16) || 55
  };
}

function isLightHex(hex) {
  const { r, g, b } = hexToRgb(hex);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.66;
}

function colorDistance(hexA, hexB) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return Math.hypot(a.r - b.r, a.g - b.g, a.b - b.b);
}

function getTeamRoster(summary, team, side) {
  const sections = listFrom(summary.rosters);
  const section = sections.find((item) => sameTeam(item.team || item, team))
    || sections.find((item) => item.homeAway === side);
  let roster = section && (section.roster || section.athletes || section.players);
  if (!Array.isArray(roster)) {
    const playerSection = listFrom(summary.boxscore && summary.boxscore.players)
      .find((item) => sameTeam(item.team, team));
    roster = (playerSection && playerSection.statistics || [])
      .flatMap((group) => group.athletes || []);
  }
  const primaryColor = sanitizeKitHex(
    (section && section.uniform && section.uniform.color)
      || (section && section.team && section.team.color)
      || (team && team.color),
    side === "home" ? "#1d4ed8" : "#b91c1c"
  );
  const altColor = sanitizeKitHex(
    (section && section.team && section.team.alternateColor) || (team && team.alternateColor),
    side === "home" ? "#0f766e" : "#f8fafc"
  );
  return {
    formation: section && (section.formation || section.formationName) || "",
    kitColor: primaryColor,
    altKitColor: altColor,
    players: (roster || []).map((item) => {
      const athlete = item.athlete || item;
      const fullName = athlete.displayName || athlete.fullName || athlete.name || "Player";
      const rawStats = item.stats || [];
      const statMap = {};
      for (const s of rawStats) {
        const key = s.name || s.abbreviation || "";
        const num = Number.parseFloat(s.value ?? s.displayValue);
        if (key && Number.isFinite(num)) statMap[key] = num;
      }
      const plays = Array.isArray(item.plays) ? item.plays : [];
      let playGoals = 0;
      let playOwnGoals = 0;
      let playYellow = false;
      let playRed = false;
      let subClock = "";
      for (const p of plays) {
        const clk = (p.clock && p.clock.displayValue) || "";
        if (p.scoringPlay && !p.ownGoal) playGoals += 1;
        if (p.ownGoal) playOwnGoals += 1;
        if (p.yellowCard) playYellow = true;
        if (p.redCard) playRed = true;
        if (p.substitution && clk) subClock = clk;
      }
      return {
        id: String(athlete.id || athlete.uid || ""),
        name: fullName,
        shortName: athlete.shortName || shortenPlayerName(fullName),
        number: athlete.jersey || item.jersey || "",
        position: item.position && (item.position.displayName || item.position.name || item.position.abbreviation)
          || athlete.position && (athlete.position.displayName || athlete.position.name || athlete.position.abbreviation) || "",
        positionAbbr: item.position && item.position.abbreviation
          || athlete.position && athlete.position.abbreviation || "",
        formationPlace: Number.parseInt(item.formationPlace, 10) || 0,
        starter: Boolean(item.starter),
        subbedIn: Boolean(item.subbedIn),
        subbedOut: Boolean(item.subbedOut),
        subClock,
        statMap,
        goals: statMap.totalGoals ?? playGoals,
        assists: statMap.goalAssists ?? 0,
        ownGoals: statMap.ownGoals ?? playOwnGoals,
        yellowCard: (statMap.yellowCards || 0) > 0 || playYellow,
        redCard: (statMap.redCards || 0) > 0 || playRed,
        stats: rawStats.map((stat) => ({
          key: stat.name || "",
          name: stat.displayName || stat.name || stat.abbreviation || "",
          value: stat.displayValue ?? stat.value ?? "—"
        })).filter((stat) => stat.name)
      };
    })
  };
}

function getTeamStatistics(summary, match) {
  const sections = listFrom(summary.boxscore && summary.boxscore.teams);
  const home = sections.find((item) => sameTeam(item.team || item, match.home));
  const away = sections.find((item) => sameTeam(item.team || item, match.away));
  if (!home || !away) return [];
  const toMap = (section) => new Map((section.statistics || []).map((stat) => [
    stat.name || stat.label || stat.abbreviation,
    stat.displayValue ?? stat.value ?? "—"
  ]));
  const homeStats = toMap(home);
  const awayStats = toMap(away);
  return [...homeStats.entries()].filter(([name]) => name && awayStats.has(name))
    .map(([name, value]) => ({
      name,
      home: value,
      away: awayStats.get(name),
      homeNumber: Number.parseFloat(value),
      awayNumber: Number.parseFloat(awayStats.get(name))
    }));
}

function getPlayerStatistics(summary) {
  const rosterPlayers = listFrom(summary.rosters).flatMap((section) =>
    (section.roster || []).map((item) => {
      const athlete = item.athlete || item;
      return {
        id: String(athlete.id || athlete.uid || ""),
        teamId: String(section.team && section.team.id || ""),
        team: section.team && (section.team.displayName || section.team.name) || "",
        name: athlete.displayName || athlete.fullName || athlete.name || "Player",
        number: item.jersey || athlete.jersey || "",
        position: item.position && (item.position.displayName || item.position.abbreviation) || "",
        starter: Boolean(item.starter),
        subbedIn: Boolean(item.subbedIn),
        subbedOut: Boolean(item.subbedOut),
        stats: (item.stats || []).map((stat) => ({
          name: stat.displayName || stat.name || stat.abbreviation || "",
          value: stat.displayValue ?? stat.value ?? "—"
        })).filter((stat) => stat.name)
      };
    }).filter((player) => player.stats.length)
  );
  if (rosterPlayers.length) return rosterPlayers;

  return listFrom(summary.boxscore && summary.boxscore.players).flatMap((section) =>
    (section.statistics || []).flatMap((group) => (group.athletes || []).map((player) => {
      const labels = player.labels || group.labels || [];
      return {
        id: String(player.athlete && player.athlete.id || ""),
        teamId: String(section.team && section.team.id || ""),
        team: section.team && section.team.displayName || "",
        name: player.athlete && (player.athlete.displayName || player.athlete.fullName) || "Player",
        stats: (player.stats || []).map((value, index) => ({
          name: labels[index] || `Stat ${index + 1}`,
          value
        }))
      };
    }).filter((player) => player.stats.length))
  );
}

function getMatchEvents(summary) {
  return listFrom(summary.keyEvents).length ? listFrom(summary.keyEvents)
    : listFrom(summary.plays).length ? listFrom(summary.plays)
      : listFrom(summary.commentary);
}

function safeEspnUrl(value, allowedDomains) {
  if (typeof value !== "string") return "";
  try {
    const url = new URL(value);
    const allowed = allowedDomains.some((domain) =>
      url.hostname === domain || url.hostname.endsWith(`.${domain}`)
    );
    return url.protocol === "https:" && allowed ? url.href : "";
  } catch (error) {
    return "";
  }
}

function getRelatedMatchMedia(summary, match) {
  const teamNames = [match.home, match.away]
    .flatMap((team) => [team.displayName, team.name, team.shortDisplayName])
    .filter((name) => typeof name === "string" && name.trim().length > 3)
    .map((name) => name.toLocaleLowerCase());
  const candidates = [
    ...listFrom(summary.videos).map((item) => ({
      title: item.headline || item.description || "Match video",
      description: item.description || "",
      image: item.thumbnail,
      link: item.links && item.links.web && item.links.web.href || item.link,
      type: "Match video"
    })),
    ...listFrom(summary.news && summary.news.articles).map((item) => {
      const firstImage = listFrom(item.images)[0];
      return {
        title: item.headline || item.description || "Match article",
        description: item.description || "",
        image: typeof firstImage === "string" ? firstImage : firstImage && (firstImage.url || firstImage.href),
        link: item.links && item.links.web && item.links.web.href || item.link,
        type: "Match article"
      };
    })
  ];
  const unique = new Set();
  return candidates.filter((item) => {
    const searchText = `${item.title} ${item.description || ""}`.toLocaleLowerCase();
    if (!teamNames.some((name) => searchText.includes(name))) return false;
    item.image = safeEspnUrl(item.image, ["espncdn.com", "akamaized.net"]);
    item.link = safeEspnUrl(item.link, ["espn.com"]);
    if (!item.image || !item.link || unique.has(item.image)) return false;
    unique.add(item.image);
    return true;
  }).slice(0, 6);
}

function normalizeGoalText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function formatVideoDuration(seconds) {
  const s = Number(seconds);
  if (!Number.isFinite(s) || s <= 0) return "";
  const mins = Math.floor(s / 60);
  const rem = Math.round(s % 60);
  return `${mins}:${String(rem).padStart(2, "0")}`;
}

function extractMatchVideoClips(summary) {
  const rawVideos = listFrom(summary && summary.videos);
  const out = [];
  const seen = new Set();
  for (const item of rawVideos) {
    if (!item || typeof item !== "object") continue;
    const links = item.links || {};
    const source = links.source || {};
    const mp4Candidate = (source.HD && source.HD.href)
      || (source.mezzanine && source.mezzanine.href)
      || (source.SD && source.SD.href)
      || (source.full && source.full.href)
      || "";
    const safeMp4Raw = safeEspnUrl(mp4Candidate, ["akamaized.net", "espncdn.com", "espn.com"]);
    const mp4Url = safeMp4Raw && /\.mp4(?:[?#]|$)/i.test(safeMp4Raw) ? safeMp4Raw : "";
    const webUrl = safeEspnUrl((links.web && links.web.href) || item.link, ["espn.com"]);
    const thumbnail = safeEspnUrl(item.thumbnail, ["espncdn.com", "akamaized.net"]);
    if (!mp4Url && !webUrl) continue;
    const dedupeKey = mp4Url || webUrl;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    out.push({
      id: String(item.id || dedupeKey),
      headline: item.headline || item.description || "Match highlight",
      description: item.description || "",
      duration: formatVideoDuration(item.duration),
      thumbnail,
      mp4Url,
      webUrl
    });
  }
  return out;
}

function extractMatchGoals(summary, match) {
  const events = getMatchEvents(summary);
  const clips = extractMatchVideoClips(summary);
  const usedClipIds = new Set();
  const goals = [];

  const isScoringEvent = (item) => {
    if (!item || typeof item !== "object") return false;
    const typeText = (item.type && (item.type.text || item.type.name)) || "";
    if (/missed|saved|no goal|disallowed|offside/i.test(typeText)) return false;
    if (item.scoringPlay === true) return true;
    return /\bgoal\b|penalty\s*-\s*scored|own\s*goal/i.test(typeText);
  };

  const homeRoster = match ? getTeamRoster(summary, match.home, "home") : { players: [], kitColor: "#22c55e" };
  const awayRoster = match ? getTeamRoster(summary, match.away, "away") : { players: [], kitColor: "#ef4444" };
  const espnHeadshotFor = (id) => (id && /^\d+$/.test(String(id)) ? `https://a.espncdn.com/i/headshots/soccer/players/full/${id}.png` : "");
  const findRosterPlayer = (roster, id, name) => {
    const list = (roster && Array.isArray(roster.players)) ? roster.players : [];
    if (id) {
      const byId = list.find((p) => String(p.id || "") === String(id));
      if (byId) return byId;
    }
    const norm = normalizeGoalText(name);
    if (!norm) return null;
    return list.find((p) => normalizeGoalText(p.name) === norm)
      || list.find((p) => {
        const last = norm.split(/\s+/).slice(-1)[0];
        return last && last.length >= 4 && normalizeGoalText(p.name).includes(last);
      })
      || null;
  };
  const pickDefendersAndGk = (roster) => {
    const list = (roster && Array.isArray(roster.players)) ? roster.players : [];
    const starters = list.filter((p) => p.starter);
    const pool = starters.length ? starters : list;
    const gk = pool.find((p) => /^(G|GK)$/i.test(String(p.positionAbbr || "")) || /goal/i.test(String(p.position || "")))
      || pool[0]
      || null;
    const defs = pool
      .filter((p) => p !== gk && (/^(CD|CB|LB|RB|LWB|RWB|D|DF)/i.test(String(p.positionAbbr || "")) || /defend|back/i.test(String(p.position || ""))))
      .slice(0, 2);
    const fallbackDefs = defs.length >= 2 ? defs : [...defs, ...pool.filter((p) => p !== gk && !defs.includes(p))].slice(0, 2);
    return {
      gk: gk ? { id: String(gk.id || ""), name: gk.name || "Goalkeeper", number: gk.number || "1", headshot: espnHeadshotFor(gk.id) } : { id: "", name: "Goalkeeper", number: "1", headshot: "" },
      defenders: fallbackDefs.map((d) => ({ id: String(d.id || ""), name: d.name || "Defender", number: d.number || "", headshot: espnHeadshotFor(d.id) }))
    };
  };

  for (const item of events) {
    if (!isScoringEvent(item)) continue;
    const typeText = (item.type && (item.type.text || item.type.name)) || "Goal";
    const text = item.text || item.description || item.headline || item.shortText || "";
    const shortText = item.shortText || "";
    const clock = (item.clock && (item.clock.displayValue || item.clock.value))
      || item.time || (item.period && item.period.displayValue) || "•";
    const participants = Array.isArray(item.participants) ? item.participants : [];
    const scorerAth = participants[0] && participants[0].athlete ? participants[0].athlete : (item.athlete || null);
    const assisterAth = participants[1] && participants[1].athlete ? participants[1].athlete : null;
    const scorerFromPart = scorerAth ? (scorerAth.displayName || scorerAth.fullName || "") : "";
    const assisterFromPart = assisterAth ? (assisterAth.displayName || assisterAth.fullName || "") : "";
    const fallbackScorer = shortText.replace(/\s*(own\s*)?goal.*$/i, "").trim() || "Goalscorer";
    const scorer = scorerFromPart || fallbackScorer;
    const assister = assisterFromPart || "";
    const scorerId = scorerAth && scorerAth.id ? String(scorerAth.id) : "";
    const assisterId = assisterAth && assisterAth.id ? String(assisterAth.id) : "";
    const teamObj = item.team || {};
    const teamId = teamObj.id ? String(teamObj.id) : "";
    const isHome = match ? sameTeam(teamObj, match.home) : false;
    const teamName = teamObj.displayName || teamObj.name
      || (match ? (isHome ? (match.home.displayName || match.home.name) : (match.away.displayName || match.away.name)) : "Team");
    const concedingTeam = match
      ? (isHome ? (match.away.displayName || match.away.name) : (match.home.displayName || match.home.name))
      : "the defense";
    const attRoster = isHome ? homeRoster : awayRoster;
    const defRoster = isHome ? awayRoster : homeRoster;
    const scorerMeta = findRosterPlayer(attRoster, scorerId, scorer);
    const assisterMeta = assister ? findRosterPlayer(attRoster, assisterId, assister) : null;
    const resolvedScorerId = scorerId || (scorerMeta && scorerMeta.id ? String(scorerMeta.id) : "");
    const resolvedAssisterId = assisterId || (assisterMeta && assisterMeta.id ? String(assisterMeta.id) : "");
    const { gk, defenders } = pickDefendersAndGk(defRoster);

    const minMatch = String(clock).match(/(\d+)/);
    const minuteNum = minMatch ? Number(minMatch[1]) : null;
    const isStoppageTime = /\+/.test(String(clock));

    const numOrNull = (v) => {
      const n = Number(v);
      return Number.isFinite(n) ? n : null;
    };

    const goal = {
      id: String(item.id || `${clock}-${scorer}`),
      clock: String(clock),
      minuteNum,
      isStoppageTime,
      typeText,
      text,
      shortText,
      scorer,
      scorerId: resolvedScorerId,
      scorerNumber: (scorerMeta && scorerMeta.number) || "",
      scorerHeadshot: espnHeadshotFor(resolvedScorerId),
      assister,
      assisterId: resolvedAssisterId,
      assisterNumber: (assisterMeta && assisterMeta.number) || "",
      assisterHeadshot: espnHeadshotFor(resolvedAssisterId),
      teamId,
      teamName,
      concedingTeam,
      gk,
      defenders,
      attKitColor: (attRoster && attRoster.kitColor) || "#22c55e",
      defKitColor: (defRoster && defRoster.kitColor) || "#ef4444",
      isHome,
      matchLabel: match ? `${match.home.displayName || match.home.name} vs ${match.away.displayName || match.away.name}` : teamName,
      homeName: match ? (match.home.displayName || match.home.name || "") : "",
      awayName: match ? (match.away.displayName || match.away.name || "") : "",
      matchYear: match && match.date ? String(new Date(match.date).getFullYear()) : String(new Date().getFullYear()),
      leagueName: match && match.league ? match.league.name : "Football",
      fieldX: numOrNull(item.fieldPositionX),
      fieldY: numOrNull(item.fieldPositionY),
      targetX: numOrNull(item.fieldPosition2X),
      targetY: numOrNull(item.fieldPosition2Y),
      goalY: numOrNull(item.goalPositionY),
      isOwnGoal: /own\s*goal/i.test(`${typeText} ${shortText}`),
      isPenalty: /penalty/i.test(`${typeText} ${shortText}`),
      isHeader: /header|head\b/i.test(`${typeText} ${text}`),
      isVolley: /volley/i.test(`${typeText} ${text}`),
      clip: null
    };
    goals.push(goal);
  }

  // Match official ESPN short video clips to goals
  const goalsByTeam = new Map();
  for (const g of goals) {
    const key = normalizeGoalText(g.teamName);
    goalsByTeam.set(key, (goalsByTeam.get(key) || 0) + 1);
  }

  const nonGoalClipRe = /\b(press\s*conference|interview|wants?\s+.+\s+to\s+stay|should\s+not|relegation|post-?match|reacts?|reaction|pundit|explains?|preview|prediction|injury|lineup|starting\s*xi|podcast|says\b|game\s*highlights|full\s*highlights|match\s*highlights)\b/i;
  const goalClipRe = /\b(goal|scores|scored|nets|strike|header|volley|free\s*kick|penalty|finish|equalizer|winner|curler|tap-?in|chip|rocket|golazo|puts\s+.+\s+ahead|doubles\s+the\s+lead|opens\s+the\s+scoring)\b/i;

  for (const goal of goals) {
    const scorerNorm = normalizeGoalText(goal.scorer);
    const scorerParts = scorerNorm.split(/\s+/).filter((p) => p.length >= 4);
    const lastName = scorerParts.length ? scorerParts[scorerParts.length - 1] : scorerNorm;
    const teamNorm = normalizeGoalText(goal.teamName);

    const candidates = clips.filter((c) => !usedClipIds.has(c.id));
    let matched = candidates.find((c) => {
      const hay = normalizeGoalText(`${c.headline} ${c.description}`);
      if (nonGoalClipRe.test(hay) || !goalClipRe.test(hay)) return false;
      return (scorerNorm.length >= 4 && hay.includes(scorerNorm))
        || (lastName.length >= 4 && hay.includes(lastName));
    });

    if (!matched && goalsByTeam.get(teamNorm) === 1 && teamNorm.length >= 4) {
      matched = candidates.find((c) => {
        const hay = normalizeGoalText(`${c.headline} ${c.description}`);
        return !nonGoalClipRe.test(hay)
          && hay.includes(teamNorm)
          && goalClipRe.test(hay);
      });
    }

    if (matched) {
      goal.clip = matched;
      usedClipIds.add(matched.id);
    }
  }

  return { goals, clips, highlightClips: clips.filter((c) => !usedClipIds.has(c.id)) };
}

function getMatchWatchKey(match) {
  return `${match.id}:${match.state}`;
}

function getUnifiedMatchWatchVideos(summary, match, watchData) {
  const espnClips = extractMatchVideoClips(summary)
    .filter((c) => c.mp4Url)
    .slice(0, 3)
    .map((c) => ({
      videoId: `espn-${c.id}`,
      title: c.headline,
      channel: "ESPN Official Clip",
      duration: c.duration || "",
      isLive: false,
      kind: "highlight",
      source: "espn",
      thumbnail: c.thumbnail || "",
      mp4Url: c.mp4Url,
      watchUrl: c.webUrl || c.mp4Url
    }));
  const ytHighlights = watchData && Array.isArray(watchData.highlights) ? watchData.highlights : [];
  const watchalongs = watchData && Array.isArray(watchData.watchalongs) ? watchData.watchalongs : [];
  return {
    highlights: [...espnClips, ...ytHighlights],
    watchalongs
  };
}

function pickDefaultWatchVideo(match, highlights, watchalongs) {
  if (match && match.state !== "post") {
    return watchalongs.find((v) => v.isLive) || watchalongs[0] || highlights[0] || null;
  }
  return highlights[0] || watchalongs[0] || null;
}

async function loadMatchWatch(match, forceRefresh = false) {
  if (!match) return;
  const key = getMatchWatchKey(match);
  const summary = state.detailData || {};

  if (!forceRefresh && state.matchWatchCache.has(key)) {
    const cached = state.matchWatchCache.get(key);
    const { highlights, watchalongs } = getUnifiedMatchWatchVideos(summary, match, cached);
    const all = [...highlights, ...watchalongs];
    const stillValid = state.activeWatchVideo && all.some((v) => v.videoId === state.activeWatchVideo.videoId);
    if (!stillValid) {
      state.activeWatchVideo = pickDefaultWatchVideo(match, highlights, watchalongs);
      state.activeWatchPlaying = false;
    }
    state.matchWatchLoading = false;
    state.matchWatchError = "";
    if (state.detailMatchId === match.id && state.detailTab === "watch") renderMatchDetails();
    return;
  }

  state.matchWatchLoading = true;
  state.matchWatchError = "";
  const requestId = ++state.matchWatchRequest;
  if (state.detailMatchId === match.id && state.detailTab === "watch") renderMatchDetails();

  try {
    const params = new URLSearchParams({
      home: match.home.displayName || match.home.name || "",
      away: match.away.displayName || match.away.name || "",
      league: (match.league && match.league.name) || "",
      leagueId: (match.league && match.league.id) || "",
      date: match.date || "",
      state: match.state || "pre",
      broadcasts: Array.isArray(match.broadcasts) ? match.broadcasts.join(",") : ""
    });
    const res = await fetch(`/api/match-watch?${params.toString()}`);
    if (!res.ok) throw new Error(`Watch feed failed (${res.status})`);
    const data = await res.json();
    if (requestId !== state.matchWatchRequest || state.detailMatchId !== match.id) return;
    state.matchWatchCache.set(key, data);
    const { highlights, watchalongs } = getUnifiedMatchWatchVideos(state.detailData || {}, match, data);
    state.activeWatchVideo = pickDefaultWatchVideo(match, highlights, watchalongs);
    state.activeWatchPlaying = false;
  } catch (error) {
    if (requestId !== state.matchWatchRequest || state.detailMatchId !== match.id) return;
    state.matchWatchError = error.message || "Could not load highlights right now.";
  } finally {
    if (requestId === state.matchWatchRequest) {
      state.matchWatchLoading = false;
      if (state.detailMatchId === match.id && state.detailTab === "watch") renderMatchDetails();
    }
  }
}

function renderWatchVideoCard(video, index, rail, activeId) {
  const isActive = Boolean(activeId && video.videoId === activeId);
  const badgeHtml = video.isLive
    ? `<span class="watch-live-badge"><span class="watch-live-badge-dot" aria-hidden="true"></span>LIVE</span>`
    : video.source === "espn"
      ? `<span class="watch-source-badge">ESPN</span>`
      : video.duration
        ? `<span class="watch-duration-pill">${escapeHtml(video.duration)}</span>`
        : "";
  const thumbHtml = video.thumbnail
    ? `<img src="${escapeHtml(video.thumbnail)}" alt="${escapeHtml(video.title)}" loading="lazy" referrerpolicy="no-referrer">`
    : `<div class="watch-thumb-fallback" aria-hidden="true">▶</div>`;
  return `
    <button type="button" class="watch-video-card${isActive ? " is-active" : ""}" data-watch-rail="${escapeHtml(rail)}" data-watch-pick="${index}">
      <div class="watch-video-thumb">
        ${thumbHtml}
        ${badgeHtml}
        <span class="watch-thumb-play" aria-hidden="true">▶</span>
      </div>
      <div class="watch-video-copy">
        <strong>${escapeHtml(video.title)}</strong>
        <small>${escapeHtml(video.channel || (rail === "watchalongs" ? "Matchday Stream" : "Official Channel"))}</small>
      </div>
    </button>
  `;
}

function renderMatchWatchHub(summary, match) {
  const key = getMatchWatchKey(match);
  const watchData = state.matchWatchCache.get(key) || null;
  const broadcasters = watchData && Array.isArray(watchData.broadcasters) ? watchData.broadcasters : [];
  const { highlights, watchalongs } = getUnifiedMatchWatchVideos(summary, match, watchData);
  const allVideos = [...highlights, ...watchalongs];
  const active = state.activeWatchVideo && allVideos.some((v) => v.videoId === state.activeWatchVideo.videoId)
    ? state.activeWatchVideo
    : pickDefaultWatchVideo(match, highlights, watchalongs);
  const activeId = active ? active.videoId : "";
  const isMasked = Boolean(match && state.spoilerShield && match.state !== "pre" && !state.revealedMatchIds.has(match.id));

  const fallbackBroadcastHtml = !broadcasters.length && Array.isArray(match.broadcasts) && match.broadcasts.length
    ? `<div class="watch-broadcaster-grid">${match.broadcasts.map((name) => `
        <article class="watch-broadcaster-card" style="--b-color: #34d399;">
          <div class="watch-broadcaster-info">
            <span class="watch-broadcaster-dot" aria-hidden="true"></span>
            <div>
              <strong>${escapeHtml(name)}</strong>
              <small>Match broadcaster</small>
            </div>
          </div>
          <span class="watch-broadcaster-tag">Detected</span>
        </article>
      `).join("")}</div>`
    : "";

  const broadcasterSection = `
    <section class="watch-section">
      <div class="watch-section-head">
        <div>
          <p class="watch-kicker">OFFICIAL LIVE STREAMING</p>
          <h3>Where to watch live</h3>
        </div>
        <span class="watch-legal-note">Official licensed broadcasters &amp; verified YouTube embeds.</span>
      </div>
      ${broadcasters.length
        ? `<div class="watch-broadcaster-grid">${broadcasters.map((b) => `
            <article class="watch-broadcaster-card" style="--b-color: ${escapeHtml(b.color || "#34d399")};">
              <div class="watch-broadcaster-info">
                <span class="watch-broadcaster-dot" aria-hidden="true"></span>
                <div>
                  <div class="watch-broadcaster-title-row">
                    <strong>${escapeHtml(b.name)}</strong>
                    <span class="watch-broadcaster-tag${b.detected ? " is-detected" : ""}">${b.detected ? "Detected" : "Official"}</span>
                  </div>
                  <small>${escapeHtml(b.note || "Official Broadcast")}</small>
                </div>
              </div>
              <a class="watch-broadcaster-cta" href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer">Watch Live ↗</a>
            </article>
          `).join("")}</div>`
        : fallbackBroadcastHtml || (state.matchWatchLoading ? `<p class="watch-status-msg">Checking official broadcasters…</p>` : `<p class="watch-status-msg">Check your local sports broadcaster for live TV rights.</p>`)}
    </section>
  `;

  if (isMasked) {
    return `<div class="watch-hub">
      ${broadcasterSection}
      <div class="spoiler-lineup-shield">
        <strong>Highlights &amp; watchalongs hidden by Spoiler Shield</strong>
        <p>Reveal this match when you’re ready to watch highlights and live reactions.</p>
        <button class="tool-btn" type="button" data-reveal-lineup="${escapeHtml(match.id)}">Reveal highlights &amp; watchalongs</button>
      </div>
    </div>`;
  }

  let mediaContent = "";
  if (state.matchWatchLoading && !watchData && !highlights.length) {
    mediaContent = `<div class="watch-loading-card" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Finding official broadcasters, highlights &amp; live watchalongs…</span></div>`;
  } else {
    let theaterHtml = "";
    if (active) {
      const pillLabel = active.isLive
        ? "LIVE ON YOUTUBE"
        : active.source === "espn"
          ? "ESPN CLIP"
          : active.kind === "watchalong"
            ? "MATCHDAY WATCHALONG"
            : "OFFICIAL HIGHLIGHT";
      const externalLabel = active.source === "espn" ? "Open on ESPN ↗" : "Open on YouTube ↗";
      let playerInner = "";
      if (state.activeWatchPlaying) {
        if (active.source === "espn" && active.mp4Url) {
          playerInner = `<video class="watch-theater-video" controls autoplay playsinline${active.thumbnail ? ` poster="${escapeHtml(active.thumbnail)}"` : ""}><source src="${escapeHtml(active.mp4Url)}" type="video/mp4"></video>`;
        } else {
          playerInner = `<iframe class="watch-theater-iframe" src="${escapeHtml(active.embedUrl)}" title="${escapeHtml(active.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        }
      } else {
        playerInner = `
          <button type="button" class="watch-theater-poster" data-watch-play="1" aria-label="Play ${escapeHtml(active.title)}">
            ${active.thumbnail ? `<img src="${escapeHtml(active.thumbnail)}" alt="${escapeHtml(active.title)}" referrerpolicy="no-referrer">` : ""}
            <span class="watch-theater-scrim" aria-hidden="true"></span>
            <span class="watch-theater-pill${active.isLive ? " is-live" : ""}">${active.isLive ? `<span class="watch-live-badge-dot" aria-hidden="true"></span>` : ""}${escapeHtml(pillLabel)}</span>
            <span class="watch-theater-play-btn" aria-hidden="true">▶</span>
          </button>
        `;
      }
      theaterHtml = `
        <section class="watch-theater" aria-label="Featured video player">
          <div class="watch-theater-frame">${playerInner}</div>
          <div class="watch-theater-meta">
            <div class="watch-theater-title-group">
              <strong>${escapeHtml(active.title)}</strong>
              <small>${escapeHtml(active.channel)}${active.duration ? ` · ${escapeHtml(active.duration)}` : ""}</small>
            </div>
            ${active.watchUrl ? `<a class="watch-theater-ext" href="${escapeHtml(active.watchUrl)}" target="_blank" rel="noopener noreferrer">${externalLabel}</a>` : ""}
          </div>
        </section>
      `;
    }

    const watchalongRail = watchalongs.length
      ? `<section class="watch-section">
          <div class="watch-section-head">
            <div>
              <p class="watch-kicker">${match.state === "in" ? "LIVE NOW & MATCHDAY" : "FAN & STUDIO COVERAGE"}</p>
              <h3>Live watchalongs &amp; matchday shows</h3>
            </div>
          </div>
          <div class="watch-video-grid">${watchalongs.map((v, idx) => renderWatchVideoCard(v, idx, "watchalongs", activeId)).join("")}</div>
        </section>`
      : "";

    const highlightRail = highlights.length
      ? `<section class="watch-section">
          <div class="watch-section-head">
            <div>
              <p class="watch-kicker">VERIFIED OFFICIAL CLIPS</p>
              <h3>Official match highlights</h3>
            </div>
          </div>
          <div class="watch-video-grid">${highlights.map((v, idx) => renderWatchVideoCard(v, idx, "highlights", activeId)).join("")}</div>
        </section>`
      : "";

    const railsHtml = match.state !== "post"
      ? `${watchalongRail}${highlightRail}`
      : `${highlightRail}${watchalongRail}`;

    const emptyHtml = !theaterHtml && !railsHtml
      ? `<p class="watch-status-msg">${escapeHtml(state.matchWatchError || "No verified highlights or live watchalongs are available for this match yet — use the official broadcasters above.")}</p>`
      : "";

    mediaContent = `${theaterHtml}${railsHtml}${emptyHtml}`;
  }

  return `<div class="watch-hub">${broadcasterSection}${mediaContent}</div>`;
}

function renderRelatedMatchMedia(summary, match) {
  const clips = extractMatchVideoClips(summary);
  const inlineVideos = clips.filter((c) => c.mp4Url);
  const items = getRelatedMatchMedia(summary, match);
  if (!inlineVideos.length && !items.length) {
    return `<section class="match-media">
      <h3>Match videos &amp; coverage</h3>
      <p class="media-note">No related highlight videos or images are available for this match yet.</p>
    </section>`;
  }

  const videoSection = inlineVideos.length
    ? `<div class="match-video-grid">${inlineVideos.map((clip) => `
        <article class="match-video-card">
          <video class="match-media-video" controls preload="none" playsinline${clip.thumbnail ? ` poster="${escapeHtml(clip.thumbnail)}"` : ""}>
            <source src="${escapeHtml(clip.mp4Url)}" type="video/mp4">
          </video>
          <div class="match-media-caption">
            <small>Official clip${clip.duration ? ` · ${escapeHtml(clip.duration)}` : ""}</small>
            <strong>${escapeHtml(clip.headline)}</strong>
            ${clip.webUrl ? `<a class="match-video-ext" href="${escapeHtml(clip.webUrl)}" target="_blank" rel="noopener noreferrer">Open on ESPN ↗</a>` : ""}
          </div>
        </article>
      `).join("")}</div>`
    : "";

  const articleSection = items.length
    ? `<div class="match-media-grid">${items.map((item) => `
        <a class="match-media-card" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">
          <img class="match-media-image" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" referrerpolicy="no-referrer">
          <span class="match-media-caption"><small>${escapeHtml(item.type)}</small><strong>${escapeHtml(item.title)}</strong></span>
        </a>
      `).join("")}</div>`
    : "";

  return `<section class="match-media">
    <h3>Match videos &amp; coverage</h3>
    ${videoSection}
    ${articleSection ? `<p class="media-note">Related article &amp; video previews</p>${articleSection}` : ""}
  </section>`;
}

function updateMatchFromSummary(match, summary) {
  const competition = summary.header && summary.header.competitions
    && summary.header.competitions[0];
  if (!competition) return;
  for (const competitor of competition.competitors || []) {
    if (sameTeam(competitor.team, match.home) || competitor.homeAway === "home") {
      if (competitor.score !== undefined) match.homeScore = competitor.score;
    } else if (sameTeam(competitor.team, match.away) || competitor.homeAway === "away") {
      if (competitor.score !== undefined) match.awayScore = competitor.score;
    }
  }
  const status = competition.status && (competition.status.type || competition.status);
  if (status) {
    match.state = status.state || match.state;
    match.status = status.shortDetail || status.detail || status.displayClock || match.status;
  }
}

async function loadMatchDetails(matchId, preserveTab = false, initialTab = "overview") {
  const match = state.matches.find((item) => item.id === matchId);
  if (!match) return;
  state.detailMatchId = matchId;
  if (!preserveTab) {
    state.detailTab = initialTab || "overview";
    state.detailData = null;
    state.activeWatchVideo = null;
    state.activeWatchPlaying = false;
  }
  state.detailError = "";
  state.detailLoading = !preserveTab || !state.detailData;
  const requestId = ++state.detailRequest;
  history.replaceState(null, "", `#match/${encodeURIComponent(matchId)}`);
  renderPage();
  if (state.detailTab === "watch") {
    loadMatchWatch(match);
  }
  try {
    const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/all/summary?event=${encodeURIComponent(matchId)}`;
    const summary = await fetchJson(url);
    if (requestId !== state.detailRequest) return;
    state.detailData = summary;
    state.lineupSummaries.set(matchId, summary);
    updateMatchFromSummary(match, summary);
  } catch (error) {
    if (requestId !== state.detailRequest) return;
    state.detailError = error.message;
  } finally {
    if (requestId === state.detailRequest) {
      state.detailLoading = false;
      elements.detailUpdated.textContent = `Updated ${formatDate(new Date(), { hour: "numeric", minute: "2-digit" })}`;
      renderPage();
    }
  }
}

function renderMatchEvents(summary, match) {
  const isMasked = match && state.spoilerShield && match.state !== "pre" && !state.revealedMatchIds.has(match.id);
  if (isMasked) {
    return `<div class="spoiler-lineup-shield">
      <strong>Goals, videos &amp; timeline hidden by Spoiler Shield</strong>
      <p>Reveal this match when you’re ready to watch goals and see events.</p>
      <button class="tool-btn" type="button" data-reveal-lineup="${escapeHtml(match.id)}">Reveal goals &amp; match events</button>
    </div>`;
  }

  const events = getMatchEvents(summary);
  const { goals, highlightClips } = extractMatchGoals(summary, match);
  state.goalReplayCache = goals;

  const goalById = new Map();
  goals.forEach((g, idx) => goalById.set(g.id, idx));

  const goalsShowcaseHtml = goals.length
    ? `<section class="goals-showcase">
        <div class="goals-showcase-head">
          <h3>Goals &amp; Highlights</h3>
          <span class="team-panel-note">${goals.length} ${goals.length === 1 ? "goal" : "goals"}</span>
        </div>
        <div class="goal-clip-grid">
          ${goals.map((g, idx) => {
            const hasVideo = Boolean(g.clip && g.clip.mp4Url);
            const thumb = g.clip && g.clip.thumbnail ? g.clip.thumbnail : "";
            const previewHtml = hasVideo
              ? `<button class="goal-clip-thumb-btn" type="button" data-open-goal-index="${idx}" data-goal-mode="video" aria-label="Watch ${escapeHtml(g.scorer)} goal video">
                  ${thumb ? `<img src="${escapeHtml(thumb)}" alt="${escapeHtml(g.scorer)} goal clip" loading="lazy" referrerpolicy="no-referrer">` : `<div class="goal-clip-pitch-thumb"><span>⚽ ${escapeHtml(g.clock)}</span></div>`}
                  <span class="goal-play-overlay" aria-hidden="true">▶</span>
                  ${g.clip.duration ? `<span class="goal-duration-pill">${escapeHtml(g.clip.duration)}</span>` : `<span class="goal-duration-pill">MP4</span>`}
                </button>`
              : `<button class="goal-clip-thumb-btn goal-clip-thumb-btn--replay" type="button" data-open-goal-index="${idx}" data-goal-mode="video" aria-label="Watch ${escapeHtml(g.scorer)} real video or 2D replay">
                  <div class="goal-clip-pitch-thumb">
                    <span class="mini-pitch-line"></span>
                    <span class="mini-pitch-tag">VIDEO + 2D REPLAY</span>
                    <span class="mini-pitch-min">${escapeHtml(g.clock)}</span>
                  </div>
                  <span class="goal-play-overlay" aria-hidden="true">▶</span>
                </button>`;
            return `
              <article class="goal-clip-card">
                ${previewHtml}
                <div class="goal-clip-meta">
                  <div class="goal-clip-title-row">
                    <span class="goal-min-badge">${escapeHtml(g.clock)}</span>
                    <strong>${escapeHtml(g.scorer)}${g.isOwnGoal ? " (OG)" : g.isPenalty ? " (P)" : ""}</strong>
                  </div>
                  <p class="goal-clip-club">${escapeHtml(g.teamName)}${g.assister ? ` · Assist: ${escapeHtml(g.assister)}` : ""}</p>
                  ${g.text ? `<p class="goal-clip-desc">${escapeHtml(g.text)}</p>` : ""}
                  <div class="goal-clip-actions">
                    <button class="goal-action-btn goal-action-btn--primary" type="button" data-open-goal-index="${idx}" data-goal-mode="video">Watch Video</button>
                    <button class="goal-action-btn" type="button" data-open-goal-index="${idx}" data-goal-mode="replay">2D Replay</button>
                  </div>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>`
    : "";

  const extraHighlightsHtml = highlightClips.filter((c) => c.mp4Url).length
    ? `<section class="goals-showcase goals-showcase--extra">
        <div class="goals-showcase-head">
          <h3>🎥 Official Match Highlights</h3>
        </div>
        <div class="match-video-grid">
          ${highlightClips.filter((c) => c.mp4Url).slice(0, 3).map((clip) => `
            <article class="match-video-card">
              <video class="match-media-video" controls preload="none" playsinline${clip.thumbnail ? ` poster="${escapeHtml(clip.thumbnail)}"` : ""}>
                <source src="${escapeHtml(clip.mp4Url)}" type="video/mp4">
              </video>
              <div class="match-media-caption">
                <small>Official clip${clip.duration ? ` · ${escapeHtml(clip.duration)}` : ""}</small>
                <strong>${escapeHtml(clip.headline)}</strong>
              </div>
            </article>
          `).join("")}
        </div>
      </section>`
    : "";

  if (!events.length && !goals.length) {
    return `${extraHighlightsHtml}<p class="detail-empty">Match events are not available for this fixture yet.</p>`;
  }

  const timelineHtml = events.length
    ? `<ol class="event-timeline">${events.slice(-40).reverse().map((item) => {
        const clock = item.clock && (item.clock.displayValue || item.clock.value)
          || item.time || item.period && item.period.displayValue || "";
        const type = item.type && (item.type.text || item.type.name) || "";
        const athlete = item.athlete && (item.athlete.displayName || item.athlete.fullName) || "";
        const text = item.text || item.description || item.headline || item.shortText || "";
        const goalIdx = goalById.has(String(item.id || "")) ? goalById.get(String(item.id || "")) : -1;
        const matchedGoal = goalIdx >= 0 ? goals[goalIdx] : null;
        const hasMp4 = Boolean(matchedGoal && matchedGoal.clip && matchedGoal.clip.mp4Url);
        return `<li class="timeline-event${matchedGoal ? " timeline-event--goal" : ""}">
          <span class="timeline-time">${escapeHtml(clock || "•")}</span>
          <span class="timeline-copy">${escapeHtml([type, athlete, text].filter(Boolean).join(" · ") || "Match event")}</span>
          ${matchedGoal ? `<span class="timeline-goal-pills">
            <button class="timeline-video-pill" type="button" data-open-goal-index="${goalIdx}" data-goal-mode="video">Video</button>
            <button class="timeline-video-pill timeline-video-pill--2d" type="button" data-open-goal-index="${goalIdx}" data-goal-mode="replay">2D</button>
          </span>` : ""}
        </li>`;
      }).join("")}</ol>`
    : "";

  return `${goalsShowcaseHtml}${extraHighlightsHtml}${timelineHtml}`;
}

function normPlayerSignalKey(name) {
  return String(name || "")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9\s'-]/g, " ")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .trim();
}

function getOrCreateSignalEntry(map, rawName) {
  const key = normPlayerSignalKey(rawName);
  if (!key || key.length < 3) return null;
  if (!map.has(key)) {
    map.set(key, {
      keyPasses: 0,
      woodwork: 0,
      boxMisses: 0,
      penaltiesWon: 0,
      penaltiesConceded: 0,
      penaltiesMissed: 0,
      handballs: 0,
      attackingFoulsWon: 0,
      defensiveFoulsWon: 0,
      subOnMin: null,
      subOffMin: null
    });
  }
  return map.get(key);
}

function extractCommentaryPlayerSignals(summary) {
  const map = new Map();
  if (!summary || typeof summary !== "object") return map;
  const entries = [
    ...(Array.isArray(summary.commentary) ? summary.commentary : []),
    ...(Array.isArray(summary.keyEvents) ? summary.keyEvents : [])
  ];
  const seenText = new Set();

  for (const item of entries) {
    const text = String((item && (item.text || item.description)) || "").trim();
    if (!text) continue;
    const clockRaw = (item && item.clock && (item.clock.displayValue || item.clock.value)) || (item && item.time) || "";
    const minMatch = String(clockRaw).match(/(\d{1,3})/);
    const minute = minMatch ? Number(minMatch[1]) : null;
    const dedupeKey = `${minute ?? ""}|${text.toLowerCase()}`;
    if (seenText.has(dedupeKey)) continue;
    seenText.add(dedupeKey);

    // Chances created / Key passes
    const assistMatch = text.match(/Assisted by\s+([A-ZÀ-Ý][^.,(]+?)(?:\s+with\b|\s+following\b|\.|,|$)/i);
    if (assistMatch && assistMatch[1] && /(Attempt|Goal!|hits the|Header|Shot|miss)/i.test(text)) {
      const e = getOrCreateSignalEntry(map, assistMatch[1]);
      if (e) e.keyPasses += 1;
    }

    // Hit woodwork
    const woodMatch = text.match(/([A-ZÀ-Ý][^.(]+?)\s*\([^)]+\)\s+hits the (?:bar|left post|right post|crossbar|woodwork)/i);
    if (woodMatch && woodMatch[1]) {
      const e = getOrCreateSignalEntry(map, woodMatch[1]);
      if (e) e.woodwork += 1;
    }

    // Close-range big misses
    const missMatch = text.match(/Attempt missed\.\s+([A-ZÀ-Ý][^.(]+?)\s*\([^)]+\)[^.]*from (?:the centre of the box|the six yard box|very close range|the left side of the six yard|the right side of the six yard)/i);
    if (missMatch && missMatch[1]) {
      const e = getOrCreateSignalEntry(map, missMatch[1]);
      if (e) e.boxMisses += 1;
    }

    // Penalties won / conceded / missed
    const penWonMatch = text.match(/Penalty\s+[^.]+\.\s+([A-ZÀ-Ý][^.(]+?)\s+draws a foul in the penalty area/i);
    if (penWonMatch && penWonMatch[1]) {
      const e = getOrCreateSignalEntry(map, penWonMatch[1]);
      if (e) e.penaltiesWon += 1;
    }
    const penConMatch = text.match(/Penalty conceded by\s+([A-ZÀ-Ý][^.(]+?)\s*\(/i);
    if (penConMatch && penConMatch[1]) {
      const e = getOrCreateSignalEntry(map, penConMatch[1]);
      if (e) e.penaltiesConceded += 1;
    }
    const penMissMatch = text.match(/Penalty (?:saved|missed)!\s+([A-ZÀ-Ý][^.(]+?)\s*\(/i);
    if (penMissMatch && penMissMatch[1]) {
      const e = getOrCreateSignalEntry(map, penMissMatch[1]);
      if (e) e.penaltiesMissed += 1;
    }

    // Handballs
    const handMatch = text.match(/Hand ball by\s+([A-ZÀ-Ý][^.(]+?)\s*\(/i);
    if (handMatch && handMatch[1]) {
      const e = getOrCreateSignalEntry(map, handMatch[1]);
      if (e) e.handballs += 1;
    }

    // Free kicks won by zone
    const fkMatch = text.match(/^([A-ZÀ-Ý][^.(]+?)\s*\([^)]+\)\s+wins a free kick in the (attacking|defensive) half/i);
    if (fkMatch && fkMatch[1]) {
      const e = getOrCreateSignalEntry(map, fkMatch[1]);
      if (e) {
        if (/attacking/i.test(fkMatch[2])) e.attackingFoulsWon += 1;
        else e.defensiveFoulsWon += 1;
      }
    }

    // Substitution minutes
    const subMatch = text.match(/Substitution,\s*[^.]+\.\s+([A-ZÀ-Ý][^.(]+?)\s+replaces\s+([A-ZÀ-Ý][^.(]+?)(?:\s+because\b|\.|,|$)/i);
    if (subMatch && subMatch[1] && subMatch[2] && minute !== null) {
      const onE = getOrCreateSignalEntry(map, subMatch[1]);
      const offE = getOrCreateSignalEntry(map, subMatch[2]);
      if (onE && onE.subOnMin === null) onE.subOnMin = minute;
      if (offE && offE.subOffMin === null) offE.subOffMin = minute;
    }
  }
  return map;
}

function lookupPlayerSignals(signalsMap, playerName) {
  const empty = {
    keyPasses: 0,
    woodwork: 0,
    boxMisses: 0,
    penaltiesWon: 0,
    penaltiesConceded: 0,
    penaltiesMissed: 0,
    handballs: 0,
    attackingFoulsWon: 0,
    defensiveFoulsWon: 0,
    subOnMin: null,
    subOffMin: null
  };
  if (!signalsMap || !signalsMap.size || !playerName) return empty;
  const fullKey = normPlayerSignalKey(playerName);
  if (signalsMap.has(fullKey)) return signalsMap.get(fullKey);
  const parts = fullKey.split(/\s+/).filter((t) => t.length >= 4);
  const last = parts.length ? parts[parts.length - 1] : "";
  if (last) {
    const matches = [];
    for (const [k, v] of signalsMap.entries()) {
      const kParts = k.split(/\s+/);
      if (kParts[kParts.length - 1] === last) matches.push(v);
    }
    if (matches.length === 1) return matches[0];
  }
  return empty;
}

function appendCommentaryStatsToPlayer(player, signalsMap) {
  const base = Array.isArray(player.stats) ? [...player.stats] : [];
  const sig = lookupPlayerSignals(signalsMap, player.name);
  const hasLabel = (name) => base.some((s) => String(s.name || "").toLowerCase() === name.toLowerCase());
  if (sig.keyPasses > 0 && !hasLabel("Chances created")) base.push({ name: "Chances created", value: String(sig.keyPasses) });
  if (sig.woodwork > 0 && !hasLabel("Hit woodwork")) base.push({ name: "Hit woodwork", value: String(sig.woodwork) });
  if (sig.penaltiesWon > 0 && !hasLabel("Penalty won")) base.push({ name: "Penalty won", value: String(sig.penaltiesWon) });
  if (sig.penaltiesConceded > 0 && !hasLabel("Penalty conceded")) base.push({ name: "Penalty conceded", value: String(sig.penaltiesConceded) });
  if (sig.boxMisses > 0 && !hasLabel("Close-range misses")) base.push({ name: "Close-range misses", value: String(sig.boxMisses) });
  if ((sig.subOnMin !== null || sig.subOffMin !== null) && !hasLabel("Minutes")) {
    const startMin = player.starter ? 0 : (sig.subOnMin ?? 0);
    const endMin = sig.subOffMin ?? 90;
    const mins = Math.max(1, Math.min(90, endMin - startMin));
    base.push({ name: "Minutes", value: `${mins}'` });
  }
  return base;
}

function computePlayerRating(player, side, match, signalsMap = null) {
  if (!match || match.state === "pre") return null;
  const sm = player.statMap || {};
  const appeared = player.starter || player.subbedIn || (sm.appearances || 0) > 0 || (sm.subIns || 0) > 0;
  if (!appeared) return null;

  if (Number.isFinite(sm.rating) && sm.rating > 0) {
    return Math.min(10, Math.max(3, Number(sm.rating.toFixed(1))));
  }

  const sig = lookupPlayerSignals(signalsMap, player.name);
  const abbr = String(player.positionAbbr || "").toUpperCase();
  const posName = String(player.position || "").toLowerCase();
  const isGK = abbr === "G" || abbr === "GK" || posName.includes("goalkeeper");
  const isDef = !isGK && (/^(CD|CB|LB|RB|LWB|RWB|SW|D|DF)/.test(abbr) || posName.includes("defender") || posName.includes("back"));
  const isMid = !isGK && !isDef && (/M/.test(abbr) || posName.includes("midfielder"));
  const isFwd = !isGK && !isDef && !isMid;

  const teamScore = Number(side === "home" ? match.homeScore : match.awayScore) || 0;
  const oppScore = Number(side === "home" ? match.awayScore : match.homeScore) || 0;
  const goalDiff = teamScore - oppScore;

  // Honest baseline — quiet players stay near 6.0–6.3, NOT 7.0
  let score = player.starter ? 6.20 : 6.00;
  const isBriefSub = !player.starter && sig.subOnMin !== null && sig.subOnMin >= 78;
  const subFactor = isBriefSub ? 0.45 : (player.starter ? 1.0 : 0.72);

  const goals = player.goals || 0;
  const assists = player.assists || 0;
  const sot = sm.shotsOnTarget || 0;
  const shots = sm.totalShots || 0;
  const saves = sm.saves || 0;
  const conceded = sm.goalsConceded ?? oppScore;
  const foulsWon = sm.foulsSuffered || 0;
  const foulsCommitted = sm.foulsCommitted || 0;
  const offsides = sm.offsides || 0;

  // Goals with diminishing returns (1 goal is strong, braces/hat-tricks earn elite scores)
  if (goals > 0) {
    score += isGK || isDef ? 1.30 : 1.15;
    if (goals >= 2) score += 0.95;
    if (goals >= 3) score += (goals - 2) * 0.80;
  }

  // Assists with diminishing returns
  if (assists > 0) {
    score += 0.88;
    if (assists >= 2) score += 0.74;
    if (assists >= 3) score += (assists - 2) * 0.60;
  }

  // Non-scoring excellence (creators, dangerous runners, woodwork, penalties won)
  // Subtract actual goal assists so a goal assist isn't double-counted as a separate key pass
  const nonAssistKeyPasses = Math.max(0, sig.keyPasses - assists);
  const nonGoalSot = Math.max(0, sot - goals);
  score += Math.min(1.30, nonAssistKeyPasses * 0.36);
  score += Math.min(0.85, nonGoalSot * 0.26);
  score += Math.min(0.60, sig.woodwork * 0.30);
  score += sig.penaltiesWon * 0.65;
  score += Math.min(0.45, sig.attackingFoulsWon * 0.13);
  const otherFoulsWon = Math.max(0, foulsWon - sig.attackingFoulsWon);
  score += Math.min(0.28, otherFoulsWon * 0.07);

  // Position-specific accountability
  if (isGK) {
    score += Math.min(2.20, saves * 0.38);
    if (conceded === 0 && player.starter) {
      score += 0.48 + (saves >= 3 ? 0.18 : 0);
    } else if (conceded >= 1) {
      score -= (saves >= 4 ? 0 : 0.22) + Math.max(0, conceded - 1) * 0.42;
    }
  } else if (isDef) {
    if (oppScore === 0 && player.starter) {
      score += 0.45 + (goalDiff > 0 ? 0.15 : 0);
    } else if (oppScore === 1) {
      score -= 0.12;
    } else if (oppScore === 2) {
      score -= 0.48;
    } else if (oppScore === 3) {
      score -= 0.90;
    } else if (oppScore >= 4) {
      score -= 1.35;
    }
  } else if (isMid) {
    if (goalDiff >= 2 && player.starter) score += 0.18;
    if (oppScore >= 3) score -= Math.min(0.75, (oppScore - 2) * 0.32);
  } else if (isFwd) {
    const missedShots = Math.max(0, shots - sot);
    if (missedShots >= 2) {
      score -= Math.min(0.50, (missedShots - 1) * 0.14);
    }
    score -= Math.min(0.72, sig.boxMisses * 0.24);
    // Quiet / invisible forward who starts most of the match with zero threat
    if (player.starter && goals === 0 && assists === 0 && sig.keyPasses === 0 && sot === 0 && (sig.subOffMin === null || sig.subOffMin >= 55)) {
      score -= 0.38;
    }
  }

  // Honest mistakes & discipline
  if (player.yellowCard) score -= 0.38;
  if (player.redCard) score -= 1.85;
  if (player.ownGoals > 0) score -= player.ownGoals * 1.25;
  score -= sig.penaltiesConceded * 1.10;
  score -= sig.penaltiesMissed * 0.95;
  score -= sig.handballs * 0.18;
  score -= Math.min(0.60, foulsCommitted * 0.10) + (foulsCommitted > 3 ? (foulsCommitted - 3) * 0.10 : 0);
  score -= Math.min(0.40, offsides * 0.12);

  // Early tactical hook (quiet starter pulled off before 58' while not winning)
  if (player.starter && sig.subOffMin !== null && sig.subOffMin <= 58 && goals === 0 && assists === 0 && sig.keyPasses === 0 && goalDiff <= 0) {
    score -= 0.28;
  }

  // Honest team result impact
  if (goalDiff >= 3) score += 0.32 * subFactor;
  else if (goalDiff >= 1) score += 0.18 * subFactor;
  else if (goalDiff === -1) score -= 0.24 * subFactor;
  else if (goalDiff === -2) score -= 0.48 * subFactor;
  else if (goalDiff <= -3) score -= 0.78 * subFactor;

  // Brief late cameo cap when uninvolved
  if (isBriefSub && goals === 0 && assists === 0 && sig.keyPasses === 0 && sot === 0 && saves === 0) {
    score = Math.min(6.2, Math.max(5.7, score));
  }

  // Tiny deterministic tie-breaker (±0.04 max) so ratings reflect real play
  const seedStr = `${player.id || player.name}-${player.number || 0}`;
  let hash = 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    hash = ((hash << 5) - hash + seedStr.charCodeAt(i)) | 0;
  }
  score += (((Math.abs(hash) % 3) - 1) * 0.04);

  const clamped = Math.min(9.9, Math.max(3.0, score));
  return Number(clamped.toFixed(1));
}

function getRatingTier(rating) {
  if (rating === null || rating === undefined || !Number.isFinite(rating)) {
    return { cls: "rating-badge--none", label: "No rating yet" };
  }
  if (rating >= 8.5) return { cls: "rating-badge--elite", label: "World-class performance" };
  if (rating >= 7.0) return { cls: "rating-badge--good", label: "Strong performance" };
  if (rating >= 6.0) return { cls: "rating-badge--avg", label: "Average performance" };
  return { cls: "rating-badge--low", label: "Below average performance" };
}

function describeFormation(formation) {
  const clean = String(formation || "").trim();
  const map = {
    "4-2-3-1": "Double Pivot · #10 & Lone Striker",
    "4-3-3": "Back Four · Midfield Trio & Front Three",
    "3-5-2": "Back Three · Wing-Backs & Strike Duo",
    "3-4-3": "Back Three · Wide Wing-Backs & Front Three",
    "3-4-2-1": "Back Three · Box Midfield & Dual #10s",
    "3-4-1-2": "Back Three · Playmaker #10 & Strike Duo",
    "3-5-1-1": "Back Three · 5-Man Midfield & Second Striker",
    "4-4-2": "Classic Two Banks of Four & Strike Duo",
    "4-1-4-1": "Single Anchor Pivot & Pressing Midfield",
    "5-3-2": "Wing-Back Five · Midfield Trio & Two Strikers",
    "5-4-1": "Compact Back Five & Lone Target Man",
    "4-3-1-2": "Narrow Midfield Diamond & Two Strikers",
    "4-1-2-1-2": "Midfield Diamond · Anchor & Playmaker",
    "4-2-2-2": "Double Pivot & Dual Attacking Pairs",
    "4-5-1": "Reinforced Five-Man Midfield & Lone Forward"
  };
  return map[clean] || (clean ? `${clean} Tactical Shape` : "Starting XI Tactical Shape");
}

function playerTacticalDepth(player) {
  const abbr = String(player.positionAbbr || "").toUpperCase();
  const pos = String(player.position || "").toLowerCase();
  const fp = player.formationPlace || 0;
  if (abbr === "G" || abbr === "GK" || fp === 1 || pos.includes("goalkeeper")) return 0;
  if (abbr === "SW") return 10;
  if (/^(CD|CB)/.test(abbr)) return 15;
  if (/^(LB|RB|D|DF)$/.test(abbr) || pos.includes("defender") || pos.includes("full back") || pos.includes("left back") || pos.includes("right back")) return 19;
  if (/^(LWB|RWB|WB)/.test(abbr) || pos.includes("wing back")) return 26;
  if (/^(DM|CDM)/.test(abbr) || pos.includes("defensive mid")) return 34;
  if (/^(CM|M|MF)/.test(abbr)) return 46;
  if (/^(LM|RM)$/.test(abbr)) return 48;
  if (/^(AM|CAM)/.test(abbr) || pos.includes("attacking mid")) return 66;
  if (/^(LW|RW|LF|RF|CF-L|CF-R|LCF|RCF|SS)/.test(abbr)) return 82;
  if (/^(F|ST|CF)/.test(abbr) || fp === 9 || pos.includes("forward") || pos.includes("striker")) return 92;
  if (pos.includes("midfielder")) return 50;
  return 55;
}

function playerTacticalLane(player) {
  const abbr = String(player.positionAbbr || "").toUpperCase();
  const pos = String(player.position || "").toLowerCase();
  const fp = player.formationPlace || 0;
  if (/^(LB|LWB|LM|LW|LF|AM-L)$/.test(abbr) || pos.includes("left back") || pos.includes("left wing")) return -2;
  if (/(-L|^LCF|^LCM|^LDM|^LCB)$/.test(abbr) || pos.includes("center left") || pos.includes("left")) return -1;
  if (/^(RB|RWB|RM|RW|RF|AM-R)$/.test(abbr) || pos.includes("right back") || pos.includes("right wing")) return 2;
  if (/(-R|^RCF|^RCM|^RDM|^RCB)$/.test(abbr) || pos.includes("center right") || pos.includes("right")) return 1;
  if (fp === 3 || fp === 11) return -1.5;
  if (fp === 2 || fp === 7) return 1.5;
  if (fp === 6) return -0.5;
  if (fp === 5 && abbr !== "CD") return 0.5;
  return 0;
}

function inferFormationCounts(outfieldPlayers) {
  let defs = 0;
  let dms = 0;
  let ams = 0;
  let fwds = 0;
  for (const p of outfieldPlayers) {
    const d = playerTacticalDepth(p);
    if (d <= 28) defs += 1;
    else if (d <= 54) dms += 1;
    else if (d <= 74) ams += 1;
    else fwds += 1;
  }
  const rows = [defs, dms, ams, fwds].filter((n) => n > 0);
  const sum = rows.reduce((a, b) => a + b, 0);
  if (sum === outfieldPlayers.length && rows.length >= 2) return rows;
  if (outfieldPlayers.length === 10) return [4, 3, 3];
  return [outfieldPlayers.length];
}

function buildTacticalPitchTeam(roster, side, match, signalsMap = null) {
  const enriched = roster.players.map((p) => ({
    ...p,
    teamSide: side,
    rating: computePlayerRating(p, side, match, signalsMap)
  }));
  let starters = enriched.filter((p) => p.starter);
  if (!starters.length && enriched.length >= 11) {
    starters = enriched.slice(0, 11);
  }
  const starterIds = new Set(starters.map((p) => p.id || p.name));
  const substitutes = enriched
    .filter((p) => !starterIds.has(p.id || p.name))
    .sort((a, b) => {
      const aPlayed = a.subbedIn || (a.statMap && a.statMap.appearances > 0) ? 1 : 0;
      const bPlayed = b.subbedIn || (b.statMap && b.statMap.appearances > 0) ? 1 : 0;
      if (bPlayed !== aPlayed) return bPlayed - aPlayed;
      return (b.rating || 0) - (a.rating || 0);
    });

  let gk = starters.find((p) => playerTacticalDepth(p) === 0) || starters[0] || null;
  const outfield = starters.filter((p) => p !== gk);

  const rawCounts = String(roster.formation || "")
    .split(/[^0-9]+/)
    .map((n) => Number.parseInt(n, 10))
    .filter((n) => Number.isFinite(n) && n > 0);
  const countSum = rawCounts.reduce((a, b) => a + b, 0);
  const lineCounts = countSum === outfield.length && rawCounts.length >= 2
    ? rawCounts
    : inferFormationCounts(outfield);
  const formationLabel = roster.formation || (outfield.length ? lineCounts.join("-") : "");

  const sortedOutfield = [...outfield].sort((a, b) => {
    const depthDiff = playerTacticalDepth(a) - playerTacticalDepth(b);
    if (depthDiff !== 0) return depthDiff;
    return playerTacticalLane(a) - playerTacticalLane(b);
  });

  // Slice into tactical bands from defense -> attack, then sort each band across the pitch
  const bands = [];
  let cursor = 0;
  for (const count of lineCounts) {
    const slice = sortedOutfield.slice(cursor, cursor + count);
    cursor += count;
    // Home attacks downward (left-to-right viewer mirror: right back on viewer's left, left back on viewer's right)
    // Away attacks upward (away's left back on viewer's left, away's right back on viewer's right)
    slice.sort((a, b) => {
      const laneA = playerTacticalLane(a);
      const laneB = playerTacticalLane(b);
      return side === "home" ? laneB - laneA : laneA - laneB;
    });
    if (slice.length) bands.push(slice);
  }
  if (cursor < sortedOutfield.length) {
    bands.push(sortedOutfield.slice(cursor));
  }

  const ratedPlayers = enriched.filter((p) => Number.isFinite(p.rating));
  const avgRating = ratedPlayers.length
    ? Number((ratedPlayers.reduce((sum, p) => sum + p.rating, 0) / ratedPlayers.length).toFixed(2))
    : null;

  return {
    formation: formationLabel,
    tacticDescription: describeFormation(formationLabel),
    kitColor: roster.kitColor,
    altKitColor: roster.altKitColor,
    gk,
    bands,
    starters,
    substitutes,
    allPlayers: enriched,
    avgRating
  };
}

function renderLineups(summary, match) {
  const homeTeam = match.home || {};
  const awayTeam = match.away || {};
  const homeRoster = getTeamRoster(summary, homeTeam, "home");
  const awayRoster = getTeamRoster(summary, awayTeam, "away");

  const signalsMap = extractCommentaryPlayerSignals(summary);
  const homeData = buildTacticalPitchTeam(homeRoster, "home", match, signalsMap);
  const awayData = buildTacticalPitchTeam(awayRoster, "away", match, signalsMap);

  const hasLineups = homeData.starters.length > 0 || awayData.starters.length > 0;
  if (!hasLineups) {
    const kickoffLabel = match.date
      ? formatDate(new Date(match.date), { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
      : "Upcoming fixture";
    return `
      <div class="tactical-empty-card">
        <div class="tactical-empty-pitch-icon" aria-hidden="true">⚽</div>
        <h3>Official Tactical Lineups Not Announced Yet</h3>
        <p>Confirmed formations (e.g. <strong>4-2-3-1</strong>, <strong>3-5-2</strong>, <strong>4-3-3</strong>) and starting XIs for <strong>${escapeHtml(homeTeam.displayName || homeTeam.name || "Home")} vs ${escapeHtml(awayTeam.displayName || awayTeam.name || "Away")}</strong> are typically published 60–75 minutes before kick-off (${escapeHtml(kickoffLabel)}).</p>
      </div>
    `;
  }

  let homeKit = homeData.kitColor;
  let awayKit = awayData.kitColor;
  if (colorDistance(homeKit, awayKit) < 85) {
    awayKit = colorDistance(homeKit, awayData.altKitColor) >= 85 ? awayData.altKitColor : "#f1f5f9";
  }

  const isMasked = state.spoilerShield && match.state !== "pre" && !state.revealedMatchIds.has(match.id);

  // Determine Player of the Match (highest rating >= 7.0 when live/finished and not spoiler-masked)
  const allRated = [
    ...homeData.allPlayers.map((p) => ({ ...p, teamName: homeTeam.displayName || homeTeam.name || "Home", teamObj: homeTeam, teamId: String(homeTeam.id || "") })),
    ...awayData.allPlayers.map((p) => ({ ...p, teamName: awayTeam.displayName || awayTeam.name || "Away", teamObj: awayTeam, teamId: String(awayTeam.id || "") }))
  ].filter((p) => Number.isFinite(p.rating));
  allRated.sort((a, b) => b.rating - a.rating || (b.goals || 0) - (a.goals || 0) || (b.assists || 0) - (a.assists || 0));
  const motm = !isMasked && allRated.length && allRated[0].rating >= 6.8 ? allRated[0] : null;
  const motmKey = motm ? `${motm.teamSide}:${motm.id || motm.name}` : "";

  const renderPitchNode = (player, teamObj, kitHex, isKeeper = false) => {
    if (!player) return "";
    const teamId = String(teamObj.id || "");
    const nodeHex = isKeeper ? "#eab308" : kitHex;
    const darkText = isLightHex(nodeHex);
    const isMotm = motmKey && `${player.teamSide}:${player.id || player.name}` === motmKey;
    const tier = getRatingTier(player.rating);
    const ratingHtml = !isMasked && Number.isFinite(player.rating)
      ? `<span class="pitch-rating-pill ${tier.cls}${isMotm ? " is-motm" : ""}" title="Match rating: ${player.rating.toFixed(1)}${isMotm ? " · Player of the Match" : ""}">${isMotm ? "★ " : ""}${player.rating.toFixed(1)}</span>`
      : "";

    const events = [];
    if (!isMasked && player.goals > 0) {
      events.push(`<span class="pitch-event-chip pitch-event--goal" title="${player.goals} goal${player.goals > 1 ? "s" : ""}">⚽${player.goals > 1 ? `×${player.goals}` : ""}</span>`);
    }
    if (!isMasked && player.assists > 0) {
      events.push(`<span class="pitch-event-chip pitch-event--assist" title="${player.assists} assist${player.assists > 1 ? "s" : ""}">🅰️${player.assists > 1 ? `×${player.assists}` : ""}</span>`);
    }
    if (player.redCard) {
      events.push(`<span class="pitch-event-chip pitch-event--red" title="Red card">🟥</span>`);
    } else if (player.yellowCard) {
      events.push(`<span class="pitch-event-chip pitch-event--yellow" title="Yellow card">🟨</span>`);
    }
    if (player.subbedOut) {
      events.push(`<span class="pitch-event-chip pitch-event--sub" title="Substituted off${player.subClock ? ` (${player.subClock})` : ""}">↓</span>`);
    }

    return `
      <button
        class="pitch-player"
        type="button"
        data-player-id="${escapeHtml(player.id)}"
        data-player-team="${escapeHtml(teamId)}"
        data-player-name="${escapeHtml(player.name)}"
        data-match-context="${escapeHtml(match.id)}"
        aria-haspopup="dialog"
        title="${escapeHtml(player.name)}${player.position ? ` · ${escapeHtml(player.position)}` : ""}${!isMasked && Number.isFinite(player.rating) ? ` · Rating ${player.rating.toFixed(1)}` : ""}"
      >
        <span class="pitch-avatar-wrap">
          <span class="pitch-shirt${darkText ? " pitch-shirt--light" : ""}${isKeeper ? " pitch-shirt--gk" : ""}" style="--kit-bg:${escapeHtml(nodeHex)}">
            ${escapeHtml(player.number || "•")}
          </span>
          ${ratingHtml}
          ${events.length ? `<span class="pitch-events-row">${events.join("")}</span>` : ""}
        </span>
        <span class="pitch-player-name">${escapeHtml(player.shortName || player.name)}</span>
        ${player.positionAbbr ? `<span class="pitch-player-pos">${escapeHtml(player.positionAbbr)}</span>` : ""}
      </button>
    `;
  };

  // Home rows go top -> center line: GK, Defenders, Midfielders, Forwards
  const homeRowsHtml = [
    homeData.gk ? [homeData.gk] : [],
    ...homeData.bands
  ].filter((r) => r.length).map((row, idx) => `
    <div class="pitch-tactical-row" style="--cols:${row.length}">
      ${row.map((p) => renderPitchNode(p, homeTeam, homeKit, idx === 0 && p === homeData.gk)).join("")}
    </div>
  `).join("");

  // Away rows go center line -> bottom goal: Forwards, Midfielders, Defenders, GK
  const awayBandsReversed = [...awayData.bands].reverse();
  const awayRowsHtml = [
    ...awayBandsReversed,
    awayData.gk ? [awayData.gk] : []
  ].filter((r) => r.length).map((row) => `
    <div class="pitch-tactical-row" style="--cols:${row.length}">
      ${row.map((p) => renderPitchNode(p, awayTeam, awayKit, p === awayData.gk)).join("")}
    </div>
  `).join("");

  const renderRosterRow = (player, teamObj, isSub = false) => {
    const teamId = String(teamObj.id || "");
    const isMotm = motmKey && `${player.teamSide}:${player.id || player.name}` === motmKey;
    const tier = getRatingTier(player.rating);
    const chips = [];
    if (isSub && player.subbedIn) {
      chips.push(`<span class="roster-chip roster-chip--subin">↑ ${escapeHtml(player.subClock || "IN")}</span>`);
    } else if (!isSub && player.subbedOut) {
      chips.push(`<span class="roster-chip roster-chip--subout">↓ ${escapeHtml(player.subClock || "OUT")}</span>`);
    }
    if (!isMasked && player.goals > 0) chips.push(`<span class="roster-chip roster-chip--goal">⚽ ${player.goals}</span>`);
    if (!isMasked && player.assists > 0) chips.push(`<span class="roster-chip roster-chip--assist">🅰️ ${player.assists}</span>`);
    if (player.redCard) chips.push(`<span class="roster-chip">🟥</span>`);
    else if (player.yellowCard) chips.push(`<span class="roster-chip">🟨</span>`);

    const ratingPill = !isMasked && Number.isFinite(player.rating)
      ? `<span class="roster-rating-badge ${tier.cls}${isMotm ? " is-motm" : ""}">${isMotm ? "★ " : ""}${player.rating.toFixed(1)}</span>`
      : `<span class="roster-rating-badge rating-badge--none">—</span>`;

    return `
      <li class="tactical-roster-item${isSub && !player.subbedIn && !Number.isFinite(player.rating) ? " is-unused-sub" : ""}">
        <span class="lineup-number">${escapeHtml(player.number || "—")}</span>
        <div class="tactical-roster-main">
          <button
            class="player-name-button"
            type="button"
            data-player-id="${escapeHtml(player.id)}"
            data-player-team="${escapeHtml(teamId)}"
            data-player-name="${escapeHtml(player.name)}"
            data-match-context="${escapeHtml(match.id)}"
            aria-haspopup="dialog"
          >${escapeHtml(player.name)}<span aria-hidden="true"> ↗</span></button>
          <small class="tactical-roster-pos">${escapeHtml(player.position || player.positionAbbr || "Squad")}</small>
        </div>
        <div class="tactical-roster-right">
          ${chips.join("")}
          ${ratingPill}
        </div>
      </li>
    `;
  };

  const motmBanner = motm
    ? `
      <div class="motm-spotlight">
        <div class="motm-spotlight-left">
          <span class="motm-crown">★ PLAYER OF THE MATCH</span>
          <div class="motm-identity">
            ${clubBadge(motm.teamObj, "club-badge--lineup")}
            <div>
              <button
                class="player-name-button motm-name-btn"
                type="button"
                data-player-id="${escapeHtml(motm.id)}"
                data-player-team="${escapeHtml(motm.teamId)}"
                data-player-name="${escapeHtml(motm.name)}"
                data-match-context="${escapeHtml(match.id)}"
              >${escapeHtml(motm.name)}</button>
              <span class="motm-meta">${escapeHtml(motm.teamName)}${motm.position ? ` · ${escapeHtml(motm.position)}` : ""}${motm.goals ? ` · ${motm.goals}G` : ""}${motm.assists ? ` · ${motm.assists}A` : ""}</span>
            </div>
          </div>
        </div>
        <span class="motm-rating-pill ${getRatingTier(motm.rating).cls}">★ ${motm.rating.toFixed(1)}</span>
      </div>
    `
    : "";

  const spoilerNotice = isMasked
    ? `
      <div class="tactical-spoiler-banner">
        <span>🙈 Spoiler Shield is hiding match ratings &amp; goal icons for this match.</span>
        <button class="tool-btn" type="button" data-reveal-lineup="${escapeHtml(match.id)}">Reveal Ratings &amp; Scores</button>
      </div>
    `
    : "";

  return `
    <div class="tactical-lineups-shell">
      ${spoilerNotice}
      <div class="tactical-formations-header">
        <div class="tactical-team-summary">
          <div class="tactical-team-top">
            ${clubBadge(homeTeam, "club-badge--lineup")}
            <div class="tactical-team-titles">
              <strong>${escapeHtml(homeTeam.displayName || homeTeam.name || "Home")}</strong>
              <span>${escapeHtml(homeData.tacticDescription)}</span>
            </div>
          </div>
          <div class="tactical-team-pills">
            <span class="formation-badge" title="Home tactical formation">⚽ ${escapeHtml(homeData.formation || "XI")}</span>
            ${!isMasked && homeData.avgRating ? `<span class="team-avg-rating ${getRatingTier(homeData.avgRating).cls}" title="Team average match rating">Avg ${homeData.avgRating.toFixed(2)}</span>` : ""}
          </div>
        </div>

        <div class="tactical-vs-divider">TACTICS</div>

        <div class="tactical-team-summary tactical-team-summary--away">
          <div class="tactical-team-top">
            <div class="tactical-team-titles">
              <strong>${escapeHtml(awayTeam.displayName || awayTeam.name || "Away")}</strong>
              <span>${escapeHtml(awayData.tacticDescription)}</span>
            </div>
            ${clubBadge(awayTeam, "club-badge--lineup")}
          </div>
          <div class="tactical-team-pills">
            ${!isMasked && awayData.avgRating ? `<span class="team-avg-rating ${getRatingTier(awayData.avgRating).cls}" title="Team average match rating">Avg ${awayData.avgRating.toFixed(2)}</span>` : ""}
            <span class="formation-badge" title="Away tactical formation">⚽ ${escapeHtml(awayData.formation || "XI")}</span>
          </div>
        </div>
      </div>

      ${motmBanner}

      <div class="football-pitch" role="region" aria-label="Tactical pitch formation diagram">
        <div class="pitch-endbar pitch-endbar--home">
          <span>${escapeHtml(homeTeam.displayName || homeTeam.name || "Home")}</span>
          <strong>${escapeHtml(homeData.formation || "Starting XI")}</strong>
        </div>

        <div class="pitch-field">
          <div class="pitch-markings" aria-hidden="true">
            <div class="pitch-box pitch-box--top"></div>
            <div class="pitch-six pitch-six--top"></div>
            <div class="pitch-arc pitch-arc--top"></div>
            <div class="pitch-halfway-line"></div>
            <div class="pitch-center-circle"></div>
            <div class="pitch-center-spot"></div>
            <div class="pitch-arc pitch-arc--bottom"></div>
            <div class="pitch-box pitch-box--bottom"></div>
            <div class="pitch-six pitch-six--bottom"></div>
          </div>

          <div class="pitch-half pitch-half--home">
            ${homeRowsHtml}
          </div>

          <div class="pitch-half pitch-half--away">
            ${awayRowsHtml}
          </div>
        </div>

        <div class="pitch-endbar pitch-endbar--away">
          <span>${escapeHtml(awayTeam.displayName || awayTeam.name || "Away")}</span>
          <strong>${escapeHtml(awayData.formation || "Starting XI")}</strong>
        </div>
      </div>

      <div class="pitch-rating-legend" aria-label="Player rating color scale">
        <span><i class="legend-dot rating-badge--elite"></i> 8.5+ World Class</span>
        <span><i class="legend-dot rating-badge--good"></i> 7.0–8.4 Good</span>
        <span><i class="legend-dot rating-badge--avg"></i> 6.0–6.9 Average</span>
        <span><i class="legend-dot rating-badge--low"></i> &lt;6.0 Poor</span>
        <span class="legend-tip">Click any player for full stats</span>
      </div>

      <div class="lineups-grid tactical-subs-grid">
        <section class="lineup-team">
          <h3>
            ${clubBadge(homeTeam, "club-badge--lineup")}
            <span class="lineup-team-name">${escapeHtml(homeTeam.displayName || homeTeam.name)} · Substitutes</span>
            <span class="lineup-formation">${homeData.substitutes.length} bench</span>
          </h3>
          ${homeData.substitutes.length ? `<ol>${homeData.substitutes.map((p) => renderRosterRow(p, homeTeam, true)).join("")}</ol>` : `<p class="detail-empty">No substitutes listed.</p>`}
        </section>
        <section class="lineup-team">
          <h3>
            ${clubBadge(awayTeam, "club-badge--lineup")}
            <span class="lineup-team-name">${escapeHtml(awayTeam.displayName || awayTeam.name)} · Substitutes</span>
            <span class="lineup-formation">${awayData.substitutes.length} bench</span>
          </h3>
          ${awayData.substitutes.length ? `<ol>${awayData.substitutes.map((p) => renderRosterRow(p, awayTeam, true)).join("")}</ol>` : `<p class="detail-empty">No substitutes listed.</p>`}
        </section>
      </div>

      <div class="lineups-grid tactical-xi-grid">
        <section class="lineup-team">
          <h3>
            ${clubBadge(homeTeam, "club-badge--lineup")}
            <span class="lineup-team-name">${escapeHtml(homeTeam.displayName || homeTeam.name)} · Starting XI</span>
            ${homeData.formation ? `<span class="lineup-formation">${escapeHtml(homeData.formation)}</span>` : ""}
          </h3>
          <ol>${homeData.starters.map((p) => renderRosterRow(p, homeTeam, false)).join("")}</ol>
        </section>
        <section class="lineup-team">
          <h3>
            ${clubBadge(awayTeam, "club-badge--lineup")}
            <span class="lineup-team-name">${escapeHtml(awayTeam.displayName || awayTeam.name)} · Starting XI</span>
            ${awayData.formation ? `<span class="lineup-formation">${escapeHtml(awayData.formation)}</span>` : ""}
          </h3>
          <ol>${awayData.starters.map((p) => renderRosterRow(p, awayTeam, false)).join("")}</ol>
        </section>
      </div>
    </div>
  `;
}

function renderPlayerDetails(player, match) {
  const appearance = player.starter ? "Started"
    : player.subbedIn ? `Substitute${player.subClock ? ` (${player.subClock})` : ""}`
      : "Squad player";
  const isMasked = state.spoilerShield && match.state !== "pre" && !state.revealedMatchIds.has(match.id);
  const ratingVal = !isMasked && Number.isFinite(player.rating) ? player.rating : null;
  const ratingTier = getRatingTier(ratingVal);
  const details = [
    ratingVal !== null ? { name: "Match rating", value: `${ratingVal.toFixed(1)} / 10`, badgeCls: ratingTier.cls } : null,
    player.formation ? { name: "Team tactic", value: player.formation } : null,
    player.number ? { name: "Number", value: `#${player.number}` } : null,
    player.position ? { name: "Position", value: player.position } : null,
    { name: "Appearance", value: appearance }
  ].filter(Boolean);
  const stats = player.stats && player.stats.length
    ? `<div class="player-detail-stats">${player.stats.map((stat) => `
        <div class="player-detail-stat"><span>${escapeHtml(stat.name)}</span><strong>${escapeHtml(stat.value)}</strong></div>
      `).join("")}</div>`
    : `<p class="detail-empty">Individual match stats are not available for this player.</p>`;
  state.playerProfileRequest += 1;
  const aiSlotReqId = state.playerProfileRequest;
  const fotmobUrl = fotmobLeagueStatsUrls[match.league.espnId];
  const aiInitialHtml = isMasked
    ? `<div class="ai-briefing-card ai-briefing-card--masked">
        <div class="ai-briefing-head">
          <span class="ai-kicker">AI Player Scout</span>
          <span class="ai-engine-pill">Spoiler Shield</span>
        </div>
        <p class="ai-summary">AI match analysis is hidden while Spoiler Shield is ON so the match outcome isn’t spoiled.</p>
      </div>`
    : `<div class="ai-player-slot" id="ai-player-slot">${renderAiBriefingCard({ title: "AI Player Scout", loading: true })}</div>`;
  const dialogHeroFaceHtml = renderPlayerFaceAvatar({
    name: player.name,
    id: player.id || player.name,
    team: player.team || "",
    headshot: player.headshot || (/^\d+$/.test(String(player.id || "")) ? `https://a.espncdn.com/i/headshots/soccer/players/full/${player.id}.png` : ""),
    teamColor: "#22c55e",
    sizeClass: "stats-face-wrap--lg",
    extraClass: "player-dialog-face-img"
  });
  state.playerDialogBody.innerHTML = `
    <div class="player-dialog-hero player-dialog-hero--compact">
      ${dialogHeroFaceHtml}
      <div class="player-dialog-hero-copy">
        <p class="player-detail-kicker">${escapeHtml(match.league.name)} · Match stats &amp; rating</p>
        <div class="player-dialog-title-row">
          <h2 id="player-dialog-title">${escapeHtml(player.name)}</h2>
          ${ratingVal !== null ? `<span class="player-dialog-rating ${ratingTier.cls}">${ratingVal.toFixed(1)}</span>` : ""}
        </div>
        <p class="player-detail-team">${escapeHtml(player.team || "Team unavailable")}</p>
      </div>
    </div>
    <div class="player-detail-meta">${details.map((item) => `
      <div><span>${escapeHtml(item.name)}</span><strong>${escapeHtml(item.value)}</strong></div>
    `).join("")}</div>
    <div class="player-value-slot" id="player-value-slot">${renderPlayerTransferValueCard(null, true)}</div>
    ${aiInitialHtml}
    <h3>Match performance</h3>
    ${stats}
    <p class="player-detail-source">Player match data and tactical rating computed from official match events.</p>
    ${fotmobUrl ? `<a class="player-fotmob-link" href="${fotmobUrl}" target="_blank" rel="noopener noreferrer">Browse ${escapeHtml(match.league.name)} player stats on FotMob ↗</a>` : ""}
  `;
  if (!state.playerDialog.open) state.playerDialog.showModal();
  loadPlayerTransferValueSlot(aiSlotReqId, player.name, player.team || "");
  if (!isMasked) {
    const matchPayload = buildPlayerAiPayloadFromMatch(player, match, ratingVal);
    const cacheKey = `player:match:${match.id}:${player.id || player.name}`;
    loadPlayerAiSlot(aiSlotReqId, cacheKey, matchPayload);
  }
}

function openPlayerDetails(button) {
  const contextMatchId = button.dataset.matchContext || state.detailMatchId || state.lineupsMatchId;
  const match = state.matches.find((item) => item.id === contextMatchId);
  const summaryData = (contextMatchId && state.lineupSummaries.get(contextMatchId))
    || (contextMatchId === state.detailMatchId ? state.detailData : null);
  if (!match || !summaryData) return;
  const playerId = button.dataset.playerId;
  const teamId = button.dataset.playerTeam;
  const homeRoster = getTeamRoster(summaryData, match.home, "home");
  const awayRoster = getTeamRoster(summaryData, match.away, "away");
  const signalsMap = extractCommentaryPlayerSignals(summaryData);
  const rosterPlayers = [
    ...homeRoster.players.map((player) => ({
      ...player,
      formation: homeRoster.formation,
      rating: computePlayerRating(player, "home", match, signalsMap),
      stats: appendCommentaryStatsToPlayer(player, signalsMap),
      team: match.home.displayName || match.home.name,
      teamId: String(match.home.id || "")
    })),
    ...awayRoster.players.map((player) => ({
      ...player,
      formation: awayRoster.formation,
      rating: computePlayerRating(player, "away", match, signalsMap),
      stats: appendCommentaryStatsToPlayer(player, signalsMap),
      team: match.away.displayName || match.away.name,
      teamId: String(match.away.id || "")
    }))
  ];
  const players = [...rosterPlayers, ...getPlayerStatistics(summaryData)];
  const player = players.find((item) =>
    playerId && item.id === playerId && (!teamId || item.teamId === teamId)
  ) || players.find((item) =>
    item.name === button.dataset.playerName && (!teamId || item.teamId === teamId)
  );
  if (!player) {
    state.playerDialogBody.innerHTML = `
      <p class="player-detail-kicker">${escapeHtml(match.league.name)} · Match stats</p>
      <h2 id="player-dialog-title">${escapeHtml(button.dataset.playerName || "Player")}</h2>
      <p class="detail-empty">Individual player statistics are not available for this match.</p>
    `;
    if (!state.playerDialog.open) state.playerDialog.showModal();
    return;
  }
  renderPlayerDetails(player, match);
}

function renderStatistics(summary, match) {
  const statistics = getTeamStatistics(summary, match);
  const teamStats = statistics.length
    ? `<div class="team-statistics">
        <div class="team-stat-labels"><strong>${escapeHtml(match.home.displayName || match.home.name)}</strong><span>Team stats</span><strong>${escapeHtml(match.away.displayName || match.away.name)}</strong></div>
        ${statistics.map((stat) => {
          const total = stat.homeNumber + stat.awayNumber;
          const homeWidth = Number.isFinite(total) && total > 0 ? Math.round(stat.homeNumber / total * 100) : 50;
          const label = stat.name.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (letter) => letter.toUpperCase());
          return `<div class="team-stat-row"><strong>${escapeHtml(stat.home)}</strong><span>${escapeHtml(label)}</span><strong>${escapeHtml(stat.away)}</strong><div class="stat-bar"><i style="width:${homeWidth}%"></i><i style="width:${100 - homeWidth}%"></i></div></div>`;
        }).join("")}
      </div>`
    : `<p class="detail-empty">Team statistics are not available for this match.</p>`;
  const players = getPlayerStatistics(summary);
  const playerStats = players.length
    ? `<section class="player-stat-list"><h3>Player statistics</h3>
        <div class="player-stat-row player-stat-heading"><strong>Player</strong><span>Team</span><span>Available match stats</span></div>
        ${players.map((player) => `<div class="player-stat-row"><strong><button class="player-name-button" type="button" data-player-id="${escapeHtml(player.id)}" data-player-team="${escapeHtml(player.teamId)}" data-player-name="${escapeHtml(player.name)}" aria-haspopup="dialog">${escapeHtml(player.name)}<span aria-hidden="true"> ↗</span></button></strong><span>${escapeHtml(player.team)}</span><span>${player.stats.map((stat) => `${escapeHtml(stat.name)} ${escapeHtml(stat.value)}`).join(" · ")}</span></div>`).join("")}
      </section>`
    : "";
  return `${teamStats}${playerStats}`;
}

function renderMatchDetails() {
  const match = state.matches.find((item) => item.id === state.detailMatchId);
  if (!match) {
    elements.detailContent.innerHTML = `<div class="empty-state"><strong>Match not found</strong>Go back and choose another fixture.</div>`;
    return;
  }
  const summary = state.detailData || {};
  const score = match.state === "pre" ? "vs" : `${match.homeScore ?? "0"} – ${match.awayScore ?? "0"}`;
  const status = match.state === "in" ? match.status || "LIVE"
    : match.state === "post" ? "Full time"
      : formatDate(new Date(match.date), { dateStyle: "medium", timeStyle: "short" });
  const tabs = ["overview", "watch", "lineups", "stats", "media"];
  const panel = state.detailLoading
    ? `<p class="detail-empty">Loading match details…</p>`
    : state.detailError
      ? `<p class="detail-error">Match details could not be loaded: ${escapeHtml(state.detailError)}</p>`
      : state.detailTab === "overview" ? renderMatchEvents(summary, match)
        : state.detailTab === "watch" ? renderMatchWatchHub(summary, match)
          : state.detailTab === "lineups" ? renderLineups(summary, match)
            : state.detailTab === "stats" ? renderStatistics(summary, match)
              : renderRelatedMatchMedia(summary, match);
  const broadcastHero = match.broadcasts && match.broadcasts.length
    ? `<div class="broadcast-container-hero"><span class="broadcast-label-hero"><span class="broadcast-signal-dot" aria-hidden="true"></span> Where to watch:</span>${match.broadcasts.map((b) => `<button type="button" class="broadcast-badge-hero broadcast-badge-hero--btn" data-watch-open-tab="1">${escapeHtml(b)}</button>`).join("")}</div>`
    : "";
  const calendarHero = match.state === "pre"
    ? `<button class="tool-btn" data-cal-id="${escapeHtml(match.id)}" type="button" style="margin-top:10px;">📅 Add Fixture to Calendar</button>`
    : "";

  elements.detailContent.innerHTML = `
    <header class="match-hero">
      <p>${escapeHtml(match.league.name)} · ${escapeHtml(match.league.country)}</p>
      <div class="match-hero-teams">
        <div>${clubBadge(match.home, "club-badge--hero")}<strong>${escapeHtml(match.home.displayName || match.home.name)}</strong></div>
        <strong class="match-hero-score">${escapeHtml(score)}</strong>
        <div>${clubBadge(match.away, "club-badge--hero")}<strong>${escapeHtml(match.away.displayName || match.away.name)}</strong></div>
      </div>
      <span class="match-hero-status${match.state === "in" ? " live" : ""}">${escapeHtml(status)}</span>
      ${broadcastHero}
      ${calendarHero}
    </header>
    <nav class="detail-tabs" role="tablist" aria-label="Match details">
      ${tabs.map((tab) => {
        const label = tab === "watch"
          ? (match.state === "in" ? `<span class="tab-live-dot"></span> Watch` : "Watch &amp; Highlights")
          : tab === "stats" ? "Stats" : tab[0].toUpperCase() + tab.slice(1);
        return `<button type="button" role="tab" data-detail-tab="${tab}" aria-selected="${state.detailTab === tab}" class="${state.detailTab === tab ? "active" : ""}">${label}</button>`;
      }).join("")}
    </nav>
    <div class="detail-panel">${panel}</div>
  `;
}

function isLiveDrama(match) {
  if (match.state !== "in") return false;
  const home = Number(match.homeScore ?? 0);
  const away = Number(match.awayScore ?? 0);
  const diff = Math.abs(home - away);
  const statusText = (match.status || "").toLowerCase();
  const clockText = (match.clock || "").toLowerCase();
  const isLate = /90\+|45\+|8[5-9]|9\d/.test(statusText) || /90\+|8[5-9]|9\d/.test(clockText);
  return isLate && diff <= 1;
}

function isDramaMatch(match) {
  if (isLiveDrama(match)) return true;
  if (match.state === "post") {
    const home = Number(match.homeScore ?? 0);
    const away = Number(match.awayScore ?? 0);
    const diff = Math.abs(home - away);
    return diff <= 1 && (home + away) >= 2;
  }
  return false;
}

function getThrillerRating(match) {
  const home = Number(match.homeScore ?? 0);
  const away = Number(match.awayScore ?? 0);
  const total = home + away;
  const diff = Math.abs(home - away);
  if (total >= 4 || (total >= 3 && diff <= 1)) {
    return { label: "Classic", className: "thriller--classic" };
  }
  if (total >= 2 && diff <= 1) {
    return { label: "Thriller", className: "thriller--good" };
  }
  if (total === 1 || (total === 2 && diff === 0)) {
    return { label: "🍿 Tense", className: "thriller--tense" };
  }
  return { label: "💤 Quiet", className: "thriller--quiet" };
}

function getFilteredMatches() {
  const query = elements.searchInput.value.trim().toLocaleLowerCase();
  return state.matches.filter((match) => {
    if (state.selectedLeague !== "all") {
      const matchLeagueId = match.league && match.league.id;
      const matchEspnId = match.league && match.league.espnId;
      const matchName = match.league && match.league.name;
      const isSelectedPremier = state.selectedLeague === "eng.1" || state.selectedLeague === "700";
      const isMatchPremier = matchLeagueId === "eng.1" || matchEspnId === "700" || /premier\s*league/i.test(matchName || "");

      if (isSelectedPremier) {
        if (!isMatchPremier) return false;
      } else if (matchLeagueId !== state.selectedLeague && matchEspnId !== state.selectedLeague) {
        return false;
      }
    }
    if (state.filter === "drama") {
      if (!isDramaMatch(match)) return false;
    } else {
      if (state.filter === "live" && match.state !== "in") return false;
      if (state.filter === "upcoming" && match.state !== "pre") return false;
      if (state.filter === "finished" && match.state !== "post") return false;
    }
    if (state.favoritesOnly && !state.favoriteIds.has(match.id)) return false;
    const haystack = `${match.home.displayName || ""} ${match.away.displayName || ""} ${match.league.name}`.toLocaleLowerCase();
    return !query || haystack.includes(query);
  });
}

function initials(team) {
  return (team.displayName || team.name || "?").split(/\s+/).slice(0, 2)
    .map((part) => part.charAt(0)).join("").toUpperCase();
}

function matchStatus(match) {
  if (match.state === "in") return { main: match.status || "LIVE", className: "live", note: "Live" };
  if (match.state === "post") return { main: "FT", className: "finished", note: match.status };
  return {
    main: formatDate(new Date(match.date), { hour: "numeric", minute: "2-digit" }),
    className: "",
    note: match.note
  };
}

function renderMatch(match) {
  const status = matchStatus(match);
  const favorite = state.favoriteIds.has(match.id);
  const showScores = match.state !== "pre";
  const liveDrama = isLiveDrama(match);
  const hasBroadcast = match.broadcasts && match.broadcasts.length > 0;
  const isPre = match.state === "pre";
  const isRevealed = state.revealedMatchIds.has(match.id);
  const isMasked = state.spoilerShield && showScores && !isRevealed;

  let scoreHtml;
  if (!showScores) {
    scoreHtml = "–<br>–";
  } else if (isMasked) {
    if (match.state === "post") {
      const thriller = getThrillerRating(match);
      scoreHtml = `<div class="spoiler-hidden-box" data-reveal-score="${escapeHtml(match.id)}" title="Click to reveal score"><span>🙈 Show</span><span class="thriller-pill ${thriller.className}">${thriller.label}</span></div>`;
    } else {
      scoreHtml = `<div class="spoiler-hidden-box" data-reveal-score="${escapeHtml(match.id)}" title="Click to reveal score"><span>🙈 LIVE</span><small style="font-size:8px;">reveal</small></div>`;
    }
  } else {
    scoreHtml = `${escapeHtml(match.homeScore ?? "0")}<br>${escapeHtml(match.awayScore ?? "0")}`;
  }

  return `
    <article class="match-row" data-match-id="${escapeHtml(match.id)}">
      <div class="match-state">
        <span class="match-status ${status.className}">${escapeHtml(status.main)}</span>
        ${liveDrama ? `<span class="drama-pulse-badge">90+ Drama</span>` : ""}
        ${hasBroadcast ? `<button type="button" class="broadcast-pill broadcast-pill--btn" data-match-watch="${escapeHtml(match.id)}" title="Watch live &amp; highlights (${escapeHtml(match.broadcasts.join(', '))})"><span class="broadcast-signal-dot" aria-hidden="true"></span>${escapeHtml(match.broadcasts[0])}</button>` : ""}
        ${status.note ? `<span class="match-note">${escapeHtml(status.note)}</span>` : ""}
        ${match.provider === "openligadb" ? "" : `<div class="match-quick-links"><button class="match-detail-link" type="button" data-match-detail="${escapeHtml(match.id)}">Details</button><span class="match-link-dot" aria-hidden="true">·</span><button class="match-detail-link match-watch-link" type="button" data-match-watch="${escapeHtml(match.id)}">Watch</button><span class="match-link-dot" aria-hidden="true">·</span><button class="match-detail-link match-lineup-link" type="button" data-match-lineup="${escapeHtml(match.id)}">Lineups</button></div>`}
      </div>
      <div class="teams">
        <div class="team">${clubBadge(match.home, "club-badge--fixture")}<span class="team-name">${escapeHtml(match.home.displayName || match.home.name || "Home")}</span></div>
        <div class="team">${clubBadge(match.away, "club-badge--fixture")}<span class="team-name">${escapeHtml(match.away.displayName || match.away.name || "Away")}</span></div>
      </div>
      <div class="scores${showScores ? " has-score" : ""}${isMasked ? " spoiler-masked" : ""}">${scoreHtml}</div>
      <div class="match-row-actions">
        ${isPre ? `<button class="cal-sync-button" type="button" data-cal-id="${escapeHtml(match.id)}" title="Add to Google or Apple Calendar">📅</button>` : ""}
        <button class="favorite-button${favorite ? " selected" : ""}" type="button" data-favorite="${escapeHtml(match.id)}" aria-label="${favorite ? "Remove favorite" : "Add favorite"}" aria-pressed="${favorite}">${favorite ? "★" : "☆"}</button>
      </div>
    </article>
  `;
}

function renderMatches() {
  const matches = getFilteredMatches();
  elements.matchCount.textContent = String(matches.length);
  if (state.loading && !state.matches.length) {
    elements.matchList.innerHTML = `<div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading fixtures and live scores…</span></div>`;
    return;
  }
  if (!matches.length) {
    const noMatchesForDate = !state.matches.length && state.filter !== "live";
    const noUpcomingMatches = state.filter === "upcoming" && state.matches.length > 0;
    const title = noUpcomingMatches
      ? "No upcoming matches for this date"
      : noMatchesForDate
      ? state.matchError ? "Fixtures could not be loaded" : "No matches for this date"
      : state.filter === "live" && !state.matches.length ? "No live matches right now" : "No matches found";
    const message = state.matchError
      ? "Please try again in a little while."
      : noUpcomingMatches ? "Try All to see every match, or choose another date."
        : noMatchesForDate ? "Check tomorrow or choose another date." : "Try another competition, filter, or search.";
    elements.matchList.innerHTML = `<div class="empty-state"><strong>${title}</strong>${message}</div>`;
    return;
  }
  const groups = new Map();
  for (const match of matches) {
    if (!groups.has(match.league.id)) groups.set(match.league.id, []);
    groups.get(match.league.id).push(match);
  }
  elements.matchList.innerHTML = [...groups.entries()].sort(([aId], [bId]) => {
    const a = groups.get(aId)[0].league;
    const b = groups.get(bId)[0].league;
    return compareCompetitions(a, b);
  }).map(([leagueId, leagueMatches]) => {
    const league = leagues.find((item) => item.id === leagueId) || leagueMatches[0].league;
    return `<section class="league-group">
      <div class="league-heading"><span class="league-symbol">${escapeHtml(league.mark)}</span><span class="league-name">${escapeHtml(league.name)}</span><span class="league-country">${escapeHtml(league.country)}</span><span class="league-match-count">${leagueMatches.length} ${leagueMatches.length === 1 ? "match" : "matches"}</span></div>
      ${leagueMatches.map(renderMatch).join("")}
    </section>`;
  }).join("");
  if (state.liveTableOpen) renderLiveStandings();
}

function getLiveTableCompetitions() {
  const list = (Array.isArray(state.competitions) ? state.competitions : [])
    .filter((c) => c && c.id && c.id !== "all");
  return list.length ? list : leagues.filter((c) => c && c.id && c.id !== "all");
}

function getActiveTableLeague() {
  const comps = getLiveTableCompetitions();
  if (state.liveTableLeagueId) {
    const picked = comps.find((c) => c.id === state.liveTableLeagueId || (c.espnId && c.espnId === state.liveTableLeagueId));
    if (picked) return picked;
  }
  if (state.selectedLeague && state.selectedLeague !== "all") {
    const found = comps.find((c) => c.id === state.selectedLeague || (c.espnId && c.espnId === state.selectedLeague));
    if (found) return found;
  }
  const liveMatchComp = comps.find((c) => state.matches.some((m) => {
    if (m.state !== "in" || !m.league) return false;
    return (m.league.id && m.league.id === c.id)
      || (c.espnId && m.league.espnId && String(m.league.espnId) === String(c.espnId));
  }));
  if (liveMatchComp) return liveMatchComp;
  return comps.find((c) => c.id === "eng.1") || comps[0];
}

function syncLiveTableLeagueSelect(activeLeague) {
  const select = elements.liveStandingsLeagueSelect;
  if (!select) return;
  const comps = getLiveTableCompetitions();
  const liveCounts = new Map();
  for (const m of state.matches) {
    if (m.state !== "in" || !m.league) continue;
    const matchComp = comps.find((c) => (m.league.id && m.league.id === c.id)
      || (c.espnId && m.league.espnId && String(m.league.espnId) === String(c.espnId)));
    if (matchComp) liveCounts.set(matchComp.id, (liveCounts.get(matchComp.id) || 0) + 1);
  }

  select.innerHTML = comps.map((comp) => {
    const count = liveCounts.get(comp.id) || 0;
    const label = count > 0
      ? `● LIVE · ${comp.name} (${count})`
      : (comp.country ? `${comp.name} · ${comp.country}` : comp.name);
    return `<option value="${escapeHtml(comp.id)}">${escapeHtml(label)}</option>`;
  }).join("");

  if (activeLeague && activeLeague.id) {
    select.value = activeLeague.id;
  }
}

async function renderLiveStandings() {
  if (!elements.liveStandingsDrawer) return;
  const reqId = ++state.liveTableRequest;
  const league = getActiveTableLeague();
  if (!league) return;

  syncLiveTableLeagueSelect(league);
  if (elements.liveStandingsLeagueName) {
    elements.liveStandingsLeagueName.textContent = `(${league.name})`;
  }

  if (!state.standings.has(league.id)) {
    elements.liveStandingsBody.innerHTML = `<div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading full ${escapeHtml(league.name)} table…</span></div>`;
    try {
      await fetchStandingsForLeague(league);
    } catch {
      if (reqId !== state.liveTableRequest || !state.liveTableOpen) return;
      elements.liveStandingsBody.innerHTML = `<p style="color:var(--muted); font-size:12px;">Live standings unavailable for ${escapeHtml(league.name)}.</p>`;
      return;
    }
    if (reqId !== state.liveTableRequest || !state.liveTableOpen) return;
  }

  const baseRows = state.standings.get(league.id) || [];
  if (!baseRows.length) {
    const errMsg = state.standingsErrors.get(league.id) || "No standings data available for this competition.";
    elements.liveStandingsBody.innerHTML = `<p style="color:var(--muted); font-size:12px;">${escapeHtml(errMsg)}</p>`;
    return;
  }

  if (elements.liveStandingsLeagueName) {
    elements.liveStandingsLeagueName.textContent = `(${baseRows.length} teams)`;
  }

  const simulated = baseRows.map((row, idx) => ({
    ...row,
    baseRank: Number(row.rank) || idx + 1,
    simRank: Number(row.rank) || idx + 1,
    simPlayed: Number(row.played || 0),
    simWins: Number(row.wins || 0),
    simDraws: Number(row.draws || 0),
    simLosses: Number(row.losses || 0),
    simGF: Number(row.goalsFor || 0),
    simGA: Number(row.goalsAgainst || 0),
    simGD: Number(row.goalDifference || 0),
    simPoints: Number(row.points || 0),
    isPlayingLive: false,
    liveBadge: ""
  }));

  const findRow = (team) => {
    if (!team) return null;
    const tid = team.id != null ? String(team.id) : "";
    if (tid) {
      const byId = simulated.find((r) => String(r.teamId || "") === tid);
      if (byId) return byId;
    }
    const name = (team.displayName || team.name || "").toLowerCase().trim();
    if (!name) return null;
    return simulated.find((r) => {
      const rn = (r.team || "").toLowerCase().trim();
      return rn && (rn === name || rn.includes(name) || name.includes(rn));
    }) || null;
  };

  const liveMatches = state.matches.filter((m) => {
    if (m.state !== "in" || !m.league) return false;
    return (m.league.id && m.league.id === league.id)
      || (league.espnId && m.league.espnId && String(m.league.espnId) === String(league.espnId));
  });

  for (const m of liveMatches) {
    const homeRow = findRow(m.home);
    const awayRow = findRow(m.away);
    const hScore = Number(m.homeScore ?? 0);
    const aScore = Number(m.awayScore ?? 0);

    if (homeRow) {
      homeRow.simPlayed += 1;
      homeRow.simGF += hScore;
      homeRow.simGA += aScore;
      homeRow.simGD += (hScore - aScore);
      if (hScore > aScore) { homeRow.simPoints += 3; homeRow.simWins += 1; }
      else if (hScore === aScore) { homeRow.simPoints += 1; homeRow.simDraws += 1; }
      else { homeRow.simLosses += 1; }
      homeRow.isPlayingLive = true;
      homeRow.liveBadge = `${hScore}–${aScore}`;
    }
    if (awayRow) {
      awayRow.simPlayed += 1;
      awayRow.simGF += aScore;
      awayRow.simGA += hScore;
      awayRow.simGD += (aScore - hScore);
      if (aScore > hScore) { awayRow.simPoints += 3; awayRow.simWins += 1; }
      else if (aScore === hScore) { awayRow.simPoints += 1; awayRow.simDraws += 1; }
      else { awayRow.simLosses += 1; }
      awayRow.isPlayingLive = true;
      awayRow.liveBadge = `${aScore}–${hScore}`;
    }
  }

  simulated.sort((a, b) => {
    if (b.simPoints !== a.simPoints) return b.simPoints - a.simPoints;
    if (b.simGD !== a.simGD) return b.simGD - a.simGD;
    if (b.simGF !== a.simGF) return b.simGF - a.simGF;
    return a.baseRank - b.baseRank;
  });

  simulated.forEach((t, idx) => {
    t.simRank = idx + 1;
  });

  elements.liveStandingsBody.innerHTML = `
    <div class="live-standings-scroll">
      <table class="standings-table live-standings-table">
        <thead>
          <tr>
            <th>Live</th>
            <th>Shift</th>
            <th>Team</th>
            <th>P</th>
            <th>W</th>
            <th>D</th>
            <th>L</th>
            <th>GD</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          ${simulated.map((t) => {
            let shiftHtml;
            if (t.simRank < t.baseRank) {
              shiftHtml = `<span class="live-rank-up">▲ ${t.baseRank - t.simRank}</span>`;
            } else if (t.simRank > t.baseRank) {
              shiftHtml = `<span class="live-rank-down">▼ ${t.simRank - t.baseRank}</span>`;
            } else {
              shiftHtml = `<span class="live-rank-same">—</span>`;
            }
            const zoneColor = /^#[0-9a-f]{3,8}$/i.test(String(t.standingColor || "")) ? t.standingColor : "";
            const zoneAttr = zoneColor ? ` style="--zone-color: ${escapeHtml(zoneColor)};"` : "";
            const livePill = t.isPlayingLive
              ? `<span class="live-match-pill">LIVE ${escapeHtml(t.liveBadge)}</span>`
              : "";
            return `
              <tr class="${t.isPlayingLive ? "live-playing-row" : ""}"${zoneAttr}>
                <td class="live-zone-cell"><strong>${t.simRank}</strong></td>
                <td>${shiftHtml}</td>
                <td><button class="table-club-button" type="button" data-open-team="${escapeHtml(t.teamId || "")}" data-team-name="${escapeHtml(t.team)}" data-league-id="${escapeHtml(league.id)}" title="Open ${escapeHtml(t.team)} hub">${clubBadge(t, "club-badge--table")}<span>${escapeHtml(t.team)}</span>${livePill}</button></td>
                <td>${t.simPlayed}</td>
                <td>${t.simWins}</td>
                <td>${t.simDraws}</td>
                <td>${t.simLosses}</td>
                <td>${t.simGD >= 0 ? `+${t.simGD}` : t.simGD}</td>
                <td><strong>${t.simPoints}</strong></td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
    ${liveMatches.length
      ? `<p class="live-standings-note is-live">● Updated in real-time with ${liveMatches.length} live match${liveMatches.length === 1 ? "" : "es"} · Showing all ${simulated.length} teams in ${escapeHtml(league.name)}.</p>`
      : `<p class="live-standings-note">No live games in progress right now · Showing all ${simulated.length} teams in ${escapeHtml(league.name)}.</p>`}
  `;
}

function openCalendarModal(match) {
  if (!match || !elements.calendarDialog) return;
  state.activeCalendarMatch = match;
  const home = match.home.displayName || match.home.name || "Home";
  const away = match.away.displayName || match.away.name || "Away";
  const leagueName = match.league ? match.league.name : "Football";
  const title = `${home} vs ${away} — ${leagueName}`;
  const matchDate = new Date(match.date);
  const formattedTime = formatDate(matchDate, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });

  if (elements.calendarDialogMatch) elements.calendarDialogMatch.textContent = `${home} vs ${away}`;
  if (elements.calendarDialogTime) elements.calendarDialogTime.textContent = `${leagueName} · ${formattedTime}`;

  const pad = (n) => String(n).padStart(2, "0");
  const toUtcFormat = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
  
  const startUtc = toUtcFormat(matchDate);
  const endDate = new Date(matchDate.getTime() + 2 * 60 * 60 * 1000);
  const endUtc = toUtcFormat(endDate);

  const details = `Live scores and fixtures on 90+minutes: ${location.origin}`;
  const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startUtc}/${endUtc}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(leagueName)}`;
  if (elements.calendarGoogleLink) elements.calendarGoogleLink.href = googleUrl;

  elements.calendarDialog.showModal();
}

function downloadIcs(match) {
  if (!match) return;
  const home = match.home.displayName || match.home.name || "Home";
  const away = match.away.displayName || match.away.name || "Away";
  const leagueName = match.league ? match.league.name : "Football";
  const title = `${home} vs ${away} — ${leagueName}`;
  const matchDate = new Date(match.date);
  const pad = (n) => String(n).padStart(2, "0");
  const toUtcFormat = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;

  const startUtc = toUtcFormat(matchDate);
  const endDate = new Date(matchDate.getTime() + 2 * 60 * 60 * 1000);
  const endUtc = toUtcFormat(endDate);
  const nowUtc = toUtcFormat(new Date());

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//90+minutes//Soccer Fixtures//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:match-${match.id}@90plusminutes`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:Follow live scores on 90+minutes: ${location.origin}`,
    `LOCATION:${leagueName}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${home.toLowerCase().replace(/\s+/g, "-")}-vs-${away.toLowerCase().replace(/\s+/g, "-")}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function getStandingsHistoryKey(league) {
  if (!league) return "";
  const idMap = {
    "700": "eng.1",
    "740": "esp.1",
    "720": "ger.1",
    "730": "ita.1",
    "710": "fra.1",
    "espn-775": "uefa.champions",
    "775": "uefa.champions",
    "espn-715": "por.1",
    "715": "por.1",
    "espn-725": "ned.1",
    "725": "ned.1",
    "espn-770": "usa.1",
    "770": "usa.1"
  };
  const candidates = [
    String(league.apiSlug || "").toLowerCase(),
    String(league.id || "").toLowerCase(),
    String(league.espnId || "").toLowerCase()
  ];
  for (const c of candidates) {
    if (HISTORY_LEAGUE_OPTIONS.some((o) => o.id === c)) return c;
    if (idMap[c]) return idMap[c];
  }
  return "";
}

const standingsArchivePending = new Set();

async function ensureStandingsHistoryArchive(historyKey) {
  if (!historyKey || state.leagueHistoryCache.has(historyKey) || standingsArchivePending.has(historyKey)) return;
  standingsArchivePending.add(historyKey);
  try {
    const resp = await fetch(`/api/league-history?league=${encodeURIComponent(historyKey)}&v=2`);
    if (!resp.ok) return;
    const data = await resp.json();
    if (data && data.ok && Array.isArray(data.seasons)) {
      state.leagueHistoryCache.set(historyKey, data);
      if (state.page === "standings") {
        syncStandingsSeasonControls(historyKey);
      }
    }
  } catch {
    // Silent: current standings still work even if archive preload fails
  } finally {
    standingsArchivePending.delete(historyKey);
  }
}

function syncStandingsSeasonControls(historyKey) {
  const wrap = elements.standingsSeasonControls;
  const select = elements.standingsSeasonSelect;
  const prevBtn = elements.standingsSeasonPrev;
  const nextBtn = elements.standingsSeasonNext;
  if (!wrap || !select) return;

  if (!historyKey) {
    wrap.hidden = true;
    return;
  }

  const archive = state.leagueHistoryCache.get(historyKey);
  const seasons = (archive && Array.isArray(archive.seasons)) ? archive.seasons : [];
  if (!seasons.length) {
    wrap.hidden = true;
    ensureStandingsHistoryArchive(historyKey);
    return;
  }

  wrap.hidden = false;
  const activeVal = (state.standingsSeason !== "current" && state.standingsSeason.league === historyKey)
    ? state.standingsSeason.wikiPage
    : "current";

  const optionsSig = `${historyKey}:${seasons.length}`;
  if (select.dataset.sig !== optionsSig) {
    select.innerHTML = [
      `<option value="current">2026–27 (Current)</option>`,
      ...seasons.map((s) => {
        const label = s.champion ? `${s.season} — ${s.champion}` : s.season;
        return `<option value="${escapeHtml(s.wikiPage || s.season)}"${s.wikiPage ? "" : " disabled"}>${escapeHtml(label)}</option>`;
      })
    ].join("");
    select.dataset.sig = optionsSig;
  }
  select.value = activeVal;

  const idx = select.selectedIndex;
  if (prevBtn) prevBtn.disabled = idx < 0 || idx >= select.options.length - 1;
  if (nextBtn) nextBtn.disabled = idx <= 0;
}

async function selectStandingsSeason(historyKey, wikiPage) {
  if (!historyKey) return;
  if (!wikiPage || wikiPage === "current") {
    state.standingsSeason = "current";
    state.standingsSeasonLoading = false;
    renderStandings();
    return;
  }

  const archive = state.leagueHistoryCache.get(historyKey);
  const row = (archive && Array.isArray(archive.seasons))
    ? archive.seasons.find((s) => s.wikiPage === wikiPage)
    : null;
  if (!row) return;

  state.standingsSeason = { league: historyKey, season: row.season, wikiPage: row.wikiPage, row };
  const cacheKey = `${historyKey}:${row.wikiPage}`;
  if (state.seasonDetailCache.has(cacheKey)) {
    state.standingsSeasonLoading = false;
    renderStandings();
    return;
  }

  state.standingsSeasonLoading = true;
  const reqId = ++state.standingsSeasonRequest;
  renderStandings();
  try {
    const params = new URLSearchParams({
      league: historyKey,
      wikiPage: row.wikiPage,
      season: row.season || "",
      v: "2"
    });
    const resp = await fetch(`/api/league-history?${params.toString()}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    if (reqId !== state.standingsSeasonRequest) return;
    state.seasonDetailCache.set(cacheKey, data);
  } catch (err) {
    if (reqId !== state.standingsSeasonRequest) return;
    state.seasonDetailCache.set(cacheKey, { ok: false, error: err.message || "Historical standings unavailable." });
  } finally {
    if (reqId === state.standingsSeasonRequest) {
      state.standingsSeasonLoading = false;
      renderStandings();
    }
  }
}

function renderStandings() {
  const selected = selectedCompetitions();
  const singleLeague = state.selectedLeague !== "all" && selected.length === 1 ? selected[0] : null;
  const historyKey = singleLeague ? getStandingsHistoryKey(singleLeague) : "";

  syncStandingsSeasonControls(historyKey);

  // Render past season table, goals, assists & story right inside Standings when a past year is selected
  if (singleLeague && historyKey && state.standingsSeason !== "current" && state.standingsSeason.league === historyKey) {
    const active = state.standingsSeason;
    const row = active.row || {};
    const cacheKey = `${historyKey}:${active.wikiPage}`;
    const detail = state.seasonDetailCache.get(cacheKey);
    elements.standingsTitle.textContent = `${singleLeague.name} · ${active.season}`;
    elements.standingsSource.textContent = "Past season archive";

    const backBanner = `
      <div class="standings-past-banner">
        <span>Viewing <strong>${escapeHtml(active.season)}</strong> final standings${row.champion ? ` · Champion: <strong>${escapeHtml(row.champion)}</strong>` : ""}</span>
        <button class="tool-btn active" type="button" data-standings-current>Back to 2026–27 Current</button>
      </div>
    `;

    if (state.standingsSeasonLoading && !detail) {
      elements.standingsContent.innerHTML = `${backBanner}<div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading ${escapeHtml(active.season)} table, goals &amp; assists…</span></div>`;
      return;
    }

    if (!detail || detail.ok === false) {
      elements.standingsContent.innerHTML = `${backBanner}<div class="empty-state"><strong>Season table unavailable</strong>${escapeHtml((detail && detail.error) || "Could not load this past season.")}</div>`;
      return;
    }

    const championName = (detail.standings && detail.standings[0] && detail.standings[0].team) || row.champion || "—";
    const runnerUpName = (detail.standings && detail.standings[1] && detail.standings[1].team) || row.runnerUp || "—";
    const topScorerObj = detail.topScorers && detail.topScorers[0];
    const topAssistObj = detail.topAssists && detail.topAssists[0];
    const facesToLoad = [];

    const renderStandingsLeaderCard = (title, items, unit) => {
      if (!items || !items.length) return "";
      return `
        <section class="leader-card season-leader-card">
          <div class="leader-card-head">
            <h4>${escapeHtml(title)}</h4>
            <span class="leader-card-count">${items.length} players</span>
          </div>
          <ol>
            ${items.map((it, idx) => {
              facesToLoad.push({ name: it.player, team: it.club || "" });
              return `
                <li>
                  <span class="leader-rank">${escapeHtml(it.rank || String(idx + 1))}</span>
                  <button class="leader-row-btn" type="button" data-history-player-name="${escapeHtml(it.player)}" data-history-player-team="${escapeHtml(it.club || "")}" data-history-league="${escapeHtml(historyKey)}">
                    ${renderPlayerFaceAvatar({ name: it.player, id: it.player, team: it.club || "", teamColor: "#34d399", sizeClass: "stats-face-wrap--xs" })}
                    <span class="leader-player">
                      <strong>${escapeHtml(it.player)}</strong>
                      <small>${escapeHtml(it.club || "")}</small>
                    </span>
                  </button>
                  <strong class="leader-value">${escapeHtml(it.value)} <span class="season-unit">${escapeHtml(unit)}</span></strong>
                </li>
              `;
            }).join("")}
          </ol>
        </section>
      `;
    };

    const tableHtml = detail.standings && detail.standings.length
      ? `<section class="table-league">
          <h3><span class="league-symbol">${singleLeague.mark}</span>${escapeHtml(singleLeague.name)} · ${escapeHtml(active.season)}<span>${detail.standings.length} teams</span></h3>
          <div class="table-scroll"><table class="standings-table">
            <thead><tr><th>Pos</th><th>Team</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th><th>Pts</th></tr></thead>
            <tbody>${detail.standings.map((r) => `
              <tr class="${r.isChamp ? "season-row-champ" : r.isRelegated ? "season-row-relegated" : ""}">
                <td class="table-rank">${escapeHtml(String(r.pos))}</td>
                <td>
                  ${r.teamId
                    ? `<button class="table-club-button" type="button" data-open-team="${escapeHtml(r.teamId)}" data-team-name="${escapeHtml(r.team)}" data-league-id="${escapeHtml(singleLeague.id)}" title="Open ${escapeHtml(r.team)} hub">${clubBadge({ name: r.team, team: r.team, teamId: r.teamId, teamLogo: r.teamLogo || "" }, "club-badge--table")}<span><strong>${escapeHtml(r.team)}</strong>${r.isChamp ? ` <span class="history-champ-tag">C</span>` : r.isRelegated ? ` <span class="history-rel-tag">R</span>` : ""}</span></button>`
                    : `<div class="history-club-cell">${clubBadge({ name: r.team, team: r.team, teamId: "", teamLogo: r.teamLogo || "" }, "club-badge--table")}<span><strong>${escapeHtml(r.team)}</strong>${r.isChamp ? ` <span class="history-champ-tag">C</span>` : r.isRelegated ? ` <span class="history-rel-tag">R</span>` : ""}</span></div>`}
                </td>
                <td>${escapeHtml(r.played)}</td>
                <td>${escapeHtml(r.won)}</td>
                <td>${escapeHtml(r.drawn)}</td>
                <td>${escapeHtml(r.lost)}</td>
                <td>${escapeHtml(r.gf)}</td>
                <td>${escapeHtml(r.ga)}</td>
                <td>${escapeHtml(r.gd)}</td>
                <td class="table-points">${escapeHtml(r.points)}</td>
              </tr>
            `).join("")}</tbody>
          </table></div>
        </section>`
      : "";

    const leadersHtml = [
      renderStandingsLeaderCard("Top Goalscorers", detail.topScorers, "G"),
      renderStandingsLeaderCard("Top Assisters", detail.topAssists, "A"),
      renderStandingsLeaderCard("Clean Sheets", detail.cleanSheets, "CS")
    ].filter(Boolean).join("");

    if (facesToLoad.length) {
      window.setTimeout(() => requestRealPlayerFaces(facesToLoad.slice(0, 20)), 0);
    }

    elements.standingsContent.innerHTML = `
      ${backBanner}
      <div class="standings-past-body">
        <div class="season-kpi-grid">
          <div class="player-val-kpi is-peak"><span>Champion</span><strong>${escapeHtml(championName)}</strong><small>${row.championPts ? `${escapeHtml(row.championPts)} pts` : ""}</small></div>
          <div class="player-val-kpi"><span>Runner-Up</span><strong>${escapeHtml(runnerUpName)}</strong><small>${escapeHtml(row.score || "")}</small></div>
          <div class="player-val-kpi"><span>Top Scorer</span><strong>${escapeHtml(topScorerObj ? `${topScorerObj.player} (${topScorerObj.value})` : (row.topScorer ? `${row.topScorer}${row.topScorerGoals ? ` (${row.topScorerGoals})` : ""}` : "—"))}</strong><small>${escapeHtml((topScorerObj && topScorerObj.club) || "Goals")}</small></div>
          <div class="player-val-kpi"><span>Top Assister</span><strong>${escapeHtml(topAssistObj ? `${topAssistObj.player} (${topAssistObj.value})` : (row.topAssister ? `${row.topAssister}${row.topAssists ? ` (${row.topAssists})` : ""}` : "Not tracked"))}</strong><small>${escapeHtml((topAssistObj && topAssistObj.club) || "Assists")}</small></div>
        </div>
      </div>
      ${tableHtml}
      <div class="standings-past-body">
        ${leadersHtml ? `<div class="season-leaders-grid">${leadersHtml}</div>` : ""}
        ${detail.summaryParagraphs && detail.summaryParagraphs.length ? `
          <section class="team-panel season-story-card">
            <div class="team-panel-head"><h3>What Happened in ${escapeHtml(active.season)}</h3></div>
            <div class="season-story-body">
              ${detail.summaryParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
            </div>
          </section>
        ` : ""}
      </div>
    `;
    return;
  }

  const available = selected.filter((league) => state.standings.has(league.id));
  elements.standingsTitle.textContent = state.selectedLeague === "all"
    ? "League standings" : selected.length ? `${selected[0].name} standings` : "League standings";
  if (state.selectedLeague === "all") {
    elements.standingsSource.textContent = "League tables";
  } else {
    elements.standingsSource.textContent = "2026–27 Current season";
  }
  if (!available.length) {
    const loading = selected.some((league) => state.standingsErrors.get(league.id) === "Loading standings…");
    if (loading) {
      elements.standingsContent.innerHTML = `<div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading standings…</span></div>`;
      return;
    }
    const message = state.selectedLeague === "all"
      ? "Standings are not published for these competitions."
      : state.standingsErrors.get(selected[0] && selected[0].id) || "Standings are not published for this competition.";
    elements.standingsContent.innerHTML = `<div class="empty-state"><strong>Standings are unavailable</strong>${escapeHtml(message)}</div>`;
    return;
  }
  const tables = available.map((league) => `
    <section class="table-league">
      <h3><span class="league-symbol">${league.mark}</span>${escapeHtml(league.name)}<span>${escapeHtml(league.country)}</span></h3>
      <div class="table-scroll"><table class="standings-table">
        <thead><tr><th>Pos</th><th>Team</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr></thead>
        <tbody>${state.standings.get(league.id).map((team) => `
          <tr><td>${escapeHtml(team.rank)}</td><td><button class="table-club-button" type="button" data-open-team="${escapeHtml(team.teamId || "")}" data-team-name="${escapeHtml(team.team)}" data-league-id="${escapeHtml(league.id)}" title="Open ${escapeHtml(team.team)} hub">${clubBadge(team, "club-badge--table")}<span>${escapeHtml(team.team)}</span></button></td><td>${escapeHtml(team.played)}</td><td>${escapeHtml(team.wins)}</td><td>${escapeHtml(team.draws)}</td><td>${escapeHtml(team.losses)}</td><td>${escapeHtml(team.goalDifference)}</td><td><strong>${escapeHtml(team.points)}</strong></td></tr>
        `).join("")}</tbody>
      </table></div>
    </section>
  `).join("");
  const unavailable = selected.filter((league) => !state.standings.has(league.id));
  elements.standingsContent.innerHTML = tables + unavailable.map((league) => `
    <div class="empty-state"><strong>${escapeHtml(league.name)} standings unavailable</strong>
      ${escapeHtml(state.standingsErrors.get(league.id) || "Standings are not published for this competition.")}
    </div>
  `).join("");
}

function renderLeagueStats() {
  const selected = selectedCompetitions();
  elements.leagueStatsTitle.textContent = state.selectedLeague === "all"
    ? "League leaders" : selected.length ? `${selected[0].name} leaders` : "League leaders";

  const complete = selected.filter((league) => state.leagueStats.has(league.id)
    && !state.leagueStats.get(league.id).loading);
  const seasons = [...new Set(complete.map((league) => state.leagueStats.get(league.id).season).filter(Boolean))];
  elements.leagueStatsSource.textContent = seasons.length === 1
    ? seasons[0]
    : seasons.length > 1 ? `${seasons.length} seasons` : "Season stats";

  if (selected.some((league) => !state.leagueStats.has(league.id) || state.leagueStats.get(league.id).loading)) {
    elements.leagueStatsContent.innerHTML = `<div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading player stats…</span></div>`;
    return;
  }

  const successful = selected.filter((league) => state.leagueStats.get(league.id).categories.length);
  if (!successful.length) {
    const errors = selected.map((league) => state.leagueStats.get(league.id).error).filter(Boolean);
    elements.leagueStatsContent.innerHTML = `<div class="empty-state"><strong>League stats are unavailable</strong>${escapeHtml(errors.join(" "))}</div>`;
    return;
  }

  const activeGroup = state.leagueStatsGroup || "all";
  const groupButtons = [
    ["all", "All Stats"],
    ["attacking", "Attacking"],
    ["passing", "Passing"],
    ["defending", "Defending"],
    ["goalkeeping", "Goalkeeping"]
  ];
  const filterBarHtml = `<div class="stats-group-bar" role="tablist" aria-label="Filter player stat categories">
    ${groupButtons.map(([id, label]) => `<button class="tool-btn${activeGroup === id ? " active" : ""}" type="button" role="tab" aria-selected="${activeGroup === id}" data-stats-group="${id}">${label}</button>`).join("")}
  </div>`;

  const categoryOrderList = [
    "goals", "assists", "rating", "shots", "shotsOnTarget", "dribbles",
    "accuratePasses", "chancesCreated",
    "blocks", "interceptions", "tackles", "clearances",
    "cleanSheets", "saves"
  ];
  const categoryOrder = (category) => {
    const exactIdx = categoryOrderList.indexOf(category.id);
    if (exactIdx !== -1) return exactIdx;
    const key = String(category.id || "").toLowerCase();
    if (key.includes("goal") && !key.includes("conceded")) return 0;
    if (key.includes("assist")) return 1;
    if (key.includes("shot")) return 3;
    if (key.includes("dribble")) return 5;
    if (key.includes("pass")) return 6;
    if (key.includes("block")) return 8;
    if (key.includes("intercept")) return 9;
    if (key.includes("tackle")) return 10;
    if (key.includes("clean")) return 12;
    if (key.includes("save")) return 13;
    return 20;
  };

  const leadersToHydrate = [];
  elements.leagueStatsContent.innerHTML = filterBarHtml + successful.map((league) => {
    const data = state.leagueStats.get(league.id);
    const allCats = [...data.categories].sort((a, b) => categoryOrder(a) - categoryOrder(b));
    const categories = activeGroup === "all"
      ? allCats
      : allCats.filter((cat) => (cat.group || inferStatGroup(`${cat.id} ${cat.name}`)) === activeGroup);

    if (!categories.length) {
      return `<section class="league-leaders">
        <header><span class="league-symbol">${league.mark}</span><h3>${escapeHtml(league.name)}</h3><span>${escapeHtml(league.country)}</span></header>
        <div class="empty-state"><strong>No ${escapeHtml(activeGroup)} leaderboards available for ${escapeHtml(league.name)}</strong>Try switching to All Stats above.</div>
      </section>`;
    }

    const cards = categories.map((category) => {
      const cardKey = `${league.id}:${category.id}`;
      const isExpanded = state.expandedStatCards.has(cardKey);
      const maxRows = isExpanded ? 25 : 15;
      const allLeaders = category.leaders || [];
      const rows = allLeaders.slice(0, maxRows);
      const hasMore = allLeaders.length > 15;
      return `<section class="leader-card">
        <div class="leader-card-head">
          <h4>${escapeHtml(category.name)}</h4>
          <span class="leader-card-count">Top ${rows.length}</span>
        </div>
        <ol>${rows.map((leader, index) => {
          const isFotmob = leader.headshot && leader.headshot.includes("fotmob.com");
          if (!isFotmob) {
            leadersToHydrate.push({ name: leader.name, team: leader.team || "" });
          }
          const mvKey = realFaceKey(leader.name, leader.team || "");
          const cachedInfo = getCachedRealFaceEntry(leader.name, leader.team || "");
          const mvText = cachedInfo && cachedInfo.marketValue ? cachedInfo.marketValue : "";
          const faceHtml = renderPlayerFaceAvatar({
            name: leader.name,
            id: leader.athleteId || leader.fotmobId || leader.name,
            team: leader.team || "",
            headshot: leader.headshot || "",
            teamColor: leader.teamColor || "#22c55e",
            sizeClass: "stats-face-wrap--sm"
          });
          return `
          <li><span class="leader-rank">${index + 1}</span>
            <button class="leader-row-btn" type="button" data-stats-player-name="${escapeHtml(leader.name)}" data-stats-player-id="${escapeHtml(leader.athleteId || "")}" data-stats-player-team="${escapeHtml(leader.team || "")}" data-stats-team-id="${escapeHtml(leader.teamId || "")}" data-stats-league-id="${escapeHtml(league.apiSlug || league.id || "")}" data-stats-headshot="${escapeHtml(leader.headshot || "")}">
              ${faceHtml}
              <span class="leader-player">
                <strong>${escapeHtml(leader.name)}</strong>
                <small>${clubBadge(leader, "club-badge--leader")}<span>${escapeHtml(leader.team || "Club unavailable")}</span>${leader.subLabel ? `<span class="leader-sub-stat">· ${escapeHtml(leader.subLabel)}</span>` : ""}<span class="leader-mv-pill" data-mv-key="${escapeHtml(mvKey)}"${mvText ? "" : " hidden"}>${escapeHtml(mvText)}</span></small>
              </span>
            </button>
            <strong class="leader-value">${escapeHtml(leader.value)}</strong>
          </li>
        `;
        }).join("")}</ol>
        ${hasMore ? `<button class="leader-expand-btn" type="button" data-toggle-stat-expand="${escapeHtml(cardKey)}">${isExpanded ? "▲ Show Top 15" : `▼ Show Top ${Math.min(25, allLeaders.length)}`}</button>` : ""}
      </section>`;
    });
    return `<section class="league-leaders">
      <header><span class="league-symbol">${league.mark}</span><h3>${escapeHtml(league.name)}</h3><span>${escapeHtml(league.country)}</span></header>
      <div class="leader-grid">${cards.join("")}</div>
    </section>`;
  }).join("") + selected.filter((league) => !state.leagueStats.get(league.id).categories.length)
    .map((league) => `<div class="empty-state"><strong>${escapeHtml(league.name)} stats unavailable</strong>${escapeHtml(state.leagueStats.get(league.id).error)}</div>`)
    .join("");
  if (leadersToHydrate.length) {
    requestRealPlayerFaces(leadersToHydrate.slice(0, 30));
  }
}

function getLineupsPageCandidates() {
  const eligible = state.matches.filter((m) => m.provider !== "openligadb");
  const rankState = (s) => (s === "in" ? 0 : s === "post" ? 1 : 2);
  const sortCandidates = (list) => [...list].sort((a, b) => {
    const stateDiff = rankState(a.state) - rankState(b.state);
    if (stateDiff !== 0) return stateDiff;
    return compareCompetitions(a.league, b.league);
  });

  if (state.selectedLeague === "all") {
    return { matches: sortCandidates(eligible), usedFallbackAll: false };
  }

  const leagueFiltered = eligible.filter((match) => {
    const matchLeagueId = match.league && match.league.id;
    const matchEspnId = match.league && match.league.espnId;
    const matchName = match.league && match.league.name;
    const isSelectedPremier = state.selectedLeague === "eng.1" || state.selectedLeague === "700";
    const isMatchPremier = matchLeagueId === "eng.1" || matchEspnId === "700" || /premier\s*league/i.test(matchName || "");
    if (isSelectedPremier) return isMatchPremier;
    return matchLeagueId === state.selectedLeague || matchEspnId === state.selectedLeague;
  });

  if (leagueFiltered.length) {
    return { matches: sortCandidates(leagueFiltered), usedFallbackAll: false };
  }
  return { matches: sortCandidates(eligible), usedFallbackAll: eligible.length > 0 };
}

async function loadLineupSummary(matchId, force = false) {
  if (!matchId) return;
  const match = state.matches.find((item) => item.id === matchId);
  if (!match) return;
  if (!force && state.lineupSummaries.has(matchId)) {
    state.lineupsError = "";
    renderLineupsPage();
    return;
  }
  state.lineupsLoading = true;
  state.lineupsError = "";
  const reqId = ++state.lineupsRequest;
  renderLineupsPage();
  try {
    const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/all/summary?event=${encodeURIComponent(matchId)}`;
    const summary = await fetchJson(url);
    if (reqId !== state.lineupsRequest) return;
    state.lineupSummaries.set(matchId, summary);
    updateMatchFromSummary(match, summary);
  } catch (error) {
    if (reqId !== state.lineupsRequest) return;
    state.lineupsError = error.message;
  } finally {
    if (reqId === state.lineupsRequest) {
      state.lineupsLoading = false;
      renderLineupsPage();
    }
  }
}

function renderLineupsPage() {
  if (!elements.lineupsView) return;
  const selectedComp = state.competitions.find((c) => c.id === state.selectedLeague || c.espnId === state.selectedLeague);
  if (elements.lineupsPageTitle) {
    elements.lineupsPageTitle.textContent = state.selectedLeague === "all" || !selectedComp
      ? "Tactical lineups & player ratings"
      : `${selectedComp.name} · Lineups & ratings`;
  }

  if (state.loading && !state.matches.length) {
    elements.lineupsMatchPicker.innerHTML = "";
    elements.lineupsPageContent.innerHTML = `<div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading fixtures and tactical formations…</span></div>`;
    return;
  }

  const { matches: candidates, usedFallbackAll } = getLineupsPageCandidates();
  if (!candidates.length) {
    elements.lineupsMatchPicker.innerHTML = "";
    elements.lineupsPageContent.innerHTML = `<div class="empty-state"><strong>No fixtures on this date</strong>Choose another matchday above to view starting XIs, formations (4-2-3-1, 3-5-2, 4-3-3), and player ratings.</div>`;
    return;
  }

  if (!state.lineupsMatchId || !candidates.some((m) => m.id === state.lineupsMatchId)) {
    state.lineupsMatchId = candidates[0].id;
  }

  const activeMatch = candidates.find((m) => m.id === state.lineupsMatchId) || candidates[0];
  if (elements.lineupsPageSource) {
    elements.lineupsPageSource.textContent = `${candidates.length} ${candidates.length === 1 ? "fixture" : "fixtures"} · ${activeMatch.league.name}`;
  }

  elements.lineupsMatchPicker.innerHTML = candidates.slice(0, 30).map((m) => {
    const selected = m.id === activeMatch.id;
    const st = matchStatus(m);
    const isMasked = state.spoilerShield && m.state !== "pre" && !state.revealedMatchIds.has(m.id);
    const showScore = m.state !== "pre" && !isMasked;
    const cached = state.lineupSummaries.get(m.id);
    let tacticsTag = "";
    if (cached) {
      const hf = getTeamRoster(cached, m.home, "home").formation;
      const af = getTeamRoster(cached, m.away, "away").formation;
      if (hf || af) tacticsTag = `<span class="lineup-pill-tactics">⚽ ${escapeHtml(hf || "XI")} vs ${escapeHtml(af || "XI")}</span>`;
    }
    return `
      <button
        class="lineup-match-pill${selected ? " selected" : ""}"
        type="button"
        role="tab"
        aria-selected="${selected}"
        data-lineup-pick="${escapeHtml(m.id)}"
      >
        <span class="lineup-pill-meta">
          <span>${escapeHtml(m.league.mark || m.league.name)}</span>
          <span class="${m.state === "in" ? "is-live" : ""}">${escapeHtml(st.main)}</span>
        </span>
        <span class="lineup-pill-teams">
          <span class="lineup-pill-team">
            <span class="lineup-pill-team-name">${clubBadge(m.home, "club-badge--table")}<span>${escapeHtml(m.home.shortDisplayName || m.home.displayName || m.home.name || "Home")}</span></span>
            <strong>${showScore ? escapeHtml(m.homeScore ?? "0") : (m.state !== "pre" ? "•" : "")}</strong>
          </span>
          <span class="lineup-pill-team">
            <span class="lineup-pill-team-name">${clubBadge(m.away, "club-badge--table")}<span>${escapeHtml(m.away.shortDisplayName || m.away.displayName || m.away.name || "Away")}</span></span>
            <strong>${showScore ? escapeHtml(m.awayScore ?? "0") : (m.state !== "pre" ? "•" : "")}</strong>
          </span>
        </span>
        ${tacticsTag}
      </button>
    `;
  }).join("");

  const fallbackBanner = usedFallbackAll && selectedComp
    ? `<p class="lineups-fallback-note">No ${escapeHtml(selectedComp.name)} matches on this date — showing available tactical lineups across all competitions.</p>`
    : "";

  const cachedSummary = state.lineupSummaries.get(activeMatch.id);
  if (!cachedSummary) {
    if (!state.lineupsLoading && !state.lineupsError) {
      loadLineupSummary(activeMatch.id);
    }
    elements.lineupsPageContent.innerHTML = state.lineupsError
      ? `${fallbackBanner}<div class="empty-state"><strong>Could not load tactical lineup</strong>${escapeHtml(state.lineupsError)}</div>`
      : `${fallbackBanner}<div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading ${escapeHtml(activeMatch.home.displayName || activeMatch.home.name)} vs ${escapeHtml(activeMatch.away.displayName || activeMatch.away.name)} formation &amp; player ratings…</span></div>`;
    return;
  }

  elements.lineupsPageContent.innerHTML = `${fallbackBanner}${renderLineups(cachedSummary, activeMatch)}`;
}

const TEAM_TABS = [
  { id: "overview", label: "Overview" },
  { id: "table", label: "Table" },
  { id: "fixtures", label: "Fixtures" },
  { id: "squad", label: "Squad" },
  { id: "injuries", label: "Injuries" },
  { id: "rumours", label: "Rumours" },
  { id: "player-stats", label: "Player stats" },
  { id: "team-stats", label: "Team stats" },
  { id: "transfers", label: "Transfers" },
  { id: "history", label: "History" },
  { id: "news", label: "News" }
];

function teamRecordStatValue(recordItem, names, fallback = 0) {
  if (!recordItem || !Array.isArray(recordItem.stats)) return fallback;
  const found = recordItem.stats.find((s) => names.includes(s.name));
  if (!found) return fallback;
  const raw = found.value ?? found.displayValue;
  const num = Number(raw);
  return Number.isFinite(num) ? num : (raw ?? fallback);
}

function parseAthleteSeasonStats(athlete) {
  const categories = (athlete.statistics && athlete.statistics.splits && athlete.statistics.splits.categories) || [];
  const statsMap = {};
  for (const cat of categories) {
    for (const s of (cat.stats || [])) {
      const key = s.name || s.abbreviation;
      const num = Number.parseFloat(s.value ?? s.displayValue);
      if (key && Number.isFinite(num)) statsMap[key] = num;
    }
  }
  const flagUrl = safeEspnUrl(athlete.flag && athlete.flag.href, ["espncdn.com", "akamaized.net"]);
  const posObj = athlete.position || {};
  const abbr = String(posObj.abbreviation || "").toUpperCase();
  const posName = String(posObj.displayName || posObj.name || "");
  let group = "Midfielders";
  if (abbr === "G" || abbr === "GK" || /goalkeeper/i.test(posName)) group = "Goalkeepers";
  else if (/^(D|DF|CD|CB|LB|RB|LWB|RWB|SW)/.test(abbr) || /defender|back/i.test(posName)) group = "Defenders";
  else if (/^(F|FW|ST|CF|LW|RW|LF|RF|SS)/.test(abbr) || /forward|striker|winger/i.test(posName)) group = "Forwards";

  return {
    id: String(athlete.id || athlete.uid || ""),
    name: athlete.displayName || athlete.fullName || athlete.name || "Player",
    shortName: athlete.shortName || shortenPlayerName(athlete.displayName || athlete.name || "Player"),
    jersey: athlete.jersey || "",
    age: Number.isFinite(Number(athlete.age)) ? Number(athlete.age) : null,
    height: athlete.displayHeight || "",
    weight: athlete.displayWeight || "",
    citizenship: athlete.citizenship || (athlete.citizenshipCountry && athlete.citizenshipCountry.alternateName) || "",
    flagUrl,
    position: posName || abbr || "Squad",
    positionAbbr: abbr,
    group,
    appearances: statsMap.appearances || 0,
    subIns: statsMap.subIns || 0,
    goals: statsMap.totalGoals || 0,
    assists: statsMap.goalAssists || 0,
    shots: statsMap.totalShots || 0,
    sot: statsMap.shotsOnTarget || 0,
    saves: statsMap.saves || 0,
    goalsConceded: statsMap.goalsConceded || 0,
    foulsCommitted: statsMap.foulsCommitted || 0,
    foulsSuffered: statsMap.foulsSuffered || 0,
    yellowCards: statsMap.yellowCards || 0,
    redCards: statsMap.redCards || 0,
    offsides: statsMap.offsides || 0,
    ownGoals: statsMap.ownGoals || 0,
    statsMap
  };
}

function normalizeTeamScheduleEvent(event, teamId) {
  const competition = (event.competitions && event.competitions[0]) || {};
  const competitors = competition.competitors || [];
  const home = competitors.find((c) => c.homeAway === "home") || competitors[0] || {};
  const away = competitors.find((c) => c.homeAway === "away") || competitors[1] || {};
  const statusObj = (competition.status && competition.status.type) || (event.status && event.status.type) || {};
  const evState = statusObj.state || "pre";
  const readScore = (comp) => {
    if (!comp || comp.score === undefined || comp.score === null) return undefined;
    if (typeof comp.score === "object") return comp.score.displayValue ?? comp.score.value;
    return String(comp.score);
  };
  const homeScore = readScore(home);
  const awayScore = readScore(away);
  const isHome = String(home.team && home.team.id) === String(teamId);
  const teamScore = isHome ? homeScore : awayScore;
  const oppScore = isHome ? awayScore : homeScore;
  const opponent = isHome ? (away.team || {}) : (home.team || {});
  let result = "";
  if (evState === "post" && teamScore !== undefined && oppScore !== undefined) {
    const ts = Number(teamScore);
    const os = Number(oppScore);
    if (Number.isFinite(ts) && Number.isFinite(os)) {
      result = ts > os ? "W" : ts < os ? "L" : "D";
    }
  }
  const evLeague = event.league || competition.league || {};
  const leagueInfo = {
    id: evLeague.slug || (evLeague.id ? `espn-${evLeague.id}` : "other"),
    espnId: String(evLeague.id || ""),
    apiSlug: evLeague.slug || "",
    name: evLeague.name || evLeague.shortName || "Football",
    country: evLeague.abbreviation || "",
    mark: (evLeague.shortName || evLeague.abbreviation || "FB").slice(0, 4).toUpperCase()
  };
  return {
    id: String(event.id),
    date: event.date,
    state: evState,
    status: statusObj.shortDetail || statusObj.detail || (evState === "post" ? "FT" : ""),
    league: leagueInfo,
    home: home.team || {},
    away: away.team || {},
    homeScore,
    awayScore,
    isHome,
    opponent,
    teamScore,
    oppScore,
    result
  };
}

function getMergedTeamEvents(entry, teamId) {
  const map = new Map();
  for (const ev of [...(entry.results || []), ...(entry.fixtures || [])]) {
    if (!ev || !ev.id) continue;
    const norm = normalizeTeamScheduleEvent(ev, teamId);
    map.set(norm.id, norm);
  }
  return [...map.values()].sort((a, b) => Date.parse(a.date || 0) - Date.parse(b.date || 0));
}

function getTeamCacheEntry(apiSlug, teamId) {
  const key = `${apiSlug}:${teamId}`;
  if (!state.teamCache.has(key)) {
    state.teamCache.set(key, {
      key,
      team: null,
      roster: null,
      results: [],
      fixtures: [],
      news: [],
      transfersBySeason: new Map(),
      transfersSeason: null,
      history: null,
      clubIntel: null,
      loadingCore: false,
      loadingTransfers: false,
      loadingHistory: false,
      loadingClubIntel: false,
      clubIntelError: "",
      error: ""
    });
  }
  return state.teamCache.get(key);
}

function findLeagueById(leagueId) {
  return state.competitions.find((c) => c.id === leagueId || c.espnId === leagueId)
    || leagues.find((c) => c.id === leagueId || c.espnId === leagueId)
    || internationalCompetitions.find((c) => c.id === leagueId || c.espnId === leagueId)
    || null;
}

async function openTeamHub({ teamId, teamName, leagueId, tab = "overview", teamLogos = [], teamLogo = "" }) {
  if (!teamId) return;
  const league = findLeagueById(leagueId) || { id: leagueId || "eng.1", name: "Football", apiSlug: /^[a-z]{3}\.[a-z0-9._-]+$/i.test(leagueId || "") ? leagueId : "eng.1" };
  let apiSlug = league.apiSlug || (/^[a-z]{3}\.[a-z0-9._-]+$/i.test(league.id) ? league.id : "");
  if (!apiSlug) {
    try {
      apiSlug = await resolveCompetitionApiSlug(league);
    } catch {
      apiSlug = "eng.1";
    }
  }
  // Ensure team logo metadata is pulled from standings cache if missing
  if (!teamLogo && !teamLogos.length && state.standings.has(league.id)) {
    const row = state.standings.get(league.id).find((r) => String(r.teamId) === String(teamId));
    if (row) {
      teamLogos = row.teamLogos || [];
      teamLogo = row.teamLogo || "";
      if (!teamName) teamName = row.team;
    }
  }
  const returnPage = state.page || "standings";
  state.detailMatchId = null;
  state.detailRequest += 1;
  state.teamDetail = {
    teamId: String(teamId),
    teamName: teamName || "Club",
    leagueId: league.id,
    apiSlug,
    leagueName: league.name || apiSlug,
    teamLogos,
    teamLogo,
    returnPage
  };
  state.teamTab = TEAM_TABS.some((t) => t.id === tab) ? tab : "overview";
  state.teamFixtureFilter = "all";
  state.teamRumourFilter = "all";
  state.teamSquadQuery = "";
  const hashTab = state.teamTab === "overview" ? "" : `/${state.teamTab}`;
  history.replaceState(null, "", `#team/${encodeURIComponent(league.id)}/${encodeURIComponent(teamId)}${hashTab}`);
  if (elements.teamDetailBack) {
    elements.teamDetailBack.textContent = `← Back to ${returnPage === "standings" ? "standings" : returnPage}`;
  }

  const entry = getTeamCacheEntry(apiSlug, String(teamId));
  renderPage();

  if (!entry.team && !entry.loadingCore) {
    await loadTeamCoreData(state.teamDetail, entry, league);
  } else {
    if (!entry.clubIntel && !entry.loadingClubIntel) {
      loadTeamClubIntel(state.teamDetail, entry);
    }
    if (state.teamTab === "transfers" && !entry.transfersBySeason.has(entry.transfersSeason) && !entry.loadingTransfers) {
      await loadTeamTransfers(state.teamDetail, entry);
    } else if (state.teamTab === "history" && !entry.history && !entry.loadingHistory) {
      await loadTeamHistory(state.teamDetail, entry);
    }
  }
}

async function loadTeamCoreData(detail, entry, league) {
  entry.loadingCore = true;
  entry.error = "";
  const reqId = ++state.teamRequest;
  renderTeamDetail();
  const { apiSlug, teamId } = detail;
  try {
    const requests = [
      fetchJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(apiSlug)}/teams/${encodeURIComponent(teamId)}`),
      fetchJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(apiSlug)}/teams/${encodeURIComponent(teamId)}/roster`),
      fetchJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${encodeURIComponent(teamId)}/schedule`),
      fetchJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${encodeURIComponent(teamId)}/schedule?fixture=true`),
      fetchJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/all/news?team=${encodeURIComponent(teamId)}&limit=20`)
    ];
    if (!state.standings.has(detail.leagueId) && league) {
      requests.push(fetchStandingsForLeague(league));
    }
    const [teamRes, rosterRes, resultsRes, fixturesRes, newsRes] = await Promise.allSettled(requests);
    if (reqId !== state.teamRequest) return;

    if (teamRes.status === "fulfilled" && teamRes.value && teamRes.value.team) {
      entry.team = teamRes.value.team;
      detail.teamName = entry.team.displayName || entry.team.name || detail.teamName;
      if (!detail.teamLogos.length && Array.isArray(entry.team.logos)) detail.teamLogos = entry.team.logos;
    }
    if (rosterRes.status === "fulfilled" && rosterRes.value) {
      entry.roster = rosterRes.value;
    }
    if (resultsRes.status === "fulfilled" && resultsRes.value) {
      entry.results = Array.isArray(resultsRes.value.events) ? resultsRes.value.events : [];
    }
    if (fixturesRes.status === "fulfilled" && fixturesRes.value) {
      entry.fixtures = Array.isArray(fixturesRes.value.events) ? fixturesRes.value.events : [];
    }
    if (newsRes.status === "fulfilled" && newsRes.value && Array.isArray(newsRes.value.articles) && newsRes.value.articles.length) {
      entry.news = newsRes.value.articles;
    } else {
      try {
        const lgNews = await fetchJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(apiSlug)}/news?team=${encodeURIComponent(teamId)}&limit=20`);
        if (lgNews && Array.isArray(lgNews.articles)) entry.news = lgNews.articles;
      } catch {}
    }

    if (!entry.team && !entry.roster && !entry.results.length && !entry.fixtures.length) {
      entry.error = "Club data is unavailable from the provider right now.";
    }
  } catch (err) {
    if (reqId === state.teamRequest) entry.error = err.message || "Could not load club data.";
  } finally {
    entry.loadingCore = false;
    if (reqId === state.teamRequest) {
      if (elements.teamDetailUpdated) {
        elements.teamDetailUpdated.textContent = `Updated ${formatDate(new Date(), { hour: "numeric", minute: "2-digit" })}`;
      }
      renderPage();
      if (!entry.clubIntel && !entry.loadingClubIntel) {
        loadTeamClubIntel(detail, entry);
      }
      if (state.teamTab === "transfers" && !entry.transfersBySeason.has(entry.transfersSeason) && !entry.loadingTransfers) {
        loadTeamTransfers(detail, entry);
      } else if (state.teamTab === "history" && !entry.history && !entry.loadingHistory) {
        loadTeamHistory(detail, entry);
      }
    }
  }
}

function normalizeTransfersPayload(data, teamId) {
  const raw = data && data.transactions;
  if (raw && !Array.isArray(raw) && (Array.isArray(raw.in) || Array.isArray(raw.out))) {
    return { in: raw.in || [], out: raw.out || [] };
  }
  const list = Array.isArray(raw) ? raw : [];
  const arrivals = [];
  const departures = [];
  for (const item of list) {
    const fromId = String(item.from && item.from.id || "");
    const toId = String(item.to && item.to.id || "");
    if (toId === String(teamId)) arrivals.push(item);
    else if (fromId === String(teamId)) departures.push(item);
  }
  return { in: arrivals, out: departures };
}

async function loadTeamTransfers(detail, entry, requestedYear = null) {
  const currentYear = getSeasonStartYear(new Date());
  const targetYear = requestedYear || entry.transfersSeason || currentYear;
  entry.transfersSeason = targetYear;
  if (entry.transfersBySeason.has(targetYear)) {
    renderTeamDetail();
    return;
  }
  entry.loadingTransfers = true;
  renderTeamDetail();
  const { apiSlug, teamId } = detail;
  try {
    const data = await fetchJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(apiSlug)}/transactions?season=${targetYear}&team=${encodeURIComponent(teamId)}&limit=50`);
    const parsed = normalizeTransfersPayload(data, teamId);
    entry.transfersBySeason.set(targetYear, parsed);
    // Auto-fallback once to previous season if initial auto load is empty
    if (!requestedYear && parsed.in.length === 0 && parsed.out.length === 0 && targetYear === currentYear) {
      const prevYear = currentYear - 1;
      const prevData = await fetchJson(`https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(apiSlug)}/transactions?season=${prevYear}&team=${encodeURIComponent(teamId)}&limit=50`);
      const prevParsed = normalizeTransfersPayload(prevData, teamId);
      entry.transfersBySeason.set(prevYear, prevParsed);
      if (prevParsed.in.length > 0 || prevParsed.out.length > 0) {
        entry.transfersSeason = prevYear;
      }
    }
  } catch (err) {
    entry.transfersBySeason.set(targetYear, { in: [], out: [], error: err.message });
  } finally {
    entry.loadingTransfers = false;
    if (state.teamDetail && state.teamDetail.teamId === detail.teamId) {
      renderTeamDetail();
    }
  }
}

async function loadTeamHistory(detail, entry) {
  if (entry.history || entry.loadingHistory) return;
  entry.loadingHistory = true;
  renderTeamDetail();
  const currentYear = getSeasonStartYear(new Date());
  const years = [currentYear, currentYear - 1, currentYear - 2, currentYear - 3, currentYear - 4];
  const { apiSlug, teamId } = detail;
  try {
    const results = await Promise.allSettled(years.map((yr) =>
      fetchJson(`https://site.web.api.espn.com/apis/v2/sports/soccer/${encodeURIComponent(apiSlug)}/standings?season=${yr}&region=us&lang=en&contentorigin=espn`)
        .then((data) => ({ year: yr, data }))
    ));
    const rows = [];
    for (const res of results) {
      if (res.status !== "fulfilled") continue;
      const { year, data } = res.value;
      const entries = flattenStandings(data);
      if (!entries.length) continue;
      const idx = entries.findIndex((e) => String(e.team && e.team.id) === String(teamId));
      if (idx === -1) continue;
      const mapped = mapStanding(entries[idx], idx);
      const played = Number(mapped.played) || 0;
      const pts = Number(mapped.points) || 0;
      rows.push({
        year,
        seasonLabel: `${year}-${String((year + 1) % 100).padStart(2, "0")}`,
        rank: Number(mapped.rank) || idx + 1,
        totalTeams: entries.length,
        played,
        wins: Number(mapped.wins) || 0,
        draws: Number(mapped.draws) || 0,
        losses: Number(mapped.losses) || 0,
        goalsFor: mapped.goalsFor,
        goalsAgainst: mapped.goalsAgainst,
        goalDifference: mapped.goalDifference,
        points: pts,
        ppg: played > 0 ? (pts / played).toFixed(2) : "—",
        note: mapped.standingNote
      });
    }
    entry.history = rows;
  } catch {
    entry.history = [];
  } finally {
    entry.loadingHistory = false;
    if (state.teamDetail && state.teamDetail.teamId === detail.teamId) {
      renderTeamDetail();
    }
  }
}

function openRosterPlayerDialog(athleteId, entry, detail) {
  const athletes = (entry.roster && Array.isArray(entry.roster.athletes)) ? entry.roster.athletes : [];
  const raw = athletes.find((a) => String(a.id || a.uid) === String(athleteId));
  if (!raw) return;
  const p = parseAthleteSeasonStats(raw);
  const meta = [
    p.jersey ? { name: "Shirt #", value: `#${p.jersey}` } : null,
    { name: "Position", value: p.position },
    p.age ? { name: "Age", value: `${p.age} yrs` } : null,
    p.citizenship ? { name: "Nationality", value: p.citizenship } : null,
    p.height ? { name: "Height", value: p.height } : null,
    p.weight ? { name: "Weight", value: p.weight } : null
  ].filter(Boolean);
  const seasonStats = [
    { name: "Appearances", value: p.appearances },
    { name: "Sub appearances", value: p.subIns },
    { name: "Goals", value: p.goals },
    { name: "Assists", value: p.assists },
    { name: "Shots", value: p.shots },
    { name: "Shots on target", value: p.sot },
    p.group === "Goalkeepers" ? { name: "Saves", value: p.saves } : null,
    p.group === "Goalkeepers" ? { name: "Goals conceded", value: p.goalsConceded } : null,
    { name: "Fouls suffered", value: p.foulsSuffered },
    { name: "Fouls committed", value: p.foulsCommitted },
    { name: "Yellow cards", value: p.yellowCards },
    { name: "Red cards", value: p.redCards }
  ].filter(Boolean);

  state.playerProfileRequest += 1;
  const aiSlotReqId = state.playerProfileRequest;
  const aiCacheKey = `player:roster:${detail.teamId}:${p.id}`;
  const existingAi = state.aiCache.get(aiCacheKey) || null;
  const rosterColor = sanitizeKitHex(entry.team && entry.team.color, "#22c55e");
  const rosterHeroFace = renderPlayerFaceAvatar({
    name: p.name,
    id: p.id,
    team: detail.teamName,
    headshot: /^\d+$/.test(String(p.id)) ? `https://a.espncdn.com/i/headshots/soccer/players/full/${p.id}.png` : "",
    teamColor: rosterColor,
    sizeClass: "stats-face-wrap--lg",
    extraClass: "player-dialog-face-img"
  });
  state.playerDialogBody.innerHTML = `
    <div class="player-dialog-hero player-dialog-hero--compact">
      ${rosterHeroFace}
      <div class="player-dialog-hero-copy">
        <p class="player-detail-kicker">${escapeHtml(detail.leagueName)} · Season profile</p>
        <div class="player-dialog-title-row">
          <h2 id="player-dialog-title">${escapeHtml(p.name)}</h2>
          ${p.jersey ? `<span class="player-dialog-rating rating-badge--none">#${escapeHtml(p.jersey)}</span>` : ""}
        </div>
        <p class="player-detail-team">${p.flagUrl ? `<img class="squad-flag" src="${escapeHtml(p.flagUrl)}" alt="${escapeHtml(p.citizenship)}" loading="lazy"> ` : ""}${escapeHtml(detail.teamName)}</p>
      </div>
    </div>
    <div class="player-detail-meta">${meta.map((item) => `
      <div><span>${escapeHtml(item.name)}</span><strong>${escapeHtml(item.value)}</strong></div>
    `).join("")}</div>
    <div class="player-value-slot" id="player-value-slot">${renderPlayerTransferValueCard(null, true)}</div>
    <div class="ai-player-slot" id="ai-player-slot">${renderAiBriefingCard({ title: "AI Player Scout", briefing: existingAi, loading: !existingAi, refreshAttr: `data-ai-refresh-player="${escapeHtml(aiCacheKey)}"` })}</div>
    <h3>Season statistics</h3>
    <div class="player-detail-stats">${seasonStats.map((stat) => `
      <div class="player-detail-stat"><span>${escapeHtml(stat.name)}</span><strong>${escapeHtml(stat.value)}</strong></div>
    `).join("")}</div>
    <p class="player-detail-source">Current season league statistics.</p>
  `;
  if (!state.playerDialog.open) state.playerDialog.showModal();
  loadPlayerTransferValueSlot(aiSlotReqId, p.name, detail.teamName);
  const rosterPayload = buildPlayerAiPayloadFromRoster(p, detail);
  loadPlayerAiSlot(aiSlotReqId, aiCacheKey, rosterPayload);
}

function renderTeamTableHtml(rows, activeTeamId, leagueId, showGoals = true) {
  if (!rows || !rows.length) {
    return `<div class="empty-state"><strong>Standings unavailable</strong>League table data is not available for this competition right now.</div>`;
  }
  return `
    <div class="table-scroll">
      <table class="standings-table">
        <thead>
          <tr>
            <th>Pos</th>
            <th>Team</th>
            <th>P</th>
            <th>W</th>
            <th>D</th>
            <th>L</th>
            ${showGoals ? "<th>GF</th><th>GA</th>" : ""}
            <th>GD</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((row) => {
            const isActive = String(row.teamId) === String(activeTeamId);
            return `
              <tr class="${isActive ? "team-table-highlight" : ""}">
                <td>${escapeHtml(row.rank)}</td>
                <td>
                  <button class="table-club-button" type="button" data-open-team="${escapeHtml(row.teamId || "")}" data-team-name="${escapeHtml(row.team)}" data-league-id="${escapeHtml(leagueId)}" title="Open ${escapeHtml(row.team)} hub">
                    ${clubBadge(row, "club-badge--table")}<span>${escapeHtml(row.team)}</span>
                  </button>
                </td>
                <td>${escapeHtml(row.played)}</td>
                <td>${escapeHtml(row.wins)}</td>
                <td>${escapeHtml(row.draws)}</td>
                <td>${escapeHtml(row.losses)}</td>
                ${showGoals ? `<td>${escapeHtml(row.goalsFor ?? "—")}</td><td>${escapeHtml(row.goalsAgainst ?? "—")}</td>` : ""}
                <td>${escapeHtml(row.goalDifference)}</td>
                <td><strong>${escapeHtml(row.points)}</strong></td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderTeamOverview(detail, entry, athletes) {
  const allEvents = getMergedTeamEvents(entry, detail.teamId);
  const completed = allEvents.filter((e) => e.state === "post").sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0));
  const upcoming = allEvents.filter((e) => e.state === "pre" || e.state === "in");
  const lastFive = completed.slice(0, 5).reverse();
  const lastMatch = completed[0] || null;
  const nextMatch = upcoming[0] || null;

  const standingRows = state.standings.get(detail.leagueId) || [];
  const standingRow = standingRows.find((r) => String(r.teamId) === String(detail.teamId)) || null;
  const recordItem = entry.team && entry.team.record && entry.team.record.items && entry.team.record.items[0];
  const played = standingRow ? Number(standingRow.played) : teamRecordStatValue(recordItem, ["gamesPlayed"], 0);
  const points = standingRow ? Number(standingRow.points) : teamRecordStatValue(recordItem, ["points"], 0);
  const ppg = played > 0 ? (points / played).toFixed(2) : "—";

  const topScorer = [...athletes].sort((a, b) => b.goals - a.goals || b.assists - a.assists)[0] || null;
  const topAssister = [...athletes].sort((a, b) => b.assists - a.assists || b.goals - a.goals)[0] || null;
  const topKeeper = [...athletes].filter((a) => a.group === "Goalkeepers").sort((a, b) => b.saves - a.saves || b.appearances - a.appearances)[0] || null;
  const topApps = [...athletes].sort((a, b) => b.appearances - a.appearances || b.goals - a.goals)[0] || null;

  const formHtml = lastFive.length
    ? `<div class="form-strip">${lastFive.map((ev) => {
        const cls = ev.result === "W" ? "form-badge--w" : ev.result === "L" ? "form-badge--l" : "form-badge--d";
        const oppShort = ev.opponent.shortDisplayName || ev.opponent.displayName || ev.opponent.name || "OPP";
        return `
          <button class="form-match-chip" type="button" data-team-match-detail="${escapeHtml(ev.id)}" title="${escapeHtml(oppShort)} (${escapeHtml(ev.teamScore ?? "")}-${escapeHtml(ev.oppScore ?? "")})">
            <span class="form-badge ${cls}">${escapeHtml(ev.result || "•")}</span>
            <span class="form-chip-score">${escapeHtml(ev.teamScore ?? "–")}-${escapeHtml(ev.oppScore ?? "–")}</span>
            <span class="form-chip-opp">${escapeHtml(oppShort)}</span>
          </button>
        `;
      }).join("")}</div>`
    : `<p class="detail-empty">No recent completed results available.</p>`;

  const nextMatchHtml = nextMatch
    ? `
      <div class="team-mini-match">
        <div class="team-mini-meta">
          <span>${escapeHtml(nextMatch.league.name)}</span>
          <span>${escapeHtml(formatDate(new Date(nextMatch.date), { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))}</span>
        </div>
        <div class="team-mini-teams">
          <div class="team-mini-side">${clubBadge(nextMatch.home, "club-badge--lineup")}<strong>${escapeHtml(nextMatch.home.displayName || nextMatch.home.name || "Home")}</strong></div>
          <span class="team-mini-vs">VS</span>
          <div class="team-mini-side">${clubBadge(nextMatch.away, "club-badge--lineup")}<strong>${escapeHtml(nextMatch.away.displayName || nextMatch.away.name || "Away")}</strong></div>
        </div>
        <div class="team-mini-actions">
          <span class="team-ha-tag">${nextMatch.isHome ? "HOME" : "AWAY"}</span>
          <button class="tool-btn" type="button" data-team-cal-id="${escapeHtml(nextMatch.id)}">Add to Calendar</button>
          <button class="tool-btn" type="button" data-team-match-detail="${escapeHtml(nextMatch.id)}">Match centre</button>
        </div>
      </div>
    `
    : `<p class="detail-empty">No upcoming fixtures scheduled.</p>`;

  const lastMatchHtml = lastMatch
    ? `
      <div class="team-mini-match">
        <div class="team-mini-meta">
          <span>${escapeHtml(lastMatch.league.name)}</span>
          <span class="form-badge ${lastMatch.result === "W" ? "form-badge--w" : lastMatch.result === "L" ? "form-badge--l" : "form-badge--d"}">${escapeHtml(lastMatch.result || "FT")}</span>
        </div>
        <div class="team-mini-teams">
          <div class="team-mini-side">${clubBadge(lastMatch.home, "club-badge--lineup")}<strong>${escapeHtml(lastMatch.home.displayName || lastMatch.home.name || "Home")}</strong></div>
          <span class="team-mini-score">${escapeHtml(lastMatch.homeScore ?? "0")} – ${escapeHtml(lastMatch.awayScore ?? "0")}</span>
          <div class="team-mini-side">${clubBadge(lastMatch.away, "club-badge--lineup")}<strong>${escapeHtml(lastMatch.away.displayName || lastMatch.away.name || "Away")}</strong></div>
        </div>
        <div class="team-mini-actions">
          <button class="tool-btn" type="button" data-team-match-detail="${escapeHtml(lastMatch.id)}">Match details</button>
          <button class="tool-btn" type="button" data-team-match-lineup="${escapeHtml(lastMatch.id)}">Lineups &amp; Ratings</button>
        </div>
      </div>
    `
    : `<p class="detail-empty">No completed match recorded yet.</p>`;

  const performers = [
    topScorer ? { label: "Top scorer", player: topScorer, metric: `${topScorer.goals} goals` } : null,
    topAssister ? { label: "Top assister", player: topAssister, metric: `${topAssister.assists} assists` } : null,
    topKeeper ? { label: "Goalkeeper saves", player: topKeeper, metric: `${topKeeper.saves} saves` } : null,
    topApps ? { label: "Most appearances", player: topApps, metric: `${topApps.appearances} apps` } : null
  ].filter(Boolean);

  const newsPreview = (entry.news || []).slice(0, 3);
  const intel = entry.clubIntel;
  const intelLoading = entry.loadingClubIntel && !intel;
  const injuriesPreview = (intel && Array.isArray(intel.injuries)) ? intel.injuries.slice(0, 4) : [];
  const rumoursPreview = (intel && Array.isArray(intel.rumours)) ? intel.rumours.slice(0, 4) : [];
  const teamColor = sanitizeKitHex(entry.team && entry.team.color, "#34d399");
  const clubAiKey = `club:${detail.apiSlug}:${detail.teamId}`;
  const clubAiBriefing = state.aiCache.get(clubAiKey) || null;
  const clubAiLoading = !clubAiBriefing && (entry.loadingCore || state.aiPending.has(clubAiKey));
  if (!clubAiBriefing && !entry.loadingCore && !state.aiPending.has(clubAiKey)) {
    const clubPayload = buildClubAiPayload(detail, entry, athletes);
    loadClubAiBriefing(detail, clubAiKey, clubPayload, false);
  }

  return `
    <div class="team-overview-grid">
      <section class="team-panel team-panel--wide ai-briefing-panel">
        ${renderAiBriefingCard({
          title: `AI Club Situation · ${detail.teamName}`,
          briefing: clubAiBriefing,
          loading: clubAiLoading,
          refreshAttr: `data-ai-refresh-club="${escapeHtml(clubAiKey)}"`,
          chatHtml: renderClubAiChatHtml(clubAiKey, detail.teamName, getClubChatSession(clubAiKey, detail.teamName)),
          chatFocusKey: clubAiKey
        })}
      </section>

      <section class="team-panel team-panel--wide">
        <div class="team-panel-head">
          <h3>Recent form</h3>
          <button class="team-panel-link" type="button" data-team-tab="fixtures">All fixtures →</button>
        </div>
        ${formHtml}
      </section>

      <section class="team-panel">
        <div class="team-panel-head"><h3>Next match</h3></div>
        ${nextMatchHtml}
      </section>

      <section class="team-panel">
        <div class="team-panel-head"><h3>Last match</h3></div>
        ${lastMatchHtml}
      </section>

      <section class="team-panel team-panel--wide">
        <div class="team-panel-head">
          <h3>League standing · ${escapeHtml(detail.leagueName)}</h3>
          <button class="team-panel-link" type="button" data-team-tab="table">Full table →</button>
        </div>
        ${standingRow ? `
          <div class="team-kpi-strip">
            <div class="team-kpi-box"><span>Pos</span><strong>#${escapeHtml(standingRow.rank)}</strong></div>
            <div class="team-kpi-box"><span>Played</span><strong>${escapeHtml(standingRow.played)}</strong></div>
            <div class="team-kpi-box"><span>W-D-L</span><strong>${escapeHtml(standingRow.wins)}-${escapeHtml(standingRow.draws)}-${escapeHtml(standingRow.losses)}</strong></div>
            <div class="team-kpi-box"><span>GD</span><strong>${escapeHtml(standingRow.goalDifference)}</strong></div>
            <div class="team-kpi-box"><span>Points</span><strong>${escapeHtml(standingRow.points)}</strong></div>
            <div class="team-kpi-box"><span>PPG</span><strong>${escapeHtml(ppg)}</strong></div>
          </div>
        ` : `<p class="detail-empty">Standing snapshot is unavailable.</p>`}
      </section>

      <section class="team-panel team-panel--wide">
        <div class="team-panel-head">
          <h3>Top performers</h3>
          <button class="team-panel-link" type="button" data-team-tab="player-stats">All player stats →</button>
        </div>
        ${performers.length ? `
          <div class="team-performers-grid">
            ${performers.map((item) => `
              <button class="team-performer-card" type="button" data-roster-player="${escapeHtml(item.player.id)}">
                <div class="team-performer-top">
                  ${renderPlayerFaceAvatar({
                    name: item.player.name,
                    id: item.player.id,
                    team: detail.teamName,
                    headshot: /^\d+$/.test(String(item.player.id)) ? `https://a.espncdn.com/i/headshots/soccer/players/full/${item.player.id}.png` : "",
                    teamColor,
                    sizeClass: "stats-face-wrap--md"
                  })}
                  <span class="team-performer-label">${escapeHtml(item.label)}</span>
                </div>
                <strong>${escapeHtml(item.player.name)}</strong>
                <span class="team-performer-meta">${escapeHtml(item.player.position)}</span>
                <span class="team-performer-value">${escapeHtml(item.metric)}</span>
              </button>
            `).join("")}
          </div>
        ` : `<p class="detail-empty">Player statistics are unavailable right now.</p>`}
      </section>

      <section class="team-panel">
        <div class="team-panel-head">
          <h3>Injury Room</h3>
          <button class="team-panel-link" type="button" data-team-tab="injuries">All injuries →</button>
        </div>
        ${intelLoading
          ? `<div class="loading-state loading-state--compact" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading injury list…</span></div>`
          : injuriesPreview.length
            ? `<div class="overview-intel-list">${injuriesPreview.map((item) => {
                const matched = matchInjuredPlayerToRoster(item.name, athletes);
                const statusMeta = getInjuryStatusMeta(item.status);
                const retLabel = formatReturnDateLabel(item.expectedReturn);
                return `
                  <div class="overview-injury-row">
                    <div class="overview-injury-left">
                      ${renderInjuredPlayerAvatar(item.name, matched, teamColor, "injury-avatar--sm")}
                      <div class="overview-injury-info">
                        ${matched
                          ? `<button class="injury-name-btn" type="button" data-roster-player="${escapeHtml(matched.id)}">${escapeHtml(item.name)}</button>`
                          : `<strong>${escapeHtml(item.name)}</strong>`}
                        <span>${escapeHtml(item.injury || "Injury")}${retLabel ? ` · Est. ${escapeHtml(retLabel)}` : ""}</span>
                      </div>
                    </div>
                    <span class="injury-status-pill ${statusMeta.cls}">${escapeHtml(item.statusLabel || statusMeta.label)}</span>
                  </div>
                `;
              }).join("")}</div>`
            : intel && intel.injuryListSupported
              ? `<p class="detail-empty">No injuries currently reported — full squad available.</p>`
              : `<p class="detail-empty">Check the Injuries tab for the latest fitness news updates.</p>`}
      </section>

      <section class="team-panel">
        <div class="team-panel-head">
          <h3>Transfer Rumours</h3>
          <button class="team-panel-link" type="button" data-team-tab="rumours">All rumours →</button>
        </div>
        ${intelLoading
          ? `<div class="loading-state loading-state--compact" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading rumours…</span></div>`
          : rumoursPreview.length
            ? `<div class="overview-intel-list">${rumoursPreview.map((r) => {
                const link = safeExternalIntelUrl(r.link);
                const tagCls = getRumourTagClass(r.category);
                const rel = formatRelativeIntelTime(r.publishedAt);
                return `
                  <a class="overview-rumour-row" href="${escapeHtml(link || "#")}" target="_blank" rel="noopener noreferrer">
                    <div class="overview-rumour-meta">
                      <span class="rumour-tag ${tagCls}">${escapeHtml(r.tagLabel || "Rumour")}</span>
                      <span class="rumour-source">${escapeHtml(r.source || "News")}</span>
                      ${rel ? `<span class="rumour-time">${escapeHtml(rel)}</span>` : ""}
                    </div>
                    <strong>${escapeHtml(r.title)}</strong>
                  </a>
                `;
              }).join("")}</div>`
            : `<p class="detail-empty">No recent transfer rumours found for ${escapeHtml(detail.teamName)}.</p>`}
      </section>

      ${newsPreview.length ? `
        <section class="team-panel team-panel--wide">
          <div class="team-panel-head">
            <h3>Latest news</h3>
            <button class="team-panel-link" type="button" data-team-tab="news">All news →</button>
          </div>
          <div class="team-news-grid">${newsPreview.map(renderTeamNewsCard).join("")}</div>
        </section>
      ` : ""}
    </div>
  `;
}

function renderTeamTableTab(detail) {
  const rows = state.standings.get(detail.leagueId) || [];
  return `
    <section class="team-panel">
      <div class="team-panel-head">
        <h3>${escapeHtml(detail.leagueName)} Table</h3>
        <span class="team-panel-note">Click any club to open its profile</span>
      </div>
      ${renderTeamTableHtml(rows, detail.teamId, detail.leagueId, true)}
    </section>
  `;
}

function renderTeamFixturesTab(detail, entry) {
  const allEvents = getMergedTeamEvents(entry, detail.teamId);
  const filter = state.teamFixtureFilter || "all";
  let filtered = allEvents;
  if (filter === "upcoming") filtered = allEvents.filter((e) => e.state === "pre" || e.state === "in");
  else if (filter === "results") filtered = allEvents.filter((e) => e.state === "post").reverse();

  return `
    <section class="team-panel">
      <div class="team-panel-head">
        <h3>Fixtures &amp; results</h3>
        <div class="team-fixture-filters">
          ${[["all", `All (${allEvents.length})`], ["upcoming", `Upcoming (${allEvents.filter((e) => e.state !== "post").length})`], ["results", `Results (${allEvents.filter((e) => e.state === "post").length})`]].map(([id, label]) => `
            <button class="tool-btn${filter === id ? " active" : ""}" type="button" data-team-fixture-filter="${id}">${label}</button>
          `).join("")}
        </div>
      </div>
      ${filtered.length ? `
        <div class="team-fixtures-list">
          ${filtered.map((ev) => {
            const isPost = ev.state === "post";
            const isLive = ev.state === "in";
            const dateStr = formatDate(new Date(ev.date), { weekday: "short", month: "short", day: "numeric" });
            const timeStr = formatDate(new Date(ev.date), { hour: "numeric", minute: "2-digit" });
            return `
              <div class="team-fixture-row">
                <div class="team-fixture-date">
                  <strong>${escapeHtml(dateStr)}</strong>
                  <span>${escapeHtml(ev.league.name)}</span>
                </div>
                <div class="team-fixture-teams">
                  <div class="team-fixture-side${ev.isHome ? " is-current-club" : ""}">${clubBadge(ev.home, "club-badge--table")}<span>${escapeHtml(ev.home.displayName || ev.home.name || "Home")}</span></div>
                  <div class="team-fixture-center">
                    ${isPost || isLive
                      ? `<span class="team-fixture-score${isLive ? " is-live" : ""}">${escapeHtml(ev.homeScore ?? "0")} – ${escapeHtml(ev.awayScore ?? "0")}</span>`
                      : `<span class="team-fixture-time">${escapeHtml(timeStr)}</span>`}
                    ${isPost && ev.result ? `<span class="form-badge ${ev.result === "W" ? "form-badge--w" : ev.result === "L" ? "form-badge--l" : "form-badge--d"}">${ev.result}</span>` : ""}
                  </div>
                  <div class="team-fixture-side team-fixture-side--away${!ev.isHome ? " is-current-club" : ""}"><span>${escapeHtml(ev.away.displayName || ev.away.name || "Away")}</span>${clubBadge(ev.away, "club-badge--table")}</div>
                </div>
                <div class="team-fixture-actions">
                  ${ev.state === "pre" ? `<button class="cal-sync-button" type="button" data-team-cal-id="${escapeHtml(ev.id)}" title="Add to calendar">📅</button>` : ""}
                  <button class="match-detail-link" type="button" data-team-match-detail="${escapeHtml(ev.id)}">Details</button>
                  <button class="match-detail-link match-lineup-link" type="button" data-team-match-lineup="${escapeHtml(ev.id)}">Lineups</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      ` : `<div class="empty-state"><strong>No matches found</strong>Try switching the fixture filter above.</div>`}
    </section>
  `;
}

function renderTeamSquadTab(detail, athletes) {
  const query = (state.teamSquadQuery || "").trim().toLowerCase();
  const filtered = athletes.filter((p) => {
    if (!query) return true;
    return `${p.name} ${p.position} ${p.citizenship} ${p.jersey}`.toLowerCase().includes(query);
  });
  const ages = athletes.map((p) => p.age).filter((a) => Number.isFinite(a));
  const avgAge = ages.length ? (ages.reduce((s, a) => s + a, 0) / ages.length).toFixed(1) : "—";
  const countries = new Set(athletes.map((p) => p.citizenship).filter(Boolean)).size;
  const groups = ["Goalkeepers", "Defenders", "Midfielders", "Forwards"];

  return `
    <div class="team-squad-shell">
      <div class="team-panel squad-toolbar">
        <div class="squad-summary-pills">
          <span class="squad-stat-pill">${athletes.length} Players</span>
          <span class="squad-stat-pill">Avg age ${escapeHtml(avgAge)}</span>
          <span class="squad-stat-pill">${countries} Nationalities</span>
        </div>
        <label class="search-box squad-search-bar">
          <span class="sr-only">Filter squad</span>
          <span aria-hidden="true">⌕</span>
          <input type="search" data-squad-search value="${escapeHtml(state.teamSquadQuery)}" placeholder="Search player, position, country…" autocomplete="off">
        </label>
      </div>
      ${filtered.length ? groups.map((group) => {
        const list = filtered.filter((p) => p.group === group).sort((a, b) => (Number(a.jersey) || 999) - (Number(b.jersey) || 999));
        if (!list.length) return "";
        return `
          <section class="team-panel squad-group">
            <div class="team-panel-head">
              <h3>${group}</h3>
              <span class="team-panel-note">${list.length} ${list.length === 1 ? "player" : "players"}</span>
            </div>
            <div class="table-scroll">
              <table class="standings-table squad-table">
                <thead>
                  <tr><th>#</th><th>Player</th><th>Nat</th><th>Age</th><th>Ht</th><th>Apps</th><th>G</th><th>A</th><th>YC/RC</th></tr>
                </thead>
                <tbody>
                  ${list.map((p) => `
                    <tr>
                      <td class="lineup-number">${escapeHtml(p.jersey || "—")}</td>
                      <td>
                        <div class="squad-player-cell">
                          ${renderPlayerFaceAvatar({
                            name: p.name,
                            id: p.id,
                            team: detail.teamName,
                            headshot: /^\d+$/.test(String(p.id)) ? `https://a.espncdn.com/i/headshots/soccer/players/full/${p.id}.png` : "",
                            teamColor: "#22c55e",
                            sizeClass: "stats-face-wrap--sm"
                          })}
                          <div class="squad-player-copy">
                            <button class="player-name-button" type="button" data-roster-player="${escapeHtml(p.id)}">
                              <strong>${escapeHtml(p.name)}</strong><span aria-hidden="true"> ↗</span>
                            </button>
                            <small class="squad-pos-sub">${escapeHtml(p.position)}</small>
                          </div>
                        </div>
                      </td>
                      <td><span class="squad-nat">${p.flagUrl ? `<img class="squad-flag" src="${escapeHtml(p.flagUrl)}" alt="${escapeHtml(p.citizenship)}" loading="lazy">` : ""}${escapeHtml(p.citizenship || "—")}</span></td>
                      <td>${escapeHtml(p.age ?? "—")}</td>
                      <td>${escapeHtml(p.height || "—")}</td>
                      <td>${p.appearances}</td>
                      <td><strong>${p.goals}</strong></td>
                      <td>${p.assists}</td>
                      <td>${p.yellowCards}/${p.redCards}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </section>
        `;
      }).join("") : `<div class="empty-state"><strong>No squad players found</strong>Try clearing the search box.</div>`}
    </div>
  `;
}

function renderTeamPlayerStatsTab(detail, athletes) {
  const leaderSpecs = [
    { title: "Top scorers", key: "goals", label: "Goals", fn: (p) => p.goals },
    { title: "Most assists", key: "assists", label: "Assists", fn: (p) => p.assists },
    { title: "Shots on target", key: "sot", label: "SOT", fn: (p) => p.sot },
    { title: "Most appearances", key: "appearances", label: "Apps", fn: (p) => p.appearances },
    { title: "Goalkeeper saves", key: "saves", label: "Saves", fn: (p) => p.saves },
    { title: "Yellow & red cards", key: "cards", label: "YC+RC", fn: (p) => p.yellowCards + p.redCards }
  ];

  const sortKey = state.teamStatsSort || "goals";
  const sortFns = {
    goals: (a, b) => b.goals - a.goals || b.assists - a.assists,
    assists: (a, b) => b.assists - a.assists || b.goals - a.goals,
    appearances: (a, b) => b.appearances - a.appearances || b.goals - a.goals,
    shots: (a, b) => b.shots - a.shots || b.sot - a.sot,
    sot: (a, b) => b.sot - a.sot || b.goals - a.goals,
    saves: (a, b) => b.saves - a.saves || b.appearances - a.appearances,
    cards: (a, b) => (b.yellowCards + b.redCards * 2) - (a.yellowCards + a.redCards * 2)
  };
  const sorted = [...athletes].sort(sortFns[sortKey] || sortFns.goals);

  return `
    <div class="team-player-stats-shell">
      <div class="leader-grid team-leader-cards">
        ${leaderSpecs.map((spec) => {
          const rows = [...athletes].filter((p) => spec.fn(p) > 0).sort((a, b) => spec.fn(b) - spec.fn(a)).slice(0, 10);
          return `
            <section class="leader-card">
              <h4>${spec.title}</h4>
              ${rows.length ? `<ol>${rows.map((p, idx) => `
                <li>
                  <span class="leader-rank">${idx + 1}</span>
                  ${renderPlayerFaceAvatar({
                    name: p.name,
                    id: p.id,
                    team: detail.teamName,
                    headshot: /^\d+$/.test(String(p.id)) ? `https://a.espncdn.com/i/headshots/soccer/players/full/${p.id}.png` : "",
                    teamColor: "#22c55e",
                    sizeClass: "stats-face-wrap--xs"
                  })}
                  <span class="leader-player">
                    <button class="player-name-button" type="button" data-roster-player="${escapeHtml(p.id)}"><strong>${escapeHtml(p.name)}</strong></button>
                    <small>${escapeHtml(p.position)}</small>
                  </span>
                  <strong class="leader-value">${spec.fn(p)}</strong>
                </li>
              `).join("")}</ol>` : `<p class="detail-empty" style="padding:14px;">No recorded ${spec.label.toLowerCase()} yet.</p>`}
            </section>
          `;
        }).join("")}
      </div>

      <section class="team-panel">
        <div class="team-panel-head">
          <h3>Full squad statistics</h3>
          <span class="team-panel-note">Click column headers to sort</span>
        </div>
        <div class="table-scroll">
          <table class="standings-table squad-stats-table">
            <thead>
              <tr>
                <th>Player</th>
                <th>Pos</th>
                <th><button class="sort-col-btn${sortKey === "appearances" ? " active" : ""}" type="button" data-team-stats-sort="appearances">Apps</button></th>
                <th><button class="sort-col-btn${sortKey === "goals" ? " active" : ""}" type="button" data-team-stats-sort="goals">G</button></th>
                <th><button class="sort-col-btn${sortKey === "assists" ? " active" : ""}" type="button" data-team-stats-sort="assists">A</button></th>
                <th><button class="sort-col-btn${sortKey === "shots" ? " active" : ""}" type="button" data-team-stats-sort="shots">Shots</button></th>
                <th><button class="sort-col-btn${sortKey === "sot" ? " active" : ""}" type="button" data-team-stats-sort="sot">SOT</button></th>
                <th><button class="sort-col-btn${sortKey === "saves" ? " active" : ""}" type="button" data-team-stats-sort="saves">Saves</button></th>
                <th><button class="sort-col-btn${sortKey === "cards" ? " active" : ""}" type="button" data-team-stats-sort="cards">YC/RC</button></th>
              </tr>
            </thead>
            <tbody>
              ${sorted.map((p) => `
                <tr>
                  <td>
                    <div class="squad-player-cell">
                      ${renderPlayerFaceAvatar({
                        name: p.name,
                        id: p.id,
                        team: detail.teamName,
                        headshot: /^\d+$/.test(String(p.id)) ? `https://a.espncdn.com/i/headshots/soccer/players/full/${p.id}.png` : "",
                        teamColor: "#22c55e",
                        sizeClass: "stats-face-wrap--xs"
                      })}
                      <button class="player-name-button" type="button" data-roster-player="${escapeHtml(p.id)}"><strong>${escapeHtml(p.name)}</strong></button>
                    </div>
                  </td>
                  <td>${escapeHtml(p.positionAbbr || p.position)}</td>
                  <td>${p.appearances}</td>
                  <td><strong>${p.goals}</strong></td>
                  <td>${p.assists}</td>
                  <td>${p.shots}</td>
                  <td>${p.sot}</td>
                  <td>${p.saves}</td>
                  <td>${p.yellowCards}/${p.redCards}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderTeamStatsTab(detail, entry, athletes) {
  const rec = entry.team && entry.team.record && entry.team.record.items && entry.team.record.items[0];
  const played = teamRecordStatValue(rec, ["gamesPlayed"], 0);
  const wins = teamRecordStatValue(rec, ["wins"], 0);
  const draws = teamRecordStatValue(rec, ["ties", "draws"], 0);
  const losses = teamRecordStatValue(rec, ["losses"], 0);
  const pts = teamRecordStatValue(rec, ["points"], 0);
  const gf = teamRecordStatValue(rec, ["pointsFor"], 0);
  const ga = teamRecordStatValue(rec, ["pointsAgainst"], 0);
  const gd = teamRecordStatValue(rec, ["pointDifferential"], gf - ga);

  const hPlayed = teamRecordStatValue(rec, ["homeGamesPlayed"], 0);
  const hWins = teamRecordStatValue(rec, ["homeWins"], 0);
  const hDraws = teamRecordStatValue(rec, ["homeTies"], 0);
  const hLosses = teamRecordStatValue(rec, ["homeLosses"], 0);
  const hGF = teamRecordStatValue(rec, ["homePointsFor"], 0);
  const hGA = teamRecordStatValue(rec, ["homePointsAgainst"], 0);
  const hPts = hWins * 3 + hDraws;

  const aPlayed = teamRecordStatValue(rec, ["awayGamesPlayed"], 0);
  const aWins = teamRecordStatValue(rec, ["awayWins"], 0);
  const aDraws = teamRecordStatValue(rec, ["awayTies"], 0);
  const aLosses = teamRecordStatValue(rec, ["awayLosses"], 0);
  const aGF = teamRecordStatValue(rec, ["awayPointsFor"], 0);
  const aGA = teamRecordStatValue(rec, ["awayPointsAgainst"], 0);
  const aPts = aWins * 3 + aDraws;

  const completed = getMergedTeamEvents(entry, detail.teamId).filter((e) => e.state === "post");
  const cleanSheets = completed.filter((e) => Number(e.oppScore) === 0).length;
  const winPct = played > 0 ? `${Math.round((wins / played) * 100)}%` : "—";
  const ppg = played > 0 ? (pts / played).toFixed(2) : "—";
  const gfPg = played > 0 ? (gf / played).toFixed(2) : "—";
  const gaPg = played > 0 ? (ga / played).toFixed(2) : "—";

  const totals = athletes.reduce((acc, p) => {
    acc.shots += p.shots;
    acc.sot += p.sot;
    acc.saves += p.saves;
    acc.foulsCommitted += p.foulsCommitted;
    acc.foulsSuffered += p.foulsSuffered;
    acc.yellow += p.yellowCards;
    acc.red += p.redCards;
    return acc;
  }, { shots: 0, sot: 0, saves: 0, foulsCommitted: 0, foulsSuffered: 0, yellow: 0, red: 0 });
  const shotAccuracy = totals.shots > 0 ? `${Math.round((totals.sot / totals.shots) * 100)}%` : "—";

  const splitRows = [
    { label: "Matches played", home: hPlayed, away: aPlayed },
    { label: "Wins", home: hWins, away: aWins },
    { label: "Draws", home: hDraws, away: aDraws },
    { label: "Losses", home: hLosses, away: aLosses },
    { label: "Goals scored", home: hGF, away: aGF },
    { label: "Goals conceded", home: hGA, away: aGA },
    { label: "Points earned", home: hPts, away: aPts }
  ];

  return `
    <div class="team-stats-shell">
      <section class="team-panel">
        <div class="team-panel-head"><h3>Season overview</h3><span class="team-panel-note">${escapeHtml(detail.leagueName)}</span></div>
        <div class="team-stats-kpis">
          <div class="team-kpi-box"><span>Played</span><strong>${played}</strong></div>
          <div class="team-kpi-box"><span>Record (W-D-L)</span><strong>${wins}-${draws}-${losses}</strong></div>
          <div class="team-kpi-box"><span>Win rate</span><strong>${winPct}</strong></div>
          <div class="team-kpi-box"><span>Points / PPG</span><strong>${pts} (${ppg})</strong></div>
          <div class="team-kpi-box"><span>Goals scored</span><strong>${gf} (${gfPg}/g)</strong></div>
          <div class="team-kpi-box"><span>Goals conceded</span><strong>${ga} (${gaPg}/g)</strong></div>
          <div class="team-kpi-box"><span>Goal diff</span><strong>${gd > 0 ? `+${gd}` : gd}</strong></div>
          <div class="team-kpi-box"><span>Clean sheets</span><strong>${cleanSheets}</strong></div>
        </div>
      </section>

      <section class="team-panel">
        <div class="team-panel-head"><h3>Home vs away split</h3></div>
        <div class="split-compare-list">
          <div class="team-stat-labels"><strong>Home</strong><span>Metric</span><strong>Away</strong></div>
          ${splitRows.map((row) => {
            const sum = row.home + row.away;
            const pct = sum > 0 ? Math.round((row.home / sum) * 100) : 50;
            return `
              <div class="team-stat-row">
                <strong>${row.home}</strong>
                <span>${row.label}</span>
                <strong>${row.away}</strong>
                <div class="stat-bar"><i style="width:${pct}%"></i><i style="width:${100 - pct}%"></i></div>
              </div>
            `;
          }).join("")}
        </div>
      </section>

      <section class="team-panel">
        <div class="team-panel-head"><h3>Squad aggregate totals</h3></div>
        <div class="team-stats-kpis">
          <div class="team-kpi-box"><span>Total shots</span><strong>${totals.shots}</strong></div>
          <div class="team-kpi-box"><span>Shots on target</span><strong>${totals.sot}</strong></div>
          <div class="team-kpi-box"><span>Shot accuracy</span><strong>${shotAccuracy}</strong></div>
          <div class="team-kpi-box"><span>GK saves</span><strong>${totals.saves}</strong></div>
          <div class="team-kpi-box"><span>Fouls won</span><strong>${totals.foulsSuffered}</strong></div>
          <div class="team-kpi-box"><span>Fouls committed</span><strong>${totals.foulsCommitted}</strong></div>
          <div class="team-kpi-box"><span>Yellow cards</span><strong>${totals.yellow}</strong></div>
          <div class="team-kpi-box"><span>Red cards</span><strong>${totals.red}</strong></div>
        </div>
      </section>
    </div>
  `;
}

function renderTeamTransfersTab(detail, entry) {
  const currentYear = getSeasonStartYear(new Date());
  const seasons = [currentYear, currentYear - 1, currentYear - 2];
  const activeSeason = entry.transfersSeason || currentYear;
  const payload = entry.transfersBySeason.get(activeSeason);

  const seasonPills = seasons.map((yr) => `
    <button class="tool-btn${yr === activeSeason ? " active" : ""}" type="button" data-transfer-season="${yr}">${yr}/${String((yr + 1) % 100).padStart(2, "0")}</button>
  `).join("");

  if (entry.loadingTransfers) {
    return `
      <section class="team-panel">
        <div class="team-panel-head"><h3>Transfers</h3><div class="transfers-season-pills">${seasonPills}</div></div>
        <div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading transfer activity…</span></div>
      </section>
    `;
  }

  const arrivals = (payload && payload.in) || [];
  const departures = (payload && payload.out) || [];

  const renderTransferCard = (t, dir) => {
    const otherClub = dir === "in" ? (t.from || {}) : (t.to || {});
    const playerName = t.athlete && (t.athlete.displayName || `${t.athlete.firstName || ""} ${t.athlete.lastName || ""}`.trim()) || "Player";
    const dateLabel = t.date ? formatDate(new Date(t.date), { month: "short", day: "numeric", year: "numeric" }) : "";
    const feeLabel = t.displayAmount || t.type || "Undisclosed";
    return `
      <article class="transfer-card">
        <div class="transfer-card-top">
          <span class="transfer-badge ${dir === "in" ? "transfer-badge--in" : "transfer-badge--out"}">${dir === "in" ? "↓ IN" : "↑ OUT"}</span>
          <span class="transfer-date">${escapeHtml(dateLabel)}</span>
        </div>
        <strong class="transfer-player">${escapeHtml(playerName)}</strong>
        <div class="transfer-meta">
          <span class="transfer-club">${clubBadge(otherClub, "club-badge--table")}<span>${dir === "in" ? "From" : "To"} ${escapeHtml(otherClub.displayName || otherClub.name || "Other club")}</span></span>
          <span class="transfer-fee">${escapeHtml(feeLabel)}</span>
        </div>
      </article>
    `;
  };

  return `
    <section class="team-panel">
      <div class="team-panel-head">
        <h3>Transfers · ${activeSeason}/${String((activeSeason + 1) % 100).padStart(2, "0")}</h3>
        <div class="transfers-season-pills">${seasonPills}</div>
      </div>
      <div class="transfers-summary-bar">
        <span class="transfer-badge transfer-badge--in">↓ ${arrivals.length} Arrivals</span>
        <span class="transfer-badge transfer-badge--out">↑ ${departures.length} Departures</span>
      </div>
      ${(arrivals.length || departures.length) ? `
        <div class="transfers-grid">
          <div class="transfers-col">
            <h4>Arrivals (In)</h4>
            ${arrivals.length ? arrivals.map((t) => renderTransferCard(t, "in")).join("") : `<p class="detail-empty">No arrivals recorded.</p>`}
          </div>
          <div class="transfers-col">
            <h4>Departures (Out)</h4>
            ${departures.length ? departures.map((t) => renderTransferCard(t, "out")).join("") : `<p class="detail-empty">No departures recorded.</p>`}
          </div>
        </div>
      ` : `<div class="empty-state"><strong>No transfers recorded for ${activeSeason}/${String((activeSeason + 1) % 100).padStart(2, "0")}</strong>Try selecting another season above.</div>`}
    </section>
    ${(() => {
      const rumours = (entry.clubIntel && Array.isArray(entry.clubIntel.rumours)) ? entry.clubIntel.rumours.slice(0, 4) : [];
      if (entry.loadingClubIntel && !entry.clubIntel) {
        return `<section class="team-panel team-panel--spaced"><div class="team-panel-head"><h3>Latest Club Rumours</h3><button class="team-panel-link" type="button" data-team-tab="rumours">All rumours →</button></div><div class="loading-state loading-state--compact" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading live transfer rumours…</span></div></section>`;
      }
      if (!rumours.length) return "";
      return `
        <section class="team-panel team-panel--spaced">
          <div class="team-panel-head">
            <h3>Latest Club Rumours</h3>
            <button class="team-panel-link" type="button" data-team-tab="rumours">View all rumours →</button>
          </div>
          <div class="rumours-grid rumours-grid--compact">
            ${rumours.map(renderRumourCard).join("")}
          </div>
        </section>
      `;
    })()}
  `;
}

function renderTeamHistoryTab(detail, entry) {
  if (entry.loadingHistory) {
    return `
      <section class="team-panel">
        <div class="team-panel-head"><h3>Club league history</h3></div>
        <div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading historical league finishes…</span></div>
      </section>
    `;
  }
  const rows = entry.history || [];
  if (!rows.length) {
    return `
      <section class="team-panel">
        <div class="team-panel-head"><h3>Club league history</h3></div>
        <div class="empty-state"><strong>Historical finishes unavailable</strong>Past season standings were not returned for this club.</div>
      </section>
    `;
  }
  const bestFinish = rows.reduce((best, r) => (r.rank < best.rank ? r : best), rows[0]);
  const highestPts = rows.reduce((best, r) => (r.points > best.points ? r : best), rows[0]);
  const mostGoals = rows.reduce((best, r) => ((Number(r.goalsFor) || 0) > (Number(best.goalsFor) || 0) ? r : best), rows[0]);
  const avgPts = (rows.reduce((s, r) => s + r.points, 0) / rows.length).toFixed(1);
  const chronological = [...rows].reverse();

  return `
    <div class="team-history-shell">
      <section class="team-panel">
        <div class="team-panel-head"><h3>${rows.length}-season summary · ${escapeHtml(detail.leagueName)}</h3></div>
        <div class="team-stats-kpis">
          <div class="team-kpi-box"><span>Best finish</span><strong>#${bestFinish.rank} (${bestFinish.seasonLabel})</strong></div>
          <div class="team-kpi-box"><span>Highest points</span><strong>${highestPts.points} pts (${highestPts.seasonLabel})</strong></div>
          <div class="team-kpi-box"><span>Most goals</span><strong>${escapeHtml(mostGoals.goalsFor)} (${mostGoals.seasonLabel})</strong></div>
          <div class="team-kpi-box"><span>Avg points</span><strong>${avgPts} / season</strong></div>
        </div>
      </section>

      <section class="team-panel">
        <div class="team-panel-head"><h3>League position trend</h3></div>
        <div class="history-trend-chart">
          ${chronological.map((r) => {
            const pct = Math.max(12, Math.round(((r.totalTeams + 1 - r.rank) / Math.max(1, r.totalTeams)) * 100));
            return `
              <div class="history-bar-col" title="${r.seasonLabel}: #${r.rank} (${r.points} pts)">
                <span class="history-bar-rank">#${r.rank}</span>
                <div class="history-bar-track">
                  <div class="history-bar-fill${r.rank === 1 ? " is-champ" : r.rank <= 4 ? " is-top4" : ""}" style="height:${pct}%"></div>
                </div>
                <span class="history-bar-label">${r.seasonLabel}</span>
              </div>
            `;
          }).join("")}
        </div>
      </section>

      <section class="team-panel">
        <div class="team-panel-head"><h3>Season-by-season record</h3></div>
        <div class="table-scroll">
          <table class="standings-table">
            <thead>
              <tr><th>Season</th><th>Pos</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th><th>Pts</th><th>PPG</th></tr>
            </thead>
            <tbody>
              ${rows.map((r) => `
                <tr>
                  <td><strong>${r.seasonLabel}</strong></td>
                  <td><span class="history-pos-badge${r.rank === 1 ? " is-champ" : r.rank <= 4 ? " is-top4" : ""}">${r.rank === 1 ? "🏆 " : ""}#${r.rank}</span></td>
                  <td>${r.played}</td>
                  <td>${r.wins}</td>
                  <td>${r.draws}</td>
                  <td>${r.losses}</td>
                  <td>${escapeHtml(r.goalsFor)}</td>
                  <td>${escapeHtml(r.goalsAgainst)}</td>
                  <td>${escapeHtml(r.goalDifference)}</td>
                  <td><strong>${r.points}</strong></td>
                  <td>${r.ppg}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function renderTeamNewsCard(article) {
  const firstImg = listFrom(article.images)[0];
  const imgUrl = safeEspnUrl(typeof firstImg === "string" ? firstImg : (firstImg && (firstImg.url || firstImg.href)), ["espncdn.com", "akamaized.net"]);
  const linkUrl = safeEspnUrl(article.links && article.links.web && article.links.web.href || article.link, ["espn.com"]);
  const pubDate = article.published ? formatDate(new Date(article.published), { month: "short", day: "numeric", year: "numeric" }) : "";
  const title = article.headline || article.title || "Club news";
  const desc = article.description || "";
  if (!linkUrl) {
    return `<article class="team-news-card">${imgUrl ? `<img class="team-news-image" src="${escapeHtml(imgUrl)}" alt="${escapeHtml(title)}" loading="lazy" referrerpolicy="no-referrer">` : ""}<div class="team-news-body"><small>${escapeHtml(pubDate)}</small><h4>${escapeHtml(title)}</h4>${desc ? `<p>${escapeHtml(desc)}</p>` : ""}</div></article>`;
  }
  return `
    <a class="team-news-card" href="${escapeHtml(linkUrl)}" target="_blank" rel="noopener noreferrer">
      ${imgUrl ? `<img class="team-news-image" src="${escapeHtml(imgUrl)}" alt="${escapeHtml(title)}" loading="lazy" referrerpolicy="no-referrer">` : ""}
      <div class="team-news-body">
        <small>${escapeHtml(pubDate)}</small>
        <h4>${escapeHtml(title)}</h4>
        ${desc ? `<p>${escapeHtml(desc)}</p>` : ""}
      </div>
    </a>
  `;
}

function renderTeamNewsTab(detail, entry) {
  const articles = entry.news || [];
  return `
    <section class="team-panel">
      <div class="team-panel-head"><h3>${escapeHtml(detail.teamName)} news</h3><span class="team-panel-note">${articles.length} articles</span></div>
      ${articles.length
        ? `<div class="team-news-grid">${articles.map(renderTeamNewsCard).join("")}</div>`
        : `<div class="empty-state"><strong>No recent news</strong>Check back later for updates on ${escapeHtml(detail.teamName)}.</div>`}
    </section>
  `;
}

function normalizeIntelName(name) {
  return String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’'`.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchInjuredPlayerToRoster(injuryName, athletes) {
  if (!injuryName || !Array.isArray(athletes) || !athletes.length) return null;
  const target = normalizeIntelName(injuryName);
  if (!target) return null;
  const exact = athletes.find((a) => normalizeIntelName(a.name) === target);
  if (exact) return exact;
  const parts = target.split(" ").filter(Boolean);
  if (parts.length >= 2) {
    const firstInit = parts[0][0];
    const last = parts[parts.length - 1];
    if (last.length >= 3) {
      const candidates = athletes.filter((a) => {
        const aParts = normalizeIntelName(a.name).split(" ").filter(Boolean);
        return aParts.length >= 2 && aParts[aParts.length - 1] === last && aParts[0][0] === firstInit;
      });
      if (candidates.length === 1) return candidates[0];
    }
  }
  return null;
}

function safeExternalIntelUrl(url) {
  if (typeof url !== "string") return "";
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : "";
}

function formatRelativeIntelTime(isoDate) {
  if (!isoDate) return "";
  const ts = Date.parse(isoDate);
  if (!Number.isFinite(ts)) return "";
  const diffMs = Date.now() - ts;
  if (diffMs < 0) return "Recent";
  const mins = Math.floor(diffMs / 60000);
  if (mins < 5) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(new Date(ts), { month: "short", day: "numeric" });
}

function formatReturnDateLabel(rawDate) {
  const val = String(rawDate || "").trim();
  if (!val) return "";
  const isoMatch = val.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    const dt = new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));
    if (!Number.isNaN(dt.getTime())) {
      return formatDate(dt, { month: "short", day: "numeric", year: "numeric" });
    }
  }
  return val;
}

function getInjuryStatusMeta(status) {
  if (status === "suspended") return { cls: "is-suspended", emoji: "", label: "Suspended" };
  if (status === "doubtful") return { cls: "is-doubtful", emoji: "", label: "Doubtful" };
  return { cls: "is-out", emoji: "", label: "Out" };
}

function getRumourTagClass(category) {
  if (category === "incoming") return "is-incoming";
  if (category === "outgoing") return "is-outgoing";
  if (category === "loan") return "is-loan";
  if (category === "contract") return "is-contract";
  return "is-rumour";
}

function realFaceKey(name, team = "") {
  return `${normalizeIntelName(name)}|${normalizeIntelName(team || "")}`;
}

function getCachedRealFaceEntry(name, team = "") {
  if (!name) return null;
  const exact = state.realFaceCache.get(realFaceKey(name, team));
  if (exact !== undefined) return exact;
  const nameOnly = state.realFaceCache.get(`${normalizeIntelName(name)}|`);
  if (nameOnly !== undefined) return nameOnly;
  return undefined;
}

function getCachedRealFace(name, team = "") {
  const entry = getCachedRealFaceEntry(name, team);
  return entry && entry.portraitUrl ? entry.portraitUrl : "";
}

function renderPlayerFaceAvatar({ name, id, team = "", headshot = "", teamColor = "#22c55e", sizeClass = "", extraClass = "" }) {
  const illus = buildIllustratedFaceDataUrl(name, id || name, teamColor);
  const realFace = getCachedRealFace(name, team);
  const bestSrc = realFace || headshot || illus;
  const fKey = realFaceKey(name, team);
  return `
    <span class="stats-face-wrap${sizeClass ? ` ${sizeClass}` : ""}">
      <img class="stats-face-img${extraClass ? ` ${extraClass}` : ""}" src="${escapeHtml(bestSrc)}" data-illus-fallback="${escapeHtml(illus)}" data-face-key="${escapeHtml(fKey)}" alt="${escapeHtml(name)}" loading="lazy" referrerpolicy="no-referrer">
    </span>
  `;
}

function applyResolvedFacesToDom(resolvedMap) {
  if (!resolvedMap || typeof resolvedMap !== "object") return;
  document.querySelectorAll("img[data-face-key]").forEach((img) => {
    const k = img.dataset.faceKey;
    const entry = resolvedMap[k];
    if (entry && entry.portraitUrl && img.src !== entry.portraitUrl) {
      img.dataset.illusApplied = "";
      img.hidden = false;
      img.src = entry.portraitUrl;
      const sib = img.nextElementSibling;
      if (sib && sib.classList && sib.classList.contains("player-dialog-headshot-fallback")) sib.hidden = true;
    }
  });
  document.querySelectorAll("[data-mv-key]").forEach((el) => {
    const k = el.dataset.mvKey;
    const entry = resolvedMap[k];
    if (entry && entry.marketValue) {
      el.textContent = entry.marketValue;
      el.hidden = false;
    }
  });
}

async function requestRealPlayerFaces(players, onLoaded) {
  if (!Array.isArray(players) || !players.length) return;
  const skipNames = new Set(["", "player", "defender", "goalkeeper", "keeper", "unknown"]);
  const pendingBatch = [];
  const seen = new Set();

  for (const p of players) {
    const name = String((p && p.name) || "").trim();
    const team = String((p && p.team) || "").trim();
    if (!name || name.length < 2 || skipNames.has(name.toLowerCase())) continue;
    const key = realFaceKey(name, team);
    if (seen.has(key) || state.realFaceCache.has(key) || state.realFacePending.has(key)) continue;
    seen.add(key);
    pendingBatch.push({ key, name, team });
  }

  if (!pendingBatch.length) {
    if (typeof onLoaded === "function") onLoaded(Object.fromEntries(state.realFaceCache));
    return;
  }

  pendingBatch.forEach((item) => state.realFacePending.add(item.key));

  const mergedResolved = {};
  const chunkSize = 20;
  try {
    for (let i = 0; i < pendingBatch.length; i += chunkSize) {
      const chunk = pendingBatch.slice(i, i + chunkSize);
      const resp = await fetch("/api/player-intel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "faces",
          players: chunk.map((c) => ({ name: c.name, team: c.team }))
        })
      });
      if (!resp.ok) continue;
      const data = await resp.json();
      const results = (data && data.results) || {};
      for (const item of chunk) {
        // Match API normalized key (same logic as server)
        const apiKey = item.key;
        const info = results[apiKey] || null;
        state.realFaceCache.set(apiKey, info);
        if (info && info.portraitUrl) {
          const nameOnlyKey = `${normalizeIntelName(item.name)}|`;
          if (!state.realFaceCache.has(nameOnlyKey)) {
            state.realFaceCache.set(nameOnlyKey, info);
          }
          mergedResolved[apiKey] = info;
        }
      }
    }
    applyResolvedFacesToDom(mergedResolved);
    if (typeof onLoaded === "function") onLoaded(mergedResolved);
  } catch {
    // Non-fatal: keep existing ESPN/illustrated portraits
  } finally {
    pendingBatch.forEach((item) => state.realFacePending.delete(item.key));
  }
}

function renderInjuredPlayerAvatar(playerName, matchedAthlete, teamColor, extraClass = "") {
  const idSeed = matchedAthlete ? matchedAthlete.id : playerName;
  const teamName = (state.teamDetail && state.teamDetail.teamName) || "";
  const illus = buildIllustratedFaceDataUrl(playerName, idSeed, teamColor);
  const realFace = getCachedRealFace(playerName, teamName);
  const headshotUrl = realFace || (matchedAthlete && /^\d+$/.test(String(matchedAthlete.id))
    ? `https://a.espncdn.com/i/headshots/soccer/players/full/${matchedAthlete.id}.png`
    : "");
  const fKey = realFaceKey(playerName, teamName);
  return `
    <span class="injury-avatar-wrap${extraClass ? ` ${extraClass}-wrap` : ""}">
      <img class="injury-avatar${extraClass ? ` ${extraClass}` : ""}" src="${escapeHtml(headshotUrl || illus)}" data-illus-fallback="${escapeHtml(illus)}" data-face-key="${escapeHtml(fKey)}" alt="${escapeHtml(playerName)}" loading="lazy" referrerpolicy="no-referrer">
    </span>
  `;
}

function formatEurCompact(val) {
  const num = Number(val) || 0;
  if (num >= 1_000_000_000) return `€${(num / 1_000_000_000).toFixed(2)}B`;
  if (num >= 1_000_000) {
    const m = num / 1_000_000;
    return `€${m >= 100 ? m.toFixed(0) : m.toFixed(1)}M`;
  }
  if (num >= 1_000) return `€${Math.round(num / 1_000)}K`;
  return `€${num}`;
}

function formatCareerGrowth(debutEur, currentEur, peakEur) {
  const start = Number(debutEur) || 0;
  const end = Number(currentEur) || 0;
  const peak = Number(peakEur) || 0;
  if (start <= 0 && peak <= 0) return { headline: "—", sub: "" };
  const ref = Math.max(end, 0);
  const diff = ref - start;
  const sign = diff >= 0 ? "+" : "−";
  if (start > 0 && end >= start) {
    const mult = end / start;
    const multLabel = mult >= 1.5 ? ` (${mult.toFixed(1)}×)` : "";
    return {
      headline: `${sign}${formatEurCompact(Math.abs(diff))}${multLabel}`,
      sub: `From ${formatEurCompact(start)} debut`
    };
  }
  return {
    headline: `${sign}${formatEurCompact(Math.abs(diff))}`,
    sub: peak > ref ? `Peak was ${formatEurCompact(peak)}` : "Since pro debut"
  };
}

function renderValueInspectorHtml(pt, isPeak = false) {
  if (!pt) return "";
  const valLabel = pt.displayValue || formatEurCompact(pt.value);
  const bits = [pt.date, pt.age ? `Age ${pt.age}` : "", pt.club].filter(Boolean).join(" · ");
  return `
    <span class="val-inspector-badge${isPeak ? " is-peak" : ""}">${isPeak ? "Peak" : "Snapshot"}</span>
    <strong>${escapeHtml(valLabel)}</strong>
    <span class="val-inspector-meta">${escapeHtml(bits)}</span>
  `;
}

function renderPlayerTransferValueCard(data, loading) {
  if (loading) {
    return `
      <section class="player-value-card">
        <div class="player-value-head">
          <h4>Career Transfer Value</h4>
          <span class="player-value-sub">Loading market value since pro debut…</span>
        </div>
        <div class="loading-state loading-state--compact" role="status">
          <span class="loading-spinner" aria-hidden="true"></span>
          <span>Fetching career transfer value timeline…</span>
        </div>
      </section>
    `;
  }

  if (!data || !data.found || !Array.isArray(data.history) || !data.history.length) {
    return `
      <section class="player-value-card">
        <div class="player-value-head">
          <h4>Career Transfer Value</h4>
        </div>
        <p class="detail-empty">Career market value history isn't available for this player yet.</p>
      </section>
    `;
  }

  const history = data.history;
  state.activePlayerValueHistory = history;

  const first = history[0];
  const last = history[history.length - 1];
  let peakIdx = 0;
  for (let i = 1; i < history.length; i += 1) {
    if (history[i].value > history[peakIdx].value) peakIdx = i;
  }
  const peak = history[peakIdx];
  const growth = formatCareerGrowth(first.value, last.value, peak.value);

  // Build crisp responsive SVG area/line chart
  const W = 560;
  const H = 190;
  const padL = 56;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxVal = Math.max(peak.value, 1_000_000) * 1.12;
  const minT = history[0].timestamp;
  const maxT = history[history.length - 1].timestamp;
  const tSpan = Math.max(1, maxT - minT);

  const pts = history.map((pt, idx) => {
    const x = history.length === 1 ? padL + plotW / 2 : padL + ((pt.timestamp - minT) / tSpan) * plotW;
    const y = padT + plotH - (pt.value / maxVal) * plotH;
    return { x, y, pt, idx };
  });

  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = pts.length > 1
    ? `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${pts[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`
    : "";

  const yTicks = [0, 0.5, 1].map((frac) => ({
    y: padT + plotH - frac * plotH,
    label: frac === 0 ? "€0" : formatEurCompact(frac * maxVal)
  }));

  const xLabelIndices = [...new Set([0, Math.floor((history.length - 1) / 2), history.length - 1])];
  const transfers = Array.isArray(data.transfers) ? data.transfers.slice(0, 8) : [];

  return `
    <section class="player-value-card">
      <div class="player-value-head">
        <div>
          <h4>Career Transfer Value</h4>
          <span class="player-value-sub">Since pro debut${data.debutDate ? ` (${escapeHtml(data.debutDate)}${data.debutAge ? ` · Age ${escapeHtml(data.debutAge)}` : ""})` : ""}</span>
        </div>
        <span class="player-value-live-pill">${escapeHtml(data.currentValue || last.displayValue || "—")}</span>
      </div>

      <div class="player-value-kpis">
        <div class="player-val-kpi">
          <span>Pro Debut</span>
          <strong>${escapeHtml(data.debutValue || first.displayValue || "—")}</strong>
          <small>${escapeHtml([data.debutYear || "", data.debutClub || ""].filter(Boolean).join(" · "))}</small>
        </div>
        <div class="player-val-kpi">
          <span>Current Value</span>
          <strong>${escapeHtml(data.currentValue || last.displayValue || "—")}</strong>
          <small>${escapeHtml(last.club || data.club || "")}</small>
        </div>
        <div class="player-val-kpi is-peak">
          <span>All-Time Peak</span>
          <strong>${escapeHtml(data.peakValue || peak.displayValue || "—")}</strong>
          <small>${escapeHtml([data.peakDate || "", data.peakClub || ""].filter(Boolean).join(" · "))}</small>
        </div>
        <div class="player-val-kpi">
          <span>Career Growth</span>
          <strong>${escapeHtml(growth.headline)}</strong>
          <small>${escapeHtml(growth.sub)}</small>
        </div>
      </div>

      <div class="player-value-inspector" id="player-value-inspector" data-peak-idx="${peakIdx}">
        ${renderValueInspectorHtml(last, peakIdx === history.length - 1)}
      </div>

      <div class="player-value-chart-wrap">
        <svg class="player-value-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Career transfer value timeline chart">
          <defs>
            <linearGradient id="valAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#8be28a" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#8be28a" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          ${yTicks.map((tk) => `
            <line x1="${padL}" y1="${tk.y.toFixed(1)}" x2="${W - padR}" y2="${tk.y.toFixed(1)}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 4"/>
            <text x="${padL - 8}" y="${(tk.y + 4).toFixed(1)}" text-anchor="end" fill="#8fa093" font-size="10" font-family="DM Mono, monospace">${escapeHtml(tk.label)}</text>
          `).join("")}
          ${areaPath ? `<path d="${areaPath}" fill="url(#valAreaGrad)"/>` : ""}
          <path d="${linePath}" fill="none" stroke="#8be28a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
          ${xLabelIndices.map((idx) => {
            const p = pts[idx];
            const anchor = idx === 0 ? "start" : idx === history.length - 1 ? "end" : "middle";
            return `<text x="${p.x.toFixed(1)}" y="${H - 8}" text-anchor="${anchor}" fill="#8fa093" font-size="10" font-family="DM Mono, monospace">${escapeHtml(String(p.pt.year || p.pt.date || ""))}</text>`;
          }).join("")}
          ${pts.map((p) => {
            const isPeak = p.idx === peakIdx;
            const isLast = p.idx === history.length - 1;
            const r = isPeak ? 5.5 : isLast ? 4.8 : 3.4;
            return `<circle class="val-chart-dot${isPeak ? " is-peak" : ""}${isLast ? " is-active" : ""}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" data-val-idx="${p.idx}" tabindex="0" aria-label="${escapeHtml(`${p.pt.date}: ${p.pt.displayValue} at ${p.pt.club}`)}"><title>${escapeHtml(`${p.pt.date} · ${p.pt.displayValue} · ${p.pt.club}`)}</title></circle>`;
          }).join("")}
        </svg>
        <p class="player-value-hint">Tap or hover any point on the chart to inspect that year’s market value &amp; club.</p>
      </div>

      ${transfers.length ? `
        <div class="player-transfers-block">
          <h5 class="player-transfers-head">Career Transfer Moves</h5>
          <div class="player-transfers-list">
            ${transfers.map((t) => `
              <div class="player-transfer-row">
                <span class="player-transfer-season">${escapeHtml(t.season || t.date || "—")}</span>
                <span class="player-transfer-route">${escapeHtml(t.fromClub || "—")} <span aria-hidden="true">→</span> <strong>${escapeHtml(t.toClub || "—")}</strong></span>
                <span class="player-transfer-fee">${escapeHtml(!t.fee || t.fee === "-" ? "Senior / Free" : t.fee)}</span>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}
    </section>
  `;
}

async function loadPlayerTransferValueSlot(reqId, playerName, teamName = "") {
  const slot = state.playerDialogBody && state.playerDialogBody.querySelector("#player-value-slot");
  if (!slot || !playerName) return;
  const cacheKey = realFaceKey(playerName, teamName);
  const cached = state.playerCareerValueCache.get(cacheKey);
  if (cached) {
    if (reqId !== state.playerProfileRequest) return;
    slot.innerHTML = renderPlayerTransferValueCard(cached, false);
    if (cached.portraitUrl) {
      applyResolvedFacesToDom({ [cacheKey]: { portraitUrl: cached.portraitUrl, marketValue: cached.currentValue } });
    }
    return;
  }

  try {
    const url = `/api/player-intel?name=${encodeURIComponent(playerName)}&team=${encodeURIComponent(teamName || "")}`;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    if (data && data.ok) {
      state.playerCareerValueCache.set(cacheKey, data);
      if (data.portraitUrl) {
        const info = { tmId: data.tmId, name: data.name, club: data.club, marketValue: data.currentValue || "", portraitUrl: data.portraitUrl };
        state.realFaceCache.set(cacheKey, info);
        state.realFaceCache.set(`${normalizeIntelName(playerName)}|`, info);
        applyResolvedFacesToDom({ [cacheKey]: info });
      }
    }
    if (reqId !== state.playerProfileRequest) return;
    const liveSlot = state.playerDialogBody && state.playerDialogBody.querySelector("#player-value-slot");
    if (liveSlot) liveSlot.innerHTML = renderPlayerTransferValueCard(data, false);
  } catch {
    if (reqId !== state.playerProfileRequest) return;
    const liveSlot = state.playerDialogBody && state.playerDialogBody.querySelector("#player-value-slot");
    if (liveSlot) liveSlot.innerHTML = renderPlayerTransferValueCard(null, false);
  }
}

function renderRumourCard(r) {
  const link = safeExternalIntelUrl(r.link);
  const tagCls = getRumourTagClass(r.category);
  const rel = formatRelativeIntelTime(r.publishedAt);
  const inner = `
    <div class="rumour-card-top">
      <span class="rumour-tag ${tagCls}">${escapeHtml(r.tagLabel || "Rumour")}</span>
      <span class="rumour-source">${escapeHtml(r.source || "Sports News")}</span>
      ${rel ? `<span class="rumour-time">${escapeHtml(rel)}</span>` : ""}
    </div>
    <h4 class="rumour-title">${escapeHtml(r.title)}</h4>
    ${link ? `<span class="rumour-read-more">Read story ↗</span>` : ""}
  `;
  if (!link) return `<article class="rumour-card">${inner}</article>`;
  return `<a class="rumour-card" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
}

async function loadTeamClubIntel(detail, entry) {
  if (!detail || !entry || entry.loadingClubIntel || entry.clubIntel) return;
  entry.loadingClubIntel = true;
  entry.clubIntelError = "";
  const { teamId, teamName, apiSlug } = detail;
  try {
    const url = `/api/club-intel?teamId=${encodeURIComponent(teamId)}&teamName=${encodeURIComponent(teamName)}&leagueSlug=${encodeURIComponent(apiSlug)}`;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    entry.clubIntel = {
      injuryListSupported: Boolean(data && data.injuryListSupported),
      injuries: Array.isArray(data && data.injuries) ? data.injuries : [],
      rumours: Array.isArray(data && data.rumours) ? data.rumours : [],
      injuryNews: Array.isArray(data && data.injuryNews) ? data.injuryNews : [],
      updatedAt: (data && data.updatedAt) || ""
    };
  } catch (err) {
    entry.clubIntelError = err.message || "Could not load injury & rumour updates.";
  } finally {
    entry.loadingClubIntel = false;
    if (state.teamDetail && String(state.teamDetail.teamId) === String(teamId) && state.teamDetail.apiSlug === apiSlug) {
      renderTeamDetail();
    }
  }
}

function renderTeamInjuriesTab(detail, entry, athletes, teamColor) {
  if (entry.loadingClubIntel && !entry.clubIntel) {
    return `
      <section class="team-panel">
        <div class="team-panel-head"><h3>Injured &amp; Suspended</h3></div>
        <div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading live injury list &amp; fitness updates for ${escapeHtml(detail.teamName)}…</span></div>
      </section>
    `;
  }
  const intel = entry.clubIntel;
  const injuries = (intel && Array.isArray(intel.injuries)) ? intel.injuries : [];
  const injuryNews = (intel && Array.isArray(intel.injuryNews)) ? intel.injuryNews : [];
  const outCount = injuries.filter((i) => i.status === "out").length;
  const doubtfulCount = injuries.filter((i) => i.status === "doubtful").length;
  const suspendedCount = injuries.filter((i) => i.status === "suspended").length;

  return `
    <div class="team-intel-shell">
      <section class="team-panel">
        <div class="team-panel-head">
          <h3>Injury &amp; Suspension List · ${escapeHtml(detail.teamName)}</h3>
          ${intel && intel.updatedAt ? `<span class="team-panel-note">Updated ${escapeHtml(formatRelativeIntelTime(intel.updatedAt))}</span>` : ""}
        </div>
        ${entry.clubIntelError && !intel ? `
          <div class="empty-state"><strong>Injury data unavailable right now</strong>${escapeHtml(entry.clubIntelError)}</div>
        ` : `
          <div class="team-kpi-strip injury-kpi-strip">
            <div class="team-kpi-box"><span>Sidelined</span><strong>${injuries.length}</strong></div>
            <div class="team-kpi-box"><span>Out</span><strong>${outCount}</strong></div>
            <div class="team-kpi-box"><span>Doubtful</span><strong>${doubtfulCount}</strong></div>
            <div class="team-kpi-box"><span>Suspended</span><strong>${suspendedCount}</strong></div>
          </div>
          ${injuries.length ? `
            <div class="injury-list">
              ${injuries.map((item) => {
                const matched = matchInjuredPlayerToRoster(item.name, athletes);
                const statusMeta = getInjuryStatusMeta(item.status);
                const returnLabel = formatReturnDateLabel(item.expectedReturn);
                const posLabel = (matched && matched.positionAbbr) || item.position || "";
                const jerseyLabel = matched && matched.jersey ? `#${matched.jersey}` : "";
                const appsVal = Number(item.matches) || (matched && matched.appearances) || 0;
                const goalsVal = Number(item.goals) || (matched && matched.goals) || 0;
                return `
                  <article class="injury-card">
                    <div class="injury-card-player">
                      ${renderInjuredPlayerAvatar(item.name, matched, teamColor)}
                      <div class="injury-main">
                        <div class="injury-title-line">
                          ${matched
                            ? `<button class="injury-name-btn" type="button" data-roster-player="${escapeHtml(matched.id)}">${escapeHtml(item.name)}</button>`
                            : `<strong class="injury-name-text">${escapeHtml(item.name)}</strong>`}
                          ${jerseyLabel ? `<span class="injury-jersey">${escapeHtml(jerseyLabel)}</span>` : ""}
                        </div>
                        <div class="injury-meta-row">
                          <span class="injury-status-pill ${statusMeta.cls}">${escapeHtml(item.statusLabel || statusMeta.label)}</span>
                          ${posLabel ? `<span class="injury-pos-chip">${escapeHtml(posLabel)}</span>` : ""}
                          <span class="injury-reason">${escapeHtml(item.injury || "Injury")}</span>
                        </div>
                      </div>
                    </div>
                    <div class="injury-return-box">
                      <span class="injury-return-label">Expected return</span>
                      <strong class="injury-return-val">${escapeHtml(returnLabel || "TBD")}</strong>
                      ${(appsVal > 0 || goalsVal > 0) ? `<span class="injury-season-chip">${appsVal} apps${goalsVal > 0 ? ` · ${goalsVal} G` : ""}</span>` : ""}
                    </div>
                  </article>
                `;
              }).join("")}
            </div>
          ` : intel && intel.injuryListSupported ? `
            <div class="empty-state"><strong>No injuries currently reported</strong>${escapeHtml(detail.teamName)} appears to have a full squad available right now.</div>
          ` : `
            <div class="empty-state"><strong>Live injury table unavailable for this competition</strong>Check the latest injury &amp; fitness news updates below.</div>
          `}
        `}
      </section>

      <section class="team-panel">
        <div class="team-panel-head">
          <h3>Latest Injury &amp; Fitness Updates</h3>
          <span class="team-panel-note">${injuryNews.length} stories</span>
        </div>
        ${injuryNews.length ? `
          <div class="rumours-grid rumours-grid--compact">
            ${injuryNews.map((item) => {
              const link = safeExternalIntelUrl(item.link);
              const rel = formatRelativeIntelTime(item.publishedAt);
              const body = `
                <div class="rumour-card-top">
                  <span class="rumour-tag is-injury-news">Fitness</span>
                  <span class="rumour-source">${escapeHtml(item.source || "Sports News")}</span>
                  ${rel ? `<span class="rumour-time">${escapeHtml(rel)}</span>` : ""}
                </div>
                <h4 class="rumour-title">${escapeHtml(item.title)}</h4>
                ${link ? `<span class="rumour-read-more">Read update ↗</span>` : ""}
              `;
              return link
                ? `<a class="rumour-card" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">${body}</a>`
                : `<article class="rumour-card">${body}</article>`;
            }).join("")}
          </div>
        ` : `<p class="detail-empty">No recent injury headlines found for ${escapeHtml(detail.teamName)}.</p>`}
      </section>
    </div>
  `;
}

function renderTeamRumoursTab(detail, entry) {
  if (entry.loadingClubIntel && !entry.clubIntel) {
    return `
      <section class="team-panel">
        <div class="team-panel-head"><h3>Transfer Rumours</h3></div>
        <div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Scanning live transfer rumours around ${escapeHtml(detail.teamName)}…</span></div>
      </section>
    `;
  }
  const intel = entry.clubIntel;
  const allRumours = (intel && Array.isArray(intel.rumours)) ? intel.rumours : [];
  const activeFilter = state.teamRumourFilter || "all";
  const countBy = (cat) => allRumours.filter((r) => r.category === cat).length;
  const filterOptions = [
    ["all", `All (${allRumours.length})`],
    ["incoming", `Incoming (${countBy("incoming")})`],
    ["outgoing", `Outgoing (${countBy("outgoing")})`],
    ["loan", `Loan (${countBy("loan")})`],
    ["contract", `Contract (${countBy("contract")})`]
  ];
  const filtered = activeFilter === "all"
    ? allRumours
    : allRumours.filter((r) => r.category === activeFilter);

  return `
    <section class="team-panel">
      <div class="team-panel-head">
        <h3>Transfer Rumours · ${escapeHtml(detail.teamName)}</h3>
        ${intel && intel.updatedAt ? `<span class="team-panel-note">Updated ${escapeHtml(formatRelativeIntelTime(intel.updatedAt))}</span>` : ""}
      </div>
      ${entry.clubIntelError && !intel ? `
        <div class="empty-state"><strong>Rumours unavailable right now</strong>${escapeHtml(entry.clubIntelError)}</div>
      ` : `
        <div class="rumours-filter-bar" role="tablist" aria-label="Filter rumours by category">
          ${filterOptions.map(([id, label]) => `
            <button class="tool-btn${activeFilter === id ? " active" : ""}" type="button" data-team-rumour-filter="${id}">${label}</button>
          `).join("")}
        </div>
        ${filtered.length ? `
          <div class="rumours-grid">
            ${filtered.map(renderRumourCard).join("")}
          </div>
        ` : `
          <div class="empty-state"><strong>No ${activeFilter === "all" ? "" : `${escapeHtml(activeFilter)} `}rumours found</strong>Try another filter or check back soon for new stories around ${escapeHtml(detail.teamName)}.</div>
        `}
        <p class="rumour-disclaimer">Transfer rumours are aggregated from sports news outlets and are unconfirmed until officially announced by the club.</p>
      `}
    </section>
  `;
}

function renderTeamDetail() {
  const detail = state.teamDetail;
  if (!detail || !elements.teamDetailContent) return;
  const entry = getTeamCacheEntry(detail.apiSlug, detail.teamId);
  const teamColor = sanitizeKitHex(entry.team && entry.team.color, "#34d399");
  const standingSummary = (entry.team && entry.team.standingSummary) || detail.leagueName;
  const recordItem = entry.team && entry.team.record && entry.team.record.items && entry.team.record.items[0];
  const recordSummary = recordItem && recordItem.summary ? `${recordItem.summary} (W-D-L)` : "";
  const athletes = (entry.roster && Array.isArray(entry.roster.athletes))
    ? entry.roster.athletes.map(parseAthleteSeasonStats)
    : [];
  const injuryCount = (entry.clubIntel && Array.isArray(entry.clubIntel.injuries)) ? entry.clubIntel.injuries.length : null;
  const rumourCount = (entry.clubIntel && Array.isArray(entry.clubIntel.rumours)) ? entry.clubIntel.rumours.length : null;

  let tabBody;
  if (entry.loadingCore) {
    tabBody = `<div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading ${escapeHtml(detail.teamName)} overview, squad, fixtures, stats &amp; news…</span></div>`;
  } else if (entry.error) {
    tabBody = `<div class="empty-state"><strong>Club hub unavailable</strong>${escapeHtml(entry.error)}</div>`;
  } else if (state.teamTab === "table") {
    tabBody = renderTeamTableTab(detail);
  } else if (state.teamTab === "fixtures") {
    tabBody = renderTeamFixturesTab(detail, entry);
  } else if (state.teamTab === "squad") {
    tabBody = renderTeamSquadTab(detail, athletes);
  } else if (state.teamTab === "injuries") {
    tabBody = renderTeamInjuriesTab(detail, entry, athletes, teamColor);
  } else if (state.teamTab === "rumours") {
    tabBody = renderTeamRumoursTab(detail, entry);
  } else if (state.teamTab === "player-stats") {
    tabBody = renderTeamPlayerStatsTab(detail, athletes);
  } else if (state.teamTab === "team-stats") {
    tabBody = renderTeamStatsTab(detail, entry, athletes);
  } else if (state.teamTab === "transfers") {
    tabBody = renderTeamTransfersTab(detail, entry);
  } else if (state.teamTab === "history") {
    tabBody = renderTeamHistoryTab(detail, entry);
  } else if (state.teamTab === "news") {
    tabBody = renderTeamNewsTab(detail, entry);
  } else {
    tabBody = renderTeamOverview(detail, entry, athletes);
  }

  const badgeObj = {
    team: detail.teamName,
    teamId: detail.teamId,
    teamLogos: detail.teamLogos,
    teamLogo: detail.teamLogo
  };

  elements.teamDetailContent.innerHTML = `
    <header class="team-hero" style="--club-accent:${escapeHtml(teamColor)}">
      <div class="team-hero-banner">
        ${clubBadge(badgeObj, "club-badge--hero")}
        <div class="team-hero-info">
          <h2>${escapeHtml(detail.teamName)}</h2>
          <div class="team-hero-meta">
            <span class="team-meta-pill">${escapeHtml(standingSummary)}</span>
            ${recordSummary ? `<span class="team-meta-pill">${escapeHtml(recordSummary)}</span>` : ""}
            ${athletes.length ? `<span class="team-meta-pill">${athletes.length} squad players</span>` : ""}
            ${injuryCount && injuryCount > 0 ? `<button class="team-meta-pill team-meta-pill--injury" type="button" data-team-tab="injuries">${injuryCount} injured</button>` : ""}
          </div>
        </div>
      </div>
    </header>
    <nav class="detail-tabs team-tabs" role="tablist" aria-label="Club sections">
      ${TEAM_TABS.map((t) => {
        let label = t.label;
        if (t.id === "injuries" && injuryCount !== null && injuryCount > 0) label = `${t.label} (${injuryCount})`;
        else if (t.id === "rumours" && rumourCount !== null && rumourCount > 0) label = `${t.label} (${rumourCount})`;
        return `<button type="button" role="tab" data-team-tab="${t.id}" aria-selected="${state.teamTab === t.id}" class="${state.teamTab === t.id ? "active" : ""}">${label}</button>`;
      }).join("")}
    </nav>
    <div class="team-tab-panel">${tabBody}</div>
  `;

  // Hydrate real player faces for visible squad/stats/injury views
  if (!entry.loadingCore && !entry.error && ["overview", "squad", "player-stats", "injuries"].includes(state.teamTab)) {
    const faceCandidates = [];
    if (state.teamTab === "overview") {
      const topBy = (fn) => [...athletes].sort((a, b) => fn(b) - fn(a))[0];
      [topBy((p) => p.goals), topBy((p) => p.assists), topBy((p) => p.saves), topBy((p) => p.appearances)].filter(Boolean).forEach((p) => {
        faceCandidates.push({ name: p.name, team: detail.teamName });
      });
      ((entry.clubIntel && entry.clubIntel.injuries) || []).slice(0, 4).forEach((inj) => {
        faceCandidates.push({ name: inj.name, team: detail.teamName });
      });
    } else if (state.teamTab === "injuries") {
      ((entry.clubIntel && entry.clubIntel.injuries) || []).slice(0, 20).forEach((inj) => {
        faceCandidates.push({ name: inj.name, team: detail.teamName });
      });
    } else {
      [...athletes]
        .sort((a, b) => (b.appearances + b.goals * 2 + b.assists) - (a.appearances + a.goals * 2 + a.assists))
        .slice(0, 24)
        .forEach((p) => faceCandidates.push({ name: p.name, team: detail.teamName }));
    }
    if (faceCandidates.length) requestRealPlayerFaces(faceCandidates);
  }
}

function renderPage() {
  elements.appLayout.hidden = false;
  const isDetail = Boolean(state.detailMatchId);
  const isTeam = Boolean(state.teamDetail);
  const isLineups = state.page === "lineups";
  const isStandings = state.page === "standings";
  const isLeagueStats = state.page === "stats";
  const isHistory = state.page === "history";
  elements.matchCount.hidden = isDetail || isTeam || isLineups || isStandings || isLeagueStats || isHistory;
  elements.matchView.hidden = isLineups || isStandings || isLeagueStats || isHistory || isDetail || isTeam;
  if (elements.lineupsView) elements.lineupsView.hidden = !isLineups || isDetail || isTeam;
  elements.standingsView.hidden = !isStandings || isDetail || isTeam;
  elements.leagueStatsView.hidden = !isLeagueStats || isDetail || isTeam;
  if (elements.historyView) elements.historyView.hidden = !isHistory || isDetail || isTeam;
  if (elements.teamDetailView) elements.teamDetailView.hidden = !isTeam || isDetail;
  elements.detailView.hidden = !isDetail;
  document.querySelectorAll(".primary-link").forEach((link) => {
    const selected = link.dataset.page === state.page && link.dataset.nav !== "start";
    link.classList.toggle("selected", selected);
    if (selected) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.querySelector(".section-kicker").textContent = isDetail
    ? "FOOTBALL / MATCH CENTRE"
    : isTeam ? "FOOTBALL / CLUB PROFILE"
      : isHistory ? "FOOTBALL / ALL-TIME ARCHIVE"
        : isLineups ? "FOOTBALL / TACTICAL LINEUPS & RATINGS" : `FOOTBALL / ${state.page.toUpperCase()}`;
  document.querySelector("h1").childNodes[0].textContent = isDetail ? "Match centre "
    : isTeam ? `${state.teamDetail.teamName} `
      : isHistory ? "History "
        : isLineups ? "Lineups " : state.page === "standings" ? "Standings " : state.page === "stats" ? "Player stats " : state.page === "scores" ? "Scores " : "Matches ";
  elements.dateStrip.hidden = isStandings || isLeagueStats || isHistory || isDetail || isTeam;
  const dateRow = elements.dateStrip.closest(".date-picker-row");
  if (dateRow) dateRow.hidden = isStandings || isLeagueStats || isHistory || isDetail || isTeam;
  elements.refreshButton.hidden = isDetail || isTeam;
  elements.refreshButton.disabled = state.loading;
  if (isDetail) renderMatchDetails();
  else if (isTeam) renderTeamDetail();
  else if (isHistory) renderLeagueHistory();
  else if (isLineups) renderLineupsPage();
  else if (isStandings) renderStandings();
  else if (isLeagueStats) renderLeagueStats();
  else renderMatches();
}

async function loadData() {
  if (state.loading) return;
  state.loading = true;
  elements.refreshButton.disabled = true;
  elements.lastUpdated.textContent = "Loading fixtures…";
  renderPage();
  try {
    const unavailableFeeds = await fetchMatches();
    state.matchError = "";
    const dateLabel = formatDate(parseDate(state.selectedDate), { month: "short", day: "numeric" });
    const sourceLabel = state.matchSource === "backup" ? " · Backup feed" : "";
    elements.lastUpdated.textContent = `Updated ${formatDate(new Date(), { hour: "numeric", minute: "2-digit" })} · ${dateLabel}${sourceLabel}${unavailableFeeds ? ` · ${unavailableFeeds} fixture feed requests unavailable` : ""}`;
  } catch (error) {
    state.matchError = error.message;
    elements.lastUpdated.textContent = `Could not load fixtures: ${error.message}`;
  } finally {
    state.matchesLoaded = true;
    state.loading = false;
    elements.refreshButton.disabled = false;
    renderPage();
  }
}

const HISTORY_LEAGUE_OPTIONS = [
  { id: "eng.1", label: "Premier League" },
  { id: "esp.1", label: "La Liga" },
  { id: "ger.1", label: "Bundesliga" },
  { id: "ita.1", label: "Serie A" },
  { id: "fra.1", label: "Ligue 1" },
  { id: "uefa.champions", label: "Champions League" },
  { id: "usa.1", label: "MLS" },
  { id: "ned.1", label: "Eredivisie" },
  { id: "por.1", label: "Primeira Liga" },
  { id: "fifa.world", label: "World Cup" }
];

function resolveHistoryLeagueKey(leagueId) {
  const id = String(leagueId || "").toLowerCase();
  if (HISTORY_LEAGUE_OPTIONS.some((o) => o.id === id)) return id;
  return state.historyLeague || "eng.1";
}

async function loadLeagueHistory(leagueKey, force = false) {
  const key = resolveHistoryLeagueKey(leagueKey);
  state.historyLeague = key;
  if (!force && state.leagueHistoryCache.has(key)) {
    state.historyLoading = false;
    renderLeagueHistory();
    return;
  }
  state.historyLoading = true;
  const reqId = ++state.historyRequest;
  renderLeagueHistory();
  try {
    const resp = await fetch(`/api/league-history?league=${encodeURIComponent(key)}&v=2`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    if (reqId !== state.historyRequest) return;
    state.leagueHistoryCache.set(key, data);
  } catch (err) {
    if (reqId !== state.historyRequest) return;
    state.leagueHistoryCache.set(key, { ok: false, error: err.message || "Could not load league history." });
  } finally {
    if (reqId === state.historyRequest) {
      state.historyLoading = false;
      renderLeagueHistory();
    }
  }
}

async function loadSeasonDetail(leagueKey, seasonRow) {
  if (!seasonRow || !seasonRow.wikiPage) return;
  const cacheKey = `${leagueKey}:${seasonRow.wikiPage}`;
  state.activeHistorySeason = { league: leagueKey, season: seasonRow.season, wikiPage: seasonRow.wikiPage, row: seasonRow };
  if (state.seasonDetailCache.has(cacheKey)) {
    state.seasonDetailLoading = false;
    renderLeagueHistory();
    return;
  }
  state.seasonDetailLoading = true;
  const reqId = ++state.historyRequest;
  renderLeagueHistory();
  try {
    const params = new URLSearchParams({
      league: leagueKey,
      wikiPage: seasonRow.wikiPage,
      season: seasonRow.season || "",
      v: "2"
    });
    const resp = await fetch(`/api/league-history?${params.toString()}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    if (reqId !== state.historyRequest) return;
    state.seasonDetailCache.set(cacheKey, data);
  } catch (err) {
    if (reqId !== state.historyRequest) return;
    state.seasonDetailCache.set(cacheKey, { ok: false, error: err.message || "Season details unavailable." });
  } finally {
    if (reqId === state.historyRequest) {
      state.seasonDetailLoading = false;
      renderLeagueHistory();
    }
  }
}

function getFilteredHistorySeasons(archive) {
  const seasons = (archive && Array.isArray(archive.seasons)) ? archive.seasons : [];
  const decade = state.historyDecade || "all";
  const q = (state.historyQuery || "").trim().toLowerCase();
  return seasons.filter((s) => {
    if (decade !== "all") {
      if (decade === "pre1980" && s.year >= 1980) return false;
      if (decade === "1980s" && (s.year < 1980 || s.year >= 1990)) return false;
      if (decade === "1990s" && (s.year < 1990 || s.year >= 2000)) return false;
      if (decade === "2000s" && (s.year < 2000 || s.year >= 2010)) return false;
      if (decade === "2010s" && (s.year < 2010 || s.year >= 2020)) return false;
      if (decade === "2020s" && s.year < 2020) return false;
    }
    if (q) {
      const hay = `${s.season} ${s.champion} ${s.runnerUp} ${s.topScorer} ${s.topAssister}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderHistorySeasonDetail(archive, active) {
  const cacheKey = `${active.league}:${active.wikiPage}`;
  const detail = state.seasonDetailCache.get(cacheKey);
  const allSeasons = (archive && Array.isArray(archive.seasons)) ? archive.seasons : [];
  const curIdx = allSeasons.findIndex((s) => s.wikiPage === active.wikiPage && s.season === active.season);
  const prevRow = curIdx >= 0 && curIdx + 1 < allSeasons.length ? allSeasons[curIdx + 1] : null;
  const nextRow = curIdx > 0 ? allSeasons[curIdx - 1] : null;
  const row = active.row || {};

  const navHtml = `
    <div class="season-detail-nav">
      <button class="back-button" type="button" data-history-back>← All seasons</button>
      <div class="season-step-btns">
        ${prevRow && prevRow.wikiPage ? `<button class="tool-btn" type="button" data-history-step="${escapeHtml(prevRow.wikiPage)}">← ${escapeHtml(prevRow.season)}</button>` : ""}
        ${nextRow && nextRow.wikiPage ? `<button class="tool-btn" type="button" data-history-step="${escapeHtml(nextRow.wikiPage)}">${escapeHtml(nextRow.season)} →</button>` : ""}
      </div>
    </div>
  `;

  if (state.seasonDetailLoading && !detail) {
    return `${navHtml}<div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading ${escapeHtml(active.season)} season story, table, goals &amp; assists…</span></div>`;
  }

  if (!detail || detail.ok === false) {
    return `${navHtml}<div class="empty-state"><strong>Season details unavailable</strong>${escapeHtml((detail && detail.error) || "Could not load this season archive.")}</div>`;
  }

  const championName = (detail.standings && detail.standings[0] && detail.standings[0].team) || row.champion || "—";
  const runnerUpName = (detail.standings && detail.standings[1] && detail.standings[1].team) || row.runnerUp || "—";
  const topScorerObj = detail.topScorers && detail.topScorers[0];
  const topAssistObj = detail.topAssists && detail.topAssists[0];
  const facesToLoad = [];

  const renderHistLeaderCard = (title, items, unit) => {
    if (!items || !items.length) return "";
    return `
      <section class="leader-card season-leader-card">
        <div class="leader-card-head">
          <h4>${escapeHtml(title)}</h4>
          <span class="leader-card-count">${items.length} players</span>
        </div>
        <ol>
          ${items.map((it, idx) => {
            facesToLoad.push({ name: it.player, team: it.club || "" });
            return `
              <li>
                <span class="leader-rank">${escapeHtml(it.rank || String(idx + 1))}</span>
                <button class="leader-row-btn" type="button" data-history-player-name="${escapeHtml(it.player)}" data-history-player-team="${escapeHtml(it.club || "")}" data-history-league="${escapeHtml(active.league)}">
                  ${renderPlayerFaceAvatar({ name: it.player, id: it.player, team: it.club || "", teamColor: "#34d399", sizeClass: "stats-face-wrap--xs" })}
                  <span class="leader-player">
                    <strong>${escapeHtml(it.player)}</strong>
                    <small>${escapeHtml(it.club || "")}</small>
                  </span>
                </button>
                <strong class="leader-value">${escapeHtml(it.value)} <span class="season-unit">${escapeHtml(unit)}</span></strong>
              </li>
            `;
          }).join("")}
        </ol>
      </section>
    `;
  };

  const leadersHtml = [
    renderHistLeaderCard("Top Goalscorers", detail.topScorers, "G"),
    renderHistLeaderCard("Top Assisters", detail.topAssists, "A"),
    renderHistLeaderCard("Clean Sheets", detail.cleanSheets, "CS")
  ].filter(Boolean).join("");

  if (facesToLoad.length) {
    window.setTimeout(() => requestRealPlayerFaces(facesToLoad.slice(0, 20)), 0);
  }

  return `
    <div class="season-detail-shell">
      ${navHtml}
      <div class="season-hero-card">
        <div class="season-hero-top">
          <div>
            <p class="section-kicker">${escapeHtml((archive && archive.shortName) || active.league)} · SEASON ARCHIVE</p>
            <h3>${escapeHtml(detail.title || active.season)}</h3>
          </div>
          ${detail.wikiUrl ? `<a class="tool-btn" href="${escapeHtml(detail.wikiUrl)}" target="_blank" rel="noopener noreferrer">Full Source ↗</a>` : ""}
        </div>
        <div class="season-kpi-grid">
          <div class="player-val-kpi is-peak"><span>Champion</span><strong>${escapeHtml(championName)}</strong><small>${row.championPts ? `${escapeHtml(row.championPts)} pts` : ""}</small></div>
          <div class="player-val-kpi"><span>Runner-Up</span><strong>${escapeHtml(runnerUpName)}</strong><small>${escapeHtml(row.score || "")}</small></div>
          <div class="player-val-kpi"><span>Top Scorer</span><strong>${escapeHtml(topScorerObj ? `${topScorerObj.player} (${topScorerObj.value})` : (row.topScorer ? `${row.topScorer}${row.topScorerGoals ? ` (${row.topScorerGoals})` : ""}` : "—"))}</strong><small>${escapeHtml((topScorerObj && topScorerObj.club) || "Goals")}</small></div>
          <div class="player-val-kpi"><span>Top Assister</span><strong>${escapeHtml(topAssistObj ? `${topAssistObj.player} (${topAssistObj.value})` : (row.topAssister ? `${row.topAssister}${row.topAssists ? ` (${row.topAssists})` : ""}` : "Not tracked"))}</strong><small>${escapeHtml((topAssistObj && topAssistObj.club) || "Assists")}</small></div>
        </div>
      </div>

      ${detail.summaryParagraphs && detail.summaryParagraphs.length ? `
        <section class="team-panel season-story-card">
          <div class="team-panel-head"><h3>What Happened This Season</h3></div>
          <div class="season-story-body">
            ${detail.summaryParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
          </div>
        </section>
      ` : ""}

      ${leadersHtml ? `
        <div class="season-leaders-grid">${leadersHtml}</div>
      ` : ""}

      ${detail.standings && detail.standings.length ? `
        <section class="team-panel season-table-panel">
          <div class="team-panel-head">
            <h3>Final League Table · ${escapeHtml(active.season)}</h3>
            <span class="team-panel-note">${detail.standings.length} teams</span>
          </div>
          <div class="table-scroll">
            <table class="standings-table">
              <thead>
                <tr><th>Pos</th><th>Club</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th><th>Pts</th></tr>
              </thead>
              <tbody>
                ${detail.standings.map((r) => `
                  <tr class="${r.isChamp ? "season-row-champ" : r.isRelegated ? "season-row-relegated" : ""}">
                    <td class="table-rank">${escapeHtml(String(r.pos))}</td>
                    <td>
                      ${r.teamId
                        ? `<button class="table-club-button" type="button" data-open-team="${escapeHtml(r.teamId)}" data-team-name="${escapeHtml(r.team)}" data-league-id="${escapeHtml(active.league)}" title="Open ${escapeHtml(r.team)} hub">${clubBadge({ name: r.team, team: r.team, teamId: r.teamId, teamLogo: r.teamLogo || "" }, "club-badge--table")}<span><strong>${escapeHtml(r.team)}</strong>${r.isChamp ? ` <span class="history-champ-tag">C</span>` : r.isRelegated ? ` <span class="history-rel-tag">R</span>` : ""}</span></button>`
                        : `<div class="history-club-cell">${clubBadge({ name: r.team, team: r.team, teamId: "", teamLogo: r.teamLogo || "" }, "club-badge--table")}<span><strong>${escapeHtml(r.team)}</strong>${r.isChamp ? ` <span class="history-champ-tag">C</span>` : r.isRelegated ? ` <span class="history-rel-tag">R</span>` : ""}</span></div>`}
                    </td>
                    <td>${escapeHtml(r.played)}</td>
                    <td>${escapeHtml(r.won)}</td>
                    <td>${escapeHtml(r.drawn)}</td>
                    <td>${escapeHtml(r.lost)}</td>
                    <td>${escapeHtml(r.gf)}</td>
                    <td>${escapeHtml(r.ga)}</td>
                    <td>${escapeHtml(r.gd)}</td>
                    <td class="table-points">${escapeHtml(r.points)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      ` : ""}
    </div>
  `;
}

function renderLeagueHistory() {
  if (!elements.historyContent) return;
  const leagueKey = state.historyLeague || "eng.1";
  const archive = state.leagueHistoryCache.get(leagueKey);
  const opt = HISTORY_LEAGUE_OPTIONS.find((o) => o.id === leagueKey) || HISTORY_LEAGUE_OPTIONS[0];

  if (elements.historyTitle) {
    elements.historyTitle.textContent = archive && archive.name ? `${archive.name} History` : `${opt.label} All-Time History`;
  }
  if (elements.historySource) {
    elements.historySource.textContent = archive && archive.founded
      ? `Since ${archive.founded} · ${archive.seasonCount || 0} seasons`
      : "Past seasons archive";
  }

  const leagueBarHtml = `
    <div class="history-league-bar" role="tablist" aria-label="Choose league history">
      ${HISTORY_LEAGUE_OPTIONS.map((o) => `
        <button class="tool-btn${o.id === leagueKey ? " active" : ""}" type="button" role="tab" aria-selected="${o.id === leagueKey}" data-history-league="${o.id}">${escapeHtml(o.label)}</button>
      `).join("")}
    </div>
  `;

  if (state.historyLoading && !archive) {
    elements.historyContent.innerHTML = `${leagueBarHtml}<div class="loading-state" role="status"><span class="loading-spinner" aria-hidden="true"></span><span>Loading every past season of ${escapeHtml(opt.label)}…</span></div>`;
    return;
  }

  if (!archive || archive.ok === false || !Array.isArray(archive.seasons)) {
    elements.historyContent.innerHTML = `${leagueBarHtml}<div class="empty-state"><strong>Archive unavailable</strong>${escapeHtml((archive && archive.error) || "Could not load past seasons right now.")}</div>`;
    return;
  }

  if (state.activeHistorySeason && state.activeHistorySeason.league === leagueKey) {
    elements.historyContent.innerHTML = leagueBarHtml + renderHistorySeasonDetail(archive, state.activeHistorySeason);
    return;
  }

  const filtered = getFilteredHistorySeasons(archive);
  const titlesHtml = archive.allTimeTitles && archive.allTimeTitles.length
    ? `<div class="history-titles-strip">
        <span class="history-strip-label">All-Time Titles</span>
        ${archive.allTimeTitles.slice(0, 8).map((t) => `<span class="history-title-chip">${t.logo ? clubBadge({ team: t.club, teamId: t.teamId || "", teamLogo: t.logo }, "club-badge--leader") : ""}<strong>${escapeHtml(t.club)}</strong> <span>${t.titles}</span></span>`).join("")}
      </div>`
    : "";

  const decades = [
    ["all", "All"],
    ["2020s", "2020s"],
    ["2010s", "2010s"],
    ["2000s", "2000s"],
    ["1990s", "1990s"],
    ["1980s", "1980s"],
    ["pre1980", "Pre-1980"]
  ];

  const controlsHtml = `
    <div class="history-controls-row">
      <div class="history-decade-pills">
        ${decades.map(([id, label]) => `<button class="tool-btn${state.historyDecade === id ? " active" : ""}" type="button" data-history-decade="${id}">${label}</button>`).join("")}
      </div>
      <label class="search-box history-search-box">
        <span class="sr-only">Filter seasons</span>
        <span aria-hidden="true">⌕</span>
        <input type="search" data-history-search value="${escapeHtml(state.historyQuery)}" placeholder="Search year, club, scorer…" autocomplete="off">
      </label>
    </div>
  `;

  const showScorers = Boolean(archive.hasScorers);
  const showAssists = Boolean(archive.hasAssists);

  const tableHtml = filtered.length
    ? `<div class="table-scroll">
        <table class="standings-table history-archive-table">
          <thead>
            <tr>
              <th>Season</th>
              <th>Champion</th>
              <th>Runner-Up</th>
              ${showScorers ? "<th>Top Scorer (Goals)</th>" : ""}
              ${showAssists ? "<th>Top Assister (Assists)</th>" : ""}
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map((s) => {
              const scorerTxt = s.topScorer ? `${s.topScorer}${s.topScorerGoals ? ` (${s.topScorerGoals})` : ""}` : "—";
              const assistTxt = s.topAssister ? `${s.topAssister}${s.topAssists ? ` (${s.topAssists})` : ""}` : "—";
              return `
                <tr class="history-season-row"${s.wikiPage ? ` data-open-season-wiki="${escapeHtml(s.wikiPage)}" data-open-season-label="${escapeHtml(s.season)}"` : ""}>
                  <td class="history-season-col"><strong>${escapeHtml(s.season)}</strong></td>
                  <td class="history-champ-cell"><span class="history-club-cell">${s.championLogo ? clubBadge({ team: s.champion, teamId: s.championId || "", teamLogo: s.championLogo }, "club-badge--table") : ""}<span><strong>${escapeHtml(s.champion)}</strong>${s.championPts ? ` <span class="history-pts-muted">${escapeHtml(s.championPts)} pts</span>` : ""}</span></span></td>
                  <td><span class="history-club-cell">${s.runnerUpLogo ? clubBadge({ team: s.runnerUp, teamId: "", teamLogo: s.runnerUpLogo }, "club-badge--leader") : ""}<span>${escapeHtml(s.runnerUp || "—")}${s.score ? ` <span class="history-pts-muted">(${escapeHtml(s.score)})</span>` : ""}</span></span></td>
                  ${showScorers ? `<td>${escapeHtml(scorerTxt)}</td>` : ""}
                  ${showAssists ? `<td>${escapeHtml(assistTxt)}</td>` : ""}
                  <td>${s.wikiPage ? `<button class="history-inspect-btn" type="button" data-open-season-wiki="${escapeHtml(s.wikiPage)}" data-open-season-label="${escapeHtml(s.season)}">Open →</button>` : "—"}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>`
    : `<div class="empty-state"><strong>No matching seasons</strong>Try clearing your decade filter or search term.</div>`;

  elements.historyContent.innerHTML = leagueBarHtml + titlesHtml + controlsHtml + tableHtml;
}

function selectPage(page) {
  if (!["scores", "fixtures", "lineups", "standings", "stats", "history"].includes(page)) return;
  state.page = page;
  if (page === "scores") state.filter = "live";
  if (page === "fixtures") state.filter = "upcoming";
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    const active = tab.dataset.filter === state.filter;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  renderPage();
  if (page === "stats") loadLeagueStats();
  if (page === "standings") loadStandings();
  if (page === "history") loadLeagueHistory(resolveHistoryLeagueKey(state.selectedLeague));
  if ((page === "fixtures" || page === "scores" || page === "lineups") && !state.matchesLoaded) loadData();
}

document.querySelector(".primary-nav").addEventListener("click", (event) => {
  const link = event.target.closest("[data-page]");
  if (!link) return;
  event.preventDefault();
  state.detailMatchId = null;
  state.detailRequest += 1;
  state.teamDetail = null;
  const page = link.dataset.page;
  history.replaceState(null, "", `#${page}`);
  selectPage(page);
});

function selectStartPremierLeague(event) {
  if (event) event.preventDefault();
  state.detailMatchId = null;
  state.detailRequest += 1;
  state.teamDetail = null;
  state.selectedLeague = "eng.1";
  state.filter = "upcoming";
  history.replaceState(null, "", "#fixtures");
  selectPage("fixtures");
  renderLeagueFilters();
  renderPage();
}

document.querySelector(".brand").addEventListener("click", selectStartPremierLeague);
const startNavLink = document.querySelector("#start-nav-link");
if (startNavLink) {
  startNavLink.addEventListener("click", selectStartPremierLeague);
}

document.querySelector("#competitions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-league]");
  if (!button) return;
  state.detailMatchId = null;
  state.teamDetail = null;
  state.standingsSeason = "current";
  state.liveTableLeagueId = null;
  state.selectedLeague = button.dataset.league;
  document.querySelectorAll(".league-filter").forEach((filter) => {
    filter.classList.toggle("selected", filter.dataset.league === state.selectedLeague);
  });
  renderPage();
  if (state.page === "stats") loadLeagueStats();
  if (state.page === "standings") loadStandings();
  if (state.page === "history" && HISTORY_LEAGUE_OPTIONS.some((o) => o.id === state.selectedLeague)) {
    state.activeHistorySeason = null;
    loadLeagueHistory(state.selectedLeague);
  }
});

if (elements.historyContent) {
  elements.historyContent.addEventListener("click", (event) => {
    const leagueBtn = event.target.closest("[data-history-league]");
    if (leagueBtn) {
      state.activeHistorySeason = null;
      state.historyDecade = "all";
      state.historyQuery = "";
      loadLeagueHistory(leagueBtn.dataset.historyLeague);
      return;
    }
    const decadeBtn = event.target.closest("[data-history-decade]");
    if (decadeBtn) {
      state.historyDecade = decadeBtn.dataset.historyDecade || "all";
      renderLeagueHistory();
      return;
    }
    if (event.target.closest("[data-history-back]")) {
      state.activeHistorySeason = null;
      renderLeagueHistory();
      return;
    }
    const stepBtn = event.target.closest("[data-history-step]");
    if (stepBtn) {
      const archive = state.leagueHistoryCache.get(state.historyLeague);
      const target = archive && (archive.seasons || []).find((s) => s.wikiPage === stepBtn.dataset.historyStep);
      if (target) loadSeasonDetail(state.historyLeague, target);
      return;
    }
    const playerBtn = event.target.closest("[data-history-player-name]");
    if (playerBtn) {
      openStatsPlayerDialog({
        name: playerBtn.dataset.historyPlayerName || "Player",
        athleteId: "",
        team: playerBtn.dataset.historyPlayerTeam || "",
        teamId: "",
        leagueId: playerBtn.dataset.historyLeague || state.historyLeague || "eng.1",
        headshot: ""
      });
      return;
    }
    const seasonEl = event.target.closest("[data-open-season-wiki]");
    if (seasonEl) {
      const archive = state.leagueHistoryCache.get(state.historyLeague);
      const wiki = seasonEl.dataset.openSeasonWiki;
      const lbl = seasonEl.dataset.openSeasonLabel || "";
      const row = (archive && (archive.seasons || []).find((s) => s.wikiPage === wiki && s.season === lbl)) || { wikiPage: wiki, season: lbl };
      loadSeasonDetail(state.historyLeague, row);
    }
  });

  elements.historyContent.addEventListener("input", (event) => {
    const searchEl = event.target.closest("[data-history-search]");
    if (!searchEl) return;
    state.historyQuery = searchEl.value;
    const pos = searchEl.selectionStart;
    renderLeagueHistory();
    const next = elements.historyContent.querySelector("[data-history-search]");
    if (next) {
      next.focus();
      try { next.setSelectionRange(pos, pos); } catch {}
    }
  });
}

elements.dateStrip.addEventListener("click", (event) => {
  const button = event.target.closest("[data-date]");
  if (!button) return;
  state.selectedDate = button.dataset.date;
  renderDateStrip();
  loadData();
});

elements.datePicker.addEventListener("change", () => {
  if (!elements.datePicker.value) return;
  state.selectedDate = elements.datePicker.value.replace(/-/g, "");
  renderDateStrip();
  loadData();
});

document.querySelector(".filter-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  state.filter = button.dataset.filter;
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  renderMatches();
});

elements.matchList.addEventListener("click", (event) => {
  const lineupButton = event.target.closest("[data-match-lineup]");
  if (lineupButton) {
    state.lineupsMatchId = lineupButton.dataset.matchLineup;
    state.lineupsError = "";
    state.detailMatchId = null;
    history.replaceState(null, "", "#lineups");
    selectPage("lineups");
    loadLineupSummary(state.lineupsMatchId);
    return;
  }
  const watchButton = event.target.closest("[data-match-watch]");
  if (watchButton) {
    loadMatchDetails(watchButton.dataset.matchWatch, false, "watch");
    return;
  }
  const detailButton = event.target.closest("[data-match-detail]");
  if (detailButton) {
    loadMatchDetails(detailButton.dataset.matchDetail);
    return;
  }
  const revealTarget = event.target.closest("[data-reveal-score]");
  if (revealTarget) {
    state.revealedMatchIds.add(revealTarget.dataset.revealScore);
    renderMatches();
    return;
  }
  const calBtn = event.target.closest("[data-cal-id]");
  if (calBtn) {
    const match = state.matches.find((m) => m.id === calBtn.dataset.calId);
    if (match) openCalendarModal(match);
    return;
  }
  const favoriteButton = event.target.closest("[data-favorite]");
  if (!favoriteButton) return;
  const id = favoriteButton.dataset.favorite;
  if (state.favoriteIds.has(id)) state.favoriteIds.delete(id);
  else state.favoriteIds.add(id);
  saveFavorites();
  renderMatches();
});

document.querySelector("#detail-back").addEventListener("click", () => {
  state.detailMatchId = null;
  state.detailRequest += 1;
  if (state.teamDetail) {
    const hashTab = state.teamTab === "overview" ? "" : `/${state.teamTab}`;
    history.replaceState(null, "", `#team/${encodeURIComponent(state.teamDetail.leagueId)}/${encodeURIComponent(state.teamDetail.teamId)}${hashTab}`);
  } else {
    history.replaceState(null, "", `#${state.page}`);
  }
  renderPage();
});

if (elements.teamDetailBack) {
  elements.teamDetailBack.addEventListener("click", () => {
    const ret = (state.teamDetail && state.teamDetail.returnPage) || state.page || "standings";
    state.teamDetail = null;
    history.replaceState(null, "", `#${ret}`);
    renderPage();
  });
}

function handleOpenTeamClick(event) {
  const btn = event.target.closest("[data-open-team]");
  if (!btn || !btn.dataset.openTeam) return;
  openTeamHub({
    teamId: btn.dataset.openTeam,
    teamName: btn.dataset.teamName || "Club",
    leagueId: btn.dataset.leagueId || state.selectedLeague || "eng.1",
    tab: "overview"
  });
}

if (elements.standingsContent) {
  elements.standingsContent.addEventListener("click", (event) => {
    if (event.target.closest("[data-standings-current]")) {
      state.standingsSeason = "current";
      renderStandings();
      return;
    }
    const playerBtn = event.target.closest("[data-history-player-name]");
    if (playerBtn) {
      openStatsPlayerDialog({
        name: playerBtn.dataset.historyPlayerName || "Player",
        athleteId: "",
        team: playerBtn.dataset.historyPlayerTeam || "",
        teamId: "",
        leagueId: playerBtn.dataset.historyLeague || "eng.1",
        headshot: ""
      });
      return;
    }
    handleOpenTeamClick(event);
  });
}
if (elements.standingsSeasonSelect) {
  elements.standingsSeasonSelect.addEventListener("change", () => {
    const selected = selectedCompetitions();
    const singleLeague = state.selectedLeague !== "all" && selected.length === 1 ? selected[0] : null;
    const historyKey = singleLeague ? getStandingsHistoryKey(singleLeague) : "";
    selectStandingsSeason(historyKey, elements.standingsSeasonSelect.value);
  });
}
if (elements.standingsSeasonPrev) {
  elements.standingsSeasonPrev.addEventListener("click", () => {
    const sel = elements.standingsSeasonSelect;
    if (!sel || sel.selectedIndex < 0 || sel.selectedIndex >= sel.options.length - 1) return;
    sel.selectedIndex += 1;
    const selected = selectedCompetitions();
    const singleLeague = state.selectedLeague !== "all" && selected.length === 1 ? selected[0] : null;
    const historyKey = singleLeague ? getStandingsHistoryKey(singleLeague) : "";
    selectStandingsSeason(historyKey, sel.value);
  });
}
if (elements.standingsSeasonNext) {
  elements.standingsSeasonNext.addEventListener("click", () => {
    const sel = elements.standingsSeasonSelect;
    if (!sel || sel.selectedIndex <= 0) return;
    sel.selectedIndex -= 1;
    const selected = selectedCompetitions();
    const singleLeague = state.selectedLeague !== "all" && selected.length === 1 ? selected[0] : null;
    const historyKey = singleLeague ? getStandingsHistoryKey(singleLeague) : "";
    selectStandingsSeason(historyKey, sel.value);
  });
}
if (elements.liveStandingsBody) {
  elements.liveStandingsBody.addEventListener("click", handleOpenTeamClick);
}

function ensureTeamMatchInState(matchId) {
  let existing = state.matches.find((m) => m.id === matchId);
  if (existing) return existing;
  if (!state.teamDetail) return null;
  const entry = getTeamCacheEntry(state.teamDetail.apiSlug, state.teamDetail.teamId);
  const ev = getMergedTeamEvents(entry, state.teamDetail.teamId).find((e) => e.id === matchId);
  if (!ev) return null;
  const normalized = {
    id: ev.id,
    league: ev.league,
    home: ev.home,
    away: ev.away,
    homeScore: ev.homeScore,
    awayScore: ev.awayScore,
    date: ev.date,
    state: ev.state,
    status: ev.status,
    note: "",
    broadcasts: []
  };
  state.matches.push(normalized);
  return normalized;
}

if (elements.teamDetailContent) {
  elements.teamDetailContent.addEventListener("click", (event) => {
    const aiChatFocusBtn = event.target.closest("[data-ai-chat-focus]");
    if (aiChatFocusBtn) {
      const key = aiChatFocusBtn.dataset.aiChatFocus || "";
      const escapedKey = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(key) : key.replace(/["\\]/g, "\\$&");
      const panel = elements.teamDetailContent.querySelector(`[data-ai-chat-panel="${escapedKey}"]`);
      if (panel) {
        panel.scrollIntoView({ behavior: "smooth", block: "center" });
        const input = panel.querySelector(".ai-chat-input");
        if (input) setTimeout(() => input.focus(), 180);
      }
      return;
    }
    const aiChatPromptBtn = event.target.closest("[data-ai-chat-prompt]");
    if (aiChatPromptBtn) {
      sendClubAiChatMessage(aiChatPromptBtn.dataset.aiChatKey, aiChatPromptBtn.dataset.aiChatPrompt);
      return;
    }
    const aiChatClearBtn = event.target.closest("[data-ai-chat-clear]");
    if (aiChatClearBtn) {
      const key = aiChatClearBtn.dataset.aiChatClear;
      const session = state.aiChatByClub.get(key);
      if (session) {
        session.messages = [];
        session.followUps = [...DEFAULT_CLUB_CHAT_PROMPTS];
        session.loading = false;
        updateClubAiChatDom(key);
      }
      return;
    }
    const aiToggleBtn = event.target.closest("[data-ai-toggle-compact]");
    if (aiToggleBtn) {
      const card = aiToggleBtn.closest(".ai-briefing-card");
      if (card) {
        const isCompact = card.classList.toggle("ai-briefing-card--compact");
        aiToggleBtn.textContent = isCompact ? "▼ Full Report" : "▲ Compact";
        aiToggleBtn.setAttribute("aria-expanded", String(!isCompact));
      }
      return;
    }
    const aiRefreshBtn = event.target.closest("[data-ai-refresh-club]");
    if (aiRefreshBtn && state.teamDetail) {
      const entry = getTeamCacheEntry(state.teamDetail.apiSlug, state.teamDetail.teamId);
      const athletes = ((entry.roster && Array.isArray(entry.roster.athletes)) ? entry.roster.athletes : []).map(parseAthleteSeasonStats);
      const clubAiKey = aiRefreshBtn.dataset.aiRefreshClub;
      const clubPayload = buildClubAiPayload(state.teamDetail, entry, athletes);
      loadClubAiBriefing(state.teamDetail, clubAiKey, clubPayload, true);
      return;
    }
    const openTeam = event.target.closest("[data-open-team]");
    if (openTeam && openTeam.dataset.openTeam) {
      openTeamHub({
        teamId: openTeam.dataset.openTeam,
        teamName: openTeam.dataset.teamName || "Club",
        leagueId: openTeam.dataset.leagueId || (state.teamDetail && state.teamDetail.leagueId) || "eng.1",
        tab: "overview"
      });
      return;
    }
    const tabBtn = event.target.closest("[data-team-tab]");
    if (tabBtn && state.teamDetail) {
      state.teamTab = tabBtn.dataset.teamTab;
      const hashTab = state.teamTab === "overview" ? "" : `/${state.teamTab}`;
      history.replaceState(null, "", `#team/${encodeURIComponent(state.teamDetail.leagueId)}/${encodeURIComponent(state.teamDetail.teamId)}${hashTab}`);
      const entry = getTeamCacheEntry(state.teamDetail.apiSlug, state.teamDetail.teamId);
      renderTeamDetail();
      if ((state.teamTab === "injuries" || state.teamTab === "rumours" || state.teamTab === "transfers") && !entry.clubIntel && !entry.loadingClubIntel) {
        loadTeamClubIntel(state.teamDetail, entry);
      }
      if (state.teamTab === "transfers" && !entry.transfersBySeason.has(entry.transfersSeason) && !entry.loadingTransfers) {
        loadTeamTransfers(state.teamDetail, entry);
      } else if (state.teamTab === "history" && !entry.history && !entry.loadingHistory) {
        loadTeamHistory(state.teamDetail, entry);
      }
      return;
    }
    const rumourFilter = event.target.closest("[data-team-rumour-filter]");
    if (rumourFilter) {
      state.teamRumourFilter = rumourFilter.dataset.teamRumourFilter;
      renderTeamDetail();
      return;
    }
    const fixFilter = event.target.closest("[data-team-fixture-filter]");
    if (fixFilter) {
      state.teamFixtureFilter = fixFilter.dataset.teamFixtureFilter;
      renderTeamDetail();
      return;
    }
    const sortBtn = event.target.closest("[data-team-stats-sort]");
    if (sortBtn) {
      state.teamStatsSort = sortBtn.dataset.teamStatsSort;
      renderTeamDetail();
      return;
    }
    const transBtn = event.target.closest("[data-transfer-season]");
    if (transBtn && state.teamDetail) {
      const year = Number(transBtn.dataset.transferSeason);
      const entry = getTeamCacheEntry(state.teamDetail.apiSlug, state.teamDetail.teamId);
      loadTeamTransfers(state.teamDetail, entry, year);
      return;
    }
    const rosterPlayerBtn = event.target.closest("[data-roster-player]");
    if (rosterPlayerBtn && state.teamDetail) {
      const entry = getTeamCacheEntry(state.teamDetail.apiSlug, state.teamDetail.teamId);
      openRosterPlayerDialog(rosterPlayerBtn.dataset.rosterPlayer, entry, state.teamDetail);
      return;
    }
    const calBtn = event.target.closest("[data-team-cal-id]");
    if (calBtn) {
      const match = ensureTeamMatchInState(calBtn.dataset.teamCalId);
      if (match) openCalendarModal(match);
      return;
    }
    const matchBtn = event.target.closest("[data-team-match-detail]");
    if (matchBtn) {
      const match = ensureTeamMatchInState(matchBtn.dataset.teamMatchDetail);
      if (match) loadMatchDetails(match.id);
      return;
    }
    const lineupBtn = event.target.closest("[data-team-match-lineup]");
    if (lineupBtn) {
      const match = ensureTeamMatchInState(lineupBtn.dataset.teamMatchLineup);
      if (match) {
        loadMatchDetails(match.id);
        state.detailTab = "lineups";
        renderPage();
      }
    }
  });

  elements.teamDetailContent.addEventListener("input", (event) => {
    const searchEl = event.target.closest("[data-squad-search]");
    if (!searchEl) return;
    state.teamSquadQuery = searchEl.value;
    const pos = searchEl.selectionStart;
    renderTeamDetail();
    const nextInput = elements.teamDetailContent.querySelector("[data-squad-search]");
    if (nextInput) {
      nextInput.focus();
      try { nextInput.setSelectionRange(pos, pos); } catch {}
    }
  });

  elements.teamDetailContent.addEventListener("submit", (event) => {
    const chatForm = event.target.closest("[data-ai-chat-form]");
    if (!chatForm) return;
    event.preventDefault();
    const input = chatForm.querySelector(".ai-chat-input");
    const text = input ? input.value : "";
    if (!text.trim()) return;
    if (input) input.value = "";
    sendClubAiChatMessage(chatForm.dataset.aiChatForm, text);
  });

  elements.teamDetailContent.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowUp") return;
    const input = event.target.closest(".ai-chat-input");
    if (!input || input.value.trim()) return;
    const form = input.closest("[data-ai-chat-form]");
    if (!form) return;
    const session = state.aiChatByClub.get(form.dataset.aiChatForm);
    if (!session || !Array.isArray(session.messages)) return;
    const lastUser = [...session.messages].reverse().find((m) => m.role === "user");
    if (lastUser) {
      event.preventDefault();
      input.value = lastUser.text;
    }
  });
}

elements.detailContent.addEventListener("click", (event) => {
  const goalBtn = event.target.closest("[data-open-goal-index]");
  if (goalBtn) {
    const idx = Number(goalBtn.dataset.openGoalIndex);
    const goal = state.goalReplayCache[idx];
    if (goal) openGoalVideoDialog(goal, goalBtn.dataset.goalMode || "video");
    return;
  }
  const revealLineup = event.target.closest("[data-reveal-lineup]");
  if (revealLineup) {
    state.revealedMatchIds.add(revealLineup.dataset.revealLineup);
    renderMatchDetails();
    return;
  }
  const calBtn = event.target.closest("[data-cal-id]");
  if (calBtn) {
    const match = state.matches.find((m) => m.id === calBtn.dataset.calId);
    if (match) openCalendarModal(match);
    return;
  }
  const playerButton = event.target.closest("[data-player-id], [data-player-name]");
  if (playerButton) {
    openPlayerDetails(playerButton);
    return;
  }
  const watchOpenBtn = event.target.closest("[data-watch-open-tab]");
  if (watchOpenBtn) {
    const match = state.matches.find((item) => item.id === state.detailMatchId);
    state.detailTab = "watch";
    renderMatchDetails();
    if (match) loadMatchWatch(match);
    return;
  }
  const watchPlayBtn = event.target.closest("[data-watch-play]");
  if (watchPlayBtn) {
    state.activeWatchPlaying = true;
    renderMatchDetails();
    return;
  }
  const watchPickBtn = event.target.closest("[data-watch-pick]");
  if (watchPickBtn) {
    const match = state.matches.find((item) => item.id === state.detailMatchId);
    if (match) {
      const watchData = state.matchWatchCache.get(getMatchWatchKey(match)) || null;
      const unified = getUnifiedMatchWatchVideos(state.detailData || {}, match, watchData);
      const rail = watchPickBtn.dataset.watchRail === "watchalongs" ? unified.watchalongs : unified.highlights;
      const picked = rail[Number(watchPickBtn.dataset.watchPick)];
      if (picked) {
        state.activeWatchVideo = picked;
        state.activeWatchPlaying = true;
        renderMatchDetails();
        const theater = elements.detailContent.querySelector(".watch-theater");
        if (theater) theater.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
    return;
  }
  const tab = event.target.closest("[data-detail-tab]");
  if (!tab) return;
  state.detailTab = tab.dataset.detailTab;
  renderMatchDetails();
  if (state.detailTab === "watch") {
    const match = state.matches.find((item) => item.id === state.detailMatchId);
    if (match) loadMatchWatch(match);
  }
});

if (elements.lineupsMatchPicker) {
  elements.lineupsMatchPicker.addEventListener("click", (event) => {
    const pill = event.target.closest("[data-lineup-pick]");
    if (!pill) return;
    state.lineupsMatchId = pill.dataset.lineupPick;
    state.lineupsError = "";
    loadLineupSummary(state.lineupsMatchId);
  });
}

if (elements.lineupsPageContent) {
  elements.lineupsPageContent.addEventListener("click", (event) => {
    const revealLineup = event.target.closest("[data-reveal-lineup]");
    if (revealLineup) {
      state.revealedMatchIds.add(revealLineup.dataset.revealLineup);
      renderLineupsPage();
      return;
    }
    const playerButton = event.target.closest("[data-player-id], [data-player-name]");
    if (playerButton) {
      openPlayerDetails(playerButton);
    }
  });
}

document.querySelector(".player-dialog-close").addEventListener("click", () => {
  state.playerDialog.close();
});
state.playerDialog.addEventListener("click", (event) => {
  if (event.target === state.playerDialog) state.playerDialog.close();
});
state.playerDialogBody.addEventListener("click", (event) => {
  const valDot = event.target.closest("[data-val-idx]");
  if (valDot && state.activePlayerValueHistory) {
    const idx = Number(valDot.dataset.valIdx);
    const pt = state.activePlayerValueHistory[idx];
    const inspector = state.playerDialogBody.querySelector("#player-value-inspector");
    if (pt && inspector) {
      const isPeak = Number(inspector.dataset.peakIdx) === idx;
      inspector.innerHTML = renderValueInspectorHtml(pt, isPeak);
      state.playerDialogBody.querySelectorAll(".val-chart-dot.is-active").forEach((c) => c.classList.remove("is-active"));
      valDot.classList.add("is-active");
    }
    return;
  }
  const aiToggleBtn = event.target.closest("[data-ai-toggle-compact]");
  if (aiToggleBtn) {
    const card = aiToggleBtn.closest(".ai-briefing-card");
    if (card) {
      const isCompact = card.classList.toggle("ai-briefing-card--compact");
      aiToggleBtn.textContent = isCompact ? "▼ Full Report" : "▲ Compact";
      aiToggleBtn.setAttribute("aria-expanded", String(!isCompact));
    }
    return;
  }
  const aiRefreshPlayerBtn = event.target.closest("[data-ai-refresh-player]");
  if (aiRefreshPlayerBtn && state.aiLastPlayerPayload) {
    const key = aiRefreshPlayerBtn.dataset.aiRefreshPlayer;
    if (state.aiLastPlayerPayload.key === key) {
      loadPlayerAiSlot(state.playerProfileRequest, key, state.aiLastPlayerPayload.payload, true);
    }
    return;
  }
  const clubBtn = event.target.closest("[data-open-player-club]");
  if (!clubBtn) return;
  const teamId = clubBtn.dataset.openPlayerClub;
  const teamName = clubBtn.dataset.teamName || "Club";
  const leagueId = clubBtn.dataset.leagueId || "eng.1";
  const teamLogo = clubBtn.dataset.teamLogo || "";
  if (!teamId) return;
  state.playerDialog.close();
  openTeamHub({
    teamId,
    teamName,
    leagueId,
    teamLogos: teamLogo ? [{ href: teamLogo, rel: ["default"] }] : [],
    teamLogo
  });
});

state.playerDialogBody.addEventListener("mouseover", (event) => {
  const valDot = event.target.closest("[data-val-idx]");
  if (!valDot || !state.activePlayerValueHistory) return;
  const idx = Number(valDot.dataset.valIdx);
  const pt = state.activePlayerValueHistory[idx];
  const inspector = state.playerDialogBody.querySelector("#player-value-inspector");
  if (pt && inspector) {
    const isPeak = Number(inspector.dataset.peakIdx) === idx;
    inspector.innerHTML = renderValueInspectorHtml(pt, isPeak);
    state.playerDialogBody.querySelectorAll(".val-chart-dot.is-active").forEach((c) => c.classList.remove("is-active"));
    valDot.classList.add("is-active");
  }
});

async function openStatsPlayerDialog({ name, athleteId, team, teamId, leagueId, headshot }) {
  const bestHeadshot = getCachedRealFace(name, team) || headshot || "";
  if (athleteId) {
    openGlobalPlayerDialog({
      kind: "player",
      id: athleteId,
      name,
      teamId,
      teamName: team,
      leagueSlug: leagueId,
      headshot: bestHeadshot
    });
    return;
  }

  const reqId = ++state.playerProfileRequest;
  const cachedVal = state.playerCareerValueCache.get(realFaceKey(name, team)) || null;
  const fallbackAiKey = `player:stats:${normalizeIntelName(name)}:${normalizeIntelName(team)}`;
  state.playerDialogBody.innerHTML = `
    <div class="player-dialog-hero player-dialog-hero--compact">
      ${renderPlayerFaceAvatar({ name, id: name, team, headshot: bestHeadshot, teamColor: "#22c55e", sizeClass: "stats-face-wrap--lg", extraClass: "player-dialog-face-img" })}
      <div class="player-dialog-hero-copy">
        <p class="player-detail-kicker">${escapeHtml(formatLeagueLabel(leagueId, "League Leader"))}</p>
        <h2 id="player-dialog-title">${escapeHtml(name)}</h2>
        ${team ? `<p class="player-detail-team">${escapeHtml(team)}</p>` : ""}
      </div>
    </div>
    <div class="player-value-slot" id="player-value-slot">${renderPlayerTransferValueCard(cachedVal, !cachedVal)}</div>
    <div class="ai-player-slot" id="ai-player-slot">${renderAiBriefingCard({ title: "AI Player Scout", briefing: state.aiCache.get(fallbackAiKey) || null, loading: !state.aiCache.get(fallbackAiKey), refreshAttr: `data-ai-refresh-player="${escapeHtml(fallbackAiKey)}"` })}</div>
    <h3 class="player-splits-title">Season &amp; competition stats</h3>
    <p class="detail-empty" id="stats-player-lookup-note">Looking up full season &amp; competition profile…</p>
  `;
  if (!state.playerDialog.open) state.playerDialog.showModal();

  // Start Transfermarkt career value lookup immediately in parallel
  loadPlayerTransferValueSlot(reqId, name, team);

  // Try resolving ESPN athleteId so we can load the full ESPN bio + stats table
  let resolvedId = "";
  try {
    const searchData = await fetchJson(`https://site.web.api.espn.com/apis/common/v3/search?query=${encodeURIComponent(name)}&type=player&sport=soccer&limit=8`);
    const items = (searchData && Array.isArray(searchData.items)) ? searchData.items : [];
    const targetNorm = normalizeIntelName(name);
    const teamNorm = normalizeIntelName(team);
    let bestItem = null;
    let bestScore = 0;
    for (const it of items) {
      if (!it || !it.id || it.sport !== "soccer") continue;
      const iNorm = normalizeIntelName(it.displayName || it.name || "");
      const iTeam = normalizeIntelName((it.teamRelationships && it.teamRelationships[0] && it.teamRelationships[0].core && (it.teamRelationships[0].core.displayName || it.teamRelationships[0].core.name)) || it.subtitle || "");
      let sc = 0;
      if (iNorm === targetNorm) sc += 100;
      else if (targetNorm.split(" ").pop() === iNorm.split(" ").pop()) sc += 40;
      if (teamNorm && iTeam && (iTeam.includes(teamNorm) || teamNorm.includes(iTeam))) sc += 60;
      if (sc > bestScore) {
        bestScore = sc;
        bestItem = it;
      }
    }
    if (bestItem && bestScore >= 40) resolvedId = String(bestItem.id);
  } catch {}

  if (reqId !== state.playerProfileRequest) return;

  if (resolvedId) {
    openGlobalPlayerDialog({
      kind: "player",
      id: resolvedId,
      name,
      teamId,
      teamName: team,
      leagueSlug: leagueId,
      headshot: bestHeadshot
    });
    return;
  }

  // No ESPN match: still render AI Player Scout cleanly and update note
  const note = state.playerDialogBody.querySelector("#stats-player-lookup-note");
  if (note) note.textContent = "Full ESPN competition split table isn't indexed for this player yet — see their Career Transfer Value & AI Scout above.";
  loadPlayerAiSlot(reqId, fallbackAiKey, {
    name,
    teamName: team || "Club",
    leagueName: formatLeagueLabel(leagueId, "League"),
    context: "global"
  });
}

if (elements.leagueStatsContent) {
  elements.leagueStatsContent.addEventListener("click", (event) => {
    const groupBtn = event.target.closest("[data-stats-group]");
    if (groupBtn) {
      state.leagueStatsGroup = groupBtn.dataset.statsGroup || "all";
      renderLeagueStats();
      return;
    }
    const expandBtn = event.target.closest("[data-toggle-stat-expand]");
    if (expandBtn) {
      const key = expandBtn.dataset.toggleStatExpand;
      if (state.expandedStatCards.has(key)) state.expandedStatCards.delete(key);
      else state.expandedStatCards.add(key);
      renderLeagueStats();
      return;
    }
    const btn = event.target.closest("[data-stats-player-name]");
    if (!btn) return;
    openStatsPlayerDialog({
      name: btn.dataset.statsPlayerName || "Player",
      athleteId: btn.dataset.statsPlayerId || "",
      team: btn.dataset.statsPlayerTeam || "",
      teamId: btn.dataset.statsTeamId || "",
      leagueId: btn.dataset.statsLeagueId || "eng.1",
      headshot: btn.dataset.statsHeadshot || ""
    });
  });
}

function safeHttpsUrl(value) {
  return typeof value === "string" && /^https:\/\/[a-z0-9.-]+\/.+/i.test(value) ? value : "";
}

function nameInitials(name) {
  const parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatLeagueLabel(slug, fallback = "") {
  const raw = String(slug || "").trim().toLowerCase();
  if (raw) {
    const match = state.competitions.find((c) =>
      String(c.id || "").toLowerCase() === raw
      || String(c.apiSlug || "").toLowerCase() === raw
    );
    if (match && match.name) return match.name;
    const cleaned = raw
      .replace(/^espn-/, "")
      .replace(/[._-]+/g, " ")
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
    if (cleaned && cleaned !== "All" && !/^\d+$/.test(cleaned)) {
      return cleaned;
    }
  }
  return fallback || "Soccer";
}

function getLocalSearchResults(query) {
  const q = query.trim().toLowerCase();
  if (!q) return { teams: [], players: [], leagues: [] };

  const matchedLeagues = state.competitions
    .filter((c) => c && c.id !== "all")
    .filter((c) => `${c.name || ""} ${c.country || ""} ${c.mark || ""}`.toLowerCase().includes(q))
    .slice(0, 4)
    .map((c) => ({
      kind: "league",
      id: String(c.id),
      name: c.name || "League",
      subtitle: c.country || "Competition",
      badge: resolveLeagueBadge(c)
    }));

  const seenTeamIds = new Set();
  const matchedTeams = [];
  for (const match of state.matches) {
    for (const team of [match.home, match.away]) {
      if (!team || !team.id) continue;
      const id = String(team.id);
      if (seenTeamIds.has(id)) continue;
      const teamName = team.displayName || team.name || "";
      if (!teamName.toLowerCase().includes(q)) continue;
      seenTeamIds.add(id);
      matchedTeams.push({
        kind: "team",
        id,
        name: teamName,
        leagueSlug: String((match.league && (match.league.apiSlug || match.league.id)) || "eng.1").toLowerCase(),
        subtitle: (match.league && match.league.name) || "Club",
        logos: Array.isArray(team.logos) ? team.logos : [],
        logo: teamLogo(team)
      });
      if (matchedTeams.length >= 4) break;
    }
    if (matchedTeams.length >= 4) break;
  }

  return { teams: matchedTeams, players: [], leagues: matchedLeagues };
}

function mapEspnSearchPayload(data) {
  const rawItems = data && Array.isArray(data.items) ? data.items : [];
  const teams = [];
  const players = [];
  const seen = new Set();

  for (const item of rawItems) {
    if (!item || item.sport !== "soccer" || !item.id) continue;
    if (item.type === "team") {
      const key = `team:${item.id}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const logos = Array.isArray(item.logos) ? item.logos : [];
      const logo = logos[0] && logos[0].href ? safeHttpsUrl(logos[0].href) : "";
      const leagueSlug = String(item.defaultLeagueSlug || item.league || "eng.1").toLowerCase();
      teams.push({
        kind: "team",
        id: String(item.id),
        name: item.displayName || item.name || "Club",
        leagueSlug,
        subtitle: formatLeagueLabel(leagueSlug, item.label || "Soccer Club"),
        logos,
        logo
      });
    } else if (item.type === "player") {
      const key = `player:${item.id}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const relTeam = Array.isArray(item.teamRelationships)
        && item.teamRelationships[0]
        && item.teamRelationships[0].core;
      const teamLogos = relTeam && Array.isArray(relTeam.logos) ? relTeam.logos : [];
      const teamLogoUrl = teamLogos[0] && teamLogos[0].href ? safeHttpsUrl(teamLogos[0].href) : "";
      const leagueSlug = String(item.defaultLeagueSlug || item.league || "eng.1").toLowerCase();
      const position = (item.position && (item.position.displayName || item.position.name)) || "";
      const jersey = item.jersey ? String(item.jersey) : "";
      const teamName = relTeam ? (relTeam.displayName || relTeam.name || "") : "";
      players.push({
        kind: "player",
        id: String(item.id),
        name: item.displayName || item.shortName || "Player",
        jersey,
        position,
        headshot: safeHttpsUrl(item.headshot && item.headshot.href),
        teamId: relTeam && relTeam.id ? String(relTeam.id) : "",
        teamName,
        teamLogos,
        teamLogo: teamLogoUrl,
        leagueSlug,
        subtitle: [teamName, position, jersey ? `#${jersey}` : ""].filter(Boolean).join(" · ")
          || item.label
          || "Soccer Player"
      });
    }
  }

  return { teams, players };
}

async function fetchGlobalSearchResults(query) {
  const key = query.trim().toLowerCase();
  if (state.globalSearchCache.has(key)) return state.globalSearchCache.get(key);
  const url = `https://site.web.api.espn.com/apis/common/v3/search?query=${encodeURIComponent(query.trim())}&limit=16&mode=prefix&lang=en&region=us&type=player,team`;
  const data = await fetchJson(url);
  const mapped = mapEspnSearchPayload(data);
  state.globalSearchCache.set(key, mapped);
  if (state.globalSearchCache.size > 60) {
    state.globalSearchCache.delete(state.globalSearchCache.keys().next().value);
  }
  return mapped;
}

function mergeGlobalSearchResults(local, remote) {
  const teams = [];
  const seenTeams = new Set();
  for (const t of [...(remote.teams || []), ...(local.teams || [])]) {
    if (!t || !t.id || seenTeams.has(t.id)) continue;
    seenTeams.add(t.id);
    teams.push(t);
    if (teams.length >= 6) break;
  }

  const players = (remote.players || []).slice(0, 6);
  const matchedLeagues = (local.leagues || []).slice(0, 4);
  return { teams, players, leagues: matchedLeagues };
}

function closeGlobalSearch() {
  if (!elements.globalSearchResults || !elements.globalSearchInput) return;
  elements.globalSearchResults.hidden = true;
  elements.globalSearchInput.setAttribute("aria-expanded", "false");
  state.globalSearchActiveIndex = -1;
}

function updateGlobalSearchActive() {
  if (!elements.globalSearchResults) return;
  const rows = elements.globalSearchResults.querySelectorAll(".global-search-item");
  rows.forEach((row, idx) => {
    const isActive = idx === state.globalSearchActiveIndex;
    row.classList.toggle("active", isActive);
    row.setAttribute("aria-selected", String(isActive));
    if (isActive) row.scrollIntoView({ block: "nearest" });
  });
}

function renderSearchResultRow(item, flatIndex) {
  let avatarHtml = "";
  let tagText = "";
  if (item.kind === "team") {
    const imgSrc = safeHttpsUrl(item.logo);
    avatarHtml = `<span class="global-search-avatar global-search-avatar--club" aria-hidden="true">
      ${imgSrc ? `<img class="global-search-avatar-img" src="${escapeHtml(imgSrc)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ""}
      <span class="global-search-avatar-fallback"${imgSrc ? " hidden" : ""}>${escapeHtml(nameInitials(item.name))}</span>
    </span>`;
    tagText = "Club ↗";
  } else if (item.kind === "player") {
    const imgSrc = safeHttpsUrl(item.headshot);
    avatarHtml = `<span class="global-search-avatar global-search-avatar--player" aria-hidden="true">
      ${imgSrc ? `<img class="global-search-avatar-img" src="${escapeHtml(imgSrc)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ""}
      <span class="global-search-avatar-fallback"${imgSrc ? " hidden" : ""}>${escapeHtml(nameInitials(item.name))}</span>
    </span>`;
    tagText = "Player ↗";
  } else {
    avatarHtml = `<span class="global-search-avatar global-search-avatar--league" aria-hidden="true">
      <img class="global-search-avatar-img" src="${escapeHtml(item.badge)}" alt="" loading="lazy">
      <span class="global-search-avatar-fallback" hidden>${escapeHtml(nameInitials(item.name))}</span>
    </span>`;
    tagText = "League";
  }

  return `<button class="global-search-item" type="button" role="option" aria-selected="false" data-search-index="${flatIndex}">
    ${avatarHtml}
    <span class="global-search-copy">
      <strong>${escapeHtml(item.name)}</strong>
      <small>${escapeHtml(item.subtitle)}</small>
    </span>
    <span class="global-search-tag global-search-tag--${escapeHtml(item.kind)}">${tagText}</span>
  </button>`;
}

function renderGlobalSearchDropdown({ query, teams = [], players = [], leagues: matchedLeagues = [], loading = false, error = "" }) {
  if (!elements.globalSearchResults || !elements.globalSearchInput) return;
  const flat = [];
  const sections = [];

  if (teams.length) {
    sections.push(`<div class="global-search-group">
      <p class="global-search-group-title">Teams &amp; Clubs</p>
      ${teams.map((item) => renderSearchResultRow(item, flat.push(item) - 1)).join("")}
    </div>`);
  }
  if (players.length) {
    sections.push(`<div class="global-search-group">
      <p class="global-search-group-title">Players</p>
      ${players.map((item) => renderSearchResultRow(item, flat.push(item) - 1)).join("")}
    </div>`);
  }
  if (matchedLeagues.length) {
    sections.push(`<div class="global-search-group">
      <p class="global-search-group-title">Leagues &amp; Competitions</p>
      ${matchedLeagues.map((item) => renderSearchResultRow(item, flat.push(item) - 1)).join("")}
    </div>`);
  }

  state.globalSearchItems = flat;
  state.globalSearchActiveIndex = -1;

  if (!sections.length) {
    if (loading) {
      elements.globalSearchResults.innerHTML = `<div class="global-search-status">Searching teams &amp; players worldwide…</div>`;
    } else if (error) {
      elements.globalSearchResults.innerHTML = `<div class="global-search-status">${escapeHtml(error)}</div>`;
    } else {
      elements.globalSearchResults.innerHTML = `<div class="global-search-status">No teams or players found for “${escapeHtml(query)}”.</div>`;
    }
  } else {
    const footer = loading
      ? `<div class="global-search-status global-search-status--inline">Searching worldwide…</div>`
      : error
        ? `<div class="global-search-status global-search-status--inline">${escapeHtml(error)}</div>`
        : "";
    elements.globalSearchResults.innerHTML = sections.join("") + footer;
  }

  elements.globalSearchResults.hidden = false;
  elements.globalSearchInput.setAttribute("aria-expanded", "true");
}

function selectGlobalSearchItem(item) {
  if (!item) return;
  closeGlobalSearch();
  if (elements.globalSearchInput) elements.globalSearchInput.blur();

  if (item.kind === "team") {
    openTeamHub({
      teamId: item.id,
      teamName: item.name,
      leagueId: item.leagueSlug || "eng.1",
      teamLogos: item.logos || [],
      teamLogo: item.logo || ""
    });
    return;
  }
  if (item.kind === "league") {
    state.detailMatchId = null;
    state.teamDetail = null;
    state.selectedLeague = item.id;
    document.querySelectorAll(".league-filter").forEach((filter) => {
      filter.classList.toggle("selected", filter.dataset.league === state.selectedLeague);
    });
    renderPage();
    if (state.page === "stats") loadLeagueStats();
    else if (state.page === "standings") loadStandings();
    return;
  }
  if (item.kind === "player") {
    openGlobalPlayerDialog(item);
  }
}

function renderGlobalPlayerProfileHtml(item, bioData, overviewData, loading, error) {
  const athlete = (bioData && bioData.athlete) || {};
  const displayName = athlete.displayName || item.name || "Player";
  const headshotUrl = getCachedRealFace(displayName, teamName) || safeHttpsUrl((athlete.headshot && athlete.headshot.href) || item.headshot);
  const teamObj = athlete.team || {};
  const teamId = String(teamObj.id || item.teamId || "");
  const teamName = teamObj.displayName || teamObj.name || item.teamName || "";
  const teamLogoUrl = safeHttpsUrl(
    (Array.isArray(teamObj.logos) && teamObj.logos[0] && teamObj.logos[0].href)
    || item.teamLogo
  );
  const leagueSlug = String(item.leagueSlug || (teamObj.defaultLeague && teamObj.defaultLeague.slug) || "eng.1").toLowerCase();
  const position = (athlete.position && (athlete.position.displayName || athlete.position.name)) || item.position || "";
  const jersey = athlete.jersey || item.jersey || "";
  const nationality = athlete.citizenship || (athlete.birthPlace && athlete.birthPlace.country) || "";
  const age = athlete.age != null ? `${athlete.age} yrs` : "";
  const height = athlete.displayHeight || "";
  const weight = athlete.displayWeight || "";

  const metaPills = [
    teamName ? { name: "Club", value: teamName } : null,
    position ? { name: "Position", value: position } : null,
    jersey ? { name: "Shirt #", value: `#${jersey}` } : null,
    nationality ? { name: "Nationality", value: nationality } : null,
    age ? { name: "Age", value: age } : null,
    height ? { name: "Height", value: height } : null,
    weight ? { name: "Weight", value: weight } : null
  ].filter(Boolean);

  const clubButtonHtml = teamId
    ? `<button class="tool-btn player-club-cta" type="button" data-open-player-club="${escapeHtml(teamId)}" data-team-name="${escapeHtml(teamName || "Club")}" data-league-id="${escapeHtml(leagueSlug)}" data-team-logo="${escapeHtml(teamLogoUrl)}">Open ${escapeHtml(teamName || "Club")} Hub →</button>`
    : "";

  const statsObj = overviewData && overviewData.statistics;
  let statsHtml = "";
  if (loading) {
    statsHtml = `<p class="detail-empty">Loading career &amp; season stats…</p>`;
  } else if (error) {
    statsHtml = `<p class="detail-empty">${escapeHtml(error)}</p>`;
  } else if (statsObj && Array.isArray(statsObj.splits) && statsObj.splits.length && Array.isArray(statsObj.labels)) {
    const labels = statsObj.labels;
    const preferredOrder = ["STRT", "APP", "GP", "G", "A", "SHOT", "SOG", "YC", "RC", "SV", "GA", "CS"];
    const colIndices = [];
    for (const code of preferredOrder) {
      const idx = labels.indexOf(code);
      if (idx !== -1 && !colIndices.includes(idx)) colIndices.push(idx);
    }
    if (!colIndices.length) {
      for (let i = 0; i < Math.min(labels.length, 6); i += 1) colIndices.push(i);
    }
    const chosenIndices = colIndices.slice(0, 7);
    const displayNames = Array.isArray(statsObj.displayNames) ? statsObj.displayNames : labels;

    statsHtml = `<div class="player-splits-wrap">
      <table class="player-splits-table">
        <thead>
          <tr>
            <th>Competition</th>
            ${chosenIndices.map((idx) => `<th title="${escapeHtml(displayNames[idx] || labels[idx])}">${escapeHtml(labels[idx])}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${statsObj.splits.map((split) => `
            <tr>
              <td>${escapeHtml(split.displayName || "Season")}</td>
              ${chosenIndices.map((idx) => `<td>${escapeHtml(Array.isArray(split.stats) && split.stats[idx] != null ? split.stats[idx] : "—")}</td>`).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>`;
  } else {
    statsHtml = `<p class="detail-empty">Season stats are not available for this player right now.</p>`;
  }

  const gFaceKey = realFaceKey(displayName, teamName);
  const gIllus = buildIllustratedFaceDataUrl(displayName, item.id || displayName, "#22c55e");
  return `
    <div class="player-dialog-hero">
      <span class="player-dialog-headshot" aria-hidden="true">
        <img class="player-dialog-headshot-img" src="${escapeHtml(headshotUrl || gIllus)}" data-illus-fallback="${escapeHtml(gIllus)}" data-face-key="${escapeHtml(gFaceKey)}" alt="${escapeHtml(displayName)}" referrerpolicy="no-referrer">
        <span class="player-dialog-headshot-fallback" hidden>${escapeHtml(nameInitials(displayName))}</span>
      </span>
      <div class="player-dialog-hero-copy">
        <p class="player-detail-kicker">${escapeHtml(teamName || formatLeagueLabel(leagueSlug, "Worldwide Football"))}</p>
        <h2 id="player-dialog-title">${escapeHtml(displayName)}</h2>
        ${(position || jersey) ? `<p class="player-dialog-sub">${escapeHtml([position, jersey ? `#${jersey}` : ""].filter(Boolean).join(" · "))}</p>` : ""}
      </div>
    </div>
    ${clubButtonHtml}
    ${metaPills.length ? `<div class="player-bio-grid">
      ${metaPills.map((m) => `<div class="player-bio-pill"><span>${escapeHtml(m.name)}</span><strong>${escapeHtml(m.value)}</strong></div>`).join("")}
    </div>` : ""}
    <div class="player-value-slot" id="player-value-slot">${renderPlayerTransferValueCard(state.playerCareerValueCache.get(gFaceKey) || null, !state.playerCareerValueCache.get(gFaceKey))}</div>
    <div class="ai-player-slot" id="ai-player-slot">${renderAiBriefingCard({
      title: "AI Player Scout",
      briefing: state.aiCache.get(`player:global:${item.id}`) || null,
      loading: loading || !state.aiCache.get(`player:global:${item.id}`),
      refreshAttr: `data-ai-refresh-player="${escapeHtml(`player:global:${item.id}`)}"`
    })}</div>
    <h3 class="player-splits-title">Season &amp; competition stats</h3>
    ${statsHtml}
  `;
}

async function openGlobalPlayerDialog(item) {
  if (!item || !item.id || !state.playerDialog || !state.playerDialogBody) return;
  const reqId = ++state.playerProfileRequest;
  const aiCacheKey = `player:global:${item.id}`;
  const cached = state.playerProfileCache.get(item.id);
  if (cached) {
    state.playerDialogBody.innerHTML = renderGlobalPlayerProfileHtml(item, cached.bio, cached.overview, false, "");
    if (!state.playerDialog.open) state.playerDialog.showModal();
    const cachedAth = (cached.bio && cached.bio.athlete) || {};
    const cachedName = cachedAth.displayName || item.name || "Player";
    const cachedTeam = (cachedAth.team && (cachedAth.team.displayName || cachedAth.team.name)) || item.teamName || "";
    loadPlayerTransferValueSlot(reqId, cachedName, cachedTeam);
    const payload = buildPlayerAiPayloadFromGlobal(item, cached.bio, cached.overview);
    loadPlayerAiSlot(reqId, aiCacheKey, payload);
    return;
  }

  state.playerDialogBody.innerHTML = renderGlobalPlayerProfileHtml(item, null, null, true, "");
  if (!state.playerDialog.open) state.playerDialog.showModal();
  loadPlayerTransferValueSlot(reqId, item.name || "", item.teamName || "");

  try {
    const [bioRes, overviewRes] = await Promise.allSettled([
      fetchJson(`https://site.web.api.espn.com/apis/common/v3/sports/soccer/athletes/${encodeURIComponent(item.id)}`),
      fetchJson(`https://site.web.api.espn.com/apis/common/v3/sports/soccer/athletes/${encodeURIComponent(item.id)}/overview`)
    ]);
    if (reqId !== state.playerProfileRequest) return;
    const bio = bioRes.status === "fulfilled" ? bioRes.value : null;
    const overview = overviewRes.status === "fulfilled" ? overviewRes.value : null;
    if (bio || overview) {
      state.playerProfileCache.set(item.id, { bio, overview });
      state.playerDialogBody.innerHTML = renderGlobalPlayerProfileHtml(item, bio, overview, false, "");
      const ath = (bio && bio.athlete) || {};
      loadPlayerTransferValueSlot(reqId, ath.displayName || item.name || "", (ath.team && (ath.team.displayName || ath.team.name)) || item.teamName || "");
      const payload = buildPlayerAiPayloadFromGlobal(item, bio, overview);
      loadPlayerAiSlot(reqId, aiCacheKey, payload);
    } else {
      state.playerDialogBody.innerHTML = renderGlobalPlayerProfileHtml(item, null, null, false, "Could not load player stats right now.");
      const payload = buildPlayerAiPayloadFromGlobal(item, null, null);
      loadPlayerAiSlot(reqId, aiCacheKey, payload);
    }
  } catch {
    if (reqId !== state.playerProfileRequest) return;
    state.playerDialogBody.innerHTML = renderGlobalPlayerProfileHtml(item, null, null, false, "Could not load player stats right now.");
    const payload = buildPlayerAiPayloadFromGlobal(item, null, null);
    loadPlayerAiSlot(reqId, aiCacheKey, payload);
  }
}

/* -------------------------------------------------------------------------
   AI Club Situation & Player Scout Analyst
   ------------------------------------------------------------------------- */
const DEFAULT_CLUB_CHAT_PROMPTS = [
  "Why are they in this situation?",
  "Rate their season out of 10",
  "Who should they sign?",
  "Who is their manager?"
];

function getClubChatSession(clubKey, teamName) {
  let session = state.aiChatByClub.get(clubKey);
  if (!session) {
    session = {
      teamName: teamName || "this club",
      messages: [],
      followUps: [...DEFAULT_CLUB_CHAT_PROMPTS],
      loading: false
    };
    state.aiChatByClub.set(clubKey, session);
  } else if (teamName) {
    session.teamName = teamName;
  }
  return session;
}

function formatAiChatText(rawText) {
  const safe = escapeHtml(String(rawText || "").replace(/\r\n/g, "\n").trim());
  if (!safe) return "";
  const withBold = safe.replace(/\*\*([^*\n]{1,120})\*\*/g, "<strong>$1</strong>");
  return withBold
    .split(/\n{2,}/)
    .map((para) => `<p>${para.replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function renderClubAiChatMessagesHtml(session, teamName) {
  const items = Array.isArray(session && session.messages) ? session.messages : [];
  if (!items.length && !(session && session.loading)) {
    return `<p class="ai-chat-empty">Ask anything about ${escapeHtml(teamName || "this club")} — form, defense, attack, injuries, transfer rumours, or any player.</p>`;
  }
  const bubbles = items.map((msg) => {
    if (msg.role === "user") {
      return `<div class="ai-chat-bubble ai-chat-bubble--user">${formatAiChatText(msg.text)}</div>`;
    }
    const badgeLabel = msg.engine === "gemini" ? "Gemini AI"
      : msg.engine === "groq" ? "Groq AI"
        : msg.engine === "openai" ? "OpenAI"
          : "90+ AI Scout";
    return `<div class="ai-chat-bubble ai-chat-bubble--ai"><span class="ai-chat-bubble-label">${escapeHtml(badgeLabel)}</span>${formatAiChatText(msg.text)}</div>`;
  }).join("");
  const typing = session && session.loading
    ? `<div class="ai-chat-bubble ai-chat-bubble--ai ai-chat-bubble--typing" aria-label="AI Scout is thinking"><span class="ai-chat-bubble-label">90+ AI Scout</span><div class="ai-chat-typing"><span></span><span></span><span></span></div></div>`
    : "";
  return `${bubbles}${typing}`;
}

function renderClubAiChatSuggestionsHtml(clubKey, session) {
  const prompts = session && Array.isArray(session.followUps) && session.followUps.length
    ? session.followUps.slice(0, 4)
    : DEFAULT_CLUB_CHAT_PROMPTS;
  const disabled = session && session.loading ? " disabled" : "";
  return prompts.map((p) => `<button type="button" class="ai-chat-chip" data-ai-chat-key="${escapeHtml(clubKey)}" data-ai-chat-prompt="${escapeHtml(p)}"${disabled}>${escapeHtml(p)}</button>`).join("");
}

function renderClubAiChatHtml(clubKey, teamName, session) {
  const hasMessages = Boolean(session && session.messages && session.messages.length);
  const disabled = session && session.loading ? " disabled" : "";
  return `
    <div class="ai-chat-panel" data-ai-chat-panel="${escapeHtml(clubKey)}">
      <div class="ai-chat-header">
        <div class="ai-chat-title">
          <span class="ai-chat-status-dot" aria-hidden="true"></span>
          <span>Ask 90+ AI Scout about ${escapeHtml(teamName || "this club")}</span>
        </div>
        <button type="button" class="ai-chat-clear-btn" data-ai-chat-clear="${escapeHtml(clubKey)}"${hasMessages ? "" : " hidden"}>Clear</button>
      </div>
      <div class="ai-chat-messages" role="log" aria-live="polite">
        ${renderClubAiChatMessagesHtml(session, teamName)}
      </div>
      <div class="ai-chat-suggestions">
        ${renderClubAiChatSuggestionsHtml(clubKey, session)}
      </div>
      <form class="ai-chat-form" data-ai-chat-form="${escapeHtml(clubKey)}">
        <input class="ai-chat-input" type="text" maxlength="300" placeholder="Ask anything about ${escapeHtml(teamName || "this club")} — rivals, tactics, players, manager, transfers…" autocomplete="off" aria-label="Ask AI Scout about ${escapeHtml(teamName || "this club")}"${disabled}>
        <button class="ai-chat-send" type="submit"${disabled}>${session && session.loading ? "…" : "Send ↗"}</button>
      </form>
    </div>
  `;
}

function updateClubAiChatDom(clubKey) {
  if (!elements.teamDetailContent) return;
  const escapedKey = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(clubKey) : clubKey.replace(/["\\]/g, "\\$&");
  const panel = elements.teamDetailContent.querySelector(`[data-ai-chat-panel="${escapedKey}"]`);
  const session = state.aiChatByClub.get(clubKey);
  if (!panel || !session) return;

  const messagesEl = panel.querySelector(".ai-chat-messages");
  if (messagesEl) {
    messagesEl.innerHTML = renderClubAiChatMessagesHtml(session, session.teamName);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }
  const suggestionsEl = panel.querySelector(".ai-chat-suggestions");
  if (suggestionsEl) {
    suggestionsEl.innerHTML = renderClubAiChatSuggestionsHtml(clubKey, session);
  }
  const clearBtn = panel.querySelector("[data-ai-chat-clear]");
  if (clearBtn) {
    clearBtn.hidden = !session.messages.length;
  }
  const inputEl = panel.querySelector(".ai-chat-input");
  const sendBtn = panel.querySelector(".ai-chat-send");
  if (inputEl) inputEl.disabled = Boolean(session.loading);
  if (sendBtn) {
    sendBtn.disabled = Boolean(session.loading);
    sendBtn.textContent = session.loading ? "…" : "Send ↗";
  }
}

async function sendClubAiChatMessage(clubKey, rawText) {
  const text = String(rawText || "").replace(/\s+/g, " ").trim().slice(0, 300);
  if (!text || !state.teamDetail) return;
  const session = getClubChatSession(clubKey, state.teamDetail.teamName);
  if (session.loading) return;

  session.messages.push({ role: "user", text });
  session.loading = true;
  updateClubAiChatDom(clubKey);

  try {
    const entry = getTeamCacheEntry(state.teamDetail.apiSlug, state.teamDetail.teamId);
    const athletes = ((entry.roster && Array.isArray(entry.roster.athletes)) ? entry.roster.athletes : []).map(parseAthleteSeasonStats);
    const clubPayload = buildClubAiPayload(state.teamDetail, entry, athletes);
    const history = session.messages.slice(-13, -1).map((m) => ({ role: m.role, text: m.text }));

    const resp = await fetch("/api/scout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clubData: clubPayload,
        history,
        message: text
      })
    });
    if (!resp.ok) throw new Error(`AI chat failed (${resp.status})`);
    const result = await resp.json();
    session.messages.push({
      role: "assistant",
      text: result.reply || "I couldn't generate an answer just now — try asking again!",
      engine: result.engine || "90+ AI Scout"
    });
    if (Array.isArray(result.followUps) && result.followUps.length) {
      session.followUps = result.followUps.slice(0, 3);
    }
  } catch {
    session.messages.push({
      role: "assistant",
      text: "Sorry, I hit a quick connection snag checking the club stats. Try sending that question again!",
      engine: "90+ AI Scout"
    });
  } finally {
    session.loading = false;
    updateClubAiChatDom(clubKey);
    if (elements.teamDetailContent) {
      const escapedKey = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(clubKey) : clubKey.replace(/["\\]/g, "\\$&");
      const inputEl = elements.teamDetailContent.querySelector(`[data-ai-chat-panel="${escapedKey}"] .ai-chat-input`);
      if (inputEl) inputEl.focus();
    }
  }
}

function renderAiBriefingCard({ title, briefing, loading, refreshAttr = "", chatHtml = "", chatFocusKey = "" }) {
  const refreshBtn = refreshAttr
    ? `<button class="ai-refresh-btn" type="button" ${refreshAttr} title="Refresh AI briefing"${loading ? " disabled" : ""}>↻ Refresh</button>`
    : "";
  const chatJumpBtn = chatFocusKey
    ? `<button class="ai-chat-jump-btn" type="button" data-ai-chat-focus="${escapeHtml(chatFocusKey)}">Chat with AI</button>`
    : "";

  if (loading && !briefing) {
    return `
      <div class="ai-briefing-card">
        <div class="ai-briefing-head">
          <span class="ai-kicker">${escapeHtml(title || "AI Analyst")}</span>
          <span class="ai-engine-pill">Analyzing…</span>
        </div>
        <div class="ai-loading-pulse" aria-label="Generating AI briefing">
          <span></span><span></span><span class="short"></span>
        </div>
        ${chatHtml}
      </div>
    `;
  }

  if (!briefing) {
    return `
      <div class="ai-briefing-card">
        <div class="ai-briefing-head">
          <span class="ai-kicker">${escapeHtml(title || "AI Analyst")}</span>
          <div class="ai-head-actions">
            ${chatJumpBtn}
            ${refreshBtn}
          </div>
        </div>
        <p class="ai-summary">AI briefing is unavailable right now.</p>
        ${chatHtml}
      </div>
    `;
  }

  const engineLabel = briefing.engine === "gemini" ? "Gemini AI"
    : briefing.engine === "openai" ? "OpenAI"
      : "90+ AI Scout";
  const highlights = Array.isArray(briefing.highlights) ? briefing.highlights : [];
  const sections = Array.isArray(briefing.sections) ? briefing.sections : [];
  const toggleBtn = sections.length
    ? `<button class="ai-toggle-btn" type="button" data-ai-toggle-compact aria-expanded="true">▲ Compact</button>`
    : "";

  return `
    <div class="ai-briefing-card">
      <div class="ai-briefing-head">
        <span class="ai-kicker">✨ ${escapeHtml(title || "AI Analyst")}</span>
        <div class="ai-head-actions">
          <span class="ai-engine-pill">${escapeHtml(engineLabel)}</span>
          ${chatJumpBtn}
          ${toggleBtn}
          ${refreshBtn}
        </div>
      </div>
      <div class="ai-situation-row">
        <span class="ai-situation-pill">${escapeHtml(briefing.badge || "⚽ Insight")}</span>
        <strong class="ai-headline">${escapeHtml(briefing.headline || "")}</strong>
      </div>
      <p class="ai-summary">${escapeHtml(briefing.summary || "")}</p>
      ${sections.length ? `<div class="ai-deep-sections">
        ${sections.map((sec) => `
          <div class="ai-deep-section">
            <h4>${escapeHtml(sec.heading || "")}</h4>
            <p>${escapeHtml(sec.body || "")}</p>
          </div>
        `).join("")}
      </div>` : ""}
      ${highlights.length ? `<ul class="ai-highlights">
        ${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>` : ""}
      ${briefing.outlook ? `<div class="ai-outlook"><strong>Bottom line:</strong> ${escapeHtml(briefing.outlook)}</div>` : ""}
      ${chatHtml}
    </div>
  `;
}

function buildClubAiPayload(detail, entry, athletes) {
  const allEvents = getMergedTeamEvents(entry, detail.teamId);
  const completed = allEvents.filter((e) => e.state === "post").sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0));
  const upcoming = allEvents.filter((e) => e.state === "pre" || e.state === "in");
  const lastEight = completed.slice(0, 8).reverse().map((ev) => ({
    result: ev.result || "",
    teamScore: Number(ev.teamScore) || 0,
    oppScore: Number(ev.oppScore) || 0,
    isHome: Boolean(ev.isHome),
    league: (ev.league && ev.league.name) || "",
    opponent: (ev.opponent && (ev.opponent.displayName || ev.opponent.shortDisplayName || ev.opponent.name)) || ""
  }));
  const tallyVenue = (matches) => {
    const rec = { played: 0, wins: 0, draws: 0, losses: 0, gf: 0, ga: 0 };
    for (const m of matches) {
      rec.played += 1;
      if (m.result === "W") rec.wins += 1;
      else if (m.result === "L") rec.losses += 1;
      else rec.draws += 1;
      rec.gf += Number(m.teamScore) || 0;
      rec.ga += Number(m.oppScore) || 0;
    }
    return rec;
  };
  const homeRecord = tallyVenue(completed.filter((ev) => ev.isHome));
  const awayRecord = tallyVenue(completed.filter((ev) => !ev.isHome));
  const upcomingMatches = upcoming.slice(0, 3).map((m) => ({
    opponent: (m.opponent && (m.opponent.displayName || m.opponent.name)) || "Opponent",
    isHome: Boolean(m.isHome),
    league: (m.league && m.league.name) || detail.leagueName
  }));
  const next = upcoming[0] || null;
  const rows = state.standings.get(detail.leagueId) || [];
  const row = rows.find((r) => String(r.teamId) === String(detail.teamId)) || null;
  const sortedByRank = [...rows].sort((a, b) => (Number(a.rank) || 999) - (Number(b.rank) || 999));
  const leaderPts = sortedByRank.length ? Number(sortedByRank[0].points) : null;
  const dropRow = sortedByRank.length >= 3 ? sortedByRank[sortedByRank.length - 3] : null;
  const recordItem = entry.team && entry.team.record && entry.team.record.items && entry.team.record.items[0];
  const played = row ? Number(row.played) : teamRecordStatValue(recordItem, ["gamesPlayed"], 0);
  const wins = row ? Number(row.wins) : teamRecordStatValue(recordItem, ["wins"], 0);
  const draws = row ? Number(row.draws) : teamRecordStatValue(recordItem, ["ties"], 0);
  const losses = row ? Number(row.losses) : teamRecordStatValue(recordItem, ["losses"], 0);
  const points = row ? Number(row.points) : teamRecordStatValue(recordItem, ["points"], 0);
  const goalsFor = row && row.goalsFor != null ? Number(row.goalsFor) : teamRecordStatValue(recordItem, ["pointsFor"], null);
  const goalsAgainst = row && row.goalsAgainst != null ? Number(row.goalsAgainst) : teamRecordStatValue(recordItem, ["pointsAgainst"], null);
  const ages = athletes.map((a) => a.age).filter((a) => Number.isFinite(a));
  const avgAge = ages.length ? Number((ages.reduce((s, a) => s + a, 0) / ages.length).toFixed(1)) : null;

  const topScorer = [...athletes].sort((a, b) => b.goals - a.goals || b.assists - a.assists)[0] || null;
  const topAssister = [...athletes].sort((a, b) => b.assists - a.assists || b.goals - a.goals)[0] || null;
  const topKeeper = [...athletes].filter((a) => a.group === "Goalkeepers").sort((a, b) => b.saves - a.saves || b.appearances - a.appearances)[0] || null;
  const newsHeadlines = (entry.news || [])
    .map((n) => n && n.headline ? String(n.headline) : "")
    .filter(Boolean)
    .slice(0, 3);

  return {
    id: `${detail.apiSlug}:${detail.teamId}`,
    name: detail.teamName || "Club",
    leagueName: detail.leagueName || detail.apiSlug || "League",
    rank: row ? Number(row.rank) : null,
    totalTeams: rows.length || null,
    played,
    wins,
    draws,
    losses,
    goalsFor,
    goalsAgainst,
    goalDifference: row ? String(row.goalDifference ?? "") : "",
    points,
    ppg: played > 0 ? (points / played).toFixed(2) : "",
    pointsToFirst: leaderPts !== null && row ? Math.max(0, leaderPts - points) : null,
    pointsAboveDrop: dropRow && row ? points - Number(dropRow.points) : null,
    homeRecord,
    awayRecord,
    recentResults: lastEight,
    upcomingMatches,
    nextMatch: next ? {
      opponent: (next.opponent && (next.opponent.displayName || next.opponent.name)) || "Opponent",
      isHome: Boolean(next.isHome),
      league: (next.league && next.league.name) || detail.leagueName
    } : null,
    topScorer: topScorer && topScorer.goals > 0 ? { name: topScorer.name, goals: topScorer.goals } : null,
    topAssister: topAssister && topAssister.assists > 0 ? { name: topAssister.name, assists: topAssister.assists } : null,
    topKeeper: topKeeper && topKeeper.saves > 0 ? { name: topKeeper.name, saves: topKeeper.saves } : null,
    venue: (entry.team && entry.team.venue && entry.team.venue.fullName) || "",
    leagueTable: sortedByRank.slice(0, 24).map((r) => ({
      name: r.team || r.name || "",
      rank: Number(r.rank) || null,
      played: Number(r.played) || 0,
      points: Number(r.points) || 0,
      gd: String(r.goalDifference ?? ""),
      gf: r.goalsFor != null ? Number(r.goalsFor) : null,
      ga: r.goalsAgainst != null ? Number(r.goalsAgainst) : null
    })),
    squad: [...athletes]
      .sort((a, b) => (b.goals * 3 + b.assists * 2 + b.appearances) - (a.goals * 3 + a.assists * 2 + a.appearances))
      .slice(0, 35)
      .map((a) => ({
        name: a.name || "",
        position: a.position || a.group || "",
        group: a.group || "",
        age: Number.isFinite(a.age) ? a.age : null,
        appearances: Number(a.appearances) || 0,
        goals: Number(a.goals) || 0,
        assists: Number(a.assists) || 0,
        saves: Number(a.saves) || 0
      })),
    keyPlayers: [...athletes]
      .sort((a, b) => (b.goals * 3 + b.assists * 2 + b.appearances) - (a.goals * 3 + a.assists * 2 + a.appearances))
      .slice(0, 10)
      .map((a) => ({
        name: a.name || "",
        position: a.position || a.group || "",
        age: Number.isFinite(a.age) ? a.age : null,
        appearances: Number(a.appearances) || 0,
        goals: Number(a.goals) || 0,
        assists: Number(a.assists) || 0,
        saves: Number(a.saves) || 0
      })),
    injuries: ((entry.clubIntel && Array.isArray(entry.clubIntel.injuries)) ? entry.clubIntel.injuries : [])
      .slice(0, 8)
      .map((inj) => ({
        name: inj.name || inj.player || "",
        injury: inj.injury || inj.reason || "Injury",
        status: inj.status || "",
        returnDate: inj.returnDate || inj.expectedReturn || ""
      })),
    rumours: ((entry.clubIntel && Array.isArray(entry.clubIntel.rumours)) ? entry.clubIntel.rumours : [])
      .slice(0, 5)
      .map((r) => ({
        title: r.title || "",
        tag: r.tag || r.type || "",
        source: r.source || ""
      })),
    avgAge,
    squadSize: athletes.length || null,
    headlines: newsHeadlines,
    headline: newsHeadlines[0] || ""
  };
}

function buildPlayerAiPayloadFromGlobal(item, bioData, overviewData) {
  const athlete = (bioData && bioData.athlete) || {};
  const teamObj = athlete.team || {};
  const statsObj = overviewData && overviewData.statistics;
  const labels = (statsObj && Array.isArray(statsObj.labels)) ? statsObj.labels : [];
  const splits = (statsObj && Array.isArray(statsObj.splits)) ? statsObj.splits : [];

  const sumByLabel = (codes) => {
    for (const code of codes) {
      const idx = labels.indexOf(code);
      if (idx !== -1) {
        return splits.reduce((sum, sp) => sum + (Number(sp && Array.isArray(sp.stats) ? sp.stats[idx] : 0) || 0), 0);
      }
    }
    return 0;
  };

  const splitSummaries = splits.slice(0, 6).map((sp) => {
    const readCode = (codes) => {
      for (const code of codes) {
        const idx = labels.indexOf(code);
        if (idx !== -1 && Array.isArray(sp.stats) && sp.stats[idx] != null) return Number(sp.stats[idx]) || 0;
      }
      return 0;
    };
    return {
      name: sp.displayName || "Competition",
      goals: readCode(["G"]),
      assists: readCode(["A"]),
      apps: readCode(["STRT", "APP", "GP"])
    };
  });

  const starts = sumByLabel(["STRT"]);
  const apps = sumByLabel(["APP", "GP"]) || starts;
  return {
    id: String(item.id || ""),
    context: "global",
    name: athlete.displayName || item.name || "Player",
    teamName: teamObj.displayName || teamObj.name || item.teamName || "",
    leagueName: formatLeagueLabel(item.leagueSlug || (teamObj.defaultLeague && teamObj.defaultLeague.slug), "Worldwide Football"),
    position: (athlete.position && (athlete.position.displayName || athlete.position.name)) || item.position || "",
    age: athlete.age != null ? Number(athlete.age) : null,
    nationality: athlete.citizenship || (athlete.birthPlace && athlete.birthPlace.country) || "",
    jersey: athlete.jersey || item.jersey || "",
    appearances: apps,
    starts,
    goals: sumByLabel(["G"]),
    assists: sumByLabel(["A"]),
    shots: sumByLabel(["SHOT"]),
    sot: sumByLabel(["SOG"]),
    saves: sumByLabel(["SV"]),
    goalsConceded: sumByLabel(["GA"]),
    yellowCards: sumByLabel(["YC"]),
    redCards: sumByLabel(["RC"]),
    splits: splitSummaries
  };
}

function buildPlayerAiPayloadFromRoster(p, detail) {
  return {
    id: String(p.id || p.name || ""),
    context: "season",
    name: p.name || "Player",
    teamName: detail.teamName || "",
    leagueName: detail.leagueName || "",
    position: p.position || "",
    age: Number.isFinite(p.age) ? p.age : null,
    nationality: p.citizenship || "",
    jersey: p.jersey || "",
    appearances: Number(p.appearances) || 0,
    starts: Math.max(0, (Number(p.appearances) || 0) - (Number(p.subIns) || 0)),
    subIns: Number(p.subIns) || 0,
    goals: Number(p.goals) || 0,
    assists: Number(p.assists) || 0,
    shots: Number(p.shots) || 0,
    sot: Number(p.sot) || 0,
    saves: Number(p.saves) || 0,
    goalsConceded: Number(p.goalsConceded) || 0,
    foulsSuffered: Number(p.foulsSuffered) || 0,
    foulsCommitted: Number(p.foulsCommitted) || 0,
    yellowCards: Number(p.yellowCards) || 0,
    redCards: Number(p.redCards) || 0,
    splits: []
  };
}

function buildPlayerAiPayloadFromMatch(player, match, ratingVal) {
  const readStat = (pattern) => {
    const list = Array.isArray(player.stats) ? player.stats : [];
    const hit = list.find((s) => s && pattern.test(String(s.name || "")));
    return hit ? Number(String(hit.value).replace(/[^0-9.-]/g, "")) || 0 : 0;
  };
  return {
    id: String(player.id || player.name || ""),
    context: "match",
    name: player.name || "Player",
    teamName: player.team || "",
    leagueName: (match.league && match.league.name) || "",
    position: player.position || "",
    jersey: player.number || "",
    formation: player.formation || "",
    appearance: player.starter ? "Starter" : (player.subbedIn ? "Substitute" : "Squad player"),
    rating: Number.isFinite(ratingVal) ? Number(ratingVal.toFixed(1)) : null,
    goals: readStat(/total\s*goals|^goals$/i),
    assists: readStat(/assist/i),
    shots: readStat(/^total\s*shots$|^shots$/i),
    sot: readStat(/on\s*target|on\s*goal/i),
    saves: readStat(/save/i),
    yellowCards: readStat(/yellow/i),
    redCards: readStat(/red/i),
    matchSummary: `${match.home.displayName || match.home.name} vs ${match.away.displayName || match.away.name} (${match.league.name})`
  };
}

function buildLocalFallbackBriefing(kind, d) {
  if (kind === "club") {
    const pts = Number(d.points) || 0;
    const rank = d.rank ? `#${d.rank}` : "active";
    return {
      badge: d.rank === 1 ? "🏆 League Leaders" : "⚽ Club Deep Dive",
      headline: `Why ${d.name || "this club"} sit ${rank} in ${d.leagueName || "league action"}`,
      summary: `${d.name || "This club"} currently hold ${rank}${d.played ? ` with ${pts} points from ${d.played} matches (${d.wins || 0}W-${d.draws || 0}D-${d.losses || 0}L)` : ""}.`,
      sections: [
        {
          heading: "🔍 Why They Are In This Situation",
          body: d.played && d.goalsFor != null && d.goalsAgainst != null
            ? `${d.name || "This club"} have scored ${d.goalsFor} goals and conceded ${d.goalsAgainst}, which explains their current balance in the table.`
            : `Live league form and consistency across both penalty boxes are driving ${d.name || "this club"}'s current position.`
        },
        {
          heading: "📈 Recent Momentum",
          body: d.recentResults && d.recentResults.length
            ? `Across their last ${d.recentResults.length} matches (${d.recentResults.map((r) => r.result).join("")}), their momentum reflects how tightly they manage key moments.`
            : "Stay tuned as recent completed fixtures build a fuller picture of momentum."
        }
      ],
      highlights: [
        d.topScorer ? `Top Scorer: ${d.topScorer.name} (${d.topScorer.goals}G).` : `League: ${d.leagueName || "Live fixtures"}.`,
        d.recentResults && d.recentResults.length ? `Recent form: ${d.recentResults.map((r) => r.result).join("")}.` : "Tracking live form and stats."
      ],
      outlook: d.nextMatch ? `Next up: ${d.nextMatch.isHome ? "home vs" : "away at"} ${d.nextMatch.opponent}.` : "Stay tuned for upcoming fixtures.",
      engine: "90+ AI Scout"
    };
  }
  const ga = (Number(d.goals) || 0) + (Number(d.assists) || 0);
  return {
    badge: d.context === "match" && Number(d.rating) >= 8 ? "🌟 Standout Game" : "⚽ Player Deep Dive",
    headline: `Why ${d.name || "this player"} matters to ${d.teamName || "their club"}`,
    summary: `${d.name || "This player"} (${d.position || "player"}) has ${d.goals || 0} goals and ${d.assists || 0} assists${d.appearances ? ` in ${d.appearances} apps` : ""}.`,
    sections: [
      {
        heading: "🔍 Why Their Form Looks Like This",
        body: `Their ${ga} direct goal contribution${ga === 1 ? "" : "s"} and match involvement reflect their tactical role within ${d.teamName || "the squad"}.`
      },
      {
        heading: "🧬 Career Stage & Role",
        body: d.age ? `At ${d.age} years old, ${d.name || "this player"} continues shaping their influence across ${d.leagueName || "senior competition"}.` : `Their output continues to define their importance inside ${d.teamName || "the team"}.`
      }
    ],
    highlights: [
      `Goal Contributions: ${ga} total (${d.goals || 0}G, ${d.assists || 0}A).`,
      d.age ? `Age Profile: ${d.age} years old.` : `League: ${d.leagueName || "Active competition"}.`
    ],
    outlook: `Watch ${d.name || "them"} closely in ${d.teamName || "their club"}'s next fixture.`,
    engine: "90+ AI Scout"
  };
}

async function requestAiBriefing(cacheKey, kind, payload, force = false) {
  if (!force && state.aiCache.has(cacheKey)) return state.aiCache.get(cacheKey);
  if (location.protocol === "file:") {
    const fallback = buildLocalFallbackBriefing(kind, payload);
    state.aiCache.set(cacheKey, fallback);
    return fallback;
  }
  const resp = await fetch("/api/ai-analyst", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, data: payload, refresh: force })
  });
  if (!resp.ok) throw new Error(`AI request failed (${resp.status}).`);
  const briefing = await resp.json();
  state.aiCache.set(cacheKey, briefing);
  return briefing;
}

async function loadClubAiBriefing(detail, cacheKey, payload, force = false) {
  if (state.aiPending.has(cacheKey)) return;
  state.aiPending.add(cacheKey);
  if (force) {
    state.aiCache.delete(cacheKey);
    renderTeamDetail();
  }
  try {
    await requestAiBriefing(cacheKey, "club", payload, force);
  } catch {
    state.aiCache.set(cacheKey, buildLocalFallbackBriefing("club", payload));
  } finally {
    state.aiPending.delete(cacheKey);
    if (state.teamDetail && state.teamDetail.teamId === detail.teamId && state.teamTab === "overview") {
      renderTeamDetail();
    }
  }
}

async function loadPlayerAiSlot(slotReqId, cacheKey, payload, force = false) {
  state.aiLastPlayerPayload = { key: cacheKey, payload };
  const slot = state.playerDialogBody ? state.playerDialogBody.querySelector("#ai-player-slot") : null;
  if (!force && state.aiCache.has(cacheKey)) {
    if (slot) {
      slot.innerHTML = renderAiBriefingCard({
        title: "AI Player Scout",
        briefing: state.aiCache.get(cacheKey),
        loading: false,
        refreshAttr: `data-ai-refresh-player="${escapeHtml(cacheKey)}"`
      });
    }
    return;
  }
  if (force) {
    state.aiCache.delete(cacheKey);
    if (slot) {
      slot.innerHTML = renderAiBriefingCard({
        title: "AI Player Scout",
        loading: true,
        refreshAttr: `data-ai-refresh-player="${escapeHtml(cacheKey)}"`
      });
    }
  }
  try {
    const briefing = await requestAiBriefing(cacheKey, "player", payload, force);
    if (slotReqId !== state.playerProfileRequest) return;
    const liveSlot = state.playerDialogBody ? state.playerDialogBody.querySelector("#ai-player-slot") : null;
    if (liveSlot) {
      liveSlot.innerHTML = renderAiBriefingCard({
        title: "AI Player Scout",
        briefing,
        loading: false,
        refreshAttr: `data-ai-refresh-player="${escapeHtml(cacheKey)}"`
      });
    }
  } catch {
    if (slotReqId !== state.playerProfileRequest) return;
    const fallback = buildLocalFallbackBriefing("player", payload);
    state.aiCache.set(cacheKey, fallback);
    const liveSlot = state.playerDialogBody ? state.playerDialogBody.querySelector("#ai-player-slot") : null;
    if (liveSlot) {
      liveSlot.innerHTML = renderAiBriefingCard({
        title: "AI Player Scout",
        briefing: fallback,
        loading: false,
        refreshAttr: `data-ai-refresh-player="${escapeHtml(cacheKey)}"`
      });
    }
  }
}

function wireGlobalSearchEvents() {
  if (!elements.globalSearchInput || !elements.globalSearchResults || !elements.globalSearch) return;

  const runSearch = async (rawQuery) => {
    const query = rawQuery.trim();
    if (elements.globalSearchClear) elements.globalSearchClear.hidden = !query;
    if (!query) {
      state.globalSearchRequest += 1;
      closeGlobalSearch();
      return;
    }

    const local = getLocalSearchResults(query);
    const localCount = local.teams.length + local.leagues.length;
    const cached = state.globalSearchCache.get(query.toLowerCase());
    if (cached) {
      renderGlobalSearchDropdown({ query, ...mergeGlobalSearchResults(local, cached), loading: false });
      return;
    }

    if (query.length < 2) {
      renderGlobalSearchDropdown({ query, ...local, loading: false });
      return;
    }

    renderGlobalSearchDropdown({
      query,
      ...local,
      loading: true
    });

    const reqId = ++state.globalSearchRequest;
    try {
      const remote = await fetchGlobalSearchResults(query);
      if (reqId !== state.globalSearchRequest) return;
      renderGlobalSearchDropdown({
        query,
        ...mergeGlobalSearchResults(local, remote),
        loading: false
      });
    } catch {
      if (reqId !== state.globalSearchRequest) return;
      renderGlobalSearchDropdown({
        query,
        ...local,
        loading: false,
        error: localCount ? "Live worldwide search is temporarily unavailable — showing loaded results." : "Live search is temporarily unavailable right now."
      });
    }
  };

  elements.globalSearchInput.addEventListener("input", () => {
    const value = elements.globalSearchInput.value;
    if (elements.globalSearchClear) elements.globalSearchClear.hidden = !value.trim();
    window.clearTimeout(state.globalSearchTimer);
    if (!value.trim()) {
      state.globalSearchRequest += 1;
      closeGlobalSearch();
      return;
    }
    state.globalSearchTimer = window.setTimeout(() => runSearch(value), 220);
  });

  elements.globalSearchInput.addEventListener("focus", () => {
    if (elements.globalSearchInput.value.trim()) {
      runSearch(elements.globalSearchInput.value);
    }
  });

  elements.globalSearchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeGlobalSearch();
      elements.globalSearchInput.blur();
      return;
    }
    if (!state.globalSearchItems.length || elements.globalSearchResults.hidden) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      state.globalSearchActiveIndex = (state.globalSearchActiveIndex + 1) % state.globalSearchItems.length;
      updateGlobalSearchActive();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      state.globalSearchActiveIndex = state.globalSearchActiveIndex <= 0
        ? state.globalSearchItems.length - 1
        : state.globalSearchActiveIndex - 1;
      updateGlobalSearchActive();
    } else if (event.key === "Enter" && state.globalSearchActiveIndex >= 0) {
      event.preventDefault();
      selectGlobalSearchItem(state.globalSearchItems[state.globalSearchActiveIndex]);
    }
  });

  elements.globalSearchResults.addEventListener("click", (event) => {
    const row = event.target.closest("[data-search-index]");
    if (!row) return;
    const idx = Number(row.dataset.searchIndex);
    selectGlobalSearchItem(state.globalSearchItems[idx]);
  });

  if (elements.globalSearchClear) {
    elements.globalSearchClear.addEventListener("click", () => {
      elements.globalSearchInput.value = "";
      elements.globalSearchClear.hidden = true;
      state.globalSearchRequest += 1;
      closeGlobalSearch();
      elements.globalSearchInput.focus();
    });
  }

  document.addEventListener("click", (event) => {
    if (!elements.globalSearch.contains(event.target)) {
      closeGlobalSearch();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || (document.activeElement && document.activeElement.isContentEditable)) return;
    event.preventDefault();
    elements.globalSearchInput.focus();
  });
}

wireGlobalSearchEvents();

if (elements.calendarDialogClose) {
  elements.calendarDialogClose.addEventListener("click", () => {
    elements.calendarDialog.close();
  });
}
if (elements.calendarDialog) {
  elements.calendarDialog.addEventListener("click", (event) => {
    if (event.target === elements.calendarDialog) elements.calendarDialog.close();
  });
}

/* -------------------------------------------------------------------------
   Goal Video Player & Interactive 2D Animated Goal Replay Engine
   ------------------------------------------------------------------------- */
function stopGoalVideoPlayback() {
  if (state.goalReplayRaf) {
    cancelAnimationFrame(state.goalReplayRaf);
    state.goalReplayRaf = 0;
  }
  if (elements.goalVideoBody) {
    elements.goalVideoBody.querySelectorAll("video").forEach((v) => {
      try { v.pause(); } catch {}
    });
    elements.goalVideoBody.querySelectorAll("iframe").forEach((f) => {
      try { f.src = "about:blank"; } catch {}
    });
  }
}

function buildGoalReplayCoords(goal) {
  // Normalize ESPN soccer coordinates (fieldX ~50..100 attacking half, fieldY ~0..100 width)
  const rawX = goal.fieldX != null ? goal.fieldX : 88;
  const rawY = goal.fieldY != null ? goal.fieldY : (goal.isPenalty ? 50 : 44);
  const clampedX = Math.max(58, Math.min(97, rawX < 50 ? 100 - rawX : rawX));
  const clampedY = Math.max(12, Math.min(88, rawY));

  let netYNorm = 50;
  if (goal.goalY != null) {
    netYNorm = Math.max(20, Math.min(80, goal.goalY));
  } else if (goal.targetY != null) {
    netYNorm = Math.max(20, Math.min(80, goal.targetY));
  } else {
    netYNorm = clampedY < 50 ? 63 : 37;
  }

  return {
    startX: Math.max(54, clampedX - (goal.assister ? 16 : 9)),
    startY: goal.assister
      ? Math.max(14, Math.min(86, clampedY + (clampedY < 50 ? 20 : -20)))
      : Math.max(16, Math.min(84, clampedY + (clampedY < 50 ? 6 : -6))),
    shotX: clampedX,
    shotY: clampedY,
    netYNorm,
    curveDir: clampedY < 50 ? -1 : 1
  };
}

function analyzeGoalTactics(goal) {
  const textLower = String(goal.text || "").toLowerCase();
  const conceding = goal.concedingTeam || "the opposition";
  const gkName = (goal.gk && goal.gk.name) ? goal.gk.name : "the goalkeeper";
  const fx = goal.fieldX != null ? (goal.fieldX < 50 ? 100 - goal.fieldX : goal.fieldX) : 88;
  const fy = goal.fieldY != null ? goal.fieldY : 50;

  let finish = "a composed close-range finish";
  if (goal.isOwnGoal) finish = "an unfortunate deflection/clearance into their own net";
  else if (goal.isPenalty) finish = "a confident penalty kick";
  else if (/free\s*kick/i.test(`${goal.typeText} ${textLower}`)) finish = "a direct free kick";
  else if (goal.isVolley && /right\s*foot/i.test(textLower)) finish = "a crisp right-footed volley";
  else if (goal.isVolley && /left\s*foot/i.test(textLower)) finish = "a crisp left-footed volley";
  else if (goal.isVolley) finish = "a clean first-time volley";
  else if (goal.isHeader) finish = "a powerful header";
  else if (/left\s*foot/i.test(textLower)) finish = "a sharp left-footed shot";
  else if (/right\s*foot/i.test(textLower)) finish = "a clinical right-footed shot";

  let zone = "from the centre of the penalty box";
  if (/very\s*close\s*range|six\s*yard|6-yard/i.test(textLower) || fx >= 94) {
    zone = "from inside the 6-yard box";
  } else if (/outside\s*the\s*box|long\s*range/i.test(textLower) || fx < 82) {
    zone = "from outside the penalty area";
  } else if (/left\s*side\s*of\s*the\s*box/i.test(textLower) || fy < 35) {
    zone = "from the left channel of the box";
  } else if (/right\s*side\s*of\s*the\s*box/i.test(textLower) || fy > 65) {
    zone = "from the right channel of the box";
  }

  let placement = `past ${gkName}`;
  if (/bottom\s*left/i.test(textLower)) placement = `into the bottom-left corner past ${gkName}`;
  else if (/bottom\s*right/i.test(textLower)) placement = `into the bottom-right corner past ${gkName}`;
  else if (/top\s*left/i.test(textLower)) placement = `into the top-left corner out of ${gkName}’s reach`;
  else if (/top\s*right/i.test(textLower)) placement = `into the top-right corner out of ${gkName}’s reach`;
  else if (/high\s*centre|roof\s*of\s*the\s*net/i.test(textLower)) placement = `high into the centre of the goal past ${gkName}`;
  else if (/centre\s*of\s*the\s*goal/i.test(textLower)) placement = `through the middle past ${gkName}`;

  let buildUp = "";
  if (goal.isOwnGoal) {
    buildUp = `${goal.teamName} applied relentless pressure inside ${conceding}’s penalty area, forcing `;
  } else if (goal.isPenalty) {
    buildUp = `Stepping up to the spot in minute ${goal.clock}, ${goal.scorer} kept their nerve and buried `;
  } else if (goal.assister) {
    const passType = /corner/i.test(textLower) ? "whipped in a corner"
      : /cross/i.test(textLower) ? "delivered a dangerous cross"
        : /through\s*ball/i.test(textLower) ? "threaded a splitting through-ball"
          : /header/i.test(textLower) ? "created the opening"
            : "picked out the key pass";
    buildUp = `${goal.assister} ${passType} to find ${goal.scorer} in space, who struck `;
  } else {
    buildUp = `${goal.scorer} found a pocket of space for ${goal.teamName} and fired `;
  }
  const howScored = `${buildUp}${finish} ${zone}, placing it ${placement}.`;

  let mistakeLabel = "UNMARKED GAP";
  let mistakeCore = "";
  if (goal.isPenalty) {
    mistakeLabel = "PENALTY FOUL";
    mistakeCore = `${conceding} committed a reckless challenge or foul inside their own penalty box, handing ${goal.scorer} an uncontested 12-yard chance against ${gkName}. Staying on their feet and jockeying wide would have avoided giving away a cheap goal.`;
  } else if (goal.isOwnGoal) {
    mistakeLabel = "DEFENSIVE ERROR";
    mistakeCore = `A communication breakdown and rushed clearing touch inside their own box caused ${conceding} to turn the ball past ${gkName}. Someone needed to take command early and clear firmly to the touchline.`;
  } else if (goal.isHeader || /corner|cross|set\s*piece/i.test(textLower)) {
    mistakeLabel = "LOST MARKER";
    mistakeCore = `${conceding} lost their man in the penalty box and failed to attack the aerial delivery first. By allowing ${goal.scorer} a free jump/contact ${zone}, they left ${gkName} with almost no chance to react.`;
  } else if (fx >= 88 && fy >= 35 && fy <= 65) {
    mistakeLabel = "BALL-WATCHING";
    mistakeCore = `${conceding}’s centre-backs got caught ball-watching and left a huge pocket open right in front of ${gkName}. Nobody tracked ${goal.scorer}’s run ${zone} or got close enough to block the shot.`;
  } else if (fx >= 83 && (fy < 35 || fy > 65)) {
    mistakeLabel = "BEATEN WIDE";
    mistakeCore = `${conceding}’s wide defender failed to close down the angle ${zone} and didn’t recover quickly enough to block the shooting lane, leaving the near/far post exposed behind ${gkName}.`;
  } else {
    mistakeLabel = "POOR PRESS";
    mistakeCore = `${conceding}’s midfield screen dropped too deep and failed to press ${goal.scorer} quickly enough ${zone}. Giving an attacker that much time and space without a blocking defender invites the shot.`;
  }

  let timingNote = "";
  if (goal.isStoppageTime) {
    timingNote = ` Stoppage-time fatigue (${goal.clock}) also caused ${conceding}’s shape to unravel right when focus mattered most.`;
  } else if (goal.minuteNum !== null && goal.minuteNum <= 10) {
    timingNote = ` Switching off in the opening 10 minutes (${goal.clock}) before their defensive line settled proved instantly costly.`;
  }

  return {
    howScored,
    opponentMistake: `${mistakeCore}${timingNote}`,
    mistakeLabel
  };
}

function getGoalFaceImage(url, onLoadCallback) {
  if (!url) return null;
  const cached = state.faceImageCache.get(url);
  if (cached) return cached.status === "loaded" ? cached.img : null;
  const entry = { status: "loading", img: null };
  state.faceImageCache.set(url, entry);
  const img = new Image();
  if (/transfermarkt\.technology/i.test(url)) {
    img.crossOrigin = "anonymous";
  }
  img.referrerPolicy = "no-referrer";
  img.onload = () => {
    entry.status = "loaded";
    entry.img = img;
    if (typeof onLoadCallback === "function") onLoadCallback();
  };
  img.onerror = () => {
    entry.status = "failed";
  };
  img.src = url;
  return null;
}

function hashSeed(text) {
  let h = 0;
  const s = String(text || "player");
  for (let i = 0; i < s.length; i += 1) {
    h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function buildIllustratedFaceDataUrl(name, id, jerseyColor) {
  const seed = hashSeed(`${name}:${id}`);
  const skins = ["#f6d0b1", "#e8b48a", "#c98b5b", "#9b643d", "#6d4227", "#f1c29b"];
  const hairs = ["#1f1712", "#3b281d", "#5a3a22", "#9e6b35", "#2a2320", "#171412"];
  const skin = skins[seed % skins.length];
  const hair = hairs[(seed >> 3) % hairs.length];
  const hairStyle = (seed >> 6) % 4;
  const shirt = /^#[0-9a-f]{6}$/i.test(jerseyColor || "") ? jerseyColor : "#22c55e";

  let hairSvg = "";
  if (hairStyle === 0) {
    hairSvg = `<path d="M18 32 C18 14, 46 14, 46 32 C43 22, 21 22, 18 32 Z" fill="${hair}"/>`;
  } else if (hairStyle === 1) {
    hairSvg = `<circle cx="32" cy="24" r="14" fill="${hair}"/><circle cx="21" cy="25" r="7" fill="${hair}"/><circle cx="43" cy="25" r="7" fill="${hair}"/>`;
  } else if (hairStyle === 2) {
    hairSvg = `<path d="M18 29 Q22 12 32 14 Q42 12 46 29 Q40 21 32 23 Q24 21 18 29 Z" fill="${hair}"/>`;
  } else {
    hairSvg = `<path d="M19 30 C20 17, 44 17, 45 30 L42 23 L22 23 Z" fill="${hair}"/>`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect width="64" height="64" fill="#18231b"/>
    <path d="M10 64 C12 49, 22 46, 32 46 C42 46, 52 49, 54 64 Z" fill="${shirt}"/>
    <rect x="27" y="41" width="10" height="9" rx="4" fill="${skin}"/>
    <ellipse cx="32" cy="31" rx="13" ry="15" fill="${skin}"/>
    ${hairSvg}
    <circle cx="27" cy="31" r="1.8" fill="#161616"/>
    <circle cx="37" cy="31" r="1.8" fill="#161616"/>
    <path d="M24 27.5 Q27 26.2 29.5 27.5" stroke="${hair}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M34.5 27.5 Q37 26.2 40 27.5" stroke="${hair}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M28 38 Q32 40.5 36 38" stroke="#6f3f2d" stroke-width="1.7" fill="none" stroke-linecap="round"/>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function drawIllustratedFaceOnCanvas(ctx, x, y, r, name, id, jerseyColor) {
  const seed = hashSeed(`${name}:${id}`);
  const skins = ["#f6d0b1", "#e8b48a", "#c98b5b", "#9b643d", "#6d4227", "#f1c29b"];
  const hairs = ["#1f1712", "#3b281d", "#5a3a22", "#9e6b35", "#2a2320", "#171412"];
  const skin = skins[seed % skins.length];
  const hair = hairs[(seed >> 3) % hairs.length];
  const hairStyle = (seed >> 6) % 4;
  const shirt = /^#[0-9a-f]{6}$/i.test(jerseyColor || "") ? jerseyColor : "#22c55e";

  ctx.fillStyle = "#172219";
  ctx.fillRect(x - r, y - r, r * 2, r * 2);

  // Mini jersey shoulders
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.ellipse(x, y + r * 0.95, r * 0.9, r * 0.55, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  // Neck + head
  ctx.fillStyle = skin;
  ctx.fillRect(x - r * 0.22, y + r * 0.28, r * 0.44, r * 0.36);
  ctx.beginPath();
  ctx.ellipse(x, y - r * 0.05, r * 0.52, r * 0.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hair styles
  ctx.fillStyle = hair;
  if (hairStyle === 1) {
    ctx.beginPath();
    ctx.arc(x, y - r * 0.38, r * 0.55, Math.PI, Math.PI * 2);
    ctx.arc(x - r * 0.36, y - r * 0.3, r * 0.24, 0, Math.PI * 2);
    ctx.arc(x + r * 0.36, y - r * 0.3, r * 0.24, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(x, y - r * 0.16, r * 0.54, Math.PI * 1.05, Math.PI * 1.95);
    ctx.fill();
  }

  // Eyes & determined smile
  ctx.fillStyle = "#161616";
  ctx.beginPath();
  ctx.arc(x - r * 0.2, y - r * 0.06, r * 0.08, 0, Math.PI * 2);
  ctx.arc(x + r * 0.2, y - r * 0.06, r * 0.08, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#6e3e2c";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x, y + r * 0.14, r * 0.2, 0.2, Math.PI - 0.2);
  ctx.stroke();
}

function startGoalCanvasReplay(goal) {
  if (state.goalReplayRaf) cancelAnimationFrame(state.goalReplayRaf);
  const canvas = elements.goalVideoBody && elements.goalVideoBody.querySelector("#goal-replay-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = 640;
  const H = 380;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const tactics = analyzeGoalTactics(goal);
  const coords = buildGoalReplayCoords(goal);
  const mapX = (fx) => 40 + ((fx - 50) / 54) * 530;
  const mapY = (fy) => 28 + (fy / 100) * 324;

  const goalLineX = mapX(100);
  const goalTopY = mapY(36);
  const goalBotY = mapY(64);
  const goalMidY = (goalTopY + goalBotY) / 2;
  const netDepth = 28;
  const netTargetY = goalTopY + ((coords.netYNorm - 20) / 60) * (goalBotY - goalTopY);

  const pStartX = mapX(coords.startX);
  const pStartY = mapY(coords.startY);
  const pShotX = mapX(coords.shotX);
  const pShotY = mapY(coords.shotY);

  const defenders = Array.isArray(goal.defenders) ? goal.defenders : [];
  const def1Meta = defenders[0] || { id: "d1", name: "Defender", headshot: "" };
  const def2Meta = defenders[1] || { id: "d2", name: "Defender", headshot: "" };
  const gkMeta = goal.gk || { id: "gk", name: "Goalkeeper", headshot: "" };

  const scorerFace = () => getCachedRealFace(goal.scorer, goal.teamName) || goal.scorerRealFace || goal.scorerHeadshot;
  const assisterFace = () => (goal.assister ? (getCachedRealFace(goal.assister, goal.teamName) || goal.assisterRealFace || goal.assisterHeadshot) : "");
  const gkFace = () => getCachedRealFace(gkMeta.name, goal.concedingTeam) || gkMeta.realFace || gkMeta.headshot;
  const def1Face = () => getCachedRealFace(def1Meta.name, goal.concedingTeam) || def1Meta.realFace || def1Meta.headshot;
  const def2Face = () => getCachedRealFace(def2Meta.name, goal.concedingTeam) || def2Meta.realFace || def2Meta.headshot;

  let drawFrameFn = null;
  const triggerRedraw = () => {
    if (!state.goalReplayRaf && typeof drawFrameFn === "function") {
      drawFrameFn(performance.now(), true);
    }
  };
  [scorerFace(), assisterFace(), gkFace(), def1Face(), def2Face()].forEach((u) => {
    if (u) getGoalFaceImage(u, triggerRedraw);
  });

  // Resolve real Transfermarkt player faces for all participants in the 2D replay
  const faceTargets = [
    { name: goal.scorer, team: goal.teamName || "" },
    goal.assister ? { name: goal.assister, team: goal.teamName || "" } : null,
    gkMeta && gkMeta.name ? { name: gkMeta.name, team: goal.concedingTeam || "" } : null,
    def1Meta && def1Meta.name ? { name: def1Meta.name, team: goal.concedingTeam || "" } : null,
    def2Meta && def2Meta.name ? { name: def2Meta.name, team: goal.concedingTeam || "" } : null
  ].filter(Boolean);
  requestRealPlayerFaces(faceTargets, () => {
    [scorerFace(), assisterFace(), gkFace(), def1Face(), def2Face()].forEach((u) => {
      if (u) getGoalFaceImage(u, triggerRedraw);
    });
    triggerRedraw();
  });

  const totalMs = 4900;
  const startTime = performance.now();

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

  function drawPitch(netRipple = 0) {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#10321b");
    grad.addColorStop(1, "#0b2413");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < 8; i += 1) {
      if (i % 2 === 0) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.032)";
        ctx.fillRect(40 + i * 66.25, 28, 66.25, 324);
      }
    }

    ctx.strokeStyle = "rgba(232, 250, 232, 0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 28, goalLineX - 40, 324);
    const boxLeft = mapX(83);
    const boxTop = mapY(20);
    ctx.strokeRect(boxLeft, boxTop, goalLineX - boxLeft, mapY(80) - boxTop);
    const sixLeft = mapX(94);
    const sixTop = mapY(34);
    ctx.strokeRect(sixLeft, sixTop, goalLineX - sixLeft, mapY(66) - sixTop);
    const penX = mapX(88.5);
    ctx.fillStyle = "rgba(232, 250, 232, 0.7)";
    ctx.beginPath();
    ctx.arc(penX, goalMidY, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(penX, goalMidY, 54, Math.PI * 0.69, Math.PI * 1.31);
    ctx.stroke();

    const backX = goalLineX + netDepth + netRipple;
    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    ctx.beginPath();
    ctx.moveTo(goalLineX, goalTopY);
    ctx.lineTo(backX, goalTopY + netRipple * 0.15);
    ctx.lineTo(backX, goalBotY - netRipple * 0.15);
    ctx.lineTo(goalLineX, goalBotY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.lineWidth = 1;
    for (let y = goalTopY + 10; y < goalBotY; y += 10) {
      ctx.beginPath();
      ctx.moveTo(goalLineX, y);
      ctx.lineTo(backX, y);
      ctx.stroke();
    }
    for (let x = goalLineX + 7; x < backX; x += 7) {
      ctx.beginPath();
      ctx.moveTo(x, goalTopY);
      ctx.lineTo(x, goalBotY);
      ctx.stroke();
    }

    ctx.strokeStyle = "#f8fff8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(goalLineX, goalTopY);
    ctx.lineTo(backX, goalTopY);
    ctx.lineTo(backX, goalBotY);
    ctx.lineTo(goalLineX, goalBotY);
    ctx.stroke();
  }

  function drawPlayerFaceNode(x, y, radius, { name, id, headshotUrl, ringColor, jerseyColor, label, labelAbove = true }) {
    // Shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
    ctx.beginPath();
    ctx.ellipse(x, y + radius * 0.85, radius * 0.85, radius * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Clipped circular face interior (real photo if loaded, else illustrated portrait)
    const img = getGoalFaceImage(headshotUrl);
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius - 2, 0, Math.PI * 2);
    ctx.clip();
    if (img) {
      ctx.fillStyle = "#18231b";
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      const nw = img.naturalWidth || img.width;
      const nh = img.naturalHeight || img.height;
      if (nw > 0 && nh > 0) {
        const sq = Math.min(nw, nh);
        const sx = (nw - sq) / 2;
        const sy = Math.max(0, Math.min(nh - sq, nh * 0.04));
        ctx.drawImage(img, sx, sy, sq, sq, x - radius, y - radius, radius * 2, radius * 2);
      } else {
        ctx.drawImage(img, x - radius, y - radius * 1.02, radius * 2, radius * 2.15);
      }
    } else {
      drawIllustratedFaceOnCanvas(ctx, x, y, radius - 1.5, name, id, jerseyColor);
    }
    ctx.restore();

    // Crisp outer ring
    ctx.strokeStyle = ringColor;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();

    if (label) {
      ctx.font = "700 10px 'DM Sans', sans-serif";
      const tw = ctx.measureText(label).width;
      const pw = tw + 10;
      const ph = 15;
      const py = labelAbove ? Math.max(4, y - radius - 19) : Math.min(H - ph - 4, y + radius + 4);
      const px = Math.max(4, Math.min(W - pw - 4, x - pw / 2));
      ctx.fillStyle = "rgba(8, 13, 10, 0.85)";
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 4);
      ctx.fill();
      ctx.fillStyle = "#f4fbf4";
      ctx.textAlign = "center";
      ctx.fillText(label, px + pw / 2, py + 11);
    }
  }

  function drawBall(x, y, lift = 0) {
    const r = 6.5 + lift * 0.14;
    ctx.fillStyle = "rgba(0,0,0,0.36)";
    ctx.beginPath();
    ctx.ellipse(x, y + 6, Math.max(4, 6 - lift * 0.12), 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#172119";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x, y - lift, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function frame(now) {
    const elapsed = Math.min(totalMs, now - startTime);
    const buildT = Math.min(1, elapsed / 1150);
    const shotT = Math.max(0, Math.min(1, (elapsed - 1150) / 950));
    const celebT = Math.max(0, Math.min(1, (elapsed - 2100) / 900));

    const ripple = celebT > 0 ? Math.sin(celebT * Math.PI * 5) * (1 - celebT) * 14 : 0;
    drawPitch(ripple);

    // Pulsing red "Opponent Mistake / Open Gap" zone around shot origin
    if (elapsed > 200) {
      const pulse = 0.55 + Math.sin(now / 180) * 0.28;
      const zoneR = 32 + Math.sin(now / 220) * 4;
      ctx.save();
      ctx.fillStyle = `rgba(242, 118, 112, ${0.12 + pulse * 0.08})`;
      ctx.strokeStyle = `rgba(242, 118, 112, ${0.55 + pulse * 0.3})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(pShotX, pShotY, zoneR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      const lbl = tactics.mistakeLabel;
      ctx.font = "700 9.5px 'DM Mono', monospace";
      const lw = ctx.measureText(lbl).width + 10;
      const lx = Math.max(8, Math.min(W - lw - 8, pShotX - lw / 2));
      const ly = Math.min(H - 22, pShotY + zoneR + 6);
      ctx.fillStyle = "rgba(120, 26, 22, 0.9)";
      ctx.beginPath();
      ctx.roundRect(lx, ly, lw, 15, 4);
      ctx.fill();
      ctx.fillStyle = "#ffe0de";
      ctx.textAlign = "center";
      ctx.fillText(lbl, lx + lw / 2, ly + 11);
      ctx.restore();
    }

    // Subtle broadcast pill top-left
    ctx.fillStyle = "rgba(10, 16, 12, 0.82)";
    ctx.beginPath();
    ctx.roundRect(14, 12, 200, 26, 6);
    ctx.fill();
    ctx.fillStyle = "#8be28a";
    ctx.font = "700 10.5px 'DM Mono', monospace";
    ctx.textAlign = "left";
    ctx.fillText(`90+MIN · ${goal.clock} · ${goal.isHeader ? "HEADER" : goal.isVolley ? "VOLLEY" : goal.isPenalty ? "PENALTY" : "GOAL"}`, 22, 29);

    const shotE = easeOutCubic(shotT);
    const buildE = easeInOut(buildT);

    // Trajectory trail
    if (elapsed > 180) {
      ctx.strokeStyle = "rgba(139, 226, 138, 0.55)";
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pStartX, pStartY);
      ctx.lineTo(pShotX, pShotY);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    if (shotT > 0) {
      const ctrlX = (pShotX + goalLineX) / 2;
      const ctrlY = (pShotY + netTargetY) / 2 + coords.curveDir * (goal.isPenalty ? 4 : 20);
      const bx = (1 - shotE) * (1 - shotE) * pShotX + 2 * (1 - shotE) * shotE * ctrlX + shotE * shotE * (goalLineX + 12);
      const by = (1 - shotE) * (1 - shotE) * pShotY + 2 * (1 - shotE) * shotE * ctrlY + shotE * shotE * netTargetY;

      ctx.strokeStyle = "rgba(255, 232, 120, 0.88)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pShotX, pShotY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, bx, by);
      ctx.stroke();
    }

    // 2 Opposing defenders reacting slightly too late (visually showing the defensive mistake)
    const def1StartX = Math.max(70, pShotX - 58);
    const def1StartY = Math.max(52, Math.min(H - 52, pShotY + (pShotY < goalMidY ? -42 : 42)));
    const def1X = def1StartX + easeOutCubic(Math.min(1, elapsed / 2100)) * 28;
    const def1Y = def1StartY + easeOutCubic(Math.min(1, elapsed / 2100)) * (pShotY < goalMidY ? 18 : -18);

    const def2StartX = Math.min(goalLineX - 42, pShotX + 36);
    const def2StartY = Math.max(52, Math.min(H - 52, pShotY + (pShotY < goalMidY ? 68 : -68)));
    const def2X = def2StartX - easeOutCubic(shotT) * 18;
    const def2Y = def2StartY + easeOutCubic(shotT) * (pShotY < goalMidY ? -22 : 22);

    drawPlayerFaceNode(def1X, def1Y, 16, {
      name: def1Meta.name,
      id: def1Meta.id,
      headshotUrl: def1Face(),
      ringColor: "#f27670",
      jerseyColor: goal.defKitColor,
      label: def1Meta.name.split(/\s+/).slice(-1)[0],
      labelAbove: false
    });
    drawPlayerFaceNode(def2X, def2Y, 16, {
      name: def2Meta.name,
      id: def2Meta.id,
      headshotUrl: def2Face(),
      ringColor: "#f27670",
      jerseyColor: goal.defKitColor,
      label: def2Meta.name.split(/\s+/).slice(-1)[0],
      labelAbove: pShotY >= goalMidY
    });

    // Goalkeeper dives slightly late
    const diveSide = netTargetY > goalMidY ? 1 : -1;
    const gkY = goalMidY + easeOutCubic(shotT) * diveSide * 26;
    const gkX = goalLineX - 10;
    drawPlayerFaceNode(gkX, gkY, 17, {
      name: gkMeta.name,
      id: gkMeta.id,
      headshotUrl: gkFace(),
      ringColor: "#f6c85f",
      jerseyColor: "#d97706",
      label: "GK",
      labelAbove: true
    });

    // Assister & Scorer faces
    if (goal.assister) {
      drawPlayerFaceNode(pStartX, pStartY, 17, {
        name: goal.assister,
        id: goal.assisterId,
        headshotUrl: assisterFace(),
        ringColor: "#5db7ff",
        jerseyColor: goal.attKitColor,
        label: goal.assister.split(/\s+/).slice(-1)[0],
        labelAbove: true
      });
    }

    const scorerX = goal.assister ? pShotX - 20 + buildE * 20 : pStartX + buildE * (pShotX - pStartX);
    const scorerY = goal.assister ? pShotY + (coords.curveDir * 6) * (1 - buildE) : pStartY + buildE * (pShotY - pStartY);
    drawPlayerFaceNode(scorerX, scorerY, 20, {
      name: goal.scorer,
      id: goal.scorerId,
      headshotUrl: scorerFace(),
      ringColor: "#8be28a",
      jerseyColor: goal.attKitColor,
      label: goal.scorer.split(/\s+/).slice(-1)[0],
      labelAbove: true
    });

    // Ball
    if (shotT === 0) {
      const bx = pStartX + buildE * (pShotX - pStartX);
      const by = pStartY + buildE * (pShotY - pStartY);
      drawBall(bx + 12, by + 6, 0);
    } else {
      const ctrlX = (pShotX + goalLineX) / 2;
      const ctrlY = (pShotY + netTargetY) / 2 + coords.curveDir * (goal.isPenalty ? 4 : 20);
      const bx = (1 - shotE) * (1 - shotE) * pShotX + 2 * (1 - shotE) * shotE * ctrlX + shotE * shotE * (goalLineX + 14);
      const by = (1 - shotE) * (1 - shotE) * pShotY + 2 * (1 - shotE) * shotE * ctrlY + shotE * shotE * netTargetY;
      const lift = Math.sin(shotT * Math.PI) * (goal.isHeader || goal.isVolley ? 26 : 16);
      drawBall(bx, by, lift);

      if (shotT < 0.25) {
        ctx.strokeStyle = `rgba(255, 240, 150, ${1 - shotT * 4})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(pShotX, pShotY, 16 + shotT * 80, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Celebration GOAL banner
    if (celebT > 0) {
      const alpha = Math.min(1, celebT * 2.5);
      ctx.save();
      ctx.globalAlpha = alpha;
      const bw = 380;
      const bh = 62;
      const bx = (W - bw) / 2;
      const by = 14;
      ctx.fillStyle = "rgba(12, 30, 16, 0.94)";
      ctx.strokeStyle = "#8be28a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#8be28a";
      ctx.font = "700 20px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`⚽ GOAL! ${goal.clock}`, W / 2, by + 27);
      ctx.fillStyle = "#eef9ee";
      ctx.font = "600 12.5px 'DM Sans', sans-serif";
      ctx.fillText(`${goal.scorer} · ${goal.teamName}`, W / 2, by + 48);
      ctx.restore();
    }

    if (elapsed < totalMs) {
      state.goalReplayRaf = requestAnimationFrame(frame);
    } else {
      state.goalReplayRaf = 0;
    }
  }

  drawFrameFn = frame;
  state.goalReplayRaf = requestAnimationFrame(frame);
}

function getGoalLookupKey(goal) {
  return `${goal.homeName}|${goal.awayName}|${goal.scorer}|${goal.clock || ""}|${goal.leagueName}|${goal.matchYear}`.toLowerCase();
}

function buildEmbeddedVideoHtml(lookupResult, ytUrl) {
  const allClips = [];
  if (lookupResult && lookupResult.video) allClips.push(lookupResult.video);
  if (lookupResult && Array.isArray(lookupResult.alternates)) {
    allClips.push(...lookupResult.alternates);
  }
  if (!allClips.length) {
    return `<div class="goal-video-fallback">
      <p>No official embeddable video is published yet for this goal — watch the <strong>2D Animated Replay</strong> right now or search YouTube!</p>
      <div class="goal-dialog-actions">
        <button class="info-btn" type="button" data-goal-dialog-tab="replay">🎬 Play 2D Animated Replay</button>
        <a class="info-btn info-btn--ghost" href="${ytUrl}" target="_blank" rel="noopener noreferrer">▶ Search YouTube ↗</a>
      </div>
    </div>`;
  }
  const safeIdx = Math.max(0, Math.min(allClips.length - 1, state.activeGoalAlternateIndex || 0));
  const activeClip = allClips[safeIdx];
  const switcherHtml = allClips.length > 1
    ? `<div class="goal-alt-clips">
        <span class="goal-alt-label">Switch clip:</span>
        ${allClips.map((c, i) => `<button class="goal-alt-btn${i === safeIdx ? " active" : ""}" type="button" data-goal-alt-index="${i}">Clip ${i + 1}${c.duration ? ` (${escapeHtml(c.duration)})` : ""}</button>`).join("")}
      </div>`
    : "";

  return `<div class="goal-player-wrap">
    <div class="goal-iframe-wrap">
      <iframe
        class="goal-yt-iframe"
        src="${escapeHtml(activeClip.embedUrl)}"
        title="${escapeHtml(activeClip.title || "Goal Video")}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"
      ></iframe>
    </div>
    ${switcherHtml}
    <p class="goal-player-note">
      <strong>${escapeHtml(activeClip.title || "")}</strong>
      ${activeClip.channel ? ` · ${escapeHtml(activeClip.channel)}` : ""}
      ${activeClip.duration ? ` · ${escapeHtml(activeClip.duration)}` : ""}
      ${activeClip.watchUrl ? ` · <a href="${escapeHtml(activeClip.watchUrl)}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>` : ""}
    </p>
  </div>`;
}

async function fetchRealGoalVideo(goal, lookupReqId) {
  const key = getGoalLookupKey(goal);
  if (state.goalVideoLookupCache.has(key)) {
    return state.goalVideoLookupCache.get(key);
  }
  if (location.protocol === "file:") {
    const empty = { video: null, alternates: [] };
    state.goalVideoLookupCache.set(key, empty);
    return empty;
  }
  const ourNorm = normalizeGoalText(goal.scorer);
  const otherScorers = [...new Set(
    (state.goalReplayCache || [])
      .map((g) => String((g && g.scorer) || "").trim())
      .filter((name) => name && normalizeGoalText(name) !== ourNorm)
  )];
  const params = new URLSearchParams({
    home: goal.homeName || "",
    away: goal.awayName || "",
    scorer: goal.scorer || "",
    opponent: goal.concedingTeam || "",
    otherScorers: otherScorers.join(","),
    league: goal.leagueName || "",
    year: goal.matchYear || ""
  });
  try {
    const resp = await fetch(`/api/goal-video?${params.toString()}`);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const normalized = {
      video: data && data.video ? data.video : null,
      alternates: data && Array.isArray(data.alternates) ? data.alternates : []
    };
    state.goalVideoLookupCache.set(key, normalized);
    if (lookupReqId === state.goalVideoLookupRequest && state.activeGoalReplay === goal && state.activeGoalTab === "video") {
      const slot = elements.goalVideoBody && elements.goalVideoBody.querySelector("#goal-real-video-slot");
      if (slot) {
        const ytQuery = encodeURIComponent(`${goal.matchLabel} ${goal.scorer} goal highlights`);
        const ytUrl = `https://www.youtube.com/results?search_query=${ytQuery}`;
        slot.innerHTML = buildEmbeddedVideoHtml(normalized, ytUrl);
      }
    }
    return normalized;
  } catch {
    const empty = { video: null, alternates: [] };
    state.goalVideoLookupCache.set(key, empty);
    if (lookupReqId === state.goalVideoLookupRequest && state.activeGoalReplay === goal && state.activeGoalTab === "video") {
      const slot = elements.goalVideoBody && elements.goalVideoBody.querySelector("#goal-real-video-slot");
      if (slot) {
        const ytQuery = encodeURIComponent(`${goal.matchLabel} ${goal.scorer} goal highlights`);
        const ytUrl = `https://www.youtube.com/results?search_query=${ytQuery}`;
        slot.innerHTML = buildEmbeddedVideoHtml(empty, ytUrl);
      }
    }
    return empty;
  }
}

function renderGoalVideoDialogContent(goal, mode) {
  const hasMp4 = Boolean(goal.clip && goal.clip.mp4Url);
  const activeMode = mode === "replay" ? "replay" : "video";
  state.activeGoalTab = activeMode;
  const ytQuery = encodeURIComponent(`${goal.matchLabel} ${goal.scorer} goal highlights`);
  const ytUrl = `https://www.youtube.com/results?search_query=${ytQuery}`;
  const lookupKey = getGoalLookupKey(goal);
  const cachedLookup = state.goalVideoLookupCache.get(lookupKey) || null;

  const tabsHtml = `<div class="goal-video-tabs" role="tablist">
    <button class="goal-video-tab${activeMode === "video" ? " active" : ""}" type="button" data-goal-dialog-tab="video">Video${hasMp4 && goal.clip.duration ? ` (${escapeHtml(goal.clip.duration)})` : ""}</button>
    <button class="goal-video-tab${activeMode === "replay" ? " active" : ""}" type="button" data-goal-dialog-tab="replay">2D Replay</button>
  </div>`;

  let playerHtml = "";
  if (activeMode === "video") {
    if (hasMp4) {
      playerHtml = `<div class="goal-player-wrap">
        <video class="goal-mp4-player" controls autoplay playsinline${goal.clip.thumbnail ? ` poster="${escapeHtml(goal.clip.thumbnail)}"` : ""}>
          <source src="${escapeHtml(goal.clip.mp4Url)}" type="video/mp4">
        </video>
        <p class="goal-player-note">Short official clip via ESPN${goal.clip.webUrl ? ` · <a href="${escapeHtml(goal.clip.webUrl)}" target="_blank" rel="noopener noreferrer">Open on ESPN ↗</a>` : ""}</p>
      </div>`;
    } else if (cachedLookup) {
      playerHtml = `<div id="goal-real-video-slot">${buildEmbeddedVideoHtml(cachedLookup, ytUrl)}</div>`;
    } else {
      playerHtml = `<div id="goal-real-video-slot">
        <div class="goal-video-loading">
          <div class="ai-loading-pulse" aria-label="Finding real goal video">
            <span></span><span></span><span class="short"></span>
          </div>
          <p>🔎 Searching for a verified real goal / highlight video…</p>
          <button class="goal-action-btn" type="button" data-goal-dialog-tab="replay">🎬 Watch 2D Replay While Loading</button>
        </div>
      </div>`;
    }
  } else {
    const tactics = analyzeGoalTactics(goal);
    const castItems = [
      { role: "Scorer", name: goal.scorer, team: goal.teamName || "", id: goal.scorerId, headshot: getCachedRealFace(goal.scorer, goal.teamName) || goal.scorerHeadshot, jerseyColor: goal.attKitColor, ring: "#8be28a" },
      goal.assister ? { role: "Assist", name: goal.assister, team: goal.teamName || "", id: goal.assisterId, headshot: getCachedRealFace(goal.assister, goal.teamName) || goal.assisterHeadshot, jerseyColor: goal.attKitColor, ring: "#5db7ff" } : null,
      goal.gk ? { role: "Keeper", name: goal.gk.name, team: goal.concedingTeam || "", id: goal.gk.id, headshot: getCachedRealFace(goal.gk.name, goal.concedingTeam) || goal.gk.headshot, jerseyColor: "#d97706", ring: "#f6c85f" } : null
    ].filter(Boolean);

    const castHtml = `<div class="goal-cast-strip">
      ${castItems.map((c) => {
        const illus = buildIllustratedFaceDataUrl(c.name, c.id, c.jerseyColor);
        const fKey = realFaceKey(c.name, c.team);
        return `<div class="goal-cast-chip" style="--cast-ring:${c.ring}">
          <span class="goal-cast-avatar">
            <img class="goal-cast-img" src="${escapeHtml(c.headshot || illus)}" data-illus-fallback="${escapeHtml(illus)}" data-face-key="${escapeHtml(fKey)}" alt="${escapeHtml(c.name)}" referrerpolicy="no-referrer">
          </span>
          <span class="goal-cast-copy">
            <small>${escapeHtml(c.role)}</small>
            <strong>${escapeHtml(c.name)}</strong>
          </span>
        </div>`;
      }).join("")}
    </div>`;

    playerHtml = `<div class="goal-canvas-wrap">
      <canvas id="goal-replay-canvas" width="640" height="380" aria-label="Animated 2D goal replay with player faces"></canvas>
      ${castHtml}
      <div class="goal-tactics-panel">
        <div class="goal-tactics-grid">
          <div class="goal-tactic-card goal-tactic-card--how">
            <h4>How They Scored</h4>
            <p>${escapeHtml(tactics.howScored)}</p>
          </div>
          <div class="goal-tactic-card goal-tactic-card--mistake">
            <h4>Opponent Mistake · ${escapeHtml(goal.concedingTeam || "Defense")}</h4>
            <p>${escapeHtml(tactics.opponentMistake)}</p>
          </div>
        </div>
      </div>
      <p class="goal-player-note">Simulated 2D replay using real shot &amp; net coordinates from official match tracking.</p>
    </div>`;
  }

  elements.goalVideoBody.innerHTML = `
    <p class="player-detail-kicker">⚽ GOAL · ${escapeHtml(goal.clock)} · ${escapeHtml(goal.teamName)}</p>
    <h2 id="goal-video-title">${escapeHtml(goal.scorer)}${goal.isOwnGoal ? " (OG)" : gFlagText(goal)}</h2>
    ${goal.assister ? `<p class="goal-dialog-sub">Assisted by <strong>${escapeHtml(goal.assister)}</strong> · ${escapeHtml(goal.leagueName)}</p>` : `<p class="goal-dialog-sub">${escapeHtml(goal.leagueName)} · ${escapeHtml(goal.matchLabel)}</p>`}
    ${tabsHtml}
    ${playerHtml}
    ${goal.text ? `<p class="goal-dialog-desc">${escapeHtml(goal.text)}</p>` : ""}
    <div class="goal-dialog-actions">
      ${activeMode === "replay" ? `<button class="info-btn" type="button" data-replay-goal-canvas>↻ Replay Goal</button>` : `<button class="info-btn info-btn--ghost" type="button" data-goal-dialog-tab="replay">🎬 Switch to 2D Replay</button>`}
      <a class="info-btn info-btn--ghost" href="${ytUrl}" target="_blank" rel="noopener noreferrer">▶ Watch Official Highlights on YouTube ↗</a>
    </div>
  `;

  if (activeMode === "replay") {
    startGoalCanvasReplay(goal);
  } else if (!hasMp4 && !cachedLookup) {
    const reqId = ++state.goalVideoLookupRequest;
    fetchRealGoalVideo(goal, reqId);
  }
}

function gFlagText(goal) {
  return goal.isPenalty ? " (Pen)" : "";
}

function openGoalVideoDialog(goal, preferredMode = "video") {
  if (!goal || !elements.goalVideoDialog || !elements.goalVideoBody) return;
  stopGoalVideoPlayback();
  state.activeGoalReplay = goal;
  state.activeGoalAlternateIndex = 0;
  renderGoalVideoDialogContent(goal, preferredMode);
  if (!elements.goalVideoDialog.open) elements.goalVideoDialog.showModal();
}

if (elements.goalVideoClose) {
  elements.goalVideoClose.addEventListener("click", () => {
    stopGoalVideoPlayback();
    elements.goalVideoDialog.close();
  });
}
if (elements.goalVideoDialog) {
  elements.goalVideoDialog.addEventListener("click", (event) => {
    if (event.target === elements.goalVideoDialog) {
      stopGoalVideoPlayback();
      elements.goalVideoDialog.close();
    }
  });
  elements.goalVideoDialog.addEventListener("close", stopGoalVideoPlayback);
}
if (elements.goalVideoBody) {
  elements.goalVideoBody.addEventListener("click", (event) => {
    const altBtn = event.target.closest("[data-goal-alt-index]");
    if (altBtn && state.activeGoalReplay) {
      state.activeGoalAlternateIndex = Number(altBtn.dataset.goalAltIndex) || 0;
      stopGoalVideoPlayback();
      renderGoalVideoDialogContent(state.activeGoalReplay, "video");
      return;
    }
    const tabBtn = event.target.closest("[data-goal-dialog-tab]");
    if (tabBtn && state.activeGoalReplay) {
      stopGoalVideoPlayback();
      renderGoalVideoDialogContent(state.activeGoalReplay, tabBtn.dataset.goalDialogTab);
      return;
    }
    if (event.target.closest("[data-replay-goal-canvas]") && state.activeGoalReplay) {
      startGoalCanvasReplay(state.activeGoalReplay);
    }
  });
}
if (elements.calendarIcsBtn) {
  elements.calendarIcsBtn.addEventListener("click", () => {
    downloadIcs(state.activeCalendarMatch);
  });
}

if (elements.spoilerToggle) {
  elements.spoilerToggle.addEventListener("click", () => {
    state.spoilerShield = !state.spoilerShield;
    elements.spoilerToggle.classList.toggle("active", state.spoilerShield);
    elements.spoilerToggle.setAttribute("aria-pressed", String(state.spoilerShield));
    elements.spoilerToggle.textContent = state.spoilerShield ? "Spoiler Shield: ON" : "Spoiler Shield: OFF";
    renderPage();
  });
}

if (elements.liveTableToggle) {
  elements.liveTableToggle.addEventListener("click", () => {
    state.liveTableOpen = !state.liveTableOpen;
    elements.liveTableToggle.classList.toggle("active", state.liveTableOpen);
    if (elements.liveStandingsDrawer) {
      elements.liveStandingsDrawer.hidden = !state.liveTableOpen;
      if (state.liveTableOpen) renderLiveStandings();
    }
  });
}

if (elements.liveStandingsClose) {
  elements.liveStandingsClose.addEventListener("click", () => {
    state.liveTableOpen = false;
    if (elements.liveTableToggle) elements.liveTableToggle.classList.remove("active");
    if (elements.liveStandingsDrawer) elements.liveStandingsDrawer.hidden = true;
  });
}

if (elements.liveStandingsLeagueSelect) {
  elements.liveStandingsLeagueSelect.addEventListener("change", (event) => {
    state.liveTableLeagueId = event.target.value || null;
    if (state.liveTableOpen) renderLiveStandings();
  });
}

elements.searchInput.addEventListener("input", renderMatches);
elements.favoritesToggle.addEventListener("click", () => {
  state.favoritesOnly = !state.favoritesOnly;
  elements.favoritesToggle.setAttribute("aria-pressed", String(state.favoritesOnly));
  elements.favoritesToggle.setAttribute("aria-label", state.favoritesOnly ? "Show all matches" : "Show favorite matches");
  elements.favoritesToggle.textContent = state.favoritesOnly ? "★" : "☆";
  renderMatches();
});
elements.refreshButton.addEventListener("click", () => {
  if (state.page === "stats") loadLeagueStats(true);
  else if (state.page === "history") loadLeagueHistory(state.historyLeague, true);
  else if (state.page === "standings") loadStandings(true);
  else if (state.page === "lineups") {
    loadData().then(() => {
      if (state.lineupsMatchId) loadLineupSummary(state.lineupsMatchId, true);
    });
  } else loadData();
});

document.querySelector("#popup-advert-close").addEventListener("click", () => {
  elements.popupAdvert.hidden = true;
});

renderHeaderDate();
renderLeagueFilters();
renderDateStrip();
const initialPage = location.hash.slice(1);
if (initialPage.startsWith("team/")) {
  const parts = initialPage.split("/");
  const leagueId = decodeURIComponent(parts[1] || "eng.1");
  const teamId = decodeURIComponent(parts[2] || "");
  const tab = decodeURIComponent(parts[3] || "overview");
  state.page = "standings";
  if (teamId) {
    openTeamHub({ teamId, teamName: "Club", leagueId, tab });
  } else {
    selectPage("standings");
  }
} else if (["scores", "fixtures", "lineups", "standings", "stats", "history"].includes(initialPage)) selectPage(initialPage);
else selectPage("fixtures");

loadPublicSiteSettings().catch((error) => {
  console.error("Could not load public site settings.", error);
});
loadCustomLeagues().catch((error) => {
  console.error("Could not load custom leagues.", error);
});
window.addEventListener("storage", (event) => {
  if (event.key === "90minutes_custom_leagues") {
    loadCustomLeagues().catch(() => {});
  }
  if (event.key === "90minutes_site_adverts") {
    loadPublicAdverts().catch(() => {});
  }
});
loadPublicAdverts().catch((error) => {
  console.error("Could not load published adverts.", error);
});
recordSiteVisit();

window.setInterval(() => {
  if (!document.hidden && !state.detailMatchId && state.matchesLoaded
    && (state.page === "fixtures" || state.page === "scores" || state.page === "lineups")) loadData();
}, 60000);
window.setInterval(() => {
  if (!document.hidden && state.detailMatchId && !state.detailLoading) {
    loadMatchDetails(state.detailMatchId, true);
  }
  if (!document.hidden && state.page === "lineups" && state.lineupsMatchId && !state.lineupsLoading) {
    const active = state.matches.find((m) => m.id === state.lineupsMatchId);
    if (active && active.state === "in") loadLineupSummary(state.lineupsMatchId, true);
  }
}, 30000);
