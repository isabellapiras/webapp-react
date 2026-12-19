import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <section className="container py-5 text-center">
      <p className="display-1 fw-bold text-secondary">404</p>
      <h1 className="mb-3">Pagina non trovata</h1>
      <p className="lead mb-4">
        Questa pagina sembra essere finita sullo scaffale sbagliato.
      </p>
      <Link to="/books" className="btn btn-dark">
        Torna al catalogo
      </Link>
    </section>
  );
}
