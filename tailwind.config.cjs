/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#06103a', // sharper deep navy
        secondary: '#D4AF37', // rich gold
        accent: '#00E5C0', // electric teal
        background: '#0b0f16', // slightly deeper off-black
        "text-light": '#EAEAEA',
        "text-dark": '#1F2937',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
        accent: ['"Space Grotesk"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};