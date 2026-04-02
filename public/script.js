const API = "/api/tasks";

async function loadTasks() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  data.forEach(task => {
    const div = document.createElement("div");
    div.className = "task";

    div.innerHTML = `
      <span class="${task.status === "done" ? "done" : ""}">
        ${task.title}
      </span>
      <div class="actions">
        <button class="edit" onclick="editTask(${task.id})">Edit</button>
        <button class="toggle" onclick="toggleTask(${task.id})">Done</button>
        <button class="delete" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    list.appendChild(div);
  });
}

// CREATE
async function addTask() {
  const input = document.getElementById("taskInput");

  if (!input.value) return;

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title: input.value })
  });

  input.value = "";
  loadTasks();
}

// UPDATE (Edit)
async function editTask(id) {
  const newTitle = prompt("Edit your task:");

  if (!newTitle) return;

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title: newTitle })
  });

  loadTasks();
}

// TOGGLE
async function toggleTask(id) {
  await fetch(`${API}/${id}`, {
    method: "PATCH"
  });

  loadTasks();
}

// DELETE
async function deleteTask(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  loadTasks();
}

// LOAD ON START
loadTasks();