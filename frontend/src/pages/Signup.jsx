import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import FloatingMascot from "../components/FloatingMascot";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/signup", form);
      setSuccess(res.data.message);

      if (res.data.token && res.data.user) {
        // Email confirmation is off — user is logged in immediately.
        login(res.data.token, res.data.user);
        setTimeout(() => navigate("/dashboard"), 1000);
      } else {
        // Email confirmation is required — send them to login once verified.
        setTimeout(() => navigate("/login"), 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-mind-gradient-soft dark:bg-gray-950 px-4 overflow-hidden">
      <FloatingMascot />
      <div className="card w-full max-w-md animate-slide-up relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-mind-gradient flex items-center justify-center shadow-glow mb-5">
          <span className="text-white text-xl font-bold">M</span>
        </div>
        <h1 className="text-2xl font-semibold text-mind-700 dark:text-mind-300 mb-1">Create your account</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Start your mental wellness journey today.</p>

        {error && <div className="bg-red-50 text-red-600 text-sm rounded-xl px-4 py-2 mb-4">{error}</div>}
        {success && <div className="bg-green-50 text-green-600 text-sm rounded-xl px-4 py-2 mb-4">{success}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            placeholder="Full name"
            className="input"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="email"
            required
            placeholder="Email address"
            className="input"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            required
            placeholder="Password (min 6 characters)"
            className="input"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-6 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-mind-600 font-medium hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
