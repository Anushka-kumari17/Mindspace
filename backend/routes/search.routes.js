const express = require("express");
const supabase = require("../config/supabaseClient");
const { protect } = require("../middleware/auth.middleware");
const books = require("../data/books");
const quotes = require("../data/quotes");
const playlists = require("../data/playlists");
const activities = require("../data/activities");

const router = express.Router();
router.use(protect);

// GET /api/search?q=stress
router.get("/", async (req, res) => {
  try {
    const q = (req.query.q || "").trim();
    if (!q) return res.json({ journals: [], books: [], quotes: [], playlists: [], activities: [] });

    const lower = q.toLowerCase();
    const { data: journals } = await supabase
      .from("journals")
      .select("*")
      .eq("user_id", req.user.id)
      .ilike("content", `%${q}%`)
      .limit(10);

    res.json({
      journals: journals || [],
      books: books.filter((b) => b.title.toLowerCase().includes(lower) || b.author.toLowerCase().includes(lower)),
      quotes: quotes.filter((qt) => qt.text.toLowerCase().includes(lower)),
      playlists: playlists.filter((p) => p.name.toLowerCase().includes(lower) || p.mood.includes(lower)),
      activities: activities.filter((a) => a.name.toLowerCase().includes(lower)),
    });
  } catch (err) {
    res.status(500).json({ message: "Search failed.", error: err.message });
  }
});

module.exports = router;
