const express = require("express");
const supabase = require("../config/supabaseClient");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(protect);

// POST /api/mood
router.post("/", async (req, res) => {
  try {
    const { mood, intensity, note } = req.body;
    if (!mood) return res.status(400).json({ message: "Mood is required." });

    const { data, error } = await supabase
      .from("moods")
      .insert({ user_id: req.user.id, mood, intensity, note })
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ mood: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to log mood.", error: err.message });
  }
});

// GET /api/mood?range=week|month
router.get("/", async (req, res) => {
  try {
    const { range = "week" } = req.query;
    const days = range === "month" ? 30 : 7;
    const since = new Date();
    since.setDate(since.getDate() - days);

    const { data, error } = await supabase
      .from("moods")
      .select("*")
      .eq("user_id", req.user.id)
      .gte("date", since.toISOString())
      .order("date", { ascending: true });

    if (error) throw error;
    res.json({ moods: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch moods.", error: err.message });
  }
});

// GET /api/mood/stats
router.get("/stats", async (req, res) => {
  try {
    const { data, error } = await supabase.from("moods").select("mood").eq("user_id", req.user.id);
    if (error) throw error;

    const counts = {};
    data.forEach((m) => {
      counts[m.mood] = (counts[m.mood] || 0) + 1;
    });
    const stats = Object.entries(counts).map(([_id, count]) => ({ _id, count }));

    res.json({ stats });
  } catch (err) {
    res.status(500).json({ message: "Failed to compute mood stats.", error: err.message });
  }
});

module.exports = router;
