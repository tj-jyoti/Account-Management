/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2F3C7E", // Sidebar, Graph line
        secondary: "#DDE2F1", // Sidebar selected item
        online: "#00B87C", // Online status
        offline: "#636363", // Offline status
        bgLight: "#EDEDED", // Light backgrounds
        bgWhite: "#FFFFFF", // Main background
        textPrimary: "#000000", // Black text
      },
    },
  },
  plugins: [],
};
