/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B0F14",
        "background-2": "#0F1419",
        card: "#0A0D11",
        "text-primary": "#E4E6EB",
        "text-muted": "#A8ACB3",
        "accent-1": "#4AB8FF",
        "accent-2": "#38E0FF",
        "glass-1": "rgba(74,184,255,0.06)",
        "glass-2": "rgba(56,224,255,0.03)",
        "glow-strong": "rgba(74,184,255,0.16)",
        "glow-soft": "rgba(56,224,255,0.10)"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "18px",
        button: "10px",
        small: "8px"
      },
      container: {
        center: true,
        padding: "24px",
        screens: {
          lg: "1200px",
        },
      },
      animation: {
        "spin-slow": "spin 3s linear infinite",
        "infinite-scroll": "infinite-scroll 25s linear infinite",
        "infinite-scroll-reverse": "infinite-scroll 25s linear infinite reverse",
        "infinite-scroll-slow": "infinite-scroll 45s linear infinite",
      },
      keyframes: {
        "infinite-scroll": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-100%)" },
        }
      }
    },
  },
  plugins: [],
}
