import Loader from "../components/Loader";
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { BACKEND_API } from "../lib/vars";
import DeleteBook from "../components/DeleteBook";

export default function SingleBookPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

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
      {book && (
        <>
          <h1>{book.title}</h1>
          <p>
            {book.author} – {book.publisher}, {book.publicationYear}
          </p>
          <span className="badge text-bg-secondary">{book.category.name}</span>
          <p className="mt-3">{book.description}</p>
          <p className="fw-bold">{book.price} €</p>
          <p>ISBN: {book.isbn}</p>
          <p>Pagine: {book.pageNumber}</p>
          <div className="d-flex gap-2">
            <Link to={`/books/${id}/edit`} className="btn btn-warning btn-sm">
              Modifica
            </Link>
            <DeleteBook id={id} />
          </div>
        </>
      )}
    </section>
  );
}
