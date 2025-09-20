/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        particle: {
          '0%': {
            transform: 'translate(0, 0) scale(1)',
            opacity: '1'
          },
          '100%': {
            transform: 'translate(var(--random-x, 100px), var(--random-y, 100px)) scale(0)',
            opacity: '0'
          }
        }
      },
      animation: {
        'particle': 'particle 1s ease-out forwards'
      }
    },
  },
  plugins: [],
}