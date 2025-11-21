// === Admin Match Management ===

// Add Player Functionality
document.getElementById("addPlayerBtn").addEventListener("click", () => {
  const div = document.createElement("div");
  div.classList.add("player-entry");
  div.innerHTML = `
    <input type="text" placeholder="Player Name" class="playerName" required>
    <select class="playerRole">
      <option value="Batsman">Batsman</option>
      <option value="Bowler">Bowler</option>
      <option value="All-Rounder">All-Rounder</option>
      <option value="Captain">Captain</option>
      <option value="Wicket Keeper">Wicket Keeper</option>
    </select>
    <button type="button" class="removePlayer">❌</button>
  `;
  document.getElementById("playerList").appendChild(div);

  // Remove Player
  div.querySelector(".removePlayer").addEventListener("click", () => {
    div.remove();
  });
});

// Save Match
document.getElementById("matchForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const match = {
    name: document.getElementById("matchName").value,
    date: document.getElementById("matchDate").value,
    time: document.getElementById("matchTime").value,
    venue: document.getElementById("venue").value,
    players: []
  };

  const playerNames = document.querySelectorAll(".playerName");
  const playerRoles = document.querySelectorAll(".playerRole");

  for (let i = 0; i < playerNames.length; i++) {
    match.players.push({
      name: playerNames[i].value,
      role: playerRoles[i].value
    });
  }

  // Store in localStorage
  let matches = JSON.parse(localStorage.getItem("matches")) || [];
  matches.push(match);
  localStorage.setItem("matches", JSON.stringify(matches));

  alert("✅ Match saved successfully!");

  document.getElementById("matchForm").reset();
  document.getElementById("playerList").innerHTML = "";
  loadMatches();
});

// Load Matches into Table
function loadMatches() {
  const tbody = document.querySelector("#matchTable tbody");
  tbody.innerHTML = "";

  const matches = JSON.parse(localStorage.getItem("matches")) || [];

  matches.forEach((m, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${m.name}</td>
      <td>${m.date}</td>
      <td>${m.time}</td>
      <td>${m.venue}</td>
      <td>${m.players.map(p => `${p.name} (${p.role})`).join(", ")}</td>
      <td><button onclick="deleteMatch(${index})">🗑️ Delete</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function deleteMatch(index) {
  let matches = JSON.parse(localStorage.getItem("matches")) || [];
  matches.splice(index, 1);
  localStorage.setItem("matches", JSON.stringify(matches));
  loadMatches();
}

window.onload = loadMatches;
