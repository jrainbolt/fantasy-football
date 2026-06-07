const players = [
  { id: "cmc", rank: 1, name: "Christian McCaffrey", position: "RB", team: "SF", bye: 14 },
  { id: "ceedee", rank: 2, name: "CeeDee Lamb", position: "WR", team: "DAL", bye: 7 },
  { id: "hill", rank: 3, name: "Tyreek Hill", position: "WR", team: "MIA", bye: 6 },
  { id: "jj", rank: 4, name: "Justin Jefferson", position: "WR", team: "MIN", bye: 6 },
  { id: "breece", rank: 5, name: "Breece Hall", position: "RB", team: "NYJ", bye: 12 },
  { id: "bijan", rank: 6, name: "Bijan Robinson", position: "RB", team: "ATL", bye: 12 },
  { id: "chase", rank: 7, name: "Ja'Marr Chase", position: "WR", team: "CIN", bye: 12 },
  { id: "arsb", rank: 8, name: "Amon-Ra St. Brown", position: "WR", team: "DET", bye: 5 },
  { id: "ajb", rank: 9, name: "A.J. Brown", position: "WR", team: "PHI", bye: 5 },
  { id: "gibbs", rank: 10, name: "Jahmyr Gibbs", position: "RB", team: "DET", bye: 5 },
  { id: "saquon", rank: 11, name: "Saquon Barkley", position: "RB", team: "PHI", bye: 5 },
  { id: "puka", rank: 12, name: "Puka Nacua", position: "WR", team: "LAR", bye: 6 },
  { id: "wilson", rank: 13, name: "Garrett Wilson", position: "WR", team: "NYJ", bye: 12 },
  { id: "taylor", rank: 14, name: "Jonathan Taylor", position: "RB", team: "IND", bye: 14 },
  { id: "kyren", rank: 15, name: "Kyren Williams", position: "RB", team: "LAR", bye: 6 },
  { id: "mhj", rank: 16, name: "Marvin Harrison Jr.", position: "WR", team: "ARI", bye: 11 },
  { id: "etienne", rank: 17, name: "Travis Etienne Jr.", position: "RB", team: "JAX", bye: 12 },
  { id: "olave", rank: 18, name: "Chris Olave", position: "WR", team: "NO", bye: 12 },
  { id: "london", rank: 19, name: "Drake London", position: "WR", team: "ATL", bye: 12 },
  { id: "achane", rank: 20, name: "De'Von Achane", position: "RB", team: "MIA", bye: 6 },
  { id: "henry", rank: 21, name: "Derrick Henry", position: "RB", team: "BAL", bye: 14 },
  { id: "adams", rank: 22, name: "Davante Adams", position: "WR", team: "LV", bye: 10 },
  { id: "laporta", rank: 23, name: "Sam LaPorta", position: "TE", team: "DET", bye: 5 },
  { id: "kelce", rank: 24, name: "Travis Kelce", position: "TE", team: "KC", bye: 10 },
  { id: "allen", rank: 25, name: "Josh Allen", position: "QB", team: "BUF", bye: 12 },
  { id: "mahomes", rank: 26, name: "Patrick Mahomes", position: "QB", team: "KC", bye: 10 },
  { id: "hurts", rank: 27, name: "Jalen Hurts", position: "QB", team: "PHI", bye: 5 },
  { id: "lamar", rank: 28, name: "Lamar Jackson", position: "QB", team: "BAL", bye: 14 },
  { id: "andrews", rank: 29, name: "Mark Andrews", position: "TE", team: "BAL", bye: 14 },
  { id: "cook", rank: 30, name: "James Cook", position: "RB", team: "BUF", bye: 12 },
  { id: "waddle", rank: 31, name: "Jaylen Waddle", position: "WR", team: "MIA", bye: 6 },
  { id: "smith", rank: 32, name: "DeVonta Smith", position: "WR", team: "PHI", bye: 5 },
  { id: "aiyuk", rank: 33, name: "Brandon Aiyuk", position: "WR", team: "SF", bye: 14 },
  { id: "nico", rank: 34, name: "Nico Collins", position: "WR", team: "HOU", bye: 14 },
  { id: "pacheco", rank: 35, name: "Isiah Pacheco", position: "RB", team: "KC", bye: 10 },
  { id: "deebo", rank: 36, name: "Deebo Samuel Sr.", position: "WR", team: "SF", bye: 14 },
  { id: "metcalf", rank: 37, name: "DK Metcalf", position: "WR", team: "SEA", bye: 10 },
  { id: "evans", rank: 38, name: "Mike Evans", position: "WR", team: "TB", bye: 11 },
  { id: "mixon", rank: 39, name: "Joe Mixon", position: "RB", team: "HOU", bye: 14 },
  { id: "kincaid", rank: 40, name: "Dalton Kincaid", position: "TE", team: "BUF", bye: 12 },
  { id: "stroud", rank: 41, name: "C.J. Stroud", position: "QB", team: "HOU", bye: 14 },
  { id: "richardson", rank: 42, name: "Anthony Richardson", position: "QB", team: "IND", bye: 14 },
  { id: "mcbride", rank: 43, name: "Trey McBride", position: "TE", team: "ARI", bye: 11 },
  { id: "flowers", rank: 44, name: "Zay Flowers", position: "WR", team: "BAL", bye: 14 },
  { id: "cooper", rank: 45, name: "Amari Cooper", position: "WR", team: "CLE", bye: 10 },
  { id: "diggs", rank: 46, name: "Stefon Diggs", position: "WR", team: "HOU", bye: 14 },
  { id: "swift", rank: 47, name: "D'Andre Swift", position: "RB", team: "CHI", bye: 7 },
  { id: "walker", rank: 48, name: "Kenneth Walker III", position: "RB", team: "SEA", bye: 10 },
  { id: "montgomery", rank: 49, name: "David Montgomery", position: "RB", team: "DET", bye: 5 },
  { id: "mostert", rank: 50, name: "Raheem Mostert", position: "RB", team: "MIA", bye: 6 },
  { id: "ravens", rank: 51, name: "Ravens", position: "DST", team: "BAL", bye: 14 },
  { id: "jets", rank: 52, name: "Jets", position: "DST", team: "NYJ", bye: 12 },
  { id: "aubrey", rank: 53, name: "Brandon Aubrey", position: "K", team: "DAL", bye: 7 },
  { id: "tucker", rank: 54, name: "Justin Tucker", position: "K", team: "BAL", bye: 14 }
];

