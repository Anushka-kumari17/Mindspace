import React, { useEffect, useState } from "react";
import api from "../services/api";

const SCALE = ["Never", "Rarely", "Sometimes", "Often", "Always"];

export default function Assessments() {
  const [types, setTypes] = useState([]);
  const [active, setActive] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    api.get("/assessments").then((res) => setTypes(res.data.assessments));
  }, []);

  const startAssessment = async (key) => {
    const res = await api.get(`/assessments/${key}`);
    setActive({ key, ...res.data });
    setAnswers(new Array(res.data.questions.length).fill(0));
    setResult(null);
  };

  const submit = async () => {
    const res = await api.post(`/assessments/${active.key}/submit`, { answers });
    setResult(res.data);
  };

  if (active) {
    return (
      <div className="space-y-6">
        <button onClick={() => setActive(null)} className="text-sm text-mind-600 hover:underline">
          ← Back to assessments
        </button>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{active.title}</h1>

        {!result ? (
          <div className="card space-y-6">
            {active.questions.map((q, i) => (
              <div key={i}>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">{i + 1}. {q}</p>
                <div className="flex gap-2 flex-wrap">
                  {SCALE.map((label, val) => (
                    <button
                      key={val}
                      onClick={() => {
                        const next = [...answers];
                        next[i] = val;
                        setAnswers(next);
                      }}
                      className={`text-xs px-3 py-1.5 rounded-full ${
                        answers[i] === val ? "bg-mind-500 text-white" : "bg-gray-100 text-gray-600 dark:text-gray-300"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={submit} className="btn-primary">Submit</button>
          </div>
        ) : (
          <div className="card">
            <h2 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">Your Result: {result.level}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Score: {result.total} / {result.maxScore} ({result.percentage}%)</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">{result.suggestion}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Self-Assessments</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          These are informational questionnaires, not clinical diagnoses. If you're struggling, please
          consider speaking with a professional.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {types.map((t) => (
          <button key={t.key} onClick={() => startAssessment(t.key)} className="card text-left hover:border-mind-300 border border-transparent">
            <h3 className="font-medium text-gray-700 dark:text-gray-200">{t.title}</h3>
            <p className="text-xs text-gray-400 mt-1">5 quick questions · ~2 minutes</p>
          </button>
        ))}
      </div>
    </div>
  );
}
