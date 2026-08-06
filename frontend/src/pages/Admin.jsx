import React, { useEffect, useState } from "react";
import { Users, BookOpen, Smile, CalendarDays, AlertTriangle } from "lucide-react";
import api from "../services/api";

export default function Admin() {
  const [overview, setOverview] = useState(null);
  const [flagged, setFlagged] = useState([]);
  const [users, setUsers] = useState([]);
  const [tab, setTab] = useState("overview");

  useEffect(() => {
    api.get("/admin/overview").then((res) => setOverview(res.data));
    api.get("/admin/high-risk-journals").then((res) => setFlagged(res.data.journals));
    api.get("/admin/users").then((res) => setUsers(res.data.users));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Admin Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Platform-wide analytics and management.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="card flex flex-col items-center text-center">
          <Users className="text-mind-500 mb-2" />
          <p className="text-xl font-semibold">{overview?.userCount ?? "-"}</p>
          <p className="text-xs text-gray-400">Users</p>
        </div>
        <div className="card flex flex-col items-center text-center">
          <BookOpen className="text-mind-500 mb-2" />
          <p className="text-xl font-semibold">{overview?.journalCount ?? "-"}</p>
          <p className="text-xs text-gray-400">Journal entries</p>
        </div>
        <div className="card flex flex-col items-center text-center">
          <Smile className="text-mind-500 mb-2" />
          <p className="text-xl font-semibold">{overview?.moodCount ?? "-"}</p>
          <p className="text-xs text-gray-400">Mood logs</p>
        </div>
        <div className="card flex flex-col items-center text-center">
          <CalendarDays className="text-mind-500 mb-2" />
          <p className="text-xl font-semibold">{overview?.appointmentCount ?? "-"}</p>
          <p className="text-xs text-gray-400">Appointments</p>
        </div>
        <div className="card flex flex-col items-center text-center">
          <AlertTriangle className="text-red-500 mb-2" />
          <p className="text-xl font-semibold">{overview?.highRiskJournals ?? "-"}</p>
          <p className="text-xs text-gray-400">Flagged entries</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setTab("overview")} className={`text-sm px-3 py-1.5 rounded-full ${tab === "overview" ? "bg-mind-500 text-white" : "bg-gray-100 text-gray-500 dark:text-gray-400"}`}>Flagged Entries</button>
        <button onClick={() => setTab("users")} className={`text-sm px-3 py-1.5 rounded-full ${tab === "users" ? "bg-mind-500 text-white" : "bg-gray-100 text-gray-500 dark:text-gray-400"}`}>Users</button>
      </div>

      {tab === "overview" && (
        <div className="card">
          <h2 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">Flagged Journal Entries (safety monitoring)</h2>
          {flagged.length ? (
            <ul className="space-y-3">
              {flagged.map((j) => (
                <li key={j.id} className="border-b border-gray-50 pb-2 last:border-0">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{j.user?.name} ({j.user?.email})</p>
                  <p className="text-xs text-red-500 uppercase">{j.riskLevel} risk</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{j.content}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-400">No flagged entries currently.</p>
          )}
        </div>
      )}

      {tab === "users" && (
        <div className="card overflow-x-auto">
          <h2 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">All Users</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-400 border-b border-gray-100">
                <th className="py-2">Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Streak</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-gray-50">
                  <td className="py-2">{u.name}</td>
                  <td>{u.email}</td>
                  <td className="capitalize">{u.role}</td>
                  <td>{u.streak}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
