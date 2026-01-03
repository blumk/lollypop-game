/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        candy: {
          pink: '#FFB6C1',
          yellow: '#FFFACD',
          green: '#98FB98',
          blue: '#87CEEB',
          purple: '#DDA0DD',
        }
      }
    },
  },
  plugins: [],
}
