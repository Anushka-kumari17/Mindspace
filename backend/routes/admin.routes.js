const express = require("express");
const supabase = require("../config/supabaseClient");
const { protect, requireAdmin } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(protect, requireAdmin);

// GET /api/admin/overview
router.get("/overview", async (req, res) => {
  try {
    const [users, journals, moods, appointments, highRisk] = await Promise.all([
      supabase.from("profiles").select("*", { count: "exact", head: true }),
      supabase.from("journals").select("*", { count: "exact", head: true }),
      supabase.from("moods").select("*", { count: "exact", head: true }),
      supabase.from("appointments").select("*", { count: "exact", head: true }),
      supabase.from("journals").select("*", { count: "exact", head: true }).eq("risk_level", "high"),
    ]);

    res.json({
      userCount: users.count || 0,
      journalCount: journals.count || 0,
      moodCount: moods.count || 0,
      appointmentCount: appointments.count || 0,
      highRiskJournals: highRisk.count || 0,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to load overview.", error: err.message });
  }
});

// GET /api/admin/users
router.get("/users", async (req, res) => {
  try {
    const { data, error } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    res.json({ users: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users.", error: err.message });
  }
});

// DELETE /api/admin/users/:id
router.delete("/users/:id", async (req, res) => {
  try {
    // Deletes the auth user; the profiles row cascades via FK on delete.
    const { error } = await supabase.auth.admin.deleteUser(req.params.id);
    if (error) throw error;
    res.json({ message: "User removed." });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete user.", error: err.message });
  }
});

// POST /api/admin/counsellors
router.post("/counsellors", async (req, res) => {
  try {
    const { name, specialisation, bio, photo, yearsExperience, rating, availability } = req.body;
    const { data, error } = await supabase
      .from("counsellors")
      .insert({
        name,
        specialisation,
        bio,
        photo,
        years_experience: yearsExperience,
        rating,
        availability,
      })
      .select()
      .single();
    if (error) throw error;
    res.status(201).json({ counsellor: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to add counsellor.", error: err.message });
  }
});

// PUT /api/admin/counsellors/:id
router.put("/counsellors/:id", async (req, res) => {
  try {
    const { name, specialisation, bio, photo, yearsExperience, rating, availability } = req.body;
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (specialisation !== undefined) updates.specialisation = specialisation;
    if (bio !== undefined) updates.bio = bio;
    if (photo !== undefined) updates.photo = photo;
    if (yearsExperience !== undefined) updates.years_experience = yearsExperience;
    if (rating !== undefined) updates.rating = rating;
    if (availability !== undefined) updates.availability = availability;

    const { data, error } = await supabase
      .from("counsellors")
      .update(updates)
      .eq("id", req.params.id)
      .select()
      .single();
    if (error) throw error;
    res.json({ counsellor: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to update counsellor.", error: err.message });
  }
});

// DELETE /api/admin/counsellors/:id
router.delete("/counsellors/:id", async (req, res) => {
  try {
    const { error } = await supabase.from("counsellors").delete().eq("id", req.params.id);
    if (error) throw error;
    res.json({ message: "Counsellor removed." });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete counsellor.", error: err.message });
  }
});

// GET /api/admin/appointments
router.get("/appointments", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("appointments")
      .select("*, user:profiles(name, email), counsellor:counsellors(name)")
      .order("date", { ascending: false });
    if (error) throw error;
    res.json({ appointments: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch appointments.", error: err.message });
  }
});

// GET /api/admin/high-risk-journals
router.get("/high-risk-journals", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("journals")
      .select("*, user:profiles(name, email)")
      .in("risk_level", ["moderate", "high"])
      .order("created_at", { ascending: false });
    if (error) throw error;
    res.json({ journals: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch flagged journals.", error: err.message });
  }
});

module.exports = router;
