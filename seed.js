require("dotenv").config();
const mongoose = require("mongoose");
const Book = require("./models/book");
const booksData = require("./data/book");
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");

    await Book.deleteMany({});

    const result = await Book.insertMany(booksData);
    console.log("Books inserted:", result.length);

    mongoose.connection.close();
  })
  .catch((err) => console.error(err));
