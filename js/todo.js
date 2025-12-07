export function initTodo(root) {
  const STORAGE_KEY = "dashboard.tasks";

  let tasks = loadTasks();

  root.innerHTML = `
    <form class="todo-form">
      <input
        type="text"
        class="todo-input"
        placeholder="Add a task..."
      />
      <button type="submit" class="todo-add-btn">+</button>
    </form>

    <ul class="todo-list"></ul>
  `;

  const form = root.querySelector(".todo-form");
  const input = root.querySelector(".todo-input");
  const list = root.querySelector(".todo-list");

  render();

  // ----------------------
  // EVENT: Add task
  // ----------------------
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    tasks.push({
      id: Date.now(),
      text,
      done: false,
    });

    saveTasks();
    render();
    input.value = "";
  });

  // ----------------------
  // FUNCTIONS
  // ----------------------

  function render() {
    list.innerHTML = "";

    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = "todo-item";

      li.innerHTML = `
        <label class="todo-label">
          <input type="checkbox" ${task.done ? "checked" : ""}>
          <span class="todo-text ${task.done ? "done" : ""}">
            ${task.text}
          </span>
        </label>

        <button class="todo-delete">✕</button>
      `;

      // Toggle done
      li.querySelector("input").addEventListener("change", () => {
        task.done = !task.done;
        saveTasks();
        render();
      });

      // Delete
      li.querySelector(".todo-delete").addEventListener("click", () => {
        tasks = tasks.filter((t) => t.id !== task.id);
        saveTasks();
        render();
      });

      list.appendChild(li);
    });
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function loadTasks() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  }
}