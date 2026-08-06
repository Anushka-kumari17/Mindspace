const express = require("express");
const supabase = require("../config/supabaseClient");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(protect);

// GET /api/users/profile
router.get("/profile", async (req, res) => {
  res.json({ user: req.profile });
});

// PUT /api/users/profile
router.put("/profile", async (req, res) => {
  try {
    const { name, avatar, favouriteSongs, favouriteBooks } = req.body;
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (avatar !== undefined) updates.avatar = avatar;
    if (favouriteSongs !== undefined) updates.favourite_songs = favouriteSongs;
    if (favouriteBooks !== undefined) updates.favourite_books = favouriteBooks;

    const { data, error } = await supabase.from("profiles").update(updates).eq("id", req.user.id).select().single();
    if (error) throw error;
    res.json({ user: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to update profile.", error: err.message });
  }
});

// GET /api/users/dashboard
router.get("/dashboard", async (req, res) => {
  try {
    const [journalsRes, moodsRes, appointmentsRes] = await Promise.all([
      supabase
        .from("journals")
        .select("*")
        .eq("user_id", req.user.id)
        .order("created_at", { ascending: false })
        .limit(5),
      supabase.from("moods").select("*").eq("user_id", req.user.id).order("date", { ascending: false }).limit(7),
      supabase
        .from("appointments")
        .select("*, counsellor:counsellors(name, specialisation, photo)")
        .eq("user_id", req.user.id)
        .gte("date", new Date().toISOString().slice(0, 10))
        .in("status", ["pending", "confirmed"])
        .order("date", { ascending: true })
        .limit(3),
    ]);

    res.json({
      streak: req.profile.streak,
      longestStreak: req.profile.longest_streak,
      points: req.profile.points,
      badges: req.profile.badges,
      recentJournals: journalsRes.data || [],
      recentMoods: moodsRes.data || [],
      upcomingAppointments: appointmentsRes.data || [],
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to load dashboard.", error: err.message });
  }
});

module.exports = router;
