import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { Sparkles } from "lucide-react";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (!username || !password) {
      setError("Isi semua field");
      return;
    }
    try {
      await API.register(username, password);
      navigate("/login");
    } catch (err) {
      if (err.status === 409) setError("Username sudah ada");
      else setError(err.data?.error || "Terjadi kesalahan");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-white to-purple-100 px-2 sm:px-0">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-xs sm:max-w-md p-6 sm:p-8 border border-gray-100">
        <div className="flex flex-col items-center mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-pink-500" size={24} />
            <h1 className="text-xl sm:text-2xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
              Ganapati App
            </h1>
          </div>
          <p className="text-gray-500 text-xs sm:text-sm text-center">Buat akun baru kamu</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-3 sm:space-y-4">
          <input
            type="text"
            className="w-full p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-sm sm:text-base"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            className="w-full p-2 sm:p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-sm sm:text-base"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <div className="text-red-600 text-xs sm:text-sm text-center">{error}</div>
          )}

          <div className="flex gap-2 sm:gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold py-2 sm:py-2.5 rounded-lg shadow-md hover:opacity-90 transition-all duration-200 text-sm sm:text-base"
            >
              Register
            </button>
            <button
              type="button"
              className="flex-1 border border-pink-400 text-pink-600 font-semibold py-2 sm:py-2.5 rounded-lg hover:bg-pink-50 transition-all duration-200 text-sm sm:text-base"
              onClick={() => navigate("/login")}
            >
              Go to Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
