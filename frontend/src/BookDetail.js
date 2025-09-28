import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:4000/api/books/${id}`)
      .then(res => setBook(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!book) return <p>กำลังโหลด...</p>;

  return (
    <div>
      <h2>{book.title}</h2>
      <p>ผู้แต่ง: {book.author}</p>
      <Link to="/">⬅️ กลับ</Link>
    </div>
  );
}

export default BookDetail;
