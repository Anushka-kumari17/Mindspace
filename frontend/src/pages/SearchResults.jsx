import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const [results, setResults] = useState(null);

  useEffect(() => {
    if (q) api.get("/search", { params: { q } }).then((res) => setResults(res.data));
  }, [q]);

  if (!results) return <div className="text-gray-400">Searching for "{q}"...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Results for "{q}"</h1>

      {["journals", "books", "quotes", "playlists", "activities"].map((section) => (
        results[section]?.length > 0 && (
          <div key={section} className="card">
            <h2 className="font-semibold text-gray-700 dark:text-gray-200 mb-3 capitalize">{section}</h2>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              {results[section].map((item, i) => (
                <li key={i}>{item.title || item.text || item.name || item.content}</li>
              ))}
            </ul>
          </div>
        )
      ))}

      {Object.values(results).every((arr) => !arr?.length) && (
        <p className="text-sm text-gray-400">No results found.</p>
      )}
    </div>
  );
}
