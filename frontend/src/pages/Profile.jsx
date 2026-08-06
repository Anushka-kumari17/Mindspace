import React, { useEffect, useState } from "react";
import { Award, Flame } from "lucide-react";
import api from "../services/api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get("/users/profile").then((res) => {
      setUser(res.data.user);
      setName(res.data.user.name);
    });
  }, []);

  const save = async () => {
    const res = await api.put("/users/profile", { name });
    setUser(res.data.user);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!user) return <div className="text-gray-400">Loading profile...</div>;

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Profile</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage your account and see your wellness progress.</p>
      </div>

      <div className="card space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-mind-100 flex items-center justify-center text-mind-700 font-semibold text-2xl">
            {user.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-gray-700 dark:text-gray-200">{user.email}</p>
            <p className="text-xs text-gray-400">Member since {new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        <button onClick={save} className="btn-primary">
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card flex items-center gap-4">
          <Flame className="text-orange-500" size={28} />
          <div>
            <p className="text-xl font-semibold">{user.streak}</p>
            <p className="text-xs text-gray-400">Current streak (longest: {user.longestStreak})</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <Award className="text-yellow-500" size={28} />
          <div>
            <p className="text-xl font-semibold">{user.points}</p>
            <p className="text-xs text-gray-400">Wellness points</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-700 dark:text-gray-200 mb-3">Badges</h2>
        {user.badges?.length ? (
          <div className="flex flex-wrap gap-2">
            {user.badges.map((b) => (
              <span key={b} className="text-xs bg-mind-50 text-mind-700 px-3 py-1 rounded-full">{b}</span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400">Keep journaling to earn your first badge!</p>
        )}
      </div>
    </div>
  );
}
