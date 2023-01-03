import { Link, Route, Routes } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";

export default function App() {
  return (
    <div className="layout">
      <nav>
        <Link to="/">Products</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ProductsPage />} />
      </Routes>
    </div>
  );
}
