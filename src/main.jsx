import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import "./index.css";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import FeedPage from "./pages/FeedPage";
import ProfilePage from "./pages/ProfilePage";
import SearchPage from "./pages/SearchPage"; 
import Navbar from "./components/Navbar"; 

function ProtectedLayout({ token }) {
  if (!token) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50">
      <Navbar />
      <div className="flex-1 md:ml-60 w-full md:overflow-auto px-2 md:px-6 lg:px-8">
        <Outlet />
      </div>
    </div>
  );
}

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    const onStorageChange = () => setToken(localStorage.getItem("token"));
    window.addEventListener("storage", onStorageChange);
    return () => window.removeEventListener("storage", onStorageChange);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage setToken={setToken} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedLayout token={token} />}>
          <Route path="/feed" element={<FeedPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/search" element={<SearchPage />} />
        </Route>
        <Route path="/" element={<Navigate to={token ? "/feed" : "/login"} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

// ✅ createRoot hanya dipanggil sekali
const container = document.getElementById("root");
let root;

if (!window._root) {
  window._root = createRoot(container);
}
root = window._root;
root.render(<App />);
