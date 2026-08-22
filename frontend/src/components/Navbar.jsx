import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bell, LogOut, Sun, Moon, Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar({ onSearch, onMenuClick }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 sticky top-0 z-10 transition-colors">
      <button
        onClick={onMenuClick}
        className="md:hidden text-gray-500 dark:text-gray-300 hover:text-mind-600 shrink-0"
      >
        <Menu size={22} />
      </button>

      <form
        onSubmit={handleSearch}
        className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 rounded-xl px-3 py-2 w-full max-w-sm"
      >
        <Search size={16} className="text-gray-400 shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search journals, books, quotes..."
          className="bg-transparent outline-none text-sm w-full text-gray-700 dark:text-gray-200 placeholder-gray-400"
        />
      </form>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          onClick={toggleTheme}
          className="w-9 h-9 flex items-center justify-center rounded-full text-gray-400 hover:text-mind-600 dark:hover:text-mind-300 hover:bg-mind-50 dark:hover:bg-gray-800 transition-colors"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="hidden sm:flex text-gray-400 hover:text-mind-600 dark:hover:text-mind-300">
          <Bell size={20} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-mind-gradient flex items-center justify-center text-white font-semibold text-sm shadow-glow shrink-0">
            {user?.name?.[0]?.toUpperCase() || "U"}
          </div>
          <span className="text-sm font-medium hidden sm:block text-gray-700 dark:text-gray-200">{user?.name}</span>
        </div>
        <button onClick={handleLogout} className="text-gray-400 hover:text-red-500" title="Logout">
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}