/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        mind: {
          50: "#f5f6ff",
          100: "#ecebff",
          200: "#d6d3ff",
          300: "#b3adff",
          400: "#8a7ffb",
          500: "#6c5ce7",
          600: "#5a3fd6",
          700: "#4a30b0",
          800: "#3c288d",
          900: "#332372",
        },
        calm: {
          50: "#f0faf9",
          100: "#d7f2ef",
          500: "#3aada0",
          600: "#2f8c82",
        },
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(108, 92, 231, 0.12)",
        glow: "0 0 0 1px rgba(108, 92, 231, 0.08), 0 8px 30px -6px rgba(108, 92, 231, 0.25)",
      },
      backgroundImage: {
        "mind-gradient": "linear-gradient(135deg, #6c5ce7 0%, #8a7ffb 50%, #3aada0 100%)",
        "mind-gradient-soft": "linear-gradient(135deg, #f5f6ff 0%, #ecebff 60%, #f0faf9 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.35s ease-out",
        "float": "float 4s ease-in-out infinite",
        "float-slow": "float 6s ease-in-out infinite",
        "float-delayed": "float 5s ease-in-out infinite 1s",
        "blink": "blink 3.5s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        slideUp: { "0%": { opacity: 0, transform: "translateY(8px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(2deg)" },
        },
        blink: {
          "0%, 90%, 100%": { transform: "scaleY(1)" },
          "95%": { transform: "scaleY(0.1)" },
        },
      },
    },
  },
  plugins: [],
};
