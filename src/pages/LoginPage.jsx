import { useAuth0 } from "@auth0/auth0-react";

export default function LoginPage() {
  const { loginWithRedirect } = useAuth0();

  return (
    <section className="container py-4">
      <h1>Area riservata</h1>
      <p>Accedi per gestire il catalogo.</p>
      <button className="btn btn-primary" onClick={loginWithRedirect}>
        Accedi
      </button>
    </section>
  );
}
