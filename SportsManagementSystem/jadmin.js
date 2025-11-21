function showSection(id) {
  document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  document.querySelectorAll('.sidebar ul li').forEach(li => li.classList.remove('active'));
  event.target.classList.add('active');
}

// Logout (you can later add redirect)
function logout() {
  alert("Logged out successfully!");
  window.location.href = "index.html";
}

// Add Match Functionality
const matchForm = document.getElementById("matchForm");
const matchTable = document.querySelector("#matchTable tbody");
let matchId = 1;

matchForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const matchData = {
    id: matchId++,
    name: document.getElementById("matchName").value,
    date: document.getElementById("matchDate").value,
    time: document.getElementById("matchTime").value,
    venue: document.getElementById("venue").value,
    teamA: document.getElementById("teamA").value,
    teamB: document.getElementById("teamB").value,
    status: document.getElementById("status").value,
  };

  const row = `<tr>
    <td>${matchData.id}</td>
    <td>${matchData.name}</td>
    <td>${matchData.date}</td>
    <td>${matchData.time}</td>
    <td>${matchData.venue}</td>
    <td>${matchData.teamA}</td>
    <td>${matchData.teamB}</td>
    <td>${matchData.status}</td>
    <td>
      <button class="edit">Edit</button>
      <button class="delete">Delete</button>
    </td>
  </tr>`;

  matchTable.insertAdjacentHTML("beforeend", row);
  matchForm.reset();

  // Update dashboard count
  document.getElementById("matchCount").textContent =
    matchTable.rows.length;
});
