import React from "react";

// A small, friendly floating character for auth pages — purely decorative,
// built with inline SVG so no external assets are needed.
export default function FloatingMascot() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden -z-0">
      {/* Soft background blobs for depth */}
      <div className="absolute top-10 left-[8%] w-32 h-32 rounded-full bg-mind-300/30 dark:bg-mind-500/10 blur-2xl animate-float-slow" />
      <div className="absolute bottom-16 right-[10%] w-40 h-40 rounded-full bg-calm-500/20 dark:bg-calm-500/10 blur-2xl animate-float-delayed" />

      {/* The mascot itself: a friendly floating blob character */}
      <div className="absolute top-[14%] right-[12%] hidden sm:block animate-float">
        <svg width="110" height="110" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="mascotGradient" x1="0" y1="0" x2="110" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8a7ffb" />
              <stop offset="1" stopColor="#3aada0" />
            </linearGradient>
          </defs>
          {/* Body */}
          <path
            d="M55 8C79 8 100 27 100 52C100 77 82 100 55 100C28 100 10 79 10 54C10 29 31 8 55 8Z"
            fill="url(#mascotGradient)"
          />
          {/* Cheeks */}
          <circle cx="34" cy="58" r="6" fill="#ffffff" fillOpacity="0.25" />
          <circle cx="76" cy="58" r="6" fill="#ffffff" fillOpacity="0.25" />
          {/* Eyes (blink animation) */}
          <g className="origin-center animate-blink" style={{ transformOrigin: "42px 46px" }}>
            <circle cx="42" cy="46" r="5" fill="white" />
          </g>
          <g className="origin-center animate-blink" style={{ transformOrigin: "68px 46px" }}>
            <circle cx="68" cy="46" r="5" fill="white" />
          </g>
          <circle cx="43" cy="47" r="2.2" fill="#332372" />
          <circle cx="69" cy="47" r="2.2" fill="#332372" />
          {/* Smile */}
          <path d="M42 63C46 69 64 69 68 63" stroke="white" strokeWidth="3" strokeLinecap="round" />
          {/* Little sparkle */}
          <path d="M90 20L92 26L98 28L92 30L90 36L88 30L82 28L88 26Z" fill="white" fillOpacity="0.8" />
        </svg>
      </div>

      {/* A tiny floating leaf/star accent, bottom-left */}
      <div className="absolute bottom-[18%] left-[10%] hidden sm:block animate-float-delayed">
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M17 2L20 13L31 17L20 21L17 32L14 21L3 17L14 13Z"
            fill="#3aada0"
            fillOpacity="0.7"
          />
        </svg>
      </div>
    </div>
  );
}
