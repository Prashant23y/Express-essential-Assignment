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

function getAllBooks() {
  const db = readDB();
  return db.books;
}

function getBookById(id) {
  const db = readDB();
  return db.books.find((b) => b.id === Number(id));
}

function addBook(book) {
  const db = readDB();
  const newId = db.books.length ? db.books[db.books.length - 1].id + 1 : 1;
  const newBook = { id: newId, status: "available", ...book };
  db.books.push(newBook);
  writeDB(db);
  return newBook;
}

function updateBook(id, updates) {
  const db = readDB();
  const idx = db.books.findIndex((b) => b.id === Number(id));
  if (idx === -1) return null;
  db.books[idx] = { ...db.books[idx], ...updates };
  writeDB(db);
  return db.books[idx];
}

function deleteBook(id) {
  const db = readDB();
  const idx = db.books.findIndex((b) => b.id === Number(id));
  if (idx === -1) return null;
  const removed = db.books.splice(idx, 1);
  writeDB(db);
  return removed[0];
}

module.exports = {
  getAllBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
};
