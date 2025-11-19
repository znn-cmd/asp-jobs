/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'deep-black': '#121212',
        'sand-gold': '#CBAE70',
        'graphite': '#333333',
        'marble-gray': '#A8A8A8',
        'white-smoke': '#F7F7F7',
      },
      fontFamily: {
        'cormorant': ['var(--font-cormorant)'],
        'inter': ['var(--font-inter)'],
      },
    },
  },
  plugins: [],
}

