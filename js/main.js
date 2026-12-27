function getCurrentUser() {
  const id = localStorage.getItem("quickNotesCurrentUser");
  try {
    return (
      JSON.parse(localStorage.getItem("quickNotesUsers") || "[]").find(
        (u) => u.id === id,
      ) || null
    );
  } catch {
    return null;
  }
}
function logout() {
  localStorage.removeItem("quickNotesCurrentUser");
  location.href = "login.html";
}
const currentUser = getCurrentUser();
if (document.body.classList.contains("app") && !currentUser)
  location.replace("login.html");
const welcomeUser = document.getElementById("welcomeUser"),
  welcomeName = document.getElementById("welcomeName"),
  topAvatar = document.getElementById("topAvatar");
if (currentUser) {
  const first = (currentUser.name || "teman").trim().split(/\\s+/)[0];
  if (welcomeUser) welcomeUser.textContent = "Halo, " + first;
  if (welcomeName) welcomeName.textContent = first;
  if (topAvatar) {
    topAvatar.textContent = first.charAt(0).toUpperCase();
    const av = localStorage.getItem("quickNotesAvatar:" + currentUser.id);
    if (av) {
      topAvatar.style.backgroundImage = `url(${av})`;
      topAvatar.style.backgroundSize = "cover";
      topAvatar.textContent = "";
    }
  }
}
document.getElementById("logoutBtn")?.addEventListener("click", logout);
document.getElementById("profileLogout")?.addEventListener("click", logout);
const profileForm = document.getElementById("profileForm");
if (profileForm && currentUser) {
  const nameEl = document.getElementById("profileName"),
    emailEl = document.getElementById("profileEmail"),
    usernameEl = document.getElementById("profileUsername"),
    avatarEl = document.getElementById("profileAvatar"),
    messageEl = document.getElementById("profileMessage");
  nameEl.value = currentUser.name || "";
  emailEl.value = currentUser.email || "";
  usernameEl.value = currentUser.username || "";
  avatarEl.textContent = (currentUser.name || "Q").charAt(0).toUpperCase();
  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameEl.value.trim(),
      email = emailEl.value.trim().toLowerCase();
    let users = [];
    try {
      users = JSON.parse(localStorage.getItem("quickNotesUsers") || "[]");
    } catch {}
    if (
      users.some(
        (u) =>
          u.id !== currentUser.id && (u.email || "").toLowerCase() === email,
      )
    ) {
      messageEl.textContent = "Email sudah digunakan.";
      messageEl.className = "message error";
      return;
    }
    localStorage.setItem(
      "quickNotesUsers",
      JSON.stringify(
        users.map((u) => (u.id === currentUser.id ? { ...u, name, email } : u)),
      ),
    );
    avatarEl.textContent = name.charAt(0).toUpperCase();
    messageEl.textContent = "Profil berhasil diperbarui.";
    messageEl.className = "message success";
    if (welcomeUser) welcomeUser.textContent = "Halo, " + name.split(/\\s+/)[0];
  });
}

const avatarInput = document.getElementById("avatarInput");
const profileAvatar = document.getElementById("profileAvatar");
const profileCancel = document.getElementById("cancelProfile");
const profileSnapshot = currentUser
  ? { name: currentUser.name || "", email: currentUser.email || "" }
  : null;
if (profileAvatar && currentUser) {
  const savedAvatar = localStorage.getItem(
    "quickNotesAvatar:" + currentUser.id,
  );
  if (savedAvatar) {
    profileAvatar.style.backgroundImage = `url(${savedAvatar})`;
    profileAvatar.classList.add("has-photo");
    profileAvatar.textContent = "";
  }
}
avatarInput?.addEventListener("change", () => {
  const file = avatarInput.files?.[0];
  if (!file || !currentUser) return;
  if (!file.type.startsWith("image/")) return alert("Pilih file gambar.");
  if (file.size > 2 * 1024 * 1024) return alert("Ukuran foto maksimal 2 MB.");
  const reader = new FileReader();
  reader.onload = () => {
    try {
      localStorage.setItem("quickNotesAvatar:" + currentUser.id, reader.result);
      profileAvatar.style.backgroundImage = `url(${reader.result})`;
      profileAvatar.classList.add("has-photo");
      profileAvatar.textContent = "";
      if (topAvatar) {
        topAvatar.style.backgroundImage = `url(${reader.result})`;
        topAvatar.textContent = "";
      }
    } catch {
      alert("Foto tidak dapat disimpan. Ukuran file mungkin terlalu besar.");
    }
  };
  reader.readAsDataURL(file);
});
profileCancel?.addEventListener("click", () => {
  if (!currentUser) return;
  let latest = currentUser;
  try {
    latest =
      JSON.parse(localStorage.getItem("quickNotesUsers") || "[]").find(
        (u) => u.id === currentUser.id,
      ) || currentUser;
  } catch {}
  document.getElementById("profileName").value = latest.name || "";
  document.getElementById("profileEmail").value = latest.email || "";
  document.getElementById("profileMessage").textContent =
    "Perubahan yang belum disimpan dibatalkan.";
  document.getElementById("profileMessage").className = "message";
});
