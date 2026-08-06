const express = require("express");
const { protect } = require("../middleware/auth.middleware");
const quotes = require("../data/quotes");
const books = require("../data/books");
const playlists = require("../data/playlists");
const activities = require("../data/activities");

const router = express.Router();
router.use(protect);

// GET /api/recommendations/quote  -> a rotating "daily" quote
router.get("/quote", (req, res) => {
  const dayIndex = new Date().getDate() % quotes.length;
  res.json({ quote: quotes[dayIndex] });
});

// GET /api/recommendations/books?emotion=stress
router.get("/books", (req, res) => {
  const { emotion } = req.query;
  const matched = emotion ? books.filter((b) => b.tags.includes(emotion)) : books;
  // Only report a real match when filtering actually narrowed the list —
  // never silently return the full unfiltered list disguised as a match.
  res.json({ books: matched, matchedEmotion: !emotion || matched.length > 0 });
});

// GET /api/recommendations/playlists?mood=anxious&language=hindi
router.get("/playlists", (req, res) => {
  const { mood, language } = req.query;
  let filtered = playlists;
  if (mood) filtered = filtered.filter((p) => p.mood === mood);
  if (language) filtered = filtered.filter((p) => p.language === language);
  res.json({ playlists: filtered.length ? filtered : playlists });
});

// GET /api/recommendations/activities?emotion=stress
router.get("/activities", (req, res) => {
  const { emotion } = req.query;
  const matched = emotion ? activities.filter((a) => a.tags.includes(emotion)) : activities;
  res.json({ activities: matched, matchedEmotion: !emotion || matched.length > 0 });
});

// GET /api/recommendations/for-emotion/:emotion -> bundle of everything
router.get("/for-emotion/:emotion", (req, res) => {
  const { emotion } = req.params;
  res.json({
    books: books.filter((b) => b.tags.includes(emotion)).slice(0, 3),
    activities: activities.filter((a) => a.tags.includes(emotion)).slice(0, 3),
    playlist: playlists.find((p) => p.mood === emotion) || null,
  });
});

module.exports = router;
