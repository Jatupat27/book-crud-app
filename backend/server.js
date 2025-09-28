const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Fake Database
let books = [
  { id: 1, title: "Harry Potter", author: "J.K. Rowling" },
  { id: 2, title: "Naruto", author: "Masashi Kishimoto" },
];

// ✅ Route หลัก
app.get("/", (req, res) => {
  return res.send("<h1>📚 Backend Server ทำงานแล้ว!</h1><p>ลองเข้า <a href='/api/books'>/api/books</a></p>");
});

// GET: หนังสือทั้งหมด
app.get("/api/books", (req, res) => {
  res.json(books);
});

// GET: หนังสือรายเล่ม
app.get("/api/books/:id", (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: "ไม่พบนังสือ" });
  res.json(book);
});

// POST: เพิ่มหนังสือใหม่
app.post("/api/books", (req, res) => {
  const { title, author } = req.body;
  const newBook = { id: books.length + 1, title, author };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT: อัปเดตหนังสือ
app.put("/api/books/:id", (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: "ไม่พบนังสือ" });

  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;
  res.json(book);
});

// DELETE: ลบหนังสือ
app.delete("/api/books/:id", (req, res) => {
  books = books.filter((b) => b.id !== parseInt(req.params.id));
  res.json({ message: "ลบหนังสือเรียบร้อย" });
});

// Run Server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
