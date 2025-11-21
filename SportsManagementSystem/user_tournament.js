document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("tournamentContainer");

  fetch("tournaments.csv")
    .then(response => response.text())
    .then(data => {
      const lines = data.trim().split("\n");
      lines.shift(); // remove header

      lines.forEach(line => {
        const [name, start, end, fee, teams] = line.split(",");
        const card = document.createElement("div");
        card.classList.add("tournament-card");

        card.innerHTML = `
          <h2>${name}</h2>
          <p>📅 ${start} - ${end}</p>
          <p>💰 Entry Fee: ₹${fee}</p>
          <p>👥 Max Teams: ${teams}</p>
          <button class="joinBtn">Join</button>
        `;

        card.querySelector(".joinBtn").addEventListener("click", () => {
          alert(`You joined ${name}!`);
        });

        container.appendChild(card);
      });
    })
    .catch(err => console.error("Error loading tournaments:", err));
});
