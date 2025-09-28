import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:4000/api/books")
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, []);

  const deleteBook = (id) => {
    axios.delete(`http://localhost:4000/api/books/${id}`)
      .then(() => setBooks(books.filter(b => b.id !== id)))
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>รายการหนังสือ</h2>
      <ul>
        {books.map(book => (
          <li key={book.id}>
            <Link to={`/book/${book.id}`}>{book.title}</Link> — {book.author}
            {" "}
            <Link to={`/edit/${book.id}`}>✏️ แก้ไข</Link>
            {" "}
            <button onClick={() => deleteBook(book.id)}>❌ ลบ</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;
