require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const app = express();
const port = process.env.PORT || 5000;

const booksRouter = require("./routes/booksRoutes");

// === Global Middleware ===
app.use(cors());
app.use(express.json());

// === Database Connection ===
connectDB();

// === Routers ===
app.use("/books", booksRouter);

// === Default Route ===
app.get("/", (req, res) => {
  res.send("Bookworm server running...");
});



// === Start server ===
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
