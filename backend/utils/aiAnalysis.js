/**
 * Journal / message emotion analysis.
 *
 * By default this uses a transparent keyword-based analyser so the app is
 * fully functional out of the box with zero external API keys.
 *
 * If AI_API_KEY is set in .env, `analyseWithAI()` will be used instead,
 * calling the configured AI provider (Anthropic by default) to produce a
 * richer analysis. Swap in your preferred provider's SDK/fetch call inside
 * that function.
 */

const EMOTION_KEYWORDS = {
  stress: ["stressed", "stress", "overwhelmed", "pressure", "deadline", "exhausted"],
  anxiety: ["anxious", "anxiety", "nervous", "panic", "worried", "worry", "on edge"],
  fear: ["afraid", "scared", "fear", "terrified", "frightened"],
  burnout: ["burnout", "burnt out", "no energy", "can't keep up", "drained"],
  loneliness: ["lonely", "alone", "isolated", "no one understands", "nobody cares"],
  "low motivation": ["unmotivated", "no motivation", "pointless", "why bother", "give up", "tired of trying"],
  sadness: ["sad", "depressed", "down", "crying", "hopeless", "empty inside"],
  anger: ["angry", "furious", "irritated", "frustrated", "annoyed"],
};

const HIGH_RISK_PHRASES = [
  "kill myself",
  "end my life",
  "suicide",
  "want to die",
  "not want to live",
  "self harm",
  "self-harm",
  "hurt myself",
  "no reason to live",
  "better off dead",
];

const MODERATE_RISK_PHRASES = ["hopeless", "can't go on", "give up on everything", "no point in anything"];

function detectEmotions(text) {
  const lower = text.toLowerCase();
  const found = [];
  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS)) {
    if (keywords.some((k) => lower.includes(k))) found.push(emotion);
  }
  return found;
}

function detectRiskLevel(text) {
  const lower = text.toLowerCase();
  if (HIGH_RISK_PHRASES.some((p) => lower.includes(p))) return "high";
  if (MODERATE_RISK_PHRASES.some((p) => lower.includes(p))) return "moderate";
  return "none";
}

function buildSuggestions(emotions, riskLevel) {
  const suggestions = [];

  if (riskLevel === "high") {
    suggestions.push(
      "It sounds like you're going through something very heavy right now. Please consider reaching out to a trusted person or a mental health professional as soon as you can.",
      "If you are in immediate danger, please contact your local emergency number or a crisis helpline right away."
    );
    return suggestions;
  }

  if (emotions.includes("stress") || emotions.includes("burnout")) {
    suggestions.push("Try a short breathing exercise or a 15-minute break away from screens.");
  }
  if (emotions.includes("anxiety") || emotions.includes("fear")) {
    suggestions.push("Grounding exercises (5-4-3-2-1 technique) can help bring you back to the present moment.");
  }
  if (emotions.includes("loneliness")) {
    suggestions.push("Consider reaching out to a friend or family member today, even with a small message.");
  }
  if (emotions.includes("low motivation") || emotions.includes("sadness")) {
    suggestions.push("Small wins count. Try setting one tiny, achievable goal for today.");
  }
  if (emotions.includes("anger")) {
    suggestions.push("Physical movement, like a brisk walk, can help release built-up tension.");
  }
  if (suggestions.length === 0) {
    suggestions.push("Keep noticing and naming how you feel — that awareness itself is a healthy habit.");
  }
  return suggestions;
}

function analyseKeywordBased(text) {
  const detectedEmotions = detectEmotions(text);
  const riskLevel = detectRiskLevel(text);
  const aiSuggestions = buildSuggestions(detectedEmotions, riskLevel);
  const aiSummary =
    detectedEmotions.length > 0
      ? `Your entry shows signs of ${detectedEmotions.join(", ")}.`
      : "Your entry doesn't show strong signs of a specific negative emotion — thanks for checking in with yourself.";

  return { detectedEmotions, riskLevel, aiSummary, aiSuggestions };
}

/**
 * Optional: call a real AI API (Gemini/Anthropic/etc.) for richer analysis.
 * Falls back to keyword analysis on any error so the app never breaks if
 * the API key is missing/invalid.
 */
async function analyseWithAI(text) {
  const { isGeminiConfigured, geminiAnalyseJournal } = require("./geminiClient");

  if (isGeminiConfigured()) {
    try {
      return await geminiAnalyseJournal(text);
    } catch (err) {
      console.error("Gemini analysis failed, falling back:", err.message);
      // fall through to Anthropic / keyword-based below
    }
  }

  if (!process.env.AI_API_KEY) return analyseKeywordBased(text);

  try {
    // Example shape using fetch against Anthropic's Messages API.
    // Replace model / endpoint / parsing logic to match your provider.
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.AI_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 500,
        messages: [
          {
            role: "user",
            content: `You are a supportive mental-wellness journal analyser. Given the journal entry below, respond ONLY with JSON in this shape: {"detectedEmotions": string[], "riskLevel": "none"|"low"|"moderate"|"high", "aiSummary": string, "aiSuggestions": string[]}. Journal entry: """${text}"""`,
          },
        ],
      }),
    });
    const data = await response.json();
    const raw = data?.content?.[0]?.text || "";
    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    return parsed;
  } catch (err) {
    console.error("AI analysis failed, falling back to keyword analysis:", err.message);
    return analyseKeywordBased(text);
  }
}

module.exports = { analyseKeywordBased, analyseWithAI, detectEmotions, detectRiskLevel };
