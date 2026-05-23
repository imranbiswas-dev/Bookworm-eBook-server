const express = require("express");
const { createBook, getBooks, getBookById } = require("../controllers/bookController");

const router = express.Router();

// === Create user ===
router.post("/", createBook);

// === Get all Book ===
router.get("/", getBooks);

// === Get Book by ID ===
router.get("/:id", getBookById)

module.exports = router;
