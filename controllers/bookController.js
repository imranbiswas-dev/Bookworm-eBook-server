const Book = require("../models/book");

// === Create Book (POST) ===
const createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).send(book);
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to create book", error: error.message });
  }
};

// === Get all books (GET) ===
const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ _id: -1 });
    res.send(books);
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to get books", error: error.message });
  }
};

// === Get book by ID (GET) ===
const getBookById = async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Book.findById(id);
    res.send(book);
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to get book", error: error.message });
  }
};

// === Get books by Email (GET) ===
const getBookByEmail = async (req, res) => {
  try {
    const email = req.params.email;
    const books = await Book.find({ email });
    res.send(books);
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to get books", error: error.message });
  }
};

// === Update book (PUT) ===
const updateBook = async (req, res) => {
  try {
    const id = req.params.id;
    const updatedBook = await Book.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    res.send(updatedBook);
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to update book", error: error.message });
  }
};

// === Delete Book (DELETE) ===
const deleteBook = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedBook = await Book.findByIdAndDelete(id);
    res.send(deletedBook);
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to delete book", error: error.message });
  }
};

// === Get all books  for Pagination ===
const allBookForPagination = async (req, res) => {
  try {
    const size = parseInt(req.query.size);
    const page = parseInt(req.query.page) - 1;
    const sort = req.query.sort;
    const filter = req.query.filter;
    const search = req.query.search;

    // === Sort by Price ===
    let sortOption = {};
    if (sort) {
      sortOption.discountPrice = sort === "lowToHigh" ? 1 : -1;
    }

    // === Filter by Genre ===
    let query = {
      title: { $regex: search, $options: "i" },
    };
    if (filter) query.genre = filter;

    const result = await Book.find(query)
      .sort(sortOption)
      .skip(page * size)
      .limit(size);
    res.send(result);
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to get all book", error: error.message });
  }
};

// === GEt Count books data ===
const allBooksForCount = async (req, res) => {
  try {
    const filter = req.query.filter;
    const search = req.query.search;

    let query = {
      title: { $regex: search, $options: "i" },
    };
    if (filter) {
      query.genre = filter;
    }

    const result = await Book.countDocuments(query);
    res.send(result);
  } catch (error) {
    res
      .status(500)
      .send({ message: "Failed to count all book", error: error.message });
  }
};

module.exports = {
  createBook,
  getBooks,
  getBookById,
  getBookByEmail,
  updateBook,
  deleteBook,
  allBookForPagination,
  allBooksForCount,
};
