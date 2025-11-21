document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("tournamentForm");
  const tableBody = document.querySelector("#tournamentTable tbody");

  function saveToCSV(tournaments) {
    const header = "Name,Start Date,End Date,Entry Fee,Max Teams\n";
    const rows = tournaments.map(t => Object.values(t).join(",")).join("\n");
    const csvContent = header + rows;

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tournaments.csv";
    link.click();
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const tournament = {
      name: document.getElementById("tournamentName").value,
      startDate: document.getElementById("startDate").value,
      endDate: document.getElementById("endDate").value,
      entryFee: document.getElementById("entryFee").value,
      maxTeams: document.getElementById("maxTeams").value
    };

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${tournament.name}</td>
      <td>${tournament.startDate}</td>
      <td>${tournament.endDate}</td>
      <td>₹${tournament.entryFee}</td>
      <td>${tournament.maxTeams}</td>
    `;
    tableBody.appendChild(row);

    const existing = JSON.parse(localStorage.getItem("tournaments") || "[]");
    existing.push(tournament);
    localStorage.setItem("tournaments", JSON.stringify(existing));

    saveToCSV(existing);
    form.reset();
  });

  const saved = JSON.parse(localStorage.getItem("tournaments") || "[]");
  saved.forEach(t => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${t.name}</td>
      <td>${t.startDate}</td>
      <td>${t.endDate}</td>
      <td>₹${t.entryFee}</td>
      <td>${t.maxTeams}</td>
    `;
    tableBody.appendChild(row);
  });
});
