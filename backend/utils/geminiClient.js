/**
 * Google Gemini integration (optional).
 *
 * Get a free API key from Google AI Studio: https://aistudio.google.com/apikey
 * then set GEMINI_API_KEY in backend/.env. Nothing else needs to change —
 * the chat assistant and journal analysis will automatically start using
 * Gemini instead of the built-in rule-based/keyword logic.
 *
 * If GEMINI_API_KEY is missing or a request fails for any reason, callers
 * fall back to the offline logic so the app never breaks.
 */

const GEMINI_MODEL = "gemini-2.0-flash";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

function isGeminiConfigured() {
  return !!process.env.GEMINI_API_KEY;
}

async function callGemini({ systemInstruction, contents }) {
  const response = await fetch(`${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: systemInstruction ? { parts: [{ text: systemInstruction }] } : undefined,
      contents,
      generationConfig: { temperature: 0.7, maxOutputTokens: 500 },
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`Gemini API error ${response.status}: ${errText}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Gemini returned no content");
  return text;
}

/**
 * Chat assistant reply. `history` is an array of { role: "user"|"assistant", text }.
 */
async function geminiChatReply(message, history = []) {
  const systemInstruction = `You are the supportive in-app chat assistant for MindSpace, a mental wellness app for students and working professionals. Be warm, concise (2-5 sentences unless asked for detail), and practical — offer mindfulness tips, breathing exercises, or study guidance when relevant. Gently encourage professional help (a counsellor, trusted person, or crisis helpline) when someone describes serious distress, self-harm, or crisis language, without being alarmist. Never provide clinical diagnoses. Keep responses conversational, not clinical.`;

  const contents = [
    ...history
      .filter((m) => m.text && m.text.trim())
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.text }],
      })),
    { role: "user", parts: [{ text: message }] },
  ];

  return callGemini({ systemInstruction, contents });
}

/**
 * Journal entry analysis. Returns the same shape as the keyword-based
 * analyser: { detectedEmotions, riskLevel, aiSummary, aiSuggestions }.
 */
async function geminiAnalyseJournal(text) {
  const prompt = `You are a supportive mental-wellness journal analyser. Given the journal entry below, respond ONLY with minified JSON (no markdown fences, no extra text) in this exact shape: {"detectedEmotions": string[], "riskLevel": "none"|"low"|"moderate"|"high", "aiSummary": string, "aiSuggestions": string[]}. Journal entry: """${text}"""`;

  const raw = await callGemini({ contents: [{ role: "user", parts: [{ text: prompt }] }] });
  const clean = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

module.exports = { isGeminiConfigured, geminiChatReply, geminiAnalyseJournal };
