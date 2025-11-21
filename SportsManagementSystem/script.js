// ✅ Show correct section
function showSection(id) {
  document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  document.querySelectorAll('.sidebar li').forEach(li => li.classList.remove('active'));
  event.target.classList.add('active');
}

// ✅ Load user details when dashboard opens
document.addEventListener("DOMContentLoaded", () => {
  const storedUser = JSON.parse(localStorage.getItem("registeredUser"));
  const loggedInUser = localStorage.getItem("loggedInUser");

  if (!storedUser || !loggedInUser) {
    alert("Please log in first!");
    window.location.href = "userlogin.html";
    return;
  }

  // Display name and email
  const welcome = document.getElementById("welcomeName");
  const profileInfo = document.querySelector(".profile-card div");

  welcome.textContent = `Welcome, ${storedUser.fullname}!`;

  profileInfo.innerHTML = `
    <h2>Welcome, ${storedUser.fullname}!</h2>
    <p>Username: ${storedUser.username}</p>
    <p>Email: ${storedUser.email}</p>
    <p>Role: Player</p>
  `;

  // Load registered matches (if any saved earlier)
  const savedMatches = JSON.parse(localStorage.getItem(`matches_${loggedInUser}`)) || [];
  savedMatches.forEach(m => addMatchRow(m.match, m.date, m.venue));
});

// ✅ Match registration
const matchForm = document.getElementById('matchForm');
const registeredTable = document.querySelector('#registeredTable tbody');

matchForm.addEventListener('submit', e => {
  e.preventDefault();

  const match = document.getElementById('matchName').value.trim();
  const date = document.getElementById('matchDate').value;
  const venue = document.getElementById('venue').value.trim();

  if (!match || !date || !venue) return alert("Please fill all fields!");

  addMatchRow(match, date, venue);
  saveMatchToLocal(match, date, venue);

  matchForm.reset();
  alert("✅ Match registered successfully!");
});

function addMatchRow(match, date, venue) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${match}</td>
    <td>${date}</td>
    <td>${venue}</td>
    <td>Registered</td>
    <td><button onclick="cancelMatch(this)">Cancel</button></td>
  `;
  registeredTable.appendChild(tr);
}

function saveMatchToLocal(match, date, venue) {
  const loggedInUser = localStorage.getItem("loggedInUser");
  const savedMatches = JSON.parse(localStorage.getItem(`matches_${loggedInUser}`)) || [];
  savedMatches.push({ match, date, venue });
  localStorage.setItem(`matches_${loggedInUser}`, JSON.stringify(savedMatches));
}

function cancelMatch(btn) {
  const row = btn.closest('tr');
  const match = row.children[0].textContent;
  const loggedInUser = localStorage.getItem("loggedInUser");

  // Remove from localStorage
  let savedMatches = JSON.parse(localStorage.getItem(`matches_${loggedInUser}`)) || [];
  savedMatches = savedMatches.filter(m => m.match !== match);
  localStorage.setItem(`matches_${loggedInUser}`, JSON.stringify(savedMatches));

  row.remove();
  alert("❌ Match registration cancelled.");
}

// ✅ Feedback form
document.getElementById('feedbackForm').addEventListener('submit', e => {
  e.preventDefault();
  const msg = document.getElementById('feedbackText').value.trim();
  const user = localStorage.getItem("loggedInUser");
  if (msg) {
    localStorage.setItem(`feedback_${user}`, msg);
    document.getElementById('feedbackMsg').innerText = "✅ Thank you for your feedback!";
    document.getElementById('feedbackText').value = '';
  }
});

// ✅ Logout function
function logout() {
  alert("Logged out successfully!");
  localStorage.removeItem("loggedInUser");
  window.location.href = "userlogin.html";
}
