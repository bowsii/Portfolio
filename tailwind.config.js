/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        kanit: ['Kanit', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        space: ['"Space Grotesk"', 'sans-serif'],
        syne: ['Syne', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        warm: {
          bg: '#0E0D0C',
          card: '#161412',
          surface: '#1F1B18',
          border: '#2C2621',
          cream: '#F4EFEA',
          muted: '#A59B8F',
          subtle: '#6E655B',
          accent: '#C99B6D',
          bronze: '#9E724C',
          espresso: '#4A3728',
        },
      },
    },
  },
  plugins: [],
}
