const fs = require("fs");
const path = require("path");
const dbPath = path.join(__dirname, "../db.json");

function readDB() {
  const raw = fs.readFileSync(dbPath, "utf8");
  return JSON.parse(raw);
}

function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

function getAllTickets() {
  const db = readDB();
  return db.tickets;
}

function getTicketById(id) {
  const db = readDB();
  return db.tickets.find((t) => t.id === Number(id));
}

function addTicket(ticket) {
  const db = readDB();
  const newId = db.tickets.length
    ? db.tickets[db.tickets.length - 1].id + 1
    : 1;
  const newTicket = { id: newId, ...ticket };
  db.tickets.push(newTicket);
  writeDB(db);
  return newTicket;
}

function updateTicketById(id, updates) {
  const db = readDB();
  const idx = db.tickets.findIndex((t) => t.id === Number(id));
  if (idx === -1) return null;
  db.tickets[idx] = { ...db.tickets[idx], ...updates };
  writeDB(db);
  return db.tickets[idx];
}

function deleteTicketById(id) {
  const db = readDB();
  const idx = db.tickets.findIndex((t) => t.id === Number(id));
  if (idx === -1) return null;
  const removed = db.tickets.splice(idx, 1);
  writeDB(db);
  return removed[0];
}

module.exports = {
  getAllTickets,
  getTicketById,
  addTicket,
  updateTicketById,
  deleteTicketById,
};
