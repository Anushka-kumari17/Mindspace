import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Counselling() {
  const [counsellors, setCounsellors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selected, setSelected] = useState(null);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [message, setMessage] = useState("");

  const load = () => {
    api.get("/counselling/counsellors").then((res) => setCounsellors(res.data.counsellors));
    api.get("/counselling/my-appointments").then((res) => setAppointments(res.data.appointments));
  };

  useEffect(() => {
    load();
  }, []);

  const book = async () => {
    if (!selected || !date || !slot) return;
    try {
      await api.post("/counselling/book", { counsellorId: selected.id, date, slot });
      setMessage("Session booked successfully.");
      setSelected(null);
      setDate("");
      setSlot("");
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || "Booking failed.");
    }
  };

  const cancel = async (id) => {
    await api.put(`/counselling/appointments/${id}/cancel`);
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Counselling</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Browse counsellors and book an online session.</p>
      </div>

      {message && <div className="bg-mind-50 text-mind-700 text-sm rounded-xl px-4 py-2">{message}</div>}

      <div className="grid md:grid-cols-2 gap-4">
        {counsellors.map((c) => (
          <div key={c.id} className="card">
            <h3 className="font-medium text-gray-700 dark:text-gray-200">{c.name}</h3>
            <p className="text-xs text-mind-600 mb-1">{c.specialisation}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{c.bio}</p>
            <p className="text-xs text-gray-400 mb-3">{c.yearsExperience} yrs experience · ⭐ {c.rating}</p>
            <button onClick={() => setSelected(c)} className="btn-secondary text-sm">Book Session</button>
          </div>
        ))}
      </div>

      {selected && (
        <div className="card border-mind-200">
          <h3 className="font-medium text-gray-700 dark:text-gray-200 mb-3">Book with {selected.name}</h3>
          <div className="flex flex-wrap gap-3 mb-3">
            <input type="date" className="input max-w-[180px]" value={date} onChange={(e) => setDate(e.target.value)} />
            <select className="input max-w-[150px]" value={slot} onChange={(e) => setSlot(e.target.value)}>
              <option value="">Select time</option>
              {selected.availability?.flatMap((a) => a.slots).map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button onClick={book} className="btn-primary">Confirm Booking</button>
            <button onClick={() => setSelected(null)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}

      <div className="card">
        <h2 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">My Appointments</h2>
        {appointments.length ? (
          <ul className="space-y-3">
            {appointments.map((a) => (
              <li key={a.id} className="flex items-center justify-between text-sm border-b border-gray-50 pb-2 last:border-0">
                <div>
                  <p className="font-medium text-gray-700 dark:text-gray-200">{a.counsellor?.name}</p>
                  <p className="text-xs text-gray-400">{new Date(a.date).toDateString()} at {a.slot} · {a.status}</p>
                </div>
                {a.status !== "cancelled" && (
                  <button onClick={() => cancel(a.id)} className="text-xs text-red-500 hover:underline">Cancel</button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-400">No appointments booked yet.</p>
        )}
      </div>
    </div>
  );
}