const storageKey = "fantasy-draft-helper-v1";
const defaultState = {
  settings: { teamCount: 12, mySlot: 6, rounds: 16 },
  drafted: []
};

let state = loadState();

const elements = {
  teamCount: document.querySelector("#team-count"),
  mySlot: document.querySelector("#my-slot"),
  roundCount: document.querySelector("#round-count"),
  saveSettings: document.querySelector("#save-settings"),
  undoPick: document.querySelector("#undo-pick"),
  resetDraft: document.querySelector("#reset-draft"),
  board: document.querySelector("#draft-board"),
  available: document.querySelector("#available-players"),
  best: document.querySelector("#best-available"),
  drafted: document.querySelector("#drafted-players"),
  myTeam: document.querySelector("#my-team"),
  search: document.querySelector("#player-search"),
  position: document.querySelector("#position-filter"),
  availableCount: document.querySelector("#available-count"),
  emptyTemplate: document.querySelector("#empty-state-template")
};

function loadState() {
  try {
    return { ...defaultState, ...JSON.parse(localStorage.getItem(storageKey)) };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function pickOwner(pickNumber) {
  const { teamCount, mySlot } = state.settings;
  const round = Math.ceil(pickNumber / teamCount);
  const slot = ((pickNumber - 1) % teamCount) + 1;
  const ownerSlot = round % 2 === 1 ? slot : teamCount - slot + 1;
  return ownerSlot === mySlot ? "me" : `Team ${ownerSlot}`;
}

function playerById(id) {
  return players.find((player) => player.id === id);
}

function availablePlayers() {
  const draftedIds = new Set(state.drafted.map((pick) => pick.playerId));
  return players.filter((player) => !draftedIds.has(player.id));
}

function createEmptyState(text = "Nothing here yet.") {
  const node = elements.emptyTemplate.content.firstElementChild.cloneNode(true);
  node.textContent = text;
  return node;
}

function renderBoard() {
  const { teamCount, rounds } = state.settings;
  const draftedByPick = new Map(state.drafted.map((pick) => [pick.pick, pick]));
  elements.board.style.setProperty("--teams", teamCount);
  elements.board.innerHTML = "";

  for (let round = 1; round <= rounds; round += 1) {
    const row = document.createElement("div");
    row.className = "round-row";

    const label = document.createElement("div");
    label.className = "round-label";
    label.textContent = `R${round}`;
    row.append(label);

    for (let slot = 1; slot <= teamCount; slot += 1) {
      const pick = (round - 1) * teamCount + slot;
      const owner = pickOwner(pick);
      const drafted = draftedByPick.get(pick);
      const player = drafted ? playerById(drafted.playerId) : null;
      const cell = document.createElement("div");
      cell.className = `pick-cell${owner === "me" ? " my-pick" : ""}`;
      cell.innerHTML = `
        <span class="pick-number">Pick ${pick} - ${owner === "me" ? "My Team" : owner}</span>
        <span class="pick-player">${player ? player.name : "Open"}</span>
        <span class="pick-meta">${player ? `${player.position} - ${player.team}` : "Waiting"}</span>
      `;
      row.append(cell);
    }

    elements.board.append(row);
  }
}

function renderPlayerList() {
  const query = elements.search.value.trim().toLowerCase();
  const position = elements.position.value;
  const available = availablePlayers();
  const filtered = available.filter((player) => {
    const matchesPosition = position === "ALL" || player.position === position;
    const matchesSearch = [player.name, player.position, player.team]
      .join(" ")
      .toLowerCase()
      .includes(query);
    return matchesPosition && matchesSearch;
  });

  elements.availableCount.textContent = `${available.length} left`;
  elements.available.innerHTML = "";

  if (!filtered.length) {
    elements.available.append(createEmptyState("No available players match those filters."));
    return;
  }

  filtered.forEach((player) => {
    const card = document.createElement("article");
    card.className = "player-card";
    card.innerHTML = `
      <div class="rank">${player.rank}</div>
      <div>
        <div class="player-name">${player.name}</div>
        <div class="player-details"><span class="position">${player.position}</span>${player.team} - Bye ${player.bye}</div>
      </div>
      <button type="button" data-draft="${player.id}">Draft</button>
    `;
    elements.available.append(card);
  });
}

function renderMiniLists() {
  const available = availablePlayers();
  const myPicks = state.drafted.filter((pick) => pick.owner === "me");

  renderMiniList(elements.best, available.slice(0, 8), (player) => ({
    title: player.name,
    meta: `${player.position} - ${player.team} - Rank ${player.rank}`
  }), "No players are available.");

  renderMiniList(elements.myTeam, myPicks, (pick) => {
    const player = playerById(pick.playerId);
    return {
      title: player.name,
      meta: `Pick ${pick.pick} - ${player.position} - ${player.team}`
    };
  }, "Your roster is empty.");

  renderMiniList(elements.drafted, [...state.drafted].reverse(), (pick) => {
    const player = playerById(pick.playerId);
    return {
      title: player.name,
      meta: `Pick ${pick.pick} - ${pick.owner === "me" ? "My Team" : pick.owner}`
    };
  }, "No picks have been made.");
}

function renderMiniList(container, items, mapItem, emptyText) {
  container.innerHTML = "";
  if (!items.length) {
    container.append(createEmptyState(emptyText));
    return;
  }

  items.forEach((item) => {
    const view = mapItem(item);
    const card = document.createElement("article");
    card.className = "mini-card";
    card.innerHTML = `
      <div>
        <div class="player-name">${view.title}</div>
        <div class="player-details">${view.meta}</div>
      </div>
    `;
    container.append(card);
  });
}

function nextPickNumber() {
  return state.drafted.length + 1;
}

function draftPlayer(playerId) {
  const pick = nextPickNumber();
  const maxPicks = state.settings.teamCount * state.settings.rounds;
  if (pick > maxPicks) return;

  state.drafted.push({
    playerId,
    pick,
    owner: pickOwner(pick)
  });
  saveState();
  render();
}

function syncSettingsInputs() {
  elements.teamCount.value = state.settings.teamCount;
  elements.mySlot.value = state.settings.mySlot;
  elements.roundCount.value = state.settings.rounds;
  elements.teamCount.max = 20;
  elements.mySlot.max = state.settings.teamCount;
}

function updateSettings() {
  const teamCount = clamp(Number(elements.teamCount.value), 2, 20);
  state.settings = {
    teamCount,
    mySlot: clamp(Number(elements.mySlot.value), 1, teamCount),
    rounds: clamp(Number(elements.roundCount.value), 1, 24)
  };
  state.drafted = state.drafted.slice(0, state.settings.teamCount * state.settings.rounds);
  syncSettingsInputs();
  saveState();
  render();
}

function clamp(value, min, max) {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
}

function render() {
  syncSettingsInputs();
  renderBoard();
  renderPlayerList();
  renderMiniLists();
  elements.undoPick.disabled = state.drafted.length === 0;
}

elements.available.addEventListener("click", (event) => {
  const button = event.target.closest("[data-draft]");
  if (!button) return;
  draftPlayer(button.dataset.draft);
});

elements.saveSettings.addEventListener("click", updateSettings);
elements.search.addEventListener("input", renderPlayerList);
elements.position.addEventListener("change", renderPlayerList);
elements.undoPick.addEventListener("click", () => {
  state.drafted.pop();
  saveState();
  render();
});
elements.resetDraft.addEventListener("click", () => {
  if (!confirm("Reset the draft board?")) return;
  state.drafted = [];
  saveState();
  render();
});

render();
