import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import MoodSelector, { MOODS } from "../components/MoodSelector";
import api from "../services/api";

const moodValue = { happy: 5, calm: 4, tired: 3, overthinking: 2, anxious: 2, angry: 1, sad: 1, lonely: 1 };

export default function MoodTracker() {
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState("");
  const [moods, setMoods] = useState([]);
  const [range, setRange] = useState("week");
  const [saved, setSaved] = useState(false);

  const fetchMoods = () => {
    api.get("/mood", { params: { range } }).then((res) => setMoods(res.data.moods));
  };

  useEffect(() => {
    fetchMoods();
  }, [range]);

  const handleSave = async () => {
    if (!selected) return;
    await api.post("/mood", { mood: selected, note });
    setSaved(true);
    setNote("");
    fetchMoods();
    setTimeout(() => setSaved(false), 2000);
  };

  const chartData = moods.map((m) => ({
    date: new Date(m.date).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
    value: moodValue[m.mood] ?? 3,
    mood: m.mood,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Mood Tracker</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">How are you feeling right now?</p>
      </div>

      <div className="card space-y-4">
        <MoodSelector selected={selected} onSelect={setSelected} />
        <input
          className="input"
          placeholder="Add a quick note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button onClick={handleSave} disabled={!selected} className="btn-primary">
          {saved ? "Saved!" : "Log Mood"}
        </button>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-700 dark:text-gray-200">Mood Trend</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setRange("week")}
              className={`text-xs px-3 py-1 rounded-full ${range === "week" ? "bg-mind-500 text-white" : "bg-gray-100 text-gray-500 dark:text-gray-400"}`}
            >
              Week
            </button>
            <button
              onClick={() => setRange("month")}
              className={`text-xs px-3 py-1 rounded-full ${range === "month" ? "bg-mind-500 text-white" : "bg-gray-100 text-gray-500 dark:text-gray-400"}`}
            >
              Month
            </button>
          </div>
        </div>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f5" />
              <XAxis dataKey="date" fontSize={12} />
              <YAxis domain={[0, 5]} hide />
              <Tooltip formatter={(value, name, props) => [props.payload.mood, "Mood"]} />
              <Line type="monotone" dataKey="value" stroke="#6c5ce7" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-sm text-gray-400">Log a few moods to see your trend here.</p>
        )}
      </div>
    </div>
  );
}
