/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#09090b', // zinc-950
          card: 'rgba(15, 15, 17, 0.65)',
          border: 'rgba(255, 255, 255, 0.08)',
          cyan: '#06b6d4', // neon cyan
          purple: '#8b5cf6', // neon purple
          pink: '#d946ef', // neon pink
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'blob': 'blob 10s infinite alternate',
      },
      keyframes: {
        blob: {
          '0%': {
            transform: 'translate(0px, 0px) scale(1) rotate(0deg)',
          },
          '33%': {
            transform: 'translate(40px, -60px) scale(1.15) rotate(120deg)',
          },
          '66%': {
            transform: 'translate(-30px, 30px) scale(0.9) rotate(240deg)',
          },
          '100%': {
            transform: 'translate(0px, 0px) scale(1) rotate(360deg)',
          },
        },
      }
    },
  },
  plugins: [],
}
