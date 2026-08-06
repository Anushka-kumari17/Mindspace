import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Flame, Award, BookOpen, CalendarDays } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get("/users/dashboard"), api.get("/recommendations/quote")])
      .then(([dashRes, quoteRes]) => {
        setData(dashRes.data);
        setQuote(quoteRes.data.quote);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-gray-400">Loading your dashboard...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Hi {user?.name?.split(" ")[0]}, welcome back 👋</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Here's how your wellness journey is going.</p>
      </div>

      {quote && (
        <div className="card bg-mind-500 text-white">
          <p className="text-lg italic">"{quote.text}"</p>
          <p className="text-sm mt-2 opacity-80">— {quote.author}</p>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card flex flex-col items-center text-center">
          <Flame className="text-orange-500 mb-2" />
          <p className="text-2xl font-semibold">{data?.streak || 0}</p>
          <p className="text-xs text-gray-400">Day streak</p>
        </div>
        <div className="card flex flex-col items-center text-center">
          <Award className="text-yellow-500 mb-2" />
          <p className="text-2xl font-semibold">{data?.badges?.length || 0}</p>
          <p className="text-xs text-gray-400">Badges earned</p>
        </div>
        <div className="card flex flex-col items-center text-center">
          <BookOpen className="text-mind-500 mb-2" />
          <p className="text-2xl font-semibold">{data?.recentJournals?.length || 0}</p>
          <p className="text-xs text-gray-400">Recent entries</p>
        </div>
        <div className="card flex flex-col items-center text-center">
          <CalendarDays className="text-calm-500 mb-2" />
          <p className="text-2xl font-semibold">{data?.upcomingAppointments?.length || 0}</p>
          <p className="text-xs text-gray-400">Upcoming sessions</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-700 dark:text-gray-200">Recent Journal Entries</h2>
            <Link to="/journal" className="text-xs text-mind-600 hover:underline">View all</Link>
          </div>
          {data?.recentJournals?.length ? (
            <ul className="space-y-3">
              {data.recentJournals.map((j) => (
                <li key={j.id} className="border-b border-gray-50 pb-2 last:border-0">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{j.title || "Untitled entry"}</p>
                  <p className="text-xs text-gray-400 line-clamp-1">{j.content}</p>
                  {j.detectedEmotions?.length > 0 && (
                    <div className="flex gap-1 mt-1 flex-wrap">
                      {j.detectedEmotions.map((e) => (
                        <span key={e} className="text-[10px] bg-mind-50 text-mind-600 px-2 py-0.5 rounded-full">{e}</span>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400">No journal entries yet. Start writing today.</p>
          )}
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-700 dark:text-gray-200">Upcoming Counselling Sessions</h2>
            <Link to="/counselling" className="text-xs text-mind-600 hover:underline">Book a session</Link>
          </div>
          {data?.upcomingAppointments?.length ? (
            <ul className="space-y-3">
              {data.upcomingAppointments.map((a) => (
                <li key={a.id} className="text-sm">
                  <p className="font-medium text-gray-700 dark:text-gray-200">{a.counsellor?.name}</p>
                  <p className="text-xs text-gray-400">{new Date(a.date).toDateString()} at {a.slot}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400">No upcoming sessions booked.</p>
          )}
        </div>
      </div>
    </div>
  );
}
