const express = require("express");
const supabase = require("../config/supabaseClient");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(protect);

// GET /api/counselling/counsellors
router.get("/counsellors", async (req, res) => {
  try {
    const { data, error } = await supabase.from("counsellors").select("*");
    if (error) throw error;
    res.json({ counsellors: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch counsellors.", error: err.message });
  }
});

// GET /api/counselling/counsellors/:id
router.get("/counsellors/:id", async (req, res) => {
  try {
    const { data, error } = await supabase.from("counsellors").select("*").eq("id", req.params.id).single();
    if (error || !data) return res.status(404).json({ message: "Counsellor not found." });
    res.json({ counsellor: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch counsellor.", error: err.message });
  }
});

// POST /api/counselling/book
router.post("/book", async (req, res) => {
  try {
    const { counsellorId, date, slot, notes } = req.body;
    if (!counsellorId || !date || !slot) {
      return res.status(400).json({ message: "counsellorId, date and slot are required." });
    }

    const { data: counsellor, error: cErr } = await supabase
      .from("counsellors")
      .select("*")
      .eq("id", counsellorId)
      .single();
    if (cErr || !counsellor) return res.status(404).json({ message: "Counsellor not found." });

    const { data: appointment, error } = await supabase
      .from("appointments")
      .insert({ user_id: req.user.id, counsellor_id: counsellorId, date, slot, notes })
      .select()
      .single();
    if (error) throw error;

    await supabase.from("notifications").insert({
      user_id: req.user.id,
      type: "appointment",
      message: `Your session with ${counsellor.name} is booked for ${new Date(date).toDateString()} at ${slot}.`,
    });

    res.status(201).json({ appointment });
  } catch (err) {
    res.status(500).json({ message: "Failed to book session.", error: err.message });
  }
});

// GET /api/counselling/my-appointments
router.get("/my-appointments", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("appointments")
      .select("*, counsellor:counsellors(name, specialisation, photo)")
      .eq("user_id", req.user.id)
      .order("date", { ascending: true });
    if (error) throw error;
    res.json({ appointments: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch appointments.", error: err.message });
  }
});

// PUT /api/counselling/appointments/:id/cancel
router.put("/appointments/:id/cancel", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("appointments")
      .update({ status: "cancelled" })
      .eq("id", req.params.id)
      .eq("user_id", req.user.id)
      .select()
      .single();
    if (error || !data) return res.status(404).json({ message: "Appointment not found." });
    res.json({ appointment: data });
  } catch (err) {
    res.status(500).json({ message: "Failed to cancel appointment.", error: err.message });
  }
});

module.exports = router;
