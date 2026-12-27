document.querySelectorAll("[data-toggle]").forEach((button) =>
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.toggle);
    if (!input) return;
    input.type = input.type === "password" ? "text" : "password";
    button.textContent = input.type === "password" ? "◉" : "◎";
  }),
);
document.getElementById("forgotPassword")?.addEventListener("click", (e) => {
  e.preventDefault();
  const msg = document.getElementById("loginMessage");
  if (msg) {
    msg.textContent =
      "Fitur reset password memerlukan email layanan/backend. Hubungi administrator untuk bantuan.";
    msg.className = "message error";
  }
});
