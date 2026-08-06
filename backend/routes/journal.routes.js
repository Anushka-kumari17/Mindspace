const express = require("express");
const supabase = require("../config/supabaseClient");
const { protect } = require("../middleware/auth.middleware");
const { analyseWithAI } = require("../utils/aiAnalysis");

const router = express.Router();
router.use(protect);

function isSameDay(d1, d2) {
  return d1.toDateString() === d2.toDateString();
}

async function updateStreakAndBadges(userId, profile) {
  const today = new Date();
  let streak = profile.streak || 0;
  const lastDate = profile.last_journal_date ? new Date(profile.last_journal_date) : null;

  if (!lastDate) {
    streak = 1;
  } else if (isSameDay(lastDate, today)) {
    // already journaled today, streak unchanged
  } else {
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    streak = isSameDay(lastDate, yesterday) ? streak + 1 : 1;
  }

  const longestStreak = Math.max(profile.longest_streak || 0, streak);
  const points = (profile.points || 0) + 10;
  const badges = [...(profile.badges || [])];
  [3, 7, 14, 30, 60, 100].forEach((m) => {
    const badge = `${m}-day-streak`;
    if (streak >= m && !badges.includes(badge)) badges.push(badge);
  });

  const { data, error } = await supabase
    .from("profiles")
    .update({
      streak,
      longest_streak: longestStreak,
      last_journal_date: today.toISOString().slice(0, 10),
      points,
      badges,
    })
    .eq("id", userId)
    .select()
    .single();

  if (error) throw error;
  return { streak: data.streak, longestStreak: data.longest_streak, badges: data.badges, points: data.points };
}

// POST /api/journal
router.post("/", async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    if (!content || !content.trim()) return res.status(400).json({ message: "Journal content is required." });

    const analysis = await analyseWithAI(content);

    const { data: journal, error } = await supabase
      .from("journals")
      .insert({
        user_id: req.user.id,
        title,
        content,
        tags: tags || [],
        detected_emotions: analysis.detectedEmotions,
        risk_level: analysis.riskLevel,
        ai_summary: analysis.aiSummary,
        ai_suggestions: analysis.aiSuggestions,
      })
      .select()
      .single();

    if (error) throw error;

    const gamification = await updateStreakAndBadges(req.user.id, req.profile);

    res.status(201).json({ journal, gamification });
  } catch (err) {
    res.status(500).json({ message: "Failed to create journal entry.", error: err.message });
  }
});

// GET /api/journal
router.get("/", async (req, res) => {
  try {
    const { search, from, to } = req.query;
    let query = supabase.from("journals").select("*").eq("user_id", req.user.id).order("created_at", { ascending: false });

    if (search) query = query.ilike("content", `%${search}%`);
    if (from) query = query.gte("created_at", from);
    if (to) query = query.lte("created_at", to);

    const { data, error } = await query;
    if (error) throw error;
    res.json({ journals: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch journals.", error: err.message });
  }
});

// GET /api/journal/:id
router.get("/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("journals")
      .select("*")
      .eq("id", req.params.id)
      .eq("user_id", req.user.id)
      .single();
    if (error || !data) return res.status(404).json({ message: "Journal entry not found." });
    res.json({ journal: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch journal.", error: err.message });
  }
});

// PUT /api/journal/:id
router.put("/:id", async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const updates = { updated_at: new Date().toISOString() };

    if (content) {
      const analysis = await analyseWithAI(content);
      updates.content = content;
      updates.detected_emotions = analysis.detectedEmotions;
      updates.risk_level = analysis.riskLevel;
      updates.ai_summary = analysis.aiSummary;
      updates.ai_suggestions = analysis.aiSuggestions;
    }
    if (title !== undefined) updates.title = title;
    if (tags !== undefined) updates.tags = tags;

    const { data, error } = await supabase
      .from("journals")
      .update(updates)
      .eq("id", req.params.id)
      .eq("user_id", req.user.id)
      .select()
      .single();

    if (error || !data) return res.status(404).json({ message: "Journal entry not found." });
    res.json({ journal: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to update journal.", error: err.message });
  }
});

// DELETE /api/journal/:id
router.delete("/:id", async (req, res) => {
  try {
    const { error } = await supabase.from("journals").delete().eq("id", req.params.id).eq("user_id", req.user.id);
    if (error) throw error;
    res.json({ message: "Journal entry deleted." });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete journal.", error: err.message });
  }
});

module.exports = router;
