const express = require("express");
const supabase = require("../config/supabaseClient");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

// POST /api/auth/signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required." });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    // Supabase Auth handles hashing, verification emails (if configured in
    // the Supabase dashboard under Authentication > Email Templates), and
    // token issuance for us.
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name }, // stored in raw_user_meta_data, used by the DB trigger to seed profiles.name
        emailRedirectTo: `${process.env.CLIENT_URL}/login`,
      },
    });

    if (error) return res.status(400).json({ message: error.message });

    res.status(201).json({
      message: data.session
        ? "Account created."
        : "Account created. Please check your email to verify your account before logging in.",
      token: data.session?.access_token || null,
      user: data.user
        ? { id: data.user.id, name, email: data.user.email, role: "user", isVerified: !!data.user.email_confirmed_at }
        : null,
    });
  } catch (err) {
    res.status(500).json({ message: "Signup failed.", error: err.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password are required." });

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return res.status(401).json({ message: error.message });

    const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single();

    res.json({
      token: data.session.access_token,
      user: {
        id: data.user.id,
        name: profile?.name || data.user.email,
        email: data.user.email,
        role: profile?.role || "user",
        isVerified: !!data.user.email_confirmed_at,
        avatar: profile?.avatar || "",
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed.", error: err.message });
  }
});

// POST /api/auth/forgot-password
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required." });

    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.CLIENT_URL}/reset-password`,
    });

    // Always respond generically so we don't leak which emails are registered.
    res.json({ message: "If that email exists, a reset link has been sent." });
  } catch (err) {
    res.status(500).json({ message: "Request failed.", error: err.message });
  }
});

// POST /api/auth/reset-password
// Expects { accessToken, newPassword } — accessToken comes from the URL
// fragment Supabase redirects to after the user clicks the email link
// (the frontend's ResetPassword page extracts it from the URL).
router.post("/reset-password", async (req, res) => {
  try {
    const { accessToken, newPassword } = req.body;
    if (!accessToken || !newPassword) {
      return res.status(400).json({ message: "Access token and new password are required." });
    }

    const { data: userData, error: userError } = await supabase.auth.getUser(accessToken);
    if (userError || !userData?.user) return res.status(400).json({ message: "Invalid or expired reset link." });

    const { error } = await supabase.auth.admin.updateUserById(userData.user.id, { password: newPassword });
    if (error) return res.status(400).json({ message: error.message });

    res.json({ message: "Password reset successful. You can now log in." });
  } catch (err) {
    res.status(500).json({ message: "Reset failed.", error: err.message });
  }
});

// GET /api/auth/me
router.get("/me", protect, async (req, res) => {
  res.json({ user: { id: req.user.id, email: req.user.email, role: req.user.role, ...req.profile } });
});

module.exports = router;
