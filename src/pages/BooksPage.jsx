import Loader from "../components/Loader";
import { useState, useEffect } from "react";
import { BACKEND_API } from "../lib/vars";
import { Link } from "react-router";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchBooks() {
      const response = await fetch(`${BACKEND_API}/books`);
      const data = await response.json();
      setBooks(data);
      setIsLoading(false);
    }

    fetchBooks();
  }, []);

  // Finché il backend non risponde, mostro il caricamento
  if (isLoading) {
    return <Loader />;
  }
  // Mostro l'elenco dei libri con il link alla pagina di dettaglio
  return (
    <section className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>Catalogo</h1>
        <Link to="/books/new" className="btn btn-primary">
          Aggiungi libro
        </Link>
      </div>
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
