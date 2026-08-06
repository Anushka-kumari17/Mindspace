// Curated book list mapped to the same emotion taxonomy used across the
// app: stress, anxiety, burnout, loneliness, low motivation, sadness, anger.
// Tags MUST match this taxonomy exactly, or mood-based filtering silently
// breaks (returns nothing, which previously caused the UI to fall back to
// showing every book regardless of mood).
module.exports = [
  {
    title: "The Power of Now",
    author: "Eckhart Tolle",
    tags: ["stress", "anxiety"],
    description: "A guide to spiritual enlightenment and living in the present moment.",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    tags: ["low motivation", "burnout"],
    description: "An easy and proven way to build good habits and break bad ones.",
  },
  {
    title: "Feeling Good: The New Mood Therapy",
    author: "David D. Burns",
    tags: ["sadness", "low motivation"],
    description: "A classic CBT-based book for overcoming negative thinking patterns.",
  },
  {
    title: "Why We Sleep",
    author: "Matthew Walker",
    tags: ["burnout", "stress"],
    description: "Explores the science of sleep and its impact on mental health.",
  },
  {
    title: "The Gifts of Imperfection",
    author: "Brene Brown",
    tags: ["loneliness", "low motivation", "sadness"],
    description: "A guide to embracing who you are and letting go of who you think you should be.",
  },
  {
    title: "Man's Search for Meaning",
    author: "Viktor Frankl",
    tags: ["burnout", "sadness"],
    description: "A profound reflection on finding purpose through suffering.",
  },
  {
    title: "Daring Greatly",
    author: "Brene Brown",
    tags: ["loneliness", "anxiety"],
    description: "On courage, vulnerability, and connecting authentically with others.",
  },
  {
    title: "The Dance of Anger",
    author: "Harriet Lerner",
    tags: ["anger"],
    description: "A guide to using anger as a tool for growth and healthier relationships.",
  },
  {
    title: "Anxious People",
    author: "Fredrik Backman",
    tags: ["anxiety", "stress"],
    description: "A warm, funny novel that gently explores anxiety and human connection.",
  },
  {
    title: "Burnout: The Secret to Unlocking the Stress Cycle",
    author: "Emily Nagoski & Amelia Nagoski",
    tags: ["burnout", "stress"],
    description: "A science-backed guide to completing the stress cycle and recovering from burnout.",
  },
  {
    title: "Together: The Healing Power of Human Connection",
    author: "Vivek H. Murthy",
    tags: ["loneliness"],
    description: "Explores the loneliness epidemic and how connection restores wellbeing.",
  },
  {
    title: "The Chimp Paradox",
    author: "Steve Peters",
    tags: ["anger", "stress"],
    description: "A practical mind-management model for handling anger and emotional reactions.",
  },
];
