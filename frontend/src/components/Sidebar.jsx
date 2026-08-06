import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Smile,
  Sparkles,
  MessageCircle,
  ClipboardList,
  CalendarDays,
  User,
  ShieldCheck,
  Brain,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/journal", label: "Journal", icon: BookOpen },
  { to: "/mood", label: "Mood Tracker", icon: Smile },
  { to: "/recommendations", label: "Recommendations", icon: Sparkles },
  { to: "/chat", label: "Chat Assistant", icon: MessageCircle },
  { to: "/assessments", label: "Self-Assessments", icon: ClipboardList },
  { to: "/counselling", label: "Counselling", icon: CalendarDays },
  { to: "/profile", label: "Profile", icon: User },
];

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="hidden md:flex flex-col w-60 min-h-screen bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 py-6 px-4 transition-colors">
      <div className="mb-8 px-2 flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-mind-gradient flex items-center justify-center shadow-glow">
          <Brain size={18} className="text-white" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-mind-700 dark:text-mind-300 leading-tight">MindSpace</h1>
          <p className="text-[11px] text-gray-400 dark:text-gray-500">Your safe space to reflect</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-mind-gradient text-white shadow-glow"
                  : "text-gray-500 dark:text-gray-400 hover:bg-mind-50 dark:hover:bg-gray-800 hover:text-mind-700 dark:hover:text-mind-300"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
        {user?.role === "admin" && (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-mind-gradient text-white shadow-glow"
                  : "text-gray-500 dark:text-gray-400 hover:bg-mind-50 dark:hover:bg-gray-800 hover:text-mind-700 dark:hover:text-mind-300"
              }`
            }
          >
            <ShieldCheck size={18} />
            Admin
          </NavLink>
        )}
      </nav>
    </aside>
  );
}
