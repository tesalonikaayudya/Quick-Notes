const user = getCurrentUser();
const KEY = "quickNotesData";

function readNotes() {
  const all = JSON.parse(localStorage.getItem(KEY) || "{}");
  return all[user.id] || [];
}

function writeNotes(notes) {
  const all = JSON.parse(localStorage.getItem(KEY) || "{}");
  all[user.id] = notes;
  localStorage.setItem(KEY, JSON.stringify(all));
}

function safe(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

const grid = document.getElementById("notesGrid");
const empty = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const noteCount = document.getElementById("noteCount");

function renderTrash() {
  const q = searchInput.value.trim().toLowerCase();

  const trashNotes = readNotes().filter(
    (n) => n.deletedAt
  );

  const shown = trashNotes.filter(
    (n) =>
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q)
  );

  grid.innerHTML = "";

  noteCount.textContent =
    trashNotes.length + " " +
    (trashNotes.length === 1 ? "note" : "notes");

  empty.hidden = shown.length > 0;

  window.dispatchEvent(
    new CustomEvent("quicknotes:trash-updated", {
      detail: { count: trashNotes.length }
    })
  );

  shown.forEach((n) => {
    const card = document.createElement("article");
    card.className = "note-card " + (n.color || "yellow");

    card.innerHTML = `
      <div class="card-top">
        <label class="trash-check">
          <input
            type="checkbox"
            class="trash-item-check"
            value="${safe(n.id)}"
            aria-label="Pilih ${safe(n.title)}"
          >
          <span></span>
        </label>

        <small>
          Dihapus:
          ${new Date(n.deletedAt).toLocaleDateString("id-ID")}
        </small>
      </div>

      <h2>${safe(n.title)}</h2>
      <p>${safe(n.content)}</p>

      <footer>✦ Catatan terhapus</footer>
    `;

    grid.appendChild(card);
  });
}

searchInput.addEventListener("input", renderTrash);

renderTrash();