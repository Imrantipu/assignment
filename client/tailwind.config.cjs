/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'DM Sans'", "Inter", "system-ui"],
        body: ["'Inter'", "system-ui"],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        civic: {
          primary: "#1E90FF",
          secondary: "#0EA5E9",
          accent: "#22C55E",
          neutral: "#111827",
          "base-100": "#F8FAFC",
          info: "#38BDF8",
          success: "#22C55E",
          warning: "#F59E0B",
          error: "#EF4444",
        },
      },
    ],
    base: true,
    styled: true,
    utils: true,
    logs: false,
  },
};
