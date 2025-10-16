/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bbtRed: "#D62828",
        bbtYellow: "#FFB703",
        bbtBlue: "#023047",
        bbtOffWhite: "#F1FAEE",
      },
      fontFamily: {
        display: ['var(--font-orbitron)', 'ui-sans-serif','system-ui'],
        body: ['var(--font-comic)', 'ui-sans-serif','system-ui'],
        comic: ['var(--font-comic)', 'cursive'],
        orbitron: ['var(--font-orbitron)', 'sans-serif'],
        gloria: ['var(--font-gloria)', 'cursive']
      },
    },
  },
  plugins: [],
}
