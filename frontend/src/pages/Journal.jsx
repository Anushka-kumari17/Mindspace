import React, { useEffect, useState } from "react";
import { Trash2, Edit3, Save, X } from "lucide-react";
import api from "../services/api";

export default function Journal() {
  const [journals, setJournals] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastResult, setLastResult] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState("");
  const [search, setSearch] = useState("");

  const fetchJournals = (q) => {
    api.get("/journal", { params: q ? { search: q } : {} }).then((res) => setJournals(res.data.journals));
  };

  useEffect(() => {
    fetchJournals();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    try {
      const res = await api.post("/journal", { title, content });
      setLastResult(res.data.journal);
      setTitle("");
      setContent("");
      fetchJournals();
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/journal/${id}`);
    fetchJournals();
  };

  const startEdit = (j) => {
    setEditingId(j.id);
    setEditContent(j.content);
  };

  const saveEdit = async (id) => {
    await api.put(`/journal/${id}`, { content: editContent });
    setEditingId(null);
    fetchJournals();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Journal</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">A private space to put your thoughts into words.</p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-3">
        <input
          className="input"
          placeholder="Title (optional)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="input min-h-[120px]"
          placeholder="What's on your mind today?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Analysing..." : "Save Entry"}
        </button>
      </form>

      {lastResult && (
        <div className="card border-mind-200 bg-mind-50">
          <h3 className="font-medium text-mind-700 mb-1">AI Insight</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{lastResult.aiSummary}</p>
          {lastResult.aiSuggestions?.length > 0 && (
            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1">
              {lastResult.aiSuggestions.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          )}
          {lastResult.riskLevel === "high" && (
            <div className="mt-3 bg-red-50 text-red-600 text-sm rounded-xl px-4 py-3">
              If you're in immediate danger, please contact your local emergency number or a crisis
              helpline right away. You're not alone — reaching out to a trusted person or a counsellor
              can help.
            </div>
          )}
        </div>
      )}

      <div className="flex items-center gap-2">
        <input
          className="input max-w-xs"
          placeholder="Search entries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn-secondary" onClick={() => fetchJournals(search)}>Search</button>
        {search && (
          <button
            className="text-sm text-gray-400"
            onClick={() => {
              setSearch("");
              fetchJournals();
            }}
          >
            Clear
          </button>
        )}
      </div>

      <div className="space-y-4">
        {journals.map((j) => (
          <div key={j.id} className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-medium text-gray-700 dark:text-gray-200">{j.title || "Untitled entry"}</p>
                <p className="text-xs text-gray-400 mb-2">{new Date(j.createdAt).toLocaleString()}</p>
                {editingId === j.id ? (
                  <textarea
                    className="input min-h-[100px]"
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                  />
                ) : (
                  <p className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-wrap">{j.content}</p>
                )}
                {j.detectedEmotions?.length > 0 && (
                  <div className="flex gap-1 mt-2 flex-wrap">
                    {j.detectedEmotions.map((e) => (
                      <span key={e} className="text-[10px] bg-mind-50 text-mind-600 px-2 py-0.5 rounded-full">{e}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex gap-2 ml-3">
                {editingId === j.id ? (
                  <>
                    <button onClick={() => saveEdit(j.id)} className="text-mind-600"><Save size={18} /></button>
                    <button onClick={() => setEditingId(null)} className="text-gray-400"><X size={18} /></button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(j)} className="text-gray-400 hover:text-mind-600"><Edit3 size={18} /></button>
                    <button onClick={() => handleDelete(j.id)} className="text-gray-400 hover:text-red-500"><Trash2 size={18} /></button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
        {journals.length === 0 && <p className="text-sm text-gray-400">No entries found.</p>}
      </div>
    </div>
  );
}
