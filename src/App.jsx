import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage"; // adjust path if needed
import Home from "./pages/Home"; // if you have a home page
import Menu from "./pages/Menu"; // where students/faculty go after login
import SignupPage from "./pages/SignupPage";


function App() {
  const handleLogin = (userData) => {
    // Save user info in localStorage or context
    localStorage.setItem("user", JSON.stringify(userData));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/menu" element={<Menu />} />

        {/* Add other routes */}
      </Routes>
    </Router>
  );
}

export default App;
