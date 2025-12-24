const bookModel = require("../models/bookModel");

const getAll = (req, res) => {
  const books = bookModel.getAllBooks();
  res.status(200).json(books);
};

const addBook = (req, res) => {
  const { title, author, genre, publishedYear } = req.body;
  if (!title || !author || !genre || !publishedYear) {
    return res
      .status(400)
      .json({ error: "Please provide all required fields" });
  }
  const newBook = bookModel.addBook({ title, author, genre, publishedYear });
  res.status(201).json(newBook);
};

const updateBook = (req, res) => {
  const updates = req.body;
  const updated = bookModel.updateBook(req.params.id, updates);
  if (!updated) return res.status(404).json({ error: "Book not found" });
  res.status(200).json(updated);
};

const deleteBook = (req, res) => {
  const deleted = bookModel.deleteBook(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Book not found" });
  res.status(200).json({ message: "Book deleted", deleted });
};

module.exports = { getAll, addBook, updateBook, deleteBook };
