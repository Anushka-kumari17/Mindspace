// Tags match the shared emotion taxonomy: stress, anxiety, burnout,
// loneliness, low motivation, sadness, anger.
module.exports = [
  { name: "5-Minute Breathing Exercise", type: "breathing", tags: ["anxiety", "stress"], durationMins: 5 },
  { name: "Guided Meditation", type: "meditation", tags: ["anxiety", "stress", "burnout"], durationMins: 10 },
  { name: "Gentle Yoga Flow", type: "yoga", tags: ["burnout", "stress"], durationMins: 15 },
  { name: "Evening Walk", type: "walking", tags: ["sadness", "loneliness", "low motivation"], durationMins: 20 },
  { name: "Free Drawing / Doodling", type: "drawing", tags: ["stress", "sadness"], durationMins: 15 },
  { name: "Gratitude Journaling", type: "journaling", tags: ["sadness", "loneliness", "low motivation"], durationMins: 10 },
  { name: "Quick Puzzle / Sudoku", type: "puzzle", tags: ["stress", "anxiety"], durationMins: 10 },
  { name: "1-Hour Digital Detox", type: "digital_detox", tags: ["burnout", "stress"], durationMins: 60 },
  { name: "5-Minute Cool Down", type: "breathing", tags: ["anger"], durationMins: 5 },
];
