/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      /* ───────────────────────────── Colors ───────────────────────────── */
      colors: {
        // Deep Midnight Navy & Charcoal Canvas
        midnight: {
          DEFAULT: "#0b1120",
          50:  "#f0f3fa",
          100: "#d9e2f5",
          200: "#b3c4eb",
          300: "#809edb",
          400: "#4d73c7",
          500: "#2d52ab",
          600: "#1e3d8a",
          700: "#142963",
          800: "#17254d",
          900: "#11192e",
          950: "#0b1120",
        },
        charcoal: {
          DEFAULT: "#050811",
          50:  "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#050811",
        },
        // Primary Brand Colors: Electric Indigo
        brand: {
          DEFAULT: "#6366f1",
          50:  "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
          950: "#1e1b4b",
        },
        // Secondary & Accent: Royal Violet
        violet: {
          DEFAULT: "#8b5cf6",
          50:  "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
          950: "#2e1065",
        },
        // Refined Tech Accent: Electric Sky / Cyan
        electric: {
          DEFAULT: "#38bdf8",
          50:  "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
          950: "#082f49",
        },
        // Refined Titanium Slate
        steel: {
          DEFAULT: "#94a3b8",
          50:  "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
        // Off-White Typography Scale
        ivory: {
          DEFAULT: "#f8fafc",
          50:  "#ffffff",
          100: "#f8fafc",
          200: "#f1f5f9",
          300: "#e2e8f0",
          400: "#cbd5e1",
          500: "#94a3b8",
          600: "#64748b",
          700: "#475569",
          800: "#334155",
          900: "#1e293b",
          950: "#0f172a",
        },
        // Aliased backwards-compatible palettes mapped to luxury indigo/violet/cyan
        wine: {
          DEFAULT: "#6366f1",
          50:  "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
          950: "#1e1b4b",
        },
        rose: {
          DEFAULT: "#818cf8",
          50:  "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
          950: "#1e1b4b",
        },
        ruby: {
          DEFAULT: "#8b5cf6",
          50:  "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
          950: "#2e1065",
        },
        neon: {
          wine:   "#6366f1",
          rose:   "#818cf8",
          ruby:   "#8b5cf6",
          ivory:  "#f8fafc",
          purple: "#a855f7",
          blue:   "#38bdf8",
          cyan:   "#06b6d4",
          pink:   "#ec4899",
        },
        surface: {
          DEFAULT: "rgba(255, 255, 255, 0.85)",
          light:   "rgba(248, 250, 252, 0.9)",
          medium:  "rgba(255, 255, 255, 0.95)",
          border:  "rgba(15, 23, 42, 0.08)",
        },
      },

      /* ───────────────────────────── Fonts ────────────────────────────── */
      fontFamily: {
        sans:    ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
        display: ["Space Grotesk", "Inter", "sans-serif"],
        mono:    ["JetBrains Mono", "Fira Code", "ui-monospace", "SFMono-Regular", "monospace"],
      },

      /* ──────────────────────────── Spacing ───────────────────────────── */
      spacing: {
        "13":  "3.25rem",
        "15":  "3.75rem",
        "18":  "4.5rem",
        "22":  "5.5rem",
        "26":  "6.5rem",
        "30":  "7.5rem",
        "34":  "8.5rem",
        "38":  "9.5rem",
        "42":  "10.5rem",
        "50":  "12.5rem",
        "68":  "17rem",
        "76":  "19rem",
        "84":  "21rem",
        "88":  "22rem",
        "100": "25rem",
        "120": "30rem",
        "140": "35rem",
        "160": "40rem",
        "180": "45rem",
        "200": "50rem",
      },

      /* ─────────────────────────── Border Radius ──────────────────────── */
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
        "6xl": "3rem",
      },

      /* ──────────────────────────── Font Size ─────────────────────────── */
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
        "10xl": ["10rem",   { lineHeight: "1" }],
        "11xl": ["12rem",   { lineHeight: "1" }],
        "12xl": ["14rem",   { lineHeight: "1" }],
      },

      /* ───────────────────────── Backdrop Blur ────────────────────────── */
      backdropBlur: {
        xs:    "2px",
        "4xl": "72px",
        "5xl": "96px",
        "6xl": "128px",
      },

      /* ──────────────────────────── Box Shadow ────────────────────────── */
      boxShadow: {
        "glow-sm":      "0 0 15px rgba(99, 102, 241, 0.25)",
        "glow":         "0 0 25px rgba(99, 102, 241, 0.35)",
        "glow-md":      "0 0 35px rgba(99, 102, 241, 0.4), 0 0 70px rgba(139, 92, 246, 0.2)",
        "glow-lg":      "0 0 50px rgba(99, 102, 241, 0.45), 0 0 100px rgba(56, 189, 248, 0.2)",
        "glow-xl":      "0 0 70px rgba(99, 102, 241, 0.55), 0 0 140px rgba(139, 92, 246, 0.3)",
        "glow-2xl":     "0 0 90px rgba(99, 102, 241, 0.65), 0 0 180px rgba(56, 189, 248, 0.35)",
        "glow-violet":  "0 0 30px rgba(139, 92, 246, 0.4)",
        "glow-cyan":    "0 0 30px rgba(56, 189, 248, 0.4)",
        "glow-rose":    "0 0 25px rgba(129, 140, 248, 0.35)",
        "glow-rose-lg": "0 0 45px rgba(129, 140, 248, 0.45)",
        "glow-wine":    "0 0 25px rgba(99, 102, 241, 0.4)",
        "glow-ruby":    "0 0 25px rgba(139, 92, 246, 0.4)",
        "glow-blue":    "0 0 25px rgba(56, 189, 248, 0.4)",
        "glow-blue-lg": "0 0 50px rgba(56, 189, 248, 0.5)",
        "glow-pink":    "0 0 25px rgba(236, 72, 153, 0.4)",
        "soft":         "0 4px 20px rgba(15, 23, 42, 0.06)",
        "soft-lg":      "0 10px 40px rgba(15, 23, 42, 0.09)",
        "inner-glow":   "inset 0 0 20px rgba(99, 102, 241, 0.08)",
      },

      /* ─────────────────────── Keyframes & Animation ──────────────────── */
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-16px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-10px)" },
        },
        "float-delayed": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%":      { transform: "translateY(-14px) rotate(1deg)" },
          "66%":      { transform: "translateY(-7px) rotate(-1deg)" },
        },
        glow: {
          "0%, 100%": { opacity: "1", filter: "brightness(1)" },
          "50%":      { opacity: "0.85", filter: "brightness(1.2)" },
        },
        "glow-pulse": {
          "0%, 100%": {
            boxShadow: "0 0 20px rgba(99, 102, 241, 0.35)",
          },
          "50%": {
            boxShadow: "0 0 45px rgba(99, 102, 241, 0.65), 0 0 90px rgba(139, 92, 246, 0.3)",
          },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "shimmer-slow": {
          "0%":   { backgroundPosition: "-400% 0" },
          "100%": { backgroundPosition: "400% 0" },
        },
        "fade-in": {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-up": {
          "0%":   { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-down": {
          "0%":   { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "spin-slow": {
          "0%":   { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":      { backgroundPosition: "100% 50%" },
        },
        "border-glow": {
          "0%, 100%": { borderColor: "rgba(99, 102, 241, 0.25)" },
          "50%":      { borderColor: "rgba(139, 92, 246, 0.7)" },
        },
        "pulse-subtle": {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.6" },
        },
      },
      animation: {
        "float":           "float 6s ease-in-out infinite",
        "float-slow":      "float-slow 8s ease-in-out infinite",
        "float-delayed":   "float-delayed 10s ease-in-out infinite",
        "glow":            "glow 3s ease-in-out infinite",
        "glow-pulse":      "glow-pulse 3s ease-in-out infinite",
        "shimmer":         "shimmer 3s linear infinite",
        "shimmer-slow":    "shimmer-slow 6s linear infinite",
        "fade-in":         "fade-in 0.6s ease-out forwards",
        "fade-in-up":      "fade-in-up 0.8s ease-out forwards",
        "fade-in-down":    "fade-in-down 0.6s ease-out forwards",
        "spin-slow":       "spin-slow 20s linear infinite",
        "gradient-shift":  "gradient-shift 6s ease infinite",
        "border-glow":     "border-glow 3s ease-in-out infinite",
        "pulse-subtle":    "pulse-subtle 3s ease-in-out infinite",
      },

      /* ──────────────────── Transition / Timing ───────────────────────── */
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
        "900": "900ms",
        "1200": "1200ms",
        "1500": "1500ms",
        "2000": "2000ms",
      },
      transitionTimingFunction: {
        "smooth":  "cubic-bezier(0.4, 0, 0.2, 1)",
        "bounce":  "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        "snappy":  "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },

      /* ────────────────────── Background Image ────────────────────────── */
      backgroundImage: {
        "gradient-radial":        "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":         "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-dark":          "linear-gradient(180deg, #ffffff 0%, #f8fafc 50%, #ffffff 100%)",
        "gradient-brand":         "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #38bdf8 100%)",
        "gradient-wine":          "linear-gradient(135deg, #4f46e5 0%, #6366f1 50%, #8b5cf6 100%)",
        "gradient-wine-rose":     "linear-gradient(135deg, #6366f1 0%, #38bdf8 100%)",
        "gradient-purple":        "linear-gradient(135deg, #4f46e5 0%, #8b5cf6 50%, #a855f7 100%)",
        "gradient-purple-blue":   "linear-gradient(135deg, #6366f1 0%, #38bdf8 100%)",
        "gradient-glass":         "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,250,252,0.75) 100%)",
        "shimmer-gradient":       "linear-gradient(90deg, transparent, rgba(99,102,241,0.2), transparent)",
      },

      /* ────────────────────────── Background Size ─────────────────────── */
      backgroundSize: {
        "200%": "200%",
        "300%": "300%",
        "400%": "400%",
      },
    },
  },
  plugins: [],
};
