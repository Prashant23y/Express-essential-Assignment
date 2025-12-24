const express = require("express");
const router = express.Router();
const readerController = require("../controllers/readerController");
const returnCheck = require("../middlewares/returnCheckMiddleware");

router.get("/books", readerController.getAvailableBooks);
router.post("/borrow/:id", readerController.borrowBook);
router.post("/return/:id", returnCheck, readerController.returnBook);

module.exports = router;
