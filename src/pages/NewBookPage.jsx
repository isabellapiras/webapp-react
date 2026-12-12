import BookForm from "../components/BookForm";

export default function NewBookPage() {
  return (
    <section className="container py-4">
      <h1>Aggiungi un libro</h1>
      <BookForm />
    </section>
  );
}
