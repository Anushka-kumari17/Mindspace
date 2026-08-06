import React, { useEffect, useState } from "react";
import { Music4, BookOpen, Sparkles, Languages, ExternalLink, Wind, Play } from "lucide-react";
import api from "../services/api";
import BreathingExercise from "../components/BreathingExercise";

const EMOTIONS = ["stress", "anxiety", "burnout", "loneliness", "low motivation", "sadness", "anger"];

function amazonSearchUrl(title, author) {
  const query = `${title} ${author} book`;
  return `https://www.amazon.in/s?k=${encodeURIComponent(query)}`;
}

export default function Recommendations() {
  const [emotion, setEmotion] = useState("");
  const [language, setLanguage] = useState("english");
  const [books, setBooks] = useState([]);
  const [booksMatched, setBooksMatched] = useState(true);
  const [playlists, setPlaylists] = useState([]);
  const [activities, setActivities] = useState([]);
  const [showBreathing, setShowBreathing] = useState(false);

  const loadBooks = (e) => {
    api.get("/recommendations/books", { params: e ? { emotion: e } : {} }).then((r) => {
      setBooks(r.data.books);
      setBooksMatched(r.data.matchedEmotion);
    });
  };

  const load = (e = emotion, lang = language) => {
    loadBooks(e);
    api
      .get("/recommendations/playlists", { params: { language: lang, ...(e ? { mood: e } : {}) } })
      .then((r) => setPlaylists(r.data.playlists));
    api
      .get("/recommendations/activities", { params: e ? { emotion: e } : {} })
      .then((r) => setActivities(r.data.activities));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEmotionClick = (e) => {
    const next = emotion === e ? "" : e;
    setEmotion(next);
    load(next, language);
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    load(emotion, lang);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Recommendations for you</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Pick how you're feeling below to get music, books, and activities matched to that mood.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {EMOTIONS.map((e) => (
          <button
            key={e}
            onClick={() => handleEmotionClick(e)}
            className={`text-xs px-3 py-1.5 rounded-full capitalize transition-colors ${
              emotion === e
                ? "bg-mind-gradient text-white shadow-glow"
                : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300"
            }`}
          >
            {e}
          </button>
        ))}
        {emotion && (
          <button onClick={() => handleEmotionClick(emotion)} className="text-xs px-3 py-1.5 text-gray-400">
            Clear
          </button>
        )}
      </div>

      {/* Playlists */}
      <div className="card">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <Music4 size={18} className="text-mind-500" />
            <h2 className="font-semibold text-gray-700 dark:text-gray-200">Playlists</h2>
          </div>
          <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-800 rounded-full p-1">
            <Languages size={14} className="text-gray-400 ml-1.5" />
            {[
              { key: "english", label: "English" },
              { key: "hindi", label: "हिंदी" },
            ].map((lang) => (
              <button
                key={lang.key}
                onClick={() => handleLanguageChange(lang.key)}
                className={`text-xs px-3 py-1 rounded-full transition-colors ${
                  language === lang.key
                    ? "bg-mind-gradient text-white shadow-glow"
                    : "text-gray-500 dark:text-gray-400 hover:text-mind-600"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {playlists.map((p) => (
            <a
              key={p.name}
              href={p.spotifyUrl}
              target="_blank"
              rel="noreferrer"
              className="border border-gray-100 dark:border-gray-800 rounded-xl p-3 hover:border-mind-300 dark:hover:border-mind-500 transition-colors flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{p.name}</p>
                <p className="text-xs text-gray-400 capitalize">For: {p.mood}</p>
              </div>
              <ExternalLink size={14} className="text-gray-300" />
            </a>
          ))}
          {playlists.length === 0 && (
            <p className="text-sm text-gray-400 col-span-2">No playlists found for this filter yet.</p>
          )}
        </div>
      </div>

      {/* Books */}
      <div className="card">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen size={18} className="text-mind-500" />
          <h2 className="font-semibold text-gray-700 dark:text-gray-200">Books</h2>
        </div>
        {!booksMatched && (
          <p className="text-xs text-gray-400 mb-3">
            No exact match for this mood yet — here are some general picks.
          </p>
        )}
        <div className="grid sm:grid-cols-2 gap-3">
          {books.map((b) => (
            <a
              key={b.title}
              href={amazonSearchUrl(b.title, b.author)}
              target="_blank"
              rel="noreferrer"
              className="border border-gray-100 dark:border-gray-800 rounded-xl p-3 hover:border-mind-300 dark:hover:border-mind-500 transition-colors block"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{b.title}</p>
                <ExternalLink size={14} className="text-gray-300 shrink-0 mt-0.5" />
              </div>
              <p className="text-xs text-gray-400 mb-1">{b.author}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{b.description}</p>
              <p className="text-[11px] text-mind-600 dark:text-mind-300 mt-2">View on Amazon →</p>
            </a>
          ))}
          {books.length === 0 && <p className="text-sm text-gray-400 col-span-2">No books found.</p>}
        </div>
      </div>

      {/* Activities */}
      <div className="card">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={18} className="text-mind-500" />
          <h2 className="font-semibold text-gray-700 dark:text-gray-200">Wellness Activities</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {activities.map((a) => (
            <div
              key={a.name}
              className="border border-gray-100 dark:border-gray-800 rounded-xl p-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                {a.type === "breathing" && <Wind size={16} className="text-mind-500 shrink-0" />}
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{a.name}</p>
                  <span className="text-xs text-gray-400">{a.durationMins} min</span>
                </div>
              </div>
              {a.type === "breathing" && (
                <button
                  onClick={() => setShowBreathing(true)}
                  className="flex items-center gap-1 text-xs bg-mind-gradient text-white px-3 py-1.5 rounded-full shadow-glow shrink-0"
                >
                  <Play size={12} /> Start
                </button>
              )}
            </div>
          ))}
          {activities.length === 0 && <p className="text-sm text-gray-400 col-span-2">No activities found.</p>}
        </div>
      </div>

      {showBreathing && <BreathingExercise onClose={() => setShowBreathing(false)} />}
    </div>
  );
}
