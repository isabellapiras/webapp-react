import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { BACKEND_API } from "../lib/vars";

export default function DeleteBook({ id }) {
  const navigate = useNavigate();

  async function handleDelete(e) {
    e.preventDefault();

    const hasAccepted = confirm("Vuoi davvero cancellare questo libro?");
    if (!hasAccepted) return;

    const response = await fetch(`${BACKEND_API}/books/${id}`, {
      method: "DELETE",
    });

    if (response.status === 404) {
      toast.error("Libro non trovato");
      return;
    }

    toast.success("Libro cancellato");
    navigate("/books");
  }

  return (
    <form onSubmit={handleDelete}>
      <button type="submit" className="btn btn-danger btn-sm">
        Cancella
      </button>
    </form>
  );
}
