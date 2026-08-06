import React from "react";

export const MOODS = [
  { key: "happy", label: "Happy", emoji: "😄" },
  { key: "calm", label: "Calm", emoji: "😌" },
  { key: "sad", label: "Sad", emoji: "😢" },
  { key: "anxious", label: "Anxious", emoji: "😰" },
  { key: "overthinking", label: "Overthinking", emoji: "🌀" },
  { key: "angry", label: "Angry", emoji: "😠" },
  { key: "tired", label: "Tired", emoji: "🥱" },
  { key: "lonely", label: "Lonely", emoji: "🫂" },
];

export default function MoodSelector({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
      {MOODS.map((m) => (
        <button
          key={m.key}
          onClick={() => onSelect(m.key)}
          className={`flex flex-col items-center gap-1 p-3 rounded-2xl border transition-all ${
            selected === m.key
              ? "border-mind-500 bg-mind-50 scale-105"
              : "border-gray-100 hover:border-mind-200 bg-white"
          }`}
        >
          <span className="text-2xl">{m.emoji}</span>
          <span className="text-xs font-medium text-gray-600">{m.label}</span>
        </button>
      ))}
    </div>
  );
}
