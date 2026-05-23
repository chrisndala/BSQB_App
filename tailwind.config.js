/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1E3A8A', // indigo-800
        accent: '#06B6D4', // cyan-500
        ink: '#0f172a',    // slate-900
      }
    },
  },
  plugins: [],
}