import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Forgotpassword from "./pages/Forgotpassword";

import AdminDashboard from "./pages/AdminDashboard";
import CategoryProducts from "./pages/CategoryProducts";
import User from "./pages/User";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";

import AdminLayout from "./components/AdminLayout";
import UserLayout from "./components/UserLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ---------- PUBLIC ---------- */}
        <Route path="/" element={<Index />} />
        <Route path="login" element={<Login />} />
        <Route path="forgotpassword" element={<Forgotpassword/>}></Route>
        <Route path="register" element={<Register />} />
        <Route path="forgot" element={<Forgotpassword />} />

        {/* ---------- ADMIN ---------- */}
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
        </Route>

        {/* ---------- USER ---------- */}
        <Route path="user" element={<UserLayout />}>
          <Route index element={<User />} />
          <Route path="cart" element={<Cart />} />
          <Route path="orders" element={<Orders />} />
          <Route path="category/:id" element={<CategoryProducts />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
