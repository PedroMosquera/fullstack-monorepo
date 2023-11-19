import { Link, Route, Routes } from "react-router-dom";
import ProductsPage from "./routes/ProductsPage";
import ProductForm from "./routes/ProductForm";
import OrdersPage from "./routes/OrdersPage";
import NewOrderPage from "./routes/NewOrderPage";
import LoginPage from "./routes/LoginPage";

export default function App() {
  return (
    <div className="layout">
      <nav>
        <Link to="/">Products</Link> | <Link to="/products/new">New product</Link> | <Link to="/orders">Orders</Link> (<Link to="/orders/new">new</Link>)
      </nav>
      <Routes>
        <Route path="/" element={<ProductsPage />} />
            <Route path="/products/new" element={<ProductForm />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/orders/new" element={<NewOrderPage />} />
            <Route path="/login" element={<LoginPage />} />
      </Routes>
    </div>
  );
}
