/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f0ede6',
        newsprint: '#e7e3d8',
        aged: '#dbd5c7',
        ink: '#0b0b0b',
        obsidian: '#0c0c0c',
        charcoal: '#171716',
        ash: '#5c5b57',
        stamp: '#c81e1e',
      },
      fontFamily: {
        display: ['"Anton"', '"Impact"', 'sans-serif'],
        poster: ['"Big Shoulders Display"', '"Anton"', 'sans-serif'],
        tall: ['"Six Caps"', '"Big Shoulders Display"', 'sans-serif'],
        masthead: ['"Playfair Display"', 'Georgia', 'serif'],
        condensed: ['"Bebas Neue"', '"Anton"', 'sans-serif'],
        grotesk: ['"Space Grotesk"', '"Helvetica Neue"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Space Mono"', 'monospace'],
        marker: ['"Permanent Marker"', 'cursive'],
        script: ['"Caveat Brush"', 'cursive'],
      },
    },
  },
  plugins: [],
};
