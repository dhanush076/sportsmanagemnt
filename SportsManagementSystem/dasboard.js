document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("userProfile"));

  if (user) {
    document.getElementById("welcomeName").textContent = `Welcome, ${user.name || 'Player'}!`;
    document.getElementById("role").textContent = `Role: ${user.role || 'Player'}`;
    document.getElementById("email").textContent = `Email: ${user.email || 'Not provided'}`;
    document.getElementById("details").textContent = `Branch: ${user.branch || '-'} | Year: ${user.year || '-'}`;
    document.getElementById("profilePhoto").src = user.photo || "default.jpg";
  }

  document.getElementById("editProfileBtn").addEventListener("click", () => {
    window.location.href = "edit_profile.html";
  });
});
