const express = require("express");
const supabase = require("../config/supabaseClient");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(protect);

// GET /api/notifications
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", req.user.id)
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) throw error;
    res.json({ notifications: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch notifications.", error: err.message });
  }
});

// PUT /api/notifications/:id/read
router.put("/:id/read", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("notifications")
      .update({ read: true })
      .eq("id", req.params.id)
      .eq("user_id", req.user.id)
      .select()
      .single();
    if (error || !data) return res.status(404).json({ message: "Notification not found." });
    res.json({ notification: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to update notification.", error: err.message });
  }
});

// PUT /api/notifications/preferences
router.put("/preferences", async (req, res) => {
  try {
    const { journaling, meditation, hydration, reading } = req.body;
    const prefs = {
      ...(req.profile.notification_prefs || {}),
      ...(journaling !== undefined && { journaling }),
      ...(meditation !== undefined && { meditation }),
      ...(hydration !== undefined && { hydration }),
      ...(reading !== undefined && { reading }),
    };

    const { data, error } = await supabase
      .from("profiles")
      .update({ notification_prefs: prefs })
      .eq("id", req.user.id)
      .select()
      .single();
    if (error) throw error;

    res.json({ notificationPrefs: data.notification_prefs });
  } catch (err) {
    res.status(500).json({ message: "Failed to update preferences.", error: err.message });
  }
});

module.exports = router;
