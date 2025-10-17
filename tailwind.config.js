/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          light: "#E6F7F2",
          DEFAULT: "#BEEFE0",
          dark: "#89E2C0"
        },
        ui: {
          bg: "#FFFFFF",
          surface: "#F6F7F9",
          muted: "#E7EBEF"
        },
        accent: {
          DEFAULT: "#6DD3B3"
        }
      },
      borderRadius: {
        xl: "1.25rem",
        '2xl': "1.75rem",
        '3xl': "2rem"
      }
    }
  },
  plugins: []
};