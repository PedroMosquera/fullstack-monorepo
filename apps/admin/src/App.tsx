import { Link, Route, Routes } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import ProductForm from "./pages/ProductForm";

export default function App() {
  return (
    <div className="layout">
      <nav>
        <Link to="/">Products</Link> | <Link to="/products/new">New product</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ProductsPage />} />
            <Route path="/products/new" element={<ProductForm />} />
      </Routes>
    </div>
  );
}
