const Book = require("../models/book");

// === Create Book (POSt )===
const createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).send(book);
  } catch (error) {
    res.status(500).send({
      message: "Failed to create book",
      error: error.message,
    });
  }
};

// === Get all book (GET) ===
const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ _id: -1 });
    res.send(books);
  } catch (error) {
    res.status(500).send({
      message: "Failed to get books",
      error: error.message,
    });
  }
};

// === Get book by ID (GET) ===
const getBookById = async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Book.findById(id);
    res.send(book);
  } catch (error) {
    res.status(500).send({
      message: "Failed to get books",
      error: error.message,
    });
  }
};

// === Get book by Email (GET) ===
const getBookByEmail = async (req, res) => {
  try {
    const email = req.params.email;
    const book = await Book.findOne({ email });
    res.send(book);
  } catch (error) {
    res.status(500).send({
      message: "Failed to get books",
      error: error.message,
    });
  }
};

// === Update book (PUT) ===
const updateBook = async (req, res) => {
  try {
    const id = req.params.id;
    const updateBook = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    res.send(updateBook);
  } catch (error) {
    res.status(500).send({
      message: "Failed to update books",
      error: error.message,
    });
  }
};

// === Delete Book ===
const deleteBook = async (req, res) => {
  try {
    const id = req.params.id;
    const deleteBook = await Book.findByIdAndDelete(id);
    res.send(deleteBook);
  } catch (error) {
    res.status(500).send({
      message: "Failed to delete books",
      error: error.message,
    });
  }
};

module.exports = {
  createBook,
  getBooks,
  getBookById,
  getBookByEmail,
  updateBook,
  deleteBook,
};
