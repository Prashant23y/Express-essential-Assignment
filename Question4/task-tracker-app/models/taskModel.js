const fs = require("fs");
const path = require("path");
const dbPath = path.join(__dirname, "../tasks.json");

function readDB() {
  const raw = fs.readFileSync(dbPath, "utf8");
  return JSON.parse(raw);
}

function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

function getAllTasks() {
  const db = readDB();
  return db.tasks;
}

function getTaskById(id) {
  const db = readDB();
  return db.tasks.find((t) => t.id === Number(id));
}

function addTask(task) {
  const db = readDB();
  const newId = db.tasks.length ? db.tasks[db.tasks.length - 1].id + 1 : 1;
  const newTask = { id: newId, status: "pending", ...task };
  db.tasks.push(newTask);
  writeDB(db);
  return newTask;
}

function updateTask(id, updates) {
  const db = readDB();
  const idx = db.tasks.findIndex((t) => t.id === Number(id));
  if (idx === -1) return null;
  db.tasks[idx] = { ...db.tasks[idx], ...updates };
  writeDB(db);
  return db.tasks[idx];
}

function deleteTask(id) {
  const db = readDB();
  const idx = db.tasks.findIndex((t) => t.id === Number(id));
  if (idx === -1) return null;
  const removed = db.tasks.splice(idx, 1);
  writeDB(db);
  return removed[0];
}

function filterTasksByTag(tag) {
  const tasks = getAllTasks();
  return tasks.filter((t) => t.tag.toLowerCase() === tag.toLowerCase());
}

module.exports = {
  getAllTasks,
  getTaskById,
  addTask,
  updateTask,
  deleteTask,
  filterTasksByTag,
};
