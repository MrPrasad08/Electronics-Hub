import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Manager from "./components/Manager";
import Protected from "./components/Protected";
export default function App() {
  const [auth, setAuth] = useState(localStorage.getItem("electrohub-auth") === "true");
  const login = () => {
    localStorage.setItem("electrohub-auth", "true");
    setAuth(true);
  };
  const logout = () => {
    localStorage.removeItem("electrohub-auth");
    setAuth(false);
  };
  return <BrowserRouter>
      <Routes>
        <Route path="/login" element={auth ? <Navigate to="/" replace /> : <Login onLogin={login} />} />
        <Route path="/" element={<Protected onLogout={logout}><Dashboard /></Protected>} />
        <Route path="/electronics" element={<Protected onLogout={logout}><Manager type="electronics" /></Protected>} />
        <Route path="/brands" element={<Protected onLogout={logout}><Manager type="brands" /></Protected>} />
        <Route path="/categories" element={<Protected onLogout={logout}><Manager type="categories" /></Protected>} />
        <Route path="*" element={<Navigate to={auth ? "/" : "/login"} replace />} />
      </Routes>
    </BrowserRouter>;
}
