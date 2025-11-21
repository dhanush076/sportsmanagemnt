document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("editProfileForm");

  // Load existing profile data if available
  const user = JSON.parse(localStorage.getItem("userProfile"));
  if (user) {
    document.getElementById("name").value = user.name || "";
    document.getElementById("email").value = user.email || "";
    document.getElementById("branch").value = user.branch || "";
    document.getElementById("year").value = user.year || "";
    document.getElementById("role").value = user.role || "Player";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const reader = new FileReader();
    const file = document.getElementById("photoInput").files[0];

    const saveData = (photoURL = user?.photo || "default.jpg") => {
      const updatedProfile = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        branch: document.getElementById("branch").value,
        year: document.getElementById("year").value,
        role: document.getElementById("role").value,
        photo: photoURL
      };
      localStorage.setItem("userProfile", JSON.stringify(updatedProfile));
      alert("Profile updated successfully!");
      window.location.href = "dashboard.html";
    };

    if (file) {
      reader.onload = () => saveData(reader.result);
      reader.readAsDataURL(file);
    } else {
      saveData();
    }
  });
});
