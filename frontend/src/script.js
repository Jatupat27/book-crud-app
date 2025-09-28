const API_URL = "http://localhost:4000/api/books";

async function fetchBooks() {
  const res = await fetch(API_URL);
  const books = await res.json();
  const list = document.getElementById("bookList");
  list.innerHTML = "";

  books.forEach(book => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span><b>${book.title}</b> - ${book.author}</span>
      <div class="actions">
        <button onclick="deleteBook(${book.id})">❌ Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

async function addBook(e) {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author }),
  });

  document.getElementById("bookForm").reset();
  fetchBooks();
}

async function deleteBook(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  fetchBooks();
}

document.getElementById("bookForm").addEventListener("submit", addBook);
fetchBooks();
