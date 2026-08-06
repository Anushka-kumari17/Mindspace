const express = require("express");
const { protect } = require("../middleware/auth.middleware");
const { detectRiskLevel } = require("../utils/aiAnalysis");
const { isGeminiConfigured, geminiChatReply } = require("../utils/geminiClient");

const router = express.Router();
router.use(protect);

const RISK_REPLY =
  "It sounds like you might be going through something really difficult right now. You deserve support from a real person who can help — please consider reaching out to a counsellor, a trusted person in your life, or a crisis helpline. You can also book a session with one of our counsellors from the Counselling tab.";

const MINDFULNESS_TIP = `Here's a quick grounding exercise (5-4-3-2-1 technique) — it takes about 2 minutes:
• Name 5 things you can see around you
• Name 4 things you can physically feel (your feet on the floor, the chair, etc.)
• Name 3 things you can hear
• Name 2 things you can smell
• Name 1 thing you can taste

This gently pulls your mind out of a spiral and back into the present moment. Want another exercise, like a breathing technique?`;

const BREATHING_TIP = `Try box breathing — it's simple and works almost anywhere:
1. Breathe in slowly for 4 seconds
2. Hold for 4 seconds
3. Breathe out slowly for 4 seconds
4. Hold for 4 seconds
Repeat this for about 1-2 minutes. It signals your nervous system to calm down. Want me to suggest something else, like a short activity from the Recommendations tab?`;

const STUDY_TIP = `A few things that genuinely help with focus:
• Try the Pomodoro technique — 25 minutes focused work, then a 5-minute break
• Write down the ONE task you're avoiding most, and do just that for 10 minutes
• Put your phone in another room, not just on silent
What subject or task are you working on? I can help you break it into smaller steps.`;

const LONELINESS_REPLY =
  "Feeling lonely is really hard, and I'm glad you shared that with me. Even one small message to someone you trust — a friend, a family member — can help more than it feels like it will right now. Would it help to talk through what's making you feel this way, or would you rather try a grounding exercise together?";

const STRESS_REPLY =
  "That sounds like a lot to carry. When stress builds up, it often helps to name what's actually causing it — is it something specific (like a deadline or a conversation), or more of a general overwhelmed feeling? I can walk you through a quick calming exercise, or we can just talk it through.";

const SAD_REPLY =
  "I'm sorry you're feeling this way. It's okay to not be okay. Do you want to tell me a bit more about what's going on, or would a small mood-lifting activity help right now — even something as simple as a short walk or writing it down?";

function lastAssistantOfferedOptions(history) {
  if (!Array.isArray(history) || history.length === 0) return false;
  const last = [...history].reverse().find((m) => m.role === "assistant");
  return !!last && /mindfulness tips|study guidance|talk it through|grounding exercise|breathing/i.test(last.text || "");
}

function generateRuleBasedReply(message, history) {
  const lower = message.toLowerCase().trim();

  if (/mindful|ground|5-4-3-2-1/.test(lower)) return MINDFULNESS_TIP;
  if (/breath|box breathing|calm down/.test(lower)) return BREATHING_TIP;
  if (/study|exam|assignment|focus|concentrat|homework|revision/.test(lower)) return STUDY_TIP;
  if (/lonely|alone|isolated|no one understands|nobody cares/.test(lower)) return LONELINESS_REPLY;
  if (/stress|overwhelm|pressure|anxious|anxiety|panic|worried/.test(lower)) return STRESS_REPLY;
  if (/sad|depress|down|crying|hopeless|empty/.test(lower)) return SAD_REPLY;
  if (/^(hi|hello|hey|hii+|helo)\b/.test(lower)) return "Hi, I'm here to listen. How are you feeling today?";
  if (/thank|thanks|thank you/.test(lower)) return "You're always welcome. Is there anything else on your mind?";

  if (/^(yes|yeah|yep|sure|ok|okay|please)\b/.test(lower) && lastAssistantOfferedOptions(history)) {
    return "Great — would you like mindfulness tips, a breathing exercise, or study guidance? Just tell me which one, or describe what's on your mind and I'll suggest something.";
  }

  return "Thank you for sharing that with me. Would you like some mindfulness tips, a breathing exercise, study guidance, or just to talk it through?";
}

// POST /api/chat
// Accepts { message, history } where history is an optional array of
// { role: "user" | "assistant", text } for the current conversation.
//
// If GEMINI_API_KEY is set in backend/.env, replies come from Google
// Gemini for a genuinely conversational experience. Otherwise falls back
// to the built-in rule-based assistant below, and also falls back
// automatically if a Gemini request fails for any reason (e.g. rate limit).
router.post("/", async (req, res) => {
  const { message, history } = req.body;
  if (!message || !message.trim()) return res.status(400).json({ message: "Message is required." });

  const riskLevel = detectRiskLevel(message);

  if (riskLevel === "high" || riskLevel === "moderate") {
    return res.json({ reply: RISK_REPLY, riskLevel });
  }

  if (isGeminiConfigured()) {
    try {
      const reply = await geminiChatReply(message, history);
      return res.json({ reply, riskLevel });
    } catch (err) {
      console.error("Gemini chat failed, falling back to rule-based reply:", err.message);
      // fall through to rule-based reply below
    }
  }

  const reply = generateRuleBasedReply(message, history);
  res.json({ reply, riskLevel });
});

module.exports = router;
