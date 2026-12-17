import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { useAuth0 } from "@auth0/auth0-react";
import { BACKEND_API } from "../lib/vars";

export default function DeleteBook({ id }) {
  const navigate = useNavigate();
  const { getAccessTokenSilently } = useAuth0();

  async function handleDelete(e) {
    e.preventDefault();

    const hasAccepted = confirm("Vuoi davvero cancellare questo libro?");
    if (!hasAccepted) return;

    // prendo il token della sessione per dimostrare al backend che sono loggata
    const token = await getAccessTokenSilently();

    const response = await fetch(`${BACKEND_API}/books/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.status === 404) {
      toast.error("Libro non trovato");
      return;
    }

    if (!response.ok) {
      toast.error("Operazione non autorizzata");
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
