/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/js/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'figma-border': '#F2F4F6', 
        'search-border': '#E4E6E8', 
        'app-bg': '#F2F4F6',   
      },
      boxShadow: {
        'nav-shadow': '0 8px 20px 0 rgba(0, 0, 0, 0.05)',  
        'search-shadow': '0 10px 20px 0 rgba(0, 0, 0, 0.05)', 
      }
    },
  },
  plugins: [],
}