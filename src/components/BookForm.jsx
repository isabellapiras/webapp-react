import { useState, useEffect } from "react";
import { BACKEND_API } from "../lib/vars";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { useAuth0 } from "@auth0/auth0-react";

export default function BookForm({ updateId }) {
  const [fields, setFields] = useState({
    title: "",
    author: "",
    publisher: "",
    isbn: "",
    publicationYear: "",
    pageNumber: "",
    price: "",
    description: "",
    categoryId: 0,
    cover: null,
  });

  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  const [actualCover, setActualCover] = useState(null);

  const { isAuthenticated, isLoading, getAccessTokenSilently } = useAuth0();

  useEffect(() => {
    async function fetchData() {
      // categorie per la tendina: servono in tutti e due i casi
      const response = await fetch(`${BACKEND_API}/categories`);
      const data = await response.json();
      setCategories(data);

      if (updateId) {
        // modifica: prendo il libro e riempio il form con i suoi dati
        const bookResponse = await fetch(`${BACKEND_API}/books/${updateId}`);
        const book = await bookResponse.json();
        setFields({
          title: book.title,
          author: book.author,
          publisher: book.publisher,
          isbn: book.isbn,
          publicationYear: book.publicationYear,
          pageNumber: book.pageNumber ?? "",
          price: book.price,
          description: book.description ?? "",
          categoryId: book.categoryId,
          cover: null,
        });
        setActualCover(book.cover);
      } else {
        // nuovo libro: seleziono la prima categoria
        setFields((actual) => ({ ...actual, categoryId: data[0].id }));
      }
    }
    fetchData();
  }, [updateId]);

  // Se non sono loggata, non posso stare nel form --> 404
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/404");
    }
  }, [isLoading, isAuthenticated, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();

    // il file non si può mandare in JSON: uso FormData, come form-data in Postman
    const formData = new FormData();
    for (const key in fields) {
      if (fields[key] !== null) {
        formData.append(key, fields[key]);
      }
    }

    const token = await getAccessTokenSilently();

    // se c'è updateId sto modificando, altrimenti creo un libro nuovo
    const url = updateId
      ? `${BACKEND_API}/books/${updateId}`
      : `${BACKEND_API}/books`;
    const method = updateId ? "PATCH" : "POST";

    const response = await fetch(url, {
      method: method,
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      toast.error(data.error);
      return;
    }

    toast.success(updateId ? "Libro modificato!" : "Libro aggiunto!");
    navigate(`/books/${data.id}`);
  }

  return (
    <form onSubmit={handleSubmit} className="row g-3">
      <div className="col-md-6">
        <label htmlFor="title" className="form-label">
          Titolo
        </label>
        {/* A ogni lettera aggiorno lo stato: copio tutti i campi e cambio solo il titolo */}
        <input
          type="text"
          id="title"
          className="form-control"
          value={fields.title}
          onChange={(e) =>
            setFields((actual) => ({ ...actual, title: e.target.value }))
          }
        />
      </div>

      <div className="col-md-6">
        <label htmlFor="author" className="form-label">
          Autore
        </label>
        <input
          type="text"
          id="author"
          className="form-control"
          value={fields.author}
          onChange={(e) =>
            setFields((actual) => ({ ...actual, author: e.target.value }))
          }
        />
      </div>

      <div className="col-md-6">
        <label htmlFor="publisher" className="form-label">
          Editore
        </label>
        <input
          type="text"
          id="publisher"
          className="form-control"
          value={fields.publisher}
          onChange={(e) =>
            setFields((actual) => ({ ...actual, publisher: e.target.value }))
          }
        />
      </div>

      <div className="col-md-6">
        <label htmlFor="isbn" className="form-label">
          ISBN
        </label>
        <input
          type="text"
          id="isbn"
          className="form-control"
          value={fields.isbn}
          onChange={(e) =>
            setFields((actual) => ({ ...actual, isbn: e.target.value }))
          }
        />
      </div>

      <div className="col-md-4">
        <label htmlFor="publicationYear" className="form-label">
          Anno di pubblicazione
        </label>
        <input
          type="number"
          id="publicationYear"
          className="form-control"
          value={fields.publicationYear}
          onChange={(e) =>
            setFields((actual) => ({
              ...actual,
              publicationYear: e.target.value,
            }))
          }
        />
      </div>

      <div className="col-md-4">
        <label htmlFor="pageNumber" className="form-label">
          Numero di pagine
        </label>
        <input
          type="number"
          id="pageNumber"
          className="form-control"
          value={fields.pageNumber}
          onChange={(e) =>
            setFields((actual) => ({ ...actual, pageNumber: e.target.value }))
          }
        />
      </div>

      <div className="col-md-4">
        <label htmlFor="price" className="form-label">
          Prezzo (€)
        </label>
        <input
          type="number"
          step="0.01"
          id="price"
          className="form-control"
          value={fields.price}
          onChange={(e) =>
            setFields((actual) => ({ ...actual, price: e.target.value }))
          }
        />
      </div>
      <div className="col-md-6">
        <label htmlFor="category" className="form-label">
          Categoria
        </label>
        <select
          id="category"
          className="form-select"
          value={fields.categoryId}
          onChange={(e) =>
            setFields((actual) => ({
              ...actual,
              categoryId: Number(e.target.value),
            }))
          }
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="col-md-6">
        <label htmlFor="cover" className="form-label">
          Copertina
        </label>
        <div className="d-flex gap-3 align-items-center">
          <input
            type="file"
            id="cover"
            className="form-control"
            accept="image/*"
            onChange={(e) =>
              setFields((actual) => ({ ...actual, cover: e.target.files[0] }))
            }
          />
          {updateId && actualCover && (
            <img
              src={`${BACKEND_API}/${actualCover}`}
              alt={fields.title}
              width="80"
            />
          )}
        </div>
      </div>

      <div className="col-12">
        <label htmlFor="description" className="form-label">
          Descrizione
        </label>
        <textarea
          id="description"
          className="form-control"
          rows={5}
          value={fields.description}
          onChange={(e) =>
            setFields((actual) => ({ ...actual, description: e.target.value }))
          }
        ></textarea>
      </div>
      <div className="col-12">
        <button type="submit" className="btn btn-primary">
          Salva
        </button>
      </div>
    </form>
  );
}
