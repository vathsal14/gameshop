/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#0ff0fc',
        'neon-red': '#ff003c',
        'primary': '#0ff0fc',
        'secondary': '#ff003c',
      },
      fontFamily: {
        'heading': ['Orbitron', 'sans-serif'],
        'mono': ['Share Tech Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
