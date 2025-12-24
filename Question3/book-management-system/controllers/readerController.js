const bookModel = require("../models/bookModel");
const transactionLogger = require("../middlewares/transactionLogger");

const getAvailableBooks = (req, res) => {
  const books = bookModel.getAllBooks().filter((b) => b.status === "available");
  res.status(200).json(books);
};

const borrowBook = (req, res) => {
  const book = bookModel.getBookById(req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  if (book.status === "borrowed")
    return res.status(400).json({ error: "Book already borrowed" });

  const { readerName } = req.body;
  if (!readerName)
    return res.status(400).json({ error: "Please provide readerName" });

  const updates = {
    status: "borrowed",
    borrowedBy: readerName,
    borrowedDate: new Date().toISOString(),
  };
  const updated = bookModel.updateBook(req.params.id, updates);

  transactionLogger("borrowed", updated, readerName);
  res.status(200).json(updated);
};

const returnBook = (req, res) => {
  const book = bookModel.getBookById(req.params.id);
  const readerName = book.borrowedBy;
  const updates = { status: "available", borrowedBy: null, borrowedDate: null };
  const updated = bookModel.updateBook(req.params.id, updates);

  transactionLogger("returned", updated, readerName);
  res.status(200).json(updated);
};

module.exports = { getAvailableBooks, borrowBook, returnBook };
