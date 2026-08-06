import React, { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import api from "../services/api";

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi, I'm here to listen. How are you feeling today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", text: input };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    try {
      // Send recent history so the backend can understand short replies
      // like "yes" in context of what it last offered.
      const history = nextMessages.slice(-8);
      const res = await api.post("/chat", { message: userMsg.text, history });
      setMessages((prev) => [...prev, { role: "assistant", text: res.data.reply, risk: res.data.riskLevel }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Sorry, I couldn't process that. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Chat Assistant</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          A supportive space for mindfulness tips, breathing exercises, and study guidance.
        </p>
      </div>

      <div className="flex-1 card mt-4 overflow-y-auto space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line leading-relaxed ${
                m.role === "user"
                  ? "bg-mind-gradient text-white shadow-glow"
                  : "bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-200"
              } ${m.risk === "high" || m.risk === "moderate" ? "border border-red-300 dark:border-red-500" : ""}`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-50 dark:bg-gray-800 text-gray-400 dark:text-gray-500 px-4 py-2 rounded-2xl text-sm">
              Thinking...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSend} className="flex gap-2 mt-4">
        <input
          className="input"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 whitespace-nowrap">
          <Send size={16} /> Send
        </button>
      </form>
    </div>
  );
}
