import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import AboutPage from "./pages/AboutPage";
import BooksPage from "./pages/BooksPage";
import AppLayout from "./layouts/AppLayout";
import SingleBookPage from "./pages/SingleBookPage";
import NewBookPage from "./pages/NewBookPage";
import EditBookPage from "./pages/EditBookPage";
import LoginPage from "./pages/LoginPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/books/:id" element={<SingleBookPage />} />
          <Route path="/books/new" element={<NewBookPage />} />
          <Route path="/books/:id/edit" element={<EditBookPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/retrobottega" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
