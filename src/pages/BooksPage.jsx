import { useState, useEffect } from "react";
import { BACKEND_API } from "../lib/vars";
import { Link } from "react-router";

export default function BooksPage() {
  // 1. lo stato: all'inizio la lista è vuota
  const [books, setBooks] = useState([]);

  // 2. la chiamata al backend, una sola volta all'apertura della pagina
  useEffect(() => {
    async function fetchBooks() {
      const response = await fetch(`${BACKEND_API}/books`);
      const data = await response.json();
      setBooks(data);
    }
    fetchBooks();
  }, []);

  // 3. cosa mostrare
  return (
    <section className="container py-4">
      <h1>Catalogo</h1>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <Link to={`/books/${book.id}`}>{book.title}</Link> – {book.author}
          </li>
        ))}
      </ul>
    </section>
  );
}

