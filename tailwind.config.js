/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta ledger
        ink: {
          950: "#0B0F16",
          900: "#111826",
          800: "#182233",
          700: "#233045",
        },
        paper: "#EDEBE3",
        mint: {
          400: "#4CE0A0",
          500: "#2FC684",
          600: "#22A06B",
        },
        amber: {
          400: "#F2B84B",
          500: "#E0A02F",
        },
        muted: "#8A96AA",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.045) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
