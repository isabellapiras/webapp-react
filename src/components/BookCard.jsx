import { Link } from "react-router";
import { BACKEND_API } from "../lib/vars";

export default function BookCard({ book }) {
  return (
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
          <Link to={`/books/${book.id}`} className="stretched-link text-dark">
            {book.title}
          </Link>
        </h5>
        <p className="card-text text-secondary mb-1">{book.author}</p>
        <p className="card-text fw-bold">{book.price} €</p>
      </div>
    </div>
  );
}
