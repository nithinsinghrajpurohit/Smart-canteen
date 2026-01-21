import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Import Tailwind + Emergent AI CSS
import "./index.css";

// Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import MenuPage from "./pages/MenuPage";
import CartPage from "./pages/CartPage";
import OrderConfirmation from "./pages/OrderConfirmation";

// UI
import { Toaster } from "./components/ui/sonner";

function App() {
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  // Load user from localStorage on app start
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Login handler
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // Logout handler
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    setCartCount(0);
  };

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage user={user} />} />
          <Route
            path="/login"
            element={
              user ? <Navigate to="/menu" /> : <LoginPage onLogin={login} />
            }
          />
          <Route
            path="/menu"
            element={
              user ? (
                <MenuPage
                  user={user}
                  logout={logout}
                  cartCount={cartCount}
                  setCartCount={setCartCount}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/cart"
            element={
              user ? (
                <CartPage user={user} logout={logout} setCartCount={setCartCount} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/order-confirmation/:orderId"
            element={
              user ? <OrderConfirmation user={user} logout={logout} /> : <Navigate to="/login" />
            }
          />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;
