import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";
import Dashboard from "./pages/Dashboard";
import Journal from "./pages/Journal";
import MoodTracker from "./pages/MoodTracker";
import Recommendations from "./pages/Recommendations";
import Chat from "./pages/Chat";
import Assessments from "./pages/Assessments";
import Counselling from "./pages/Counselling";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import SearchResults from "./pages/SearchResults";

import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";

function Authenticated({ children }) {
  const navigate = useNavigate();
  const onSearch = (q) => navigate(`/search?q=${encodeURIComponent(q)}`);
  return (
    <ProtectedRoute>
      <AppLayout onSearch={onSearch}>{children}</AppLayout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />

      <Route path="/dashboard" element={<Authenticated><Dashboard /></Authenticated>} />
      <Route path="/journal" element={<Authenticated><Journal /></Authenticated>} />
      <Route path="/mood" element={<Authenticated><MoodTracker /></Authenticated>} />
      <Route path="/recommendations" element={<Authenticated><Recommendations /></Authenticated>} />
      <Route path="/chat" element={<Authenticated><Chat /></Authenticated>} />
      <Route path="/assessments" element={<Authenticated><Assessments /></Authenticated>} />
      <Route path="/counselling" element={<Authenticated><Counselling /></Authenticated>} />
      <Route path="/profile" element={<Authenticated><Profile /></Authenticated>} />
      <Route path="/search" element={<Authenticated><SearchResults /></Authenticated>} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly>
            <AppLayout>
              <Admin />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Login />} />
    </Routes>
  );
}
