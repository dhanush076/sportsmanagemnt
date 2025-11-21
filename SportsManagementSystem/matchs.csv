document.addEventListener("DOMContentLoaded", () => {
  const matchContainer = document.getElementById("matchContainer");

  fetch("matches.csv")
    .then(response => response.text())
    .then(data => {
      const lines = data.trim().split("\n");
      lines.shift(); // Remove header

      lines.forEach(line => {
        const [name, date, time, venue, players] = line.split(",");
        const playerList = players.split(";");

        const card = document.createElement("div");
        card.classList.add("match-card");

        card.innerHTML = `
          <div class="match-header">
            <h2>${name}</h2>
            <p>📅 ${date} | ⏰ ${time}</p>
          </div>
          <div class="match-details">
            <p>📍 Venue: ${venue}</p>
          </div>
          <div class="players-list">
            ${playerList.map(p => `<span class="player">${p}</span>`).join("")}
          </div>
          <button>View Details</button>
        `;

        matchContainer.appendChild(card);
      });
    })
    .catch(err => console.error("Error loading matches:", err));
});
