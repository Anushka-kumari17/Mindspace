const supabase = require("../config/supabaseClient");

// Verifies the Supabase access token sent from the frontend and attaches
// the authenticated user (and their profile) to req.user.
async function protect(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token provided." });
  }
  const token = header.split(" ")[1];

  try {
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      return res.status(401).json({ message: "Not authorized, token invalid or expired." });
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", data.user.id)
      .single();

    if (profileError || !profile) {
      return res.status(401).json({ message: "User profile not found." });
    }

    req.user = { id: data.user.id, email: data.user.email, role: profile.role };
    req.profile = profile;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Not authorized.", error: err.message });
  }
}

function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Admin access required." });
  }
  next();
}

module.exports = { protect, requireAdmin };
