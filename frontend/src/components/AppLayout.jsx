import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function AppLayout({ children, onSearch }) {
  return (
    <div className="flex min-h-screen bg-mind-50 dark:bg-gray-950 transition-colors">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar onSearch={onSearch} />
        <main className="flex-1 p-6 overflow-y-auto animate-fade-in">{children}</main>
      </div>
    </div>
  );
}
