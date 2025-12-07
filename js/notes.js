export function initNotes(root) {
  const STORAGE_KEY = "dashboard.notes.v2";

  let notes = loadNotes();

  root.innerHTML = `
    <div class="notes-toolbar">
      <button class="notes-add">+ Add note</button>
    </div>
    <div class="notes-grid"></div>
  `;

  const addBtn = root.querySelector(".notes-add");
  const grid = root.querySelector(".notes-grid");

  if (!notes.length) {
    notes.push({
      id: Date.now(),
      text: "",
      createdAt: Date.now(),
    });
  }

  render();

  // Add new note
  addBtn.addEventListener("click", () => {
    notes.unshift({
      id: Date.now(),
      text: "",
      createdAt: Date.now(),
    });
    saveNotes();
    render();
  });

  function render() {
    grid.innerHTML = "";

    notes.forEach((note) => {
      const card = document.createElement("article");
      card.className = "notes-card";

      card.innerHTML = `
        <textarea class="notes-textarea">${note.text}</textarea>
        <button class="notes-delete" title="Delete note">✕</button>
      `;

      const textarea = card.querySelector(".notes-textarea");
      const delBtn = card.querySelector(".notes-delete");

      // Update text
      textarea.addEventListener("input", () => {
        note.text = textarea.value;
        saveNotes();
      });

      // Delete note
      delBtn.addEventListener("click", () => {
        notes = notes.filter((n) => n.id !== note.id);
        saveNotes();
        render();
      });

      grid.appendChild(card);
    });
  }

  function saveNotes() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }

  function loadNotes() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }
}