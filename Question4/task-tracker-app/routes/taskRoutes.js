const express = require("express");
const router = express.Router();
const taskModel = require("../models/taskModel");

router.get("/tasks", (req, res) => {
  const tasks = taskModel.getAllTasks();
  res.status(200).json(tasks);
});

router.get("/tasks/filter", (req, res) => {
  const { tag } = req.query;
  if (!tag) return res.status(400).json({ error: "Tag query is required" });
  const filtered = taskModel.filterTasksByTag(tag);
  res.status(200).json(filtered);
});

router.post("/tasks", (req, res) => {
  const { title, description, tag, priority } = req.body;
  if (!title || !description || !tag || !priority) {
    return res.status(400).json({ error: "All fields are required" });
  }
  const newTask = taskModel.addTask({ title, description, tag, priority });
  res.status(201).json(newTask);
});

router.put("/tasks/:id", (req, res) => {
  const updates = req.body;
  const updated = taskModel.updateTask(req.params.id, updates);
  if (!updated) return res.status(404).json({ error: "Task not found" });
  res.status(200).json(updated);
});

router.delete("/tasks/:id", (req, res) => {
  const deleted = taskModel.deleteTask(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Task not found" });
  res.status(200).json({ message: "Task deleted", deleted });
});

module.exports = router;
