import Loader from "../components/Loader";
import { useState, useEffect } from "react";
import { BACKEND_API } from "../lib/vars";
import { Link } from "react-router";
import { useAuth0 } from "@auth0/auth0-react";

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

  const { isAuthenticated } = useAuth0();

  // Finché il backend non risponde, mostro il caricamento
  if (isLoading) {
    return <Loader />;
  }
  // Mostro l'elenco dei libri con il link alla pagina di dettaglio
  return (
    <section className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>Catalogo</h1>
        {isAuthenticated && (
          <Link to="/books/new" className="btn btn-primary">
            Aggiungi libro
          </Link>
        )}
      </div>
      <div className="row g-4">
        {books.map((book) => (
          <div key={book.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100">
              {book.cover ? (
                <img
                  src={`${BACKEND_API}/${book.cover}`}
                  alt={book.title}
                  className="card-img-top"
                  style={{ aspectRatio: "2 / 3", objectFit: "cover" }}
                />
              ) : (
                <div
                  className="card-img-top bg-light d-flex align-items-center justify-content-center text-secondary"
                  style={{ aspectRatio: "2 / 3" }}
                >
                  Nessuna copertina
                </div>
              )}
              <div className="card-body">
                <h5 className="card-title">
                  <Link
                    to={`/books/${book.id}`}
                    className="stretched-link text-dark"
                  >
                    {book.title}
                  </Link>
                </h5>
                <p className="card-text text-secondary mb-1">{book.author}</p>
                <p className="card-text fw-bold">{book.price} €</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
