/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#5033D8",
          hover: "#4327C4",
          soft: "#EBE6FD",
          pale: "#F4F0FE",
        },
        ink: "#1D1C2F",
        muted: "#6E6B8A",
        surface: "#F6F5FB",
        lavender: "#EDEAFB",
        peach: "#FDE7DE",
        navy: "#221D47",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 12px 30px -22px rgba(29, 28, 47, 0.45)",
        float: "0 24px 60px -30px rgba(80, 51, 216, 0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(12px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};