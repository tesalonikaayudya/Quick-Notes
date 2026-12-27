(() => {
  const selected = () =>
    [...document.querySelectorAll(".trash-item-check:checked")].map(
      (x) => x.value,
    );
  const all = () => readNotes();
  const save = (items) => {
    writeNotes(items);
    renderTrash();
  };
  document
    .getElementById("selectAllTrash")
    ?.addEventListener("change", (e) =>
      document
        .querySelectorAll(".trash-item-check")
        .forEach((x) => (x.checked = e.target.checked)),
    );
  document.getElementById("notesGrid")?.addEventListener("change", (e) => {
    if (e.target.matches(".trash-item-check")) {
      const checks = [...document.querySelectorAll(".trash-item-check")];
      document.getElementById("selectAllTrash").checked =
        checks.length > 0 && checks.every((x) => x.checked);
    }
  });
  document.getElementById("restoreSelected")?.addEventListener("click", () => {
    const ids = selected();
    if (!ids.length) return alert("Pilih catatan yang ingin dipulihkan.");
    save(
      all().map((n) => (ids.includes(n.id) ? { ...n, deletedAt: null } : n)),
    );
  });
  document.getElementById("deleteSelected")?.addEventListener("click", () => {
    const ids = selected();
    if (!ids.length) return alert("Pilih catatan yang ingin dihapus.");
    if (confirm(`Hapus permanen ${ids.length} catatan terpilih?`))
      save(all().filter((n) => !ids.includes(n.id)));
  });
  document.getElementById("emptyTrash")?.addEventListener("click", () => {
    if (!all().some((n) => n.deletedAt))
      return alert("Tempat sampah sudah kosong.");
    if (confirm("Kosongkan seluruh tempat sampah secara permanen?"))
      save(all().filter((n) => !n.deletedAt));
  });
})();
