import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";
import { ToastContainer } from "react-toastify";

export default function AppLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <AppHeader />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <AppFooter />
      <ToastContainer position="bottom-right" />
    </div>
  );
}
