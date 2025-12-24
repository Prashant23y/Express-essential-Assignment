const fs = require("fs");
const path = require("path");
const dbPath = path.join(__dirname, "../db.json");

function readDB() {
  return JSON.parse(fs.readFileSync(dbPath, "utf8"));
}

function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

function getAllEmployees() {
  return readDB().employees;
}

function getEmployeeById(id) {
  return getAllEmployees().find((emp) => emp.id === Number(id));
}

function addEmployee(emp) {
  const db = readDB();
  const newId = db.employees.length
    ? db.employees[db.employees.length - 1].id + 1
    : 1;
  const newEmp = { id: newId, status: "active", ...emp };
  db.employees.push(newEmp);
  writeDB(db);
  return newEmp;
}

function updateEmployee(id, updates) {
  const db = readDB();
  const idx = db.employees.findIndex((emp) => emp.id === Number(id));
  if (idx === -1) return null;
  db.employees[idx] = { ...db.employees[idx], ...updates };
  writeDB(db);
  return db.employees[idx];
}

function deleteEmployee(id) {
  const db = readDB();
  const idx = db.employees.findIndex((emp) => emp.id === Number(id));
  if (idx === -1) return null;
  const removed = db.employees.splice(idx, 1);
  writeDB(db);
  return removed[0];
}

module.exports = {
  getAllEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
};
