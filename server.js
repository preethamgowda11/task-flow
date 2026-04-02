const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let tasks = [];

// CREATE
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Task cannot be empty" });
  }

  const newTask = {
    id: Date.now(),
    title: title.trim(),
    status: "pending"
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// READ
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// UPDATE (Edit task)
app.put("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Task cannot be empty" });
  }

  let found = false;

  tasks = tasks.map(task => {
    if (task.id === id) {
      found = true;
      return { ...task, title: title.trim() };
    }
    return task;
  });

  if (!found) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json({ message: "Task updated successfully" });
});

// TOGGLE STATUS
app.patch("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.map(task =>
    task.id === id
      ? { ...task, status: task.status === "pending" ? "done" : "pending" }
      : task
  );

  res.json({ message: "Status updated" });
});

// DELETE
app.delete("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const newTasks = tasks.filter(task => task.id !== id);

  if (newTasks.length === tasks.length) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks = newTasks;

  res.json({ message: "Task deleted successfully" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});