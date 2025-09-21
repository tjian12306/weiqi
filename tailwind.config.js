/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'board': '#DEB887',
        'board-border': '#8B4513',
        'primary': '#4CAF50',
        'secondary': '#2196F3',
        'background': '#F5F5DC',
      },
    },
  },
  plugins: [],
}