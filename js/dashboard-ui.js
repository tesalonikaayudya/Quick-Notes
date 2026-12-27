(() => {
  const stats = () => {
    if (typeof readNotes !== "function") return;
    const all = readNotes(),
      active = all.filter((n) => !n.deletedAt),
      trash = all.filter((n) => n.deletedAt),
      now = new Date();
    const month = active.filter((n) => {
      const d = new Date(n.updatedAt);
      return (
        d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
      );
    });
    document.getElementById("statTotal").textContent = active.length;
    document.getElementById("statPinned").textContent = active.filter(
      (n) => n.pinned,
    ).length;
    document.getElementById("statTrash").textContent = trash.length;
    document.getElementById("statMonth").textContent = month.length;
  };
  stats();
  window.addEventListener("quicknotes:updated", stats);
  const grid = document.getElementById("notesGrid");
  document.getElementById("gridViewBtn")?.addEventListener("click", () => {
    grid.classList.remove("list-view");
    document.getElementById("gridViewBtn").classList.add("active");
    document.getElementById("listViewBtn").classList.remove("active");
  });
  document.getElementById("listViewBtn")?.addEventListener("click", () => {
    grid.classList.add("list-view");
    document.getElementById("listViewBtn").classList.add("active");
    document.getElementById("gridViewBtn").classList.remove("active");
  });
  document.getElementById("notificationBtn")?.addEventListener("click", () => {
    const old = document.querySelector(".notification-popover");
    if (old) {
      old.remove();
      return;
    }
    const box = document.createElement("div");
    box.className = "notification-popover glass-panel";
    box.innerHTML =
      "<b>Notifikasi</b><p>Selamat datang di ruang catatanmu.</p><small>Semua ide pentingmu tersimpan di sini.</small>";
    document.querySelector(".workspace-top").appendChild(box);
  });
})();
