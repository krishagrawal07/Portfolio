/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        kanit: ["'Kanit'", "sans-serif"],
      },
      backgroundColor: {
        dark: '#0C0C0C',
      },
      textColor: {
        light: '#D7E2EA',
      },
    },
  },
  plugins: [],
}
