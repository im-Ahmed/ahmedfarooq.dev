/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#000000",
        "night-soft": "#0a0a0a",
        light: "#ffffff",
        cool: "#f0f0fa",
        ink: "#000000",
        "ink-mute": "#5a5a5f",
        "on-primary": "#ffffff",
        "on-primary-mute": "#f0f0fa",
        "hairline-dark": "#3a3a3f",
        "hairline-light": "#e0e0e8",
      },
      fontFamily: {
        display: ["Inter", "Arial Narrow", "Arial", "Verdana", "sans-serif"],
        body: ["Inter", "Arial", "Verdana", "sans-serif"],
      },
      borderRadius: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        pill: "32px",
      },
    },
  },
  plugins: [],
};
