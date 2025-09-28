import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import BookList from "./BookList";
import BookForm from "./BookForm";
import BookDetail from "./BookDetail";

function App() {
  return (
    <Router>
      <div style={{ padding: 20 }}>
        <h1>📚 Book App</h1>
        <nav>
          <Link to="/">หน้าหลัก</Link> |{" "}
          <Link to="/add">เพิ่มหนังสือ</Link>
        </nav>
        <hr />

        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/add" element={<BookForm />} />
          <Route path="/edit/:id" element={<BookForm />} />
          <Route path="/book/:id" element={<BookDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
