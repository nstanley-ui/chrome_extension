/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mojo-green': '#10b981',
        'mojo-red': '#ef4444',
        'mojo-blue': '#3b82f6',
        'mojo-dark': '#1e293b',
        'mojo-light': '#f1f5f9',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
