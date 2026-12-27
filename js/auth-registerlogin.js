const KEY = "quickNotesUsers";
function getUsers() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Gagal membaca data akun:", error);
    return [];
  }
}
function showMessage(id, message, success = false) {
  const element = document.getElementById(id);

  if (!element) return;

  element.textContent = message;
  element.className = "message " + (success ? "success" : "error");
}

const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document
      .getElementById("regEmail")
      .value.trim()
      .toLowerCase();
    const username = document.getElementById("regUsername").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmation = document.getElementById("regConfirmPassword")?.value;

    const list = getUsers();
    if (!name || !email || !username || !password) {
      return showMessage("registerMessage", "Semua kolom wajib diisi.");
    }

    if (password.length < 6) {
      return showMessage("registerMessage", "Password minimal 6 karakter.");
    }
    if (confirmation !== undefined && password !== confirmation) {
      return showMessage("registerMessage", "Konfirmasi password belum sama.");
    }

    const exists = list.some(
      (u) =>
        (u.email || "").toLowerCase() === email ||
        (u.username || "").toLowerCase() === username.toLowerCase(),
    );

    if (exists) {
      return showMessage(
        "registerMessage",
        "Username atau email sudah digunakan.",
      );
    }

    const newUser = {
      id: Date.now().toString(),
      name: name,
      email: email,
      username: username,
      password: password,
    };

    list.push(newUser);

    try {
      localStorage.setItem(KEY, JSON.stringify(list));

      showMessage(
        "registerMessage",
        "Akun berhasil dibuat. Mengarahkan ke login...",
        true,
      );

      registerForm.reset();

      setTimeout(() => {
        location.href = "login.html";
      }, 1000);
    } catch (error) {
      showMessage(
        "registerMessage",
        "Gagal menyimpan akun. Periksa penyimpanan browser.",
      );
    }
  });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const identity = document
      .getElementById("loginIdentity")
      .value.trim()
      .toLowerCase();

    const password = document.getElementById("loginPassword").value;

    const list = getUsers();
    const user = list.find((u) => {
      const email = (u.email || "").toLowerCase();
      const username = (u.username || "").toLowerCase();

      return (
        (email === identity || username === identity) && u.password === password
      );
    });

    if (!user) {
      return showMessage(
        "loginMessage",
        "Username/email atau password belum sesuai.",
      );
    }

    try {
      localStorage.setItem("quickNotesCurrentUser", user.id);
      if (document.getElementById("rememberMe")?.checked) {
        localStorage.setItem("quickNotesRememberedUser", user.id);
      } else {
        localStorage.removeItem("quickNotesRememberedUser");
      }

      location.href = "dashboard.html";
    } catch (error) {
      showMessage(
        "loginMessage",
        "Gagal menyimpan sesi login. Periksa browser.",
      );
    }
  });
}
