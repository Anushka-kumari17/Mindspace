const express = require("express");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(protect);

const ASSESSMENTS = {
  stress: {
    title: "Stress Self-Assessment",
    questions: [
      "I feel overwhelmed by my responsibilities.",
      "I have trouble relaxing.",
      "I feel irritable or on edge.",
      "I have difficulty concentrating due to stress.",
      "I feel physically tense (headaches, tight shoulders, etc.).",
    ],
  },
  anxiety: {
    title: "Anxiety Self-Assessment",
    questions: [
      "I feel nervous or on edge most days.",
      "I worry excessively about different things.",
      "I have trouble controlling my worrying.",
      "I feel restless or find it hard to sit still.",
      "I fear something bad will happen.",
    ],
  },
  burnout: {
    title: "Burnout Self-Assessment",
    questions: [
      "I feel emotionally drained by my work/studies.",
      "I feel detached or cynical about my work/studies.",
      "I feel less effective or accomplished than before.",
      "I dread starting my day.",
      "I feel physically exhausted even after resting.",
    ],
  },
  sleep: {
    title: "Sleep Quality Self-Assessment",
    questions: [
      "I have trouble falling asleep.",
      "I wake up frequently during the night.",
      "I don't feel rested when I wake up.",
      "I rely on screens right before bed.",
      "My sleep schedule is inconsistent.",
    ],
  },
};

// Each question answered on a 0-4 scale (0=never, 4=always).

// GET /api/assessments -> list available assessment types
router.get("/", (req, res) => {
  const list = Object.entries(ASSESSMENTS).map(([key, val]) => ({ key, title: val.title }));
  res.json({ assessments: list });
});

// GET /api/assessments/:type -> questions for a specific assessment
router.get("/:type", (req, res) => {
  const assessment = ASSESSMENTS[req.params.type];
  if (!assessment) return res.status(404).json({ message: "Assessment type not found." });
  res.json({ type: req.params.type, ...assessment });
});

// POST /api/assessments/:type/submit -> { answers: number[] } -> scored result
router.post("/:type/submit", (req, res) => {
  const assessment = ASSESSMENTS[req.params.type];
  if (!assessment) return res.status(404).json({ message: "Assessment type not found." });

  const { answers } = req.body;
  if (!Array.isArray(answers) || answers.length !== assessment.questions.length) {
    return res.status(400).json({ message: `Please provide ${assessment.questions.length} answers.` });
  }

  const total = answers.reduce((sum, a) => sum + Number(a || 0), 0);
  const maxScore = assessment.questions.length * 4;
  const percentage = Math.round((total / maxScore) * 100);

  let level = "Low";
  let suggestion = "You're managing well. Keep up your healthy habits.";
  if (percentage >= 70) {
    level = "High";
    suggestion = "Your responses suggest a high level of difficulty in this area. Consider speaking with a counsellor.";
  } else if (percentage >= 40) {
    level = "Moderate";
    suggestion = "Your responses suggest moderate difficulty. Try incorporating daily wellness activities and monitor how you feel.";
  }

  res.json({ type: req.params.type, total, maxScore, percentage, level, suggestion });
});

module.exports = router;
