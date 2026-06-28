const express = require("express");
const {
  createBook,
  getBooks,
  getBookById,
  getBookByEmail,
  updateBook,
  deleteBook,
  allBookForPagination,
  allBooksForCount,
} = require("../controllers/bookController");

const router = express.Router();

// === Create user ===
router.post("/", createBook);

// === Get all Book ===
router.get("/", getBooks);

// === Get Book by ID ===
router.get("/id/:id", getBookById);

// === Get Book by Email ===
router.get("/email/:email", getBookByEmail);

// === Update Book ===
router.put("/:id", updateBook);

// === Delete Book ===
router.delete("/:id", deleteBook);

// === Get all Book for pagination  ===
router.get("/all-books", allBookForPagination);

// === Get all Book for count data ===
router.get("/books-count", allBooksForCount);

module.exports = router;
