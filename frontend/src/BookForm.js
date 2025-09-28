import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function BookForm() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:4000/api/books/${id}`)
        .then(res => {
          setTitle(res.data.title);
          setAuthor(res.data.author);
        })
        .catch(err => console.error(err));
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookData = { title, author };

    if (id) {
      axios.put(`http://localhost:4000/api/books/${id}`, bookData)
        .then(() => navigate("/"));
    } else {
      axios.post("http://localhost:4000/api/books", bookData)
        .then(() => navigate("/"));
    }
  };

  return (
    <div>
      <h2>{id ? "แก้ไขหนังสือ" : "เพิ่มหนังสือใหม่"}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>ชื่อหนังสือ: </label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label>ผู้แต่ง: </label>
          <input value={author} onChange={(e) => setAuthor(e.target.value)} required />
        </div>
        <button type="submit">บันทึก</button>
      </form>
    </div>
  );
}

export default BookForm;
