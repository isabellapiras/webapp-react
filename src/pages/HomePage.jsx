import { useState, useEffect } from "react";
import { Link } from "react-router";
import { BACKEND_API } from "../lib/vars";
import BookCard from "../components/BookCard";

export default function HomePage() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    async function fetchBooks() {
      const response = await fetch(`${BACKEND_API}/books`);
      const data = await response.json();
      // tengo solo i primi 4: sono i più recenti
      setBooks(data.slice(0, 4));
    }
    fetchBooks();
  }, []);

  return (
    <>
      <section className="bg-light py-5 mb-4">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Ex Libris</h1>
          <p className="lead mb-4">
            Ex Libris è una libreria virtuale indipendente. Sfoglia il catalogo
            e trova la tua prossima lettura.
          </p>
          <Link to="/books" className="btn btn-dark btn-lg">
            Sfoglia il catalogo
          </Link>
        </div>
      </section>

      <section className="container pb-5">
        <h2 className="mb-3">Ultimi arrivi</h2>
        <div className="row g-4">
          {books.map((book) => (
            <div key={book.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <BookCard book={book} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
