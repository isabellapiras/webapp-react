import { NavLink } from "react-router";
import { useAuth0 } from "@auth0/auth0-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Libri", path: "/books" },
  { label: "About", path: "/about" },
];

export default function AppHeader() {
  const { logout, isAuthenticated } = useAuth0();

  return (
    <header className="bg-dark text-light py-3">
      <nav className="container d-flex justify-content-between align-items-center">
        <span className="fs-4 fw-bold">EX LIBRIS</span>
        <ul className="d-flex gap-3 list-unstyled m-0">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive ? "text-warning fw-bold" : "text-light"
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          {isAuthenticated && (
            <li>
              <button className="btn btn-outline-light btn-sm" onClick={logout}>
                Esci
              </button>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
