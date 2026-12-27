const user = getCurrentUser();
const KEY = "quickNotesData";

function readNotes() {
  const all = JSON.parse(localStorage.getItem(KEY) || "{}");
  const notes = all[user.id] || [];

  return notes.map((n) => ({
    ...n,
    pinned: n.pinned ?? false,
    deletedAt: n.deletedAt ?? null,
  }));
}

function writeNotes(notes) {
  const all = JSON.parse(localStorage.getItem(KEY) || "{}");
  all[user.id] = notes;
  localStorage.setItem(KEY, JSON.stringify(all));
}

function safe(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
}

const grid = document.getElementById("notesGrid");
const searchInput = document.getElementById("searchInput");
const noteCount = document.getElementById("noteCount");
const newNoteBtn = document.getElementById("newNoteBtn");
const emptyCreateBtn = document.getElementById("emptyCreateBtn");
const noteForm = document.getElementById("noteForm");
const dialogTitle = document.getElementById("dialogTitle");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const noteColor = document.getElementById("noteColor");
const closeDialog = document.getElementById("closeDialog");
const empty = document.getElementById("emptyState");
const dialog = document.getElementById("noteDialog");

let editing = null;

function render() {
  const q = searchInput.value.trim().toLowerCase();
  const all = readNotes();

  const activeNotes = all.filter((n) => !n.deletedAt);

  const shown = activeNotes
    .filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q),
    )
    .sort((a, b) => {
      if (a.pinned !== b.pinned) {
        return Number(b.pinned) - Number(a.pinned);
      }

      return b.updatedAt - a.updatedAt;
    });

  grid.innerHTML = "";

  noteCount.textContent =
    activeNotes.length +
    " " +
    (activeNotes.length === 1 ? "note" : "notes");

  empty.hidden = shown.length > 0;
  window.dispatchEvent(new CustomEvent("quicknotes:updated", {detail:{notes:all}}));

  shown.forEach((n) => {
    const card = document.createElement("article");
    card.className = "note-card " + (n.color || "yellow");

    card.innerHTML = `
      <div class="card-top">
        <small>
          ${new Date(n.updatedAt).toLocaleDateString("id-ID")}
          ${n.pinned ? " 📌" : ""}
        </small>

        <span>
          <button
            data-pin="${n.id}"
            aria-label="${n.pinned ? "Unpin" : "Pin"}"
            title="${n.pinned ? "Unpin note" : "Pin note"}"
          >
            ${n.pinned ? "📌" : "📍"}
          </button>

          <button
            data-edit="${n.id}"
            aria-label="Edit"
            title="Edit note"
          >✎</button>

          <button
            data-delete="${n.id}"
            aria-label="Move to Trash"
            title="Move to Trash"
          >×</button>
        </span>
      </div>

      <h2>${safe(n.title)}</h2>
      <p>${safe(n.content)}</p>

      <footer>✦ Personal note</footer>
    `;

    grid.appendChild(card);
  });
}

function openNote(n) {
  editing = n ? n.id : null;

  dialogTitle.textContent = n ? "Edit note" : "New note";
  noteTitle.value = n ? n.title : "";
  noteContent.value = n ? n.content : "";
  noteColor.value = n ? n.color : "yellow";

  dialog.showModal();
  noteTitle.focus();
}

newNoteBtn?.addEventListener("click", () => openNote());
emptyCreateBtn?.addEventListener("click", () => openNote());

closeDialog?.addEventListener("click", () => dialog.close());

searchInput.addEventListener("input", render);

noteForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const notes = readNotes();
  const oldNote = editing
    ? notes.find((n) => n.id === editing)
    : null;

  const item = {
    id: editing || Date.now().toString(),
    title: noteTitle.value.trim(),
    content: noteContent.value.trim(),
    color: noteColor.value,
    pinned: oldNote ? oldNote.pinned : false,
    deletedAt: null,
    updatedAt: Date.now(),
  };

  if (editing) {
    const i = notes.findIndex((n) => n.id === editing);

    if (i >= 0) {
      notes[i] = item;
    }
  } else {
    notes.push(item);
  }

  writeNotes(notes);

  dialog.close();
  noteForm.reset();
  editing = null;

  render();
});

grid.addEventListener("click", (e) => {
  const pin = e.target.closest("[data-pin]");
  const edit = e.target.closest("[data-edit]");
  const del = e.target.closest("[data-delete]");

  const notes = readNotes();

  if (pin) {
    const note = notes.find(
      (n) => n.id === pin.dataset.pin,
    );

    if (note) {
      note.pinned = !note.pinned;
      writeNotes(notes);
      render();
    }

    return;
  }

  if (edit) {
    const note = notes.find(
      (n) => n.id === edit.dataset.edit && !n.deletedAt,
    );

    if (note) openNote(note);

    return;
  }

  if (del && confirm("Pindahkan catatan ini ke Trash?")) {
    const note = notes.find(
      (n) => n.id === del.dataset.delete,
    );

    if (note) {
      note.deletedAt = Date.now();
      note.pinned = false;

      writeNotes(notes);
      render();
    }
  }
});

render();
