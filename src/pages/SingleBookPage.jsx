import Loader from "../components/Loader";
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { BACKEND_API } from "../lib/vars";
import DeleteBook from "../components/DeleteBook";
import { useAuth0 } from "@auth0/auth0-react";

export default function SingleBookPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const { isAuthenticated } = useAuth0();

  useEffect(() => {
    async function fetchBook() {
      const response = await fetch(`${BACKEND_API}/books/${id}`);
      if (response.status === 404) {
        navigate("/404");
        return;
      }
      const data = await response.json();
      setBook(data);
      setIsLoading(false);
    }
    fetchBook();
  }, [id, navigate]);

  if (isLoading) {
    return <Loader />;
  }
  return (
    <section className="container py-4">
      <Link to="/books" className="d-inline-block mb-3 text-secondary">
        ← Torna al catalogo
      </Link>

      <div className="row g-4">
        {/* colonna sinistra: la copertina */}
        <div className="col-12 col-md-4">
          {book.cover ? (
            <img
              src={`${BACKEND_API}/${book.cover}`}
              alt={book.title}
              className="img-fluid rounded shadow-sm w-100"
            />
          ) : (
            <div
              className="bg-light rounded d-flex align-items-center justify-content-center text-secondary"
              style={{ aspectRatio: "2 / 3" }}
            >
              Nessuna copertina
            </div>
          )}
        </div>

        {/* colonna destra: i dati del libro */}
        <div className="col-12 col-md-8">
          <span className="badge text-bg-secondary mb-2">
            {book.category.name}
          </span>
          <h1>{book.title}</h1>
          <p className="lead mb-1">{book.author}</p>
          <p className="text-secondary">
            {book.publisher}, {book.publicationYear}
            {book.pageNumber && <> · {book.pageNumber} pagine</>}
          </p>

          <p className="fs-3 fw-bold">{book.price} €</p>

          {book.description && <p>{book.description}</p>}

          <p className="small text-secondary">ISBN {book.isbn}</p>

          {isAuthenticated && (
            <div className="d-flex gap-2 mt-4">
              <Link to={`/books/${id}/edit`} className="btn btn-warning btn-sm">
                Modifica
              </Link>
              <DeleteBook id={id} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
