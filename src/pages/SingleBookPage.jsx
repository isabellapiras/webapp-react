import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { useNavigate } from "react-router";
import { BACKEND_API } from "../lib/vars";

export default function SingleBookPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);

  useEffect(() => {
    async function fetchBook() {
      const response = await fetch(`${BACKEND_API}/books/${id}`);
      if (response.status === 404) {
        navigate("/404");
        return;
      }
      const data = await response.json();
      setBook(data);
    }
    fetchBook();
  }, [id, navigate]);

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
        </>
      )}
    </section>
  );
}
