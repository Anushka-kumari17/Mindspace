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
  X,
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

export default function Sidebar({ mobileOpen = false, onClose = () => {} }) {
  const { user } = useAuth();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
      isActive
        ? "bg-mind-gradient text-white shadow-glow"
        : "text-gray-500 dark:text-gray-400 hover:bg-mind-50 dark:hover:bg-gray-800 hover:text-mind-700 dark:hover:text-mind-300"
    }`;

  const content = (
    <>
      <div className="mb-8 px-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-mind-gradient flex items-center justify-center shadow-glow">
            <Brain size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-mind-700 dark:text-mind-300 leading-tight">MindSpace</h1>
            <p className="text-[11px] text-gray-400 dark:text-gray-500">Your safe space to reflect</p>
          </div>
        </div>
        <button onClick={onClose} className="md:hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <X size={20} />
        </button>
      </div>
      <nav className="flex-1 space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} onClick={onClose} className={linkClass}>
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
        {user?.role === "admin" && (
          <NavLink to="/admin" onClick={onClose} className={linkClass}>
            <ShieldCheck size={18} />
            Admin
          </NavLink>
        )}
      </nav>
    </>
  );

  return (
    <>
      <aside className="hidden md:flex flex-col w-60 min-h-screen bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 py-6 px-4 transition-colors">
        {content}
      </aside>

      <div
        className={`md:hidden fixed inset-0 z-40 transition-opacity duration-200 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-black/50" onClick={onClose} />
        <aside
          className={`absolute top-0 left-0 h-full w-64 bg-white dark:bg-gray-900 py-6 px-4 flex flex-col shadow-2xl transition-transform duration-200 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {content}
        </aside>
      </div>
    </>
  );
}