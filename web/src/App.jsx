import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import Wishlist from "./pages/Wishlist";
function App() {
  return (
    <>
      <Navbar />
      <Routes>
              <Route
        path="/" element={
          <PrivateRoute>
            <Products />
          </PrivateRoute>
        }
      />
        <Route
          path="/wishlist"
          element={
            <PrivateRoute>
              <Wishlist />
            </PrivateRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
    </>
  );
}

export default App;