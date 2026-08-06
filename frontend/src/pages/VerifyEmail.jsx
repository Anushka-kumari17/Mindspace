import React from "react";
import { Link } from "react-router-dom";

// Supabase handles the actual verification link click server-side and
// redirects the user straight to /login once confirmed — this page is
// just a friendly landing spot if someone opens the app here directly.
export default function VerifyEmail() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-mind-gradient-soft dark:bg-gray-950 px-4">
      <div className="card w-full max-w-md text-center">
        <h1 className="text-2xl font-semibold text-mind-700 mb-3">Email Verification</h1>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
          If you clicked a verification link from your email, your account should now be confirmed.
          You can log in below.
        </p>
        <Link to="/login" className="btn-primary inline-block">
          Go to Login
        </Link>
      </div>
    </div>
  );
}
