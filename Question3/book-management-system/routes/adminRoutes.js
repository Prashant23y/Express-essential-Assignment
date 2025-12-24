const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

router.get("/books", adminController.getAll);
router.post("/books", adminController.addBook);
router.patch("/books/:id", adminController.updateBook);
router.delete("/books/:id", adminController.deleteBook);

module.exports = router;
