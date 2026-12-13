import { useParams } from "react-router";
import BookForm from "../components/BookForm";

export default function EditBookPage() {
  const { id } = useParams();

  return (
    <section className="container py-4">
      <h1>Modifica Libro</h1>
      <BookForm updateId={id} />
    </section>
  );
}
